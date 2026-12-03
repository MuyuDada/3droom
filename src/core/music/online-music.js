import * as THREE from 'three';
import METING_CONFIG from './meting-config';

/**
 * 在线音乐：从博客同款 Meting 接口拉歌单，下载并解码成 Web Audio buffer，
 * 供音箱的 PositionalAudio 直接播放（保留频谱可视化与音量控制）。
 *
 * 任何一步失败都只是保持本地 mp3 的原有行为，不影响场景。
 */

const tracks = new Map(); // musicType -> { name, artist, pic, url, buffer }
const readyCallbacks = [];
let state = 'idle'; // idle | loading | ready | failed

const buildUrl = (template) => template
  .replace(':server', METING_CONFIG.server)
  .replace(':type', METING_CONFIG.type)
  .replace(':id', METING_CONFIG.id);

async function fetchPlaylist() {
  for (const api of METING_CONFIG.apis) {
    try {
      const res = await fetch(buildUrl(api), { cache: 'no-store' });
      if (!res.ok) continue;

      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    } catch (error) {
      console.warn('[music] 接口不可用，尝试下一个:', api);
    }
  }

  return null;
}

const audioLoader = new THREE.AudioLoader();

function loadBuffer(url) {
  return new Promise((resolve) => {
    audioLoader.load(url, (buffer) => resolve(buffer), undefined, () => resolve(null));
  });
}

/**
 * @param {string[]} slotTypes 三个格子对应的 musicType，按顺序对应 METING_CONFIG.slots
 */
export async function loadOnlineMusic(slotTypes) {
  if (state !== 'idle') {
    return;
  }

  state = 'loading';

  const playlist = await fetchPlaylist();

  if (!playlist) {
    state = 'failed';
    console.warn('[music] 在线歌单获取失败，继续使用本地音轨');
    return;
  }

  await Promise.all(slotTypes.map(async (musicType, slotIndex) => {
    const index = METING_CONFIG.slots[slotIndex] ?? slotIndex;
    const item = playlist[index % playlist.length];

    if (!item || !item.url) {
      return;
    }

    const buffer = await loadBuffer(item.url);

    if (!buffer) {
      console.warn('[music] 解码失败，该格保留本地音轨:', item.name);
      return;
    }

    tracks.set(musicType, {
      name: item.name,
      artist: item.artist,
      pic: item.pic,
      url: item.url,
      buffer,
      duration: buffer ? buffer.duration : 0,
    });
  }));

  state = 'ready';
  readyCallbacks.forEach((callback) => callback(tracks));
}

export function getOnlineTrack(musicType) {
  return tracks.get(musicType) || null;
}

export function getOnlineTrackList(slotTypes) {
  return slotTypes.map((musicType) => tracks.get(musicType) || null);
}

export function isOnlineMusicReady() {
  return state === 'ready';
}

export function onOnlineMusicReady(callback) {
  if (state === 'ready') {
    callback(tracks);
  } else {
    readyCallbacks.push(callback);
  }
}
