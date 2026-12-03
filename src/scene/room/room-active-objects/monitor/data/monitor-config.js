import * as THREE from 'three';
import { MONITOR_PART_TYPE } from "./monitor-data";
import PROFILE from '../../../../../core/configs/profile-config';

const MONITOR_CONFIG = {
  showDebugButtons: false,
  positionZ: 0,
  minZ: -0.7,
  maxZ: 0.4,
  hideOffset: 0.01,
}

const MONITOR_ARM_MOUNT_CONFIG = {
  arm01: {
    angle: 0,
    shoulderCoeff: 0.85,
    angleCoeff: 1.08,
  },
  arm02: {
    angle: 0,
    shoulderCoeff: 1.25,
    angleCoeff: 0.18,
    bonusAngle: 5,
  },
}

// 图标 -> 打开的地址。key 沿用原工程命名，实际语义见右侧注释。
const MONITOR_LINKS_CONFIG = {
  showreel: PROFILE.bilibili,      // 播放宣传片时右下角胶囊（原视频）
  gameBoy: PROFILE.blogArchive,     // 「文章」图标
  crazyPumpkin: PROFILE.blogProjects, // 「项目」图标
  cubeScape: PROFILE.blogGallery,   // 「相册」图标
  hexCastle: PROFILE.blogAbout,     // 「关于」图标
}

const MONITOR_BUTTONS_CONFIG = {
  mouseOverColor: new THREE.Color(0x8ff88c),
  buttons: {
    [MONITOR_PART_TYPE.MonitorScreenShowreelIcon]: {
      area: {
        position: new THREE.Vector2(-0.495, 0.27),
        size: new THREE.Vector2(0.332, 0.332),
      },
      textureName: 'screens/monitor/tile-video',
    },
    [MONITOR_PART_TYPE.MonitorScreenTransferItIcon]: {
      area: {
        position: new THREE.Vector2(-0.06, 0.27),
        size: new THREE.Vector2(0.332, 0.332),
      },
      textureName: 'screens/monitor/tile-game',
    },
    [MONITOR_PART_TYPE.MonitorScreenGameBoyIcon]: {
      area: {
        position: new THREE.Vector2(0.363, 0.27),
        size: new THREE.Vector2(0.332, 0.332),
      },
      textureName: 'screens/monitor/tile-archive',
    },
    [MONITOR_PART_TYPE.MonitorScreenCrazyPumpkinIcon]: {
      area: {
        position: new THREE.Vector2(-0.495, -0.17),
        size: new THREE.Vector2(0.332, 0.332),
      },
      textureName: 'screens/monitor/tile-projects',
    },
    [MONITOR_PART_TYPE.MonitorScreenCubeScapeIcon]: {
      area: {
        position: new THREE.Vector2(-0.06, -0.17),
        size: new THREE.Vector2(0.332, 0.332),
      },
      textureName: 'screens/monitor/tile-gallery',
    },
    [MONITOR_PART_TYPE.MonitorScreenHexCastleIcon]: {
      area: {
        position: new THREE.Vector2(0.363, -0.17),
        size: new THREE.Vector2(0.332, 0.332),
      },
      textureName: 'screens/monitor/tile-about',
    },
    [MONITOR_PART_TYPE.MonitorScreenCloseIcon]: {
      area: {
        position: new THREE.Vector2(-1.42, 0.74),
        size: new THREE.Vector2(0.11, 0.11),
      },
      textureName: 'close-icon',
    },
    [MONITOR_PART_TYPE.MonitorScreenYoutubeLogo]: {
      area: {
        position: new THREE.Vector2(1.367, -0.745),
        size: new THREE.Vector2(0.182, 0.122),
      },
      textureName: 'screens/monitor/video-link',
    },
  },
}

export {
  MONITOR_CONFIG,
  MONITOR_ARM_MOUNT_CONFIG,
  MONITOR_BUTTONS_CONFIG,
  MONITOR_LINKS_CONFIG,
};
