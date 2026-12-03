import { TABLE_PART_ACTIVITY_CONFIG, TABLE_PART_TYPE } from '../room-active-objects/table/data/table-data';
import { WALLS_PART_ACTIVITY_CONFIG, WALLS_PART_TYPE } from '../room-active-objects/walls/data/walls-data';
import { LOCKER_PART_ACTIVITY_CONFIG, LOCKER_PART_TYPE } from '../room-active-objects/locker/data/locker-data';
import { FLOOR_LAMP_PART_ACTIVITY_CONFIG, FLOOR_LAMP_PART_TYPE } from '../room-active-objects/floor-lamp/data/floor-lamp-data';
import { CHAIR_PART_ACTIVITY_CONFIG, CHAIR_PART_TYPE } from '../room-active-objects/chair/data/chair-data';
import { AIR_CONDITIONER_PART_ACTIVITY_CONFIG, AIR_CONDITIONER_PART_TYPE } from '../room-active-objects/air-conditioner/data/air-conditioner-data';
import { MOUSE_PART_ACTIVITY_CONFIG, MOUSE_PART_TYPE } from '../room-active-objects/mouse/data/mouse-data';
import { SPEAKERS_PART_ACTIVITY_CONFIG, SPEAKERS_PART_TYPE } from '../room-active-objects/speakers/data/speakers-data';
import { KEYBOARD_PART_ACTIVITY_CONFIG, KEYBOARD_PART_TYPE } from '../room-active-objects/keyboard/data/keyboard-data';
import { MONITOR_PART_ACTIVITY_CONFIG, MONITOR_PART_TYPE } from '../room-active-objects/monitor/data/monitor-data';
import { LAPTOP_PART_ACTIVITY_CONFIG, LAPTOP_PART_TYPE } from '../room-active-objects/laptop/data/laptop-data';
import { SOCIAL_NETWORK_LOGOS_PART_ACTIVITY_CONFIG, SOCIAL_NETWORK_LOGOS_PART_TYPE } from '../room-active-objects/social-network-logos/social-network-logos-data';
import { AIR_CONDITIONER_REMOTE_PART_ACTIVITY_CONFIG, AIR_CONDITIONER_REMOTE_PART_TYPE } from '../room-active-objects/air-conditioner-remote/data/air-conditioner-remote-data';
import { BOOK_PART_ACTIVITY_CONFIG, BOOK_PART_TYPE } from '../room-active-objects/book/data/book-data';
import { CV_PART_ACTIVITY_CONFIG, CV_PART_TYPE } from '../room-active-objects/cv/data/cv-data';

const ROOM_CONFIG = {
  autoOpenActiveDebugFolder: true,
  clickActiveObjectError: 2, // pixels
}

const ROOM_OBJECT_TYPE = {
  // Active objects
  Table: 'TABLE',
  Speakers: 'SPEAKERS',
  Monitor: 'MONITOR',
  Laptop: 'LAPTOP',
  Keyboard: 'KEYBOARD',
  Mouse: 'MOUSE',
  Walls: 'WALLS',
  AirConditioner: 'AIR_CONDITIONER',
  AirConditionerRemote: 'AIR_CONDITIONER_REMOTE',
  Locker: 'LOCKER',
  Chair: 'CHAIR',
  Book: 'BOOK',
  FloorLamp: 'FLOOR_LAMP',
  SocialNetworkLogos: 'SOCIAL_NETWORK_LOGOS',
  CV: 'CV',

  // Inactive objects
  RoomObjects: 'ROOM_OBJECTS',
  Carpet: 'CARPET',
  Calendar: 'CALENDAR',
  MousePad: 'MOUSE_PAD',
  TableObjects: 'TABLE_OBJECTS',

  // Other
  Global: 'GLOBAL',
}

const ROOM_OBJECT_ACTIVITY_TYPE = {
  Active: 'ACTIVE',
  Inactive: 'INACTIVE',
}

