import * as THREE from 'three';
import Loader from '../../../../../core/loader';
import { getWindowInfo } from '../../../../../core/music/online-music';
import { LAPTOP_SCREEN_MUSIC_PARTS } from './laptop-data';

/**
 * 笔记本屏幕上的在线音乐播放器界面。
 *
 * 屏幕底色是一张静态贴图（播放器外壳），正在播放的封面/歌名/进度，
 * 以及右侧三个歌单格子，全部用 canvas 实时画出来：
 * - 屏幕：CanvasTexture 直接替换屏幕材质
 * - 歌单行：把画好的 canvas 纹理写回 Loader.assets，沿用原有的换图逻辑
 */

const W = 518;
const H = 324;
const RES = 2; // 画布放大倍数，保证 3D 里文字不糊
const FONT = '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", Arial, sans-serif';

const ROW_W = 300;
const ROW_H = 47;

const COLORS = {
  panel: '#16181f',
  panelActive: '#1e2637',
  title: '#eef1f7',
  sub: 'rgba(255,255,255,0.45)',
  accent: '#a9c4ff',
  dim: 'rgba(255,255,255,0.34)',
};

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }

  const total = Math.floor(seconds);
  const min = Math.floor(total / 60);
  const sec = total % 60;

  return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

function fitText(ctx, text, maxWidth) {
  if (!text) {
    return '';
  }

  if (ctx.measureText(text).width <= maxWidth) {
    return text;
  }

  let result = text;

  while (result.length > 1 && ctx.measureText(`${result}…`).width > maxWidth) {
    result = result.slice(0, -1);
  }

  return `${result}…`;
}

export default class LaptopMusicUI {
  constructor() {
    this._tracks = [];
    this._currentIndex = -1;
    this._playing = false;
    this._position = 0;
    this._duration = 0;

    this._covers = new Map();

    this._screenCanvas = document.createElement('canvas');
    this._screenCanvas.width = W * RES;
    this._screenCanvas.height = H * RES;
    this._screenCtx = this._screenCanvas.getContext('2d');

    this._screenTexture = new THREE.CanvasTexture(this._screenCanvas);

    this._rowCanvases = LAPTOP_SCREEN_MUSIC_PARTS.map(() => {
      const canvas = document.createElement('canvas');
      canvas.width = ROW_W * RES;
      canvas.height = ROW_H * RES;
      return canvas;
    });

    this._rowTextures = this._rowCanvases.map((canvas) => new THREE.CanvasTexture(canvas));

    this._drawScreen();
  }

  get screenTexture() {
    return this._screenTexture;
  }

  setTracks(tracks) {
    this._tracks = tracks;

    this._tracks.forEach((track) => this._loadCover(track));
    this._drawRows();
    this._drawScreen();
  }

  setCurrent(index, playing) {
    this._currentIndex = index;
    this._playing = playing;

    if (index < 0) {
      this._position = 0;
      this._duration = 0;
    }

    this._drawRows();
    this._drawScreen();
  }

  setProgress(position, duration) {
    if (Math.abs(position - this._position) < 0.5 && duration === this._duration) {
      return;
    }

    this._position = position;

    if (duration) {
      this._duration = duration;
    }

    this._drawScreen();
  }

  /** 把三行歌的画布纹理写回资源表，原有换图逻辑不用改 */
  applyRowTextures() {
    this._rowTextures.forEach((texture, index) => {
      Loader.assets[`screens/laptop/laptop-music-0${index + 1}-pause`] = texture;
      Loader.assets[`screens/laptop/laptop-music-0${index + 1}-playing`] = texture;
      texture.needsUpdate = true;
    });
  }

