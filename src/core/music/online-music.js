import * as THREE from 'three';
import METING_CONFIG from './meting-config';

/**
 * 在线音乐：从博客同款 Meting 接口拉整张歌单，按需解码成 Web Audio buffer。
 *
 * 笔记本屏幕上只有 3 个可点的格子（模型里就三个面片），所以这里做成
 * 「3 格滑动窗口」：窗口在整张歌单上移动，切歌时换下一批。
 * 任何一步失败都保持本地 mp3 的原有行为，不影响场景。
 */

const playlist = []; // 完整歌单 [{ name, artist, pic, url }]
const bufferCache = new Map(); // url -> AudioBuffer
const lanes = new Map(); // musicType -> track
const updateCallbacks = [];

let windowStart = 0;
let state = 'idle'; // idle | loading | ready | failed
let slotTypesCache = [];

const buildUrl = (template) => template
  .replace(':server', METING_CONFIG.server)
  .replace(':type', METING_CONFIG.type)
  .replace(':id', METING_CONFIG.id);

async function fetchPlaylist() {
  for (const api of METING_CONFIG.apis) {
    try {
      const response = await fetch(buildUrl(api), { cache: 'no-store' });
      if (!response.ok) continue;

      const data = await response.json();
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
  if (bufferCache.has(url)) {
    return Promise.resolve(bufferCache.get(url));
  }

  return new Promise((resolve) => {
    audioLoader.load(url, (buffer) => {
      bufferCache.set(url, buffer);
      resolve(buffer);
    }, undefined, () => resolve(null));
  });
}

/** 把窗口当前位置的三首歌放进三个格子 */
async function fillWindow() {
  if (playlist.length === 0) {
    return;
  }

  await Promise.all(slotTypesCache.map(async (musicType, offset) => {
    const item = playlist[(windowStart + offset) % playlist.length];

    if (!item || !item.url) {
      return;
    }

    const buffer = await loadBuffer(item.url);

    if (!buffer) {
      console.warn('[music] 解码失败:', item.name);
      return;
    }

    lanes.set(musicType, {
      name: item.name,
      artist: item.artist,
      pic: item.pic,
      url: item.url,
      buffer,
      duration: buffer.duration,
    });
  }));
}

function notify() {
  const snapshot = slotTypesCache.map((musicType) => lanes.get(musicType) || null);
  updateCallbacks.forEach((callback) => callback(snapshot));
}

/**
 * @param {string[]} slotTypes 三个格子对应的 musicType
 */
export async function loadOnlineMusic(slotTypes) {
  if (state !== 'idle') {
    return;
  }

  state = 'loading';
  slotTypesCache = slotTypes;

  const data = await fetchPlaylist();

  if (!data) {
    state = 'failed';
    console.warn('[music] 在线歌单获取失败，继续使用本地音轨');
    return;
  }

  playlist.length = 0;
  data.forEach((item) => {
    if (item && item.url) {
      playlist.push({ name: item.name, artist: item.artist, pic: item.pic, url: item.url });
    }
  });

  windowStart = (METING_CONFIG.startIndex || 0) % playlist.length;
  await fillWindow();

  state = 'ready';
  notify();
}

/** 窗口在歌单上滑动，返回是否成功 */
export async function shiftMusicWindow(delta) {
  if (state !== 'ready' || playlist.length === 0) {
    return false;
  }

  windowStart = (windowStart + delta + playlist.length) % playlist.length;
  await fillWindow();
  notify();

  return true;
}

export function getOnlineTrack(musicType) {
  return lanes.get(musicType) || null;
}

export function getOnlineTrackList(slotTypes) {
  return slotTypes.map((musicType) => lanes.get(musicType) || null);
}

export function getPlaylistSize() {
  return playlist.length;
}

/** 当前窗口在歌单里的位置，用于界面上显示「第 1-3 首 / 共 200 首」 */
export function getWindowInfo() {
  const total = playlist.length;

  if (total === 0) {
    return { start: 0, end: 0, total: 0 };
  }

  return {
    start: windowStart + 1,
    end: Math.min(windowStart + 3, total),
    total,
  };
}

export function isOnlineMusicReady() {
  return state === 'ready';
}

export function onOnlineMusicReady(callback) {
  if (state === 'ready') {
    callback();
  } else if (state !== 'failed') {
    updateCallbacks.push(callback);
  }
}

/** 窗口变化后（换了一批歌）的回调 */
export function onOnlineMusicUpdate(callback) {
  updateCallbacks.push(callback);
}