const ROOM_OBJECT_CONFIG = {
  // Active objects
  [ROOM_OBJECT_TYPE.Walls]: {
    createObject: true,
    label: '墙面',
    debugFolderLabel: '窗户',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Walls',
    partTypes: WALLS_PART_TYPE,
    partsActiveConfig: WALLS_PART_ACTIVITY_CONFIG,
  },
  [ROOM_OBJECT_TYPE.Table]: {
    createObject: true,
    label: '桌子',
    debugFolderLabel: '桌子',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Table',
    partTypes: TABLE_PART_TYPE,
    partsActiveConfig: TABLE_PART_ACTIVITY_CONFIG,
  },
  [ROOM_OBJECT_TYPE.Locker]: {
    createObject: true,
    label: '储物柜',
    debugFolderLabel: '储物柜',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Locker',
    partTypes: LOCKER_PART_TYPE,
    partsActiveConfig: LOCKER_PART_ACTIVITY_CONFIG,
  },
  [ROOM_OBJECT_TYPE.FloorLamp]: {
    createObject: true,
    label: '落地灯',
    debugFolderLabel: '落地灯',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Floor_lamp',
    partTypes: FLOOR_LAMP_PART_TYPE,
    partsActiveConfig: FLOOR_LAMP_PART_ACTIVITY_CONFIG,
  },
  [ROOM_OBJECT_TYPE.Chair]: {
    createObject: true,
    label: '椅子',
    debugFolderLabel: '椅子',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Chair',
    partTypes: CHAIR_PART_TYPE,
    partsActiveConfig: CHAIR_PART_ACTIVITY_CONFIG,
    isDraggable: true,
  },
  [ROOM_OBJECT_TYPE.AirConditioner]: {
    createObject: true,
    label: '空调',
    debugFolderLabel: '空调',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Air_conditioner',
    partTypes: AIR_CONDITIONER_PART_TYPE,
    partsActiveConfig: AIR_CONDITIONER_PART_ACTIVITY_CONFIG,
  },
  [ROOM_OBJECT_TYPE.AirConditionerRemote]: {
    createObject: true,
    label: '空调遥控器',
    debugFolderLabel: '空调遥控器',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Air_conditioner_remote',
    partTypes: AIR_CONDITIONER_REMOTE_PART_TYPE,
    partsActiveConfig: AIR_CONDITIONER_REMOTE_PART_ACTIVITY_CONFIG,
    tableGroup: true,
  },
  [ROOM_OBJECT_TYPE.Mouse]: {
    createObject: true,
    label: '鼠标',
    debugFolderLabel: '鼠标',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Mouse',
    tableGroup: true,
    partTypes: MOUSE_PART_TYPE,
    partsActiveConfig: MOUSE_PART_ACTIVITY_CONFIG,
    isDraggable: true,
  },
  [ROOM_OBJECT_TYPE.Speakers]: {
    createObject: true,
    label: '音箱',
    debugFolderLabel: '音箱',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Speakers',
    tableGroup: true,
    partTypes: SPEAKERS_PART_TYPE,
    partsActiveConfig: SPEAKERS_PART_ACTIVITY_CONFIG,
  },
  [ROOM_OBJECT_TYPE.Keyboard]: {
    createObject: true,
    label: '键盘',
    debugFolderLabel: '键盘',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Keyboard',
    tableGroup: true,
    partTypes: KEYBOARD_PART_TYPE,
    partsActiveConfig: KEYBOARD_PART_ACTIVITY_CONFIG,
  },
  [ROOM_OBJECT_TYPE.Monitor]: {
    createObject: true,
    label: '显示器',
    debugFolderLabel: '显示器',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Monitor',
    tableGroup: true,
    partTypes: MONITOR_PART_TYPE,
    partsActiveConfig: MONITOR_PART_ACTIVITY_CONFIG,
    isDraggable: true,
  },
  [ROOM_OBJECT_TYPE.Laptop]: {
    createObject: true,
    label: '笔记本',
    debugFolderLabel: '笔记本',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Laptop',
    tableGroup: true,
    partTypes: LAPTOP_PART_TYPE,
    partsActiveConfig: LAPTOP_PART_ACTIVITY_CONFIG,
    isDraggable: true,
  },
  [ROOM_OBJECT_TYPE.SocialNetworkLogos]: {
    createObject: true,
    label: '社交图标',
    debugFolderLabel: '社交图标',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Logos',
    partTypes: SOCIAL_NETWORK_LOGOS_PART_TYPE,
    partsActiveConfig: SOCIAL_NETWORK_LOGOS_PART_ACTIVITY_CONFIG,
  },
  [ROOM_OBJECT_TYPE.Book]: {
    createObject: true,
    label: '书',
    debugFolderLabel: '书',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'Book',
    partTypes: BOOK_PART_TYPE,
    partsActiveConfig: BOOK_PART_ACTIVITY_CONFIG,
  },
  [ROOM_OBJECT_TYPE.CV]: {
    createObject: true,
    label: '简历',
    debugFolderLabel: '简历',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Active,
    groupName: 'CV',
    partTypes: CV_PART_TYPE,
    partsActiveConfig: CV_PART_ACTIVITY_CONFIG,
    tableGroup: true,
  },

  // Inactive objects
  [ROOM_OBJECT_TYPE.Carpet]: {
    createObject: true,
    label: '地毯',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Inactive,
    meshName: 'Carpet',
  },
  [ROOM_OBJECT_TYPE.RoomObjects]: {
    createObject: true,
    label: '房间物件',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Inactive,
    meshName: 'Room_objects',
  },
  [ROOM_OBJECT_TYPE.Calendar]: {
    createObject: true,
    label: '日历',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Inactive,
    meshName: 'Calendar',
  },
  [ROOM_OBJECT_TYPE.MousePad]: {
    createObject: true,
    label: '鼠标垫',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Inactive,
    meshName: 'Mouse_pad',
    tableGroup: true,
  },
  [ROOM_OBJECT_TYPE.TableObjects]: {
    createObject: true,
    label: '桌上物件',
    activityType: ROOM_OBJECT_ACTIVITY_TYPE.Inactive,
    meshName: 'Table_objects',
    tableGroup: true,
  },
}

const SCALE_ZERO = 0.01;

const MONITOR_TYPE = {
  Monitor: 'MONITOR',
  Laptop: 'LAPTOP',
}

export {
  ROOM_CONFIG,
  ROOM_OBJECT_TYPE,
  ROOM_OBJECT_CONFIG,
  ROOM_OBJECT_ACTIVITY_TYPE,
  MONITOR_TYPE,
  SCALE_ZERO,
};