  _loadCover(track) {
    if (!track || !track.pic || this._covers.has(track.pic) === 'loading') {
      return;
    }

    this._covers.set(track.pic, 'loading');

    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      this._covers.set(track.pic, image);
      this._drawRows();
      this._drawScreen();
    };
    image.onerror = () => this._covers.set(track.pic, null);
    image.src = track.pic;
  }

  _coverOf(track) {
    const cover = track ? this._covers.get(track.pic) : null;
    return cover && cover !== 'loading' ? cover : null;
  }

  _drawPlaceholderCover(ctx, x, y, size, radius) {
    const gradient = ctx.createLinearGradient(x, y, x + size, y + size);
    gradient.addColorStop(0, '#3b4a6b');
    gradient.addColorStop(1, '#8f6fb8');

    ctx.save();
    roundRect(ctx, x, y, size, size, radius);
    ctx.clip();
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = `${size * 0.42}px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('♪', x + size / 2, y + size / 2 + 1);
    ctx.restore();
  }

  _drawCover(ctx, track, x, y, size, radius) {
    const cover = this._coverOf(track);

    if (!cover) {
      this._drawPlaceholderCover(ctx, x, y, size, radius);
      return;
    }

    ctx.save();
    roundRect(ctx, x, y, size, size, radius);
    ctx.clip();

    // 等比裁切填满
    const scale = Math.max(size / cover.width, size / cover.height);
    const drawW = cover.width * scale;
    const drawH = cover.height * scale;
    ctx.drawImage(cover, x + (size - drawW) / 2, y + (size - drawH) / 2, drawW, drawH);
    ctx.restore();
  }

  _drawScreen() {
    const ctx = this._screenCtx;
    const background = Loader.assets['screens/laptop/laptop-screen'];

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W * RES, H * RES);

    // 静态外壳
    if (background && background.image) {
      ctx.drawImage(background.image, 0, 0, W * RES, H * RES);
    } else {
      ctx.fillStyle = '#0b0c10';
      ctx.fillRect(0, 0, W * RES, H * RES);
    }

    ctx.scale(RES, RES);
    ctx.textBaseline = 'top';

    const current = this._currentIndex >= 0 ? this._tracks[this._currentIndex] : null;

    // ---- 左侧：正在播放 ----
    // 唱片 + 封面
    ctx.save();
    ctx.beginPath();
    ctx.arc(112, 82, 49, 0, Math.PI * 2);
    ctx.fillStyle = '#0d0f14';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(112, 82, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#6f7ba8';
    ctx.fill();
    ctx.restore();

    this._drawCover(ctx, current, 14, 28, 108, 10);

    ctx.textAlign = 'center';
    ctx.fillStyle = COLORS.title;
    ctx.font = `700 13px ${FONT}`;
    ctx.fillText(current ? fitText(ctx, current.name, 132) : '小屋 BGM', 75, 150);

    ctx.fillStyle = COLORS.sub;
    ctx.font = `8.5px ${FONT}`;
    const subtitle = current ? fitText(ctx, current.artist || '未知歌手', 132) : '等待播放 · 在线歌单';
    ctx.fillText(subtitle, 75, 168);

    // 在线状态标签
    const tagText = '在线播放';
    ctx.font = `7px ${FONT}`;
    const tagWidth = ctx.measureText(tagText).width + 16;
    ctx.save();
    roundRect(ctx, 75 - tagWidth / 2, 184, tagWidth, 14, 7);
    ctx.fillStyle = 'rgba(120,150,255,0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,150,255,0.24)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#b9c8ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tagText, 75, 191.5);
    ctx.restore();
    ctx.textBaseline = 'top';

    // 歌单窗口提示：让「只有三格」这件事变得可理解
    const windowInfo = getWindowInfo();

    if (windowInfo.total > 0) {
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.font = `7px ${FONT}`;
      ctx.fillText(`第 ${windowInfo.start}-${windowInfo.end} 首 / 共 ${windowInfo.total} 首`, 75, 208);

      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.font = `6.5px ${FONT}`;
      ctx.fillText('F7 / F9 切歌', 75, 221);
    }

    // ---- 底部播放条 ----
    this._drawCover(ctx, current, 12, 288, 28, 5);

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = `8.5px ${FONT}`;
    ctx.fillText(current ? fitText(ctx, current.name, 180) : '选择一首歌开始播放', 50, 292);

    ctx.fillStyle = COLORS.dim;
    ctx.font = `7px ${FONT}`;
    ctx.fillText(current ? fitText(ctx, current.artist || '', 180) : '牧屿の小窝 · 音乐', 50, 304);

    // 进度条
    const barX = 332;
    const barW = 118;
    const barY = 296;

    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    roundRect(ctx, barX, barY, barW, 2.5, 2);
    ctx.fill();

    const ratio = this._duration > 0 ? Math.min(this._position / this._duration, 1) : 0;

    if (ratio > 0) {
      const gradient = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      gradient.addColorStop(0, '#8fa8ff');
      gradient.addColorStop(1, '#c79bff');
      ctx.fillStyle = gradient;
      roundRect(ctx, barX, barY, Math.max(barW * ratio, 2), 2.5, 2);
      ctx.fill();
    }

    ctx.font = `6.5px ${FONT}`;
    ctx.fillStyle = COLORS.dim;
    ctx.textAlign = 'left';
    ctx.fillText(formatTime(this._position), barX, 303);

    ctx.textAlign = 'right';
    ctx.fillText(this._duration ? formatTime(this._duration) : '0:00', barX + barW, 303);

    this._screenTexture.needsUpdate = true;
  }

  _drawRows() {
    LAPTOP_SCREEN_MUSIC_PARTS.forEach((partType, index) => {
      const canvas = this._rowCanvases[index];
      const ctx = canvas.getContext('2d');
      const track = this._tracks[index];
      const isCurrent = index === this._currentIndex;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, ROW_W * RES, ROW_H * RES);
      ctx.scale(RES, RES);

      // 行底色：与屏幕右侧面板同色，边界不可见
      ctx.fillStyle = isCurrent && this._playing ? COLORS.panelActive : COLORS.panel;
      ctx.fillRect(0, 0, ROW_W, ROW_H);

      if (isCurrent && this._playing) {
        ctx.fillStyle = COLORS.accent;
        roundRect(ctx, 0, 9, 2.5, ROW_H - 18, 2);
        ctx.fill();
      }

      this._drawCover(ctx, track, 8, 6.5, 34, 5);

      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';

      ctx.fillStyle = COLORS.title;
      ctx.font = `700 11.5px ${FONT}`;
      ctx.fillText(fitText(ctx, track ? track.name : '等待加载…', 176), 50, 11);

      ctx.fillStyle = COLORS.sub;
      ctx.font = `9px ${FONT}`;
      ctx.fillText(fitText(ctx, track ? track.artist : '', 176), 50, 27);

      ctx.fillStyle = COLORS.dim;
      ctx.font = `9px ${FONT}`;
      ctx.textAlign = 'right';
      const duration = isCurrent && this._duration ? this._duration : (track && track.duration) || 0;
      ctx.fillText(duration ? formatTime(duration) : '--:--', 246, 19);

      // 播放状态图标
      if (isCurrent && this._playing) {
        ctx.fillStyle = COLORS.accent;
        roundRect(ctx, 272, 18, 3, 11, 1);
        ctx.fill();
        roundRect(ctx, 278, 18, 3, 11, 1);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(272, 17);
        ctx.lineTo(282, 23.5);
        ctx.lineTo(272, 30);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.fill();
      }

      this._rowTextures[index].needsUpdate = true;
    });
  }
}
