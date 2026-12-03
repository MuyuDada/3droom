import { MessageDispatcher } from "black-engine";
import GUIHelper from "../../core/helpers/gui-helper/gui-helper";
import { ROOM_CONFIG } from "./data/room-config";
import { DEBUG_MENU_START_STATE } from "../../core/configs/debug-menu-start-state";
import { SOUNDS_CONFIG } from './data/sounds-config';
import { CAMERA_CONFIG } from './camera-controller/data/camera-config';
import { CAMERA_MODE } from './camera-controller/data/camera-data';
import DEBUG_CONFIG from '../../core/configs/debug-config';
import SCENE_CONFIG from "../../core/configs/scene-config";
import { THEATRE_JS_CONFIG } from "./intro/theatre-js/data/theatre-js-config";
import { INTRO_CONFIG } from "./intro/intro-config";

export default class RoomDebug {
  constructor(scene) {
    this.events = new MessageDispatcher();

    this._scene = scene;

    this._listShowAnimation = null;
    this._buttonShowAnimation = null;
    this._roomFolder = null;
    this._soundsEnabledController = null;
    this._soundsVolumeController = null;
    this._cameraModeController = null;
    this._exitFocusModeButton = null;
    this._monitorFocusButton = null;
    this._keyboardFocusButton = null;
    this._startCameraPositionButton = null;
    this._highlightActiveObjectsButton = null;
    this._introButton = null;
    this._introTimeController = null;
    this._interactWithAllObjectsButton = null;

    this._isActiveObjectsHighlighted = false;

    this._init();
  }

  enableShowAnimationControllers() {
    this._listShowAnimation.disabled = false;
    this._buttonShowAnimation.disabled = false;
  }

  disableShowAnimationControllers() {
    this._listShowAnimation.disabled = true;
    this._buttonShowAnimation.disabled = true;
  }

  updateSoundsEnabledController() {
    this._soundsEnabledController.refresh();
  }

  updateSoundsVolumeController() {
    this._soundsVolumeController.refresh();
  }

  updateCameraStateController() {
    this._cameraModeController.refresh();

    if (CAMERA_CONFIG.mode === CAMERA_MODE.Focused) {
      this.enableExitFocusModeButton();
    } else {
      this.disableExitFocusModeButton();
    }
  }

  enableExitFocusModeButton() {
    this._exitFocusModeButton.disabled = false;
  }

  disableExitFocusModeButton() {
    this._exitFocusModeButton.disabled = true;
  }

  enableMonitorFocusButton() {
    this._monitorFocusButton.disabled = false;
  }

  disableMonitorFocusButton() {
    this._monitorFocusButton.disabled = true;
  }

  enableKeyboardFocusButton() {
    this._keyboardFocusButton.disabled = false;
  }

  disableKeyboardFocusButton() {
    this._keyboardFocusButton.disabled = true;
  }

  enableStartCameraPositionButton() {
    this._startCameraPositionButton.disabled = false;
  }

  disableStartCameraPositionButton() {
    this._startCameraPositionButton.disabled = true;
  }

  updateHighlightActiveObjectsButton() {
    const title = this._isActiveObjectsHighlighted ? '取消高亮' : '高亮可交互物件';
    this._highlightActiveObjectsButton.title = title;
  }

  setActiveObjectsHighlightState(state) {
    this._isActiveObjectsHighlighted = state;
    this.updateHighlightActiveObjectsButton();
  }

  updateIntroButton() {
    const title = INTRO_CONFIG.active ? '停止开场' : '播放开场';
    this._introButton.title = title;
  }

  enableIntroButton() {
    this._introButton.disabled = false;
  }

  disableIntroButton() {
    this._introButton.disabled = true;
  }

  updateIntroTime() {
    this._introTimeController.refresh();
  }

  highlightAllActiveObjects() {
    this.events.post('highlightAllActiveObjects');
  }

  onHighlightAllActiveObjects() {
    this._isActiveObjectsHighlighted = !this._isActiveObjectsHighlighted;
    this.updateHighlightActiveObjectsButton();
  }

  enableInteractWithAllObjectsButton() {
    this._interactWithAllObjectsButton.disabled = false;
  }

  disableInteractWithAllObjectsButton() {
    this._interactWithAllObjectsButton.disabled = true;
  }

  _init() {
    this._initTheatreJsDebug();
    this._initSettingsFolder();
    this._initGeneralDebug();
    this._initSoundsDebug();
    this._initCameraDebug();
    this._initIntroDebug();
    this._initActiveObjectsShowFolder();
    this._initActiveRoomObjectsFolder();
  }

  _initTheatreJsDebug() {
    if (THEATRE_JS_CONFIG.studioEnabled) {
      this._reserveCameraButton = GUIHelper.getGui().addButton({
        title: '切到备用机位',
      }).on('click', () => {
        this.events.post('onSwitchToReserveCamera');
      });
    }
  }

  _initSettingsFolder() {
    this._roomFolder = GUIHelper.getGui().addFolder({
      title: '设置',
      expanded: DEBUG_MENU_START_STATE.Settings,
    });
  }

  _initGeneralDebug() {
    const generalFolder = this._roomFolder.addFolder({
      title: '通用',
      expanded: DEBUG_MENU_START_STATE.General,
    });

    // generalFolder.addInput(DEBUG_CONFIG, 'wireframe', { label: '线框' })
    //   .on('change', (wireframeState) => {
    //     if (wireframeState.value) {
    //       this._scene.overrideMaterial = new THREE.MeshBasicMaterial({
    //         color: 0x000000,
    //         wireframe: true,
    //       });
    //     } else {
    //       this._scene.overrideMaterial = null;
    //     }
    //   });

    generalFolder.addInput(DEBUG_CONFIG, 'fpsMeter', {
      label: '帧率显示',
    }).on('change', () => {
      this.events.post('fpsMeterChanged');
    });

    SCENE_CONFIG.outlinePass.enabled = !SCENE_CONFIG.isMobile;

    generalFolder.addInput(SCENE_CONFIG.outlinePass, 'enabled', {
      label: '描边',
      disabled: SCENE_CONFIG.isMobile,
    });
  }

  _initSoundsDebug() {
    const soundFolder = this._roomFolder.addFolder({
      title: '声音',
      expanded: DEBUG_MENU_START_STATE.Sound,
    });

    this._soundsEnabledController = soundFolder.addInput(SOUNDS_CONFIG, 'enabled', {
      label: '声音',
    }).on('change', () => {
      this.events.post('soundsEnabledChanged');
    });

    this._soundsVolumeController = soundFolder.addInput(SOUNDS_CONFIG, 'volume', {
      label: '音量',
      min: 0,
      max: 1,
      step: 0.1,
      format: (v) => (v * 100).toFixed(0),
    }).on('change', () => {
      this.events.post('volumeChanged');
    });

    soundFolder.addSeparator();

    soundFolder.addInput(SOUNDS_CONFIG, 'debugHelpers', {
      label: '音效辅助',
    }).on('change', () => {
      this.events.post('debugHelpersChanged');
    });
  }

  _initCameraDebug() {
    const cameraFolder = this._roomFolder.addFolder({
      title: '镜头',
      expanded: DEBUG_MENU_START_STATE.Camera,
    });

    this._cameraModeController = cameraFolder.addInput(CAMERA_CONFIG, 'mode', {
      label: '模式',
      disabled: true,
    });
    this._cameraModeController.customDisabled = true;

    this._monitorFocusButton = cameraFolder.addButton({
      title: '聚焦显示器',
    }).on('click', () => {
      this.events.post('onMonitorFocus');
    });

    this._keyboardFocusButton = cameraFolder.addButton({
      title: '聚焦键盘',
    }).on('click', () => {
      this.events.post('onKeyboardFocus');
    });

    this._exitFocusModeButton = cameraFolder.addButton({
      title: '退出聚焦',
      disabled: true,
    }).on('click', () => {
      this.events.post('onExitFocusMode');
    });

    cameraFolder.addSeparator();

    this._startCameraPositionButton = cameraFolder.addButton({
      title: '回到初始视角',
    }).on('click', () => {
      this.events.post('onRoomFocus');
    });
  }

  _initIntroDebug() {
    const introFolder = this._roomFolder.addFolder({
      title: '开场',
      expanded: DEBUG_MENU_START_STATE.Intro,
    });

    this._introTimeController = introFolder.addInput(THEATRE_JS_CONFIG, 'sequencePosition', {
      label: '进度',
      min: 0,
      max: 30,
      disabled: true,
    });
    this._introTimeController.customDisabled = true;

    this._introButton = introFolder.addButton({
      title: '播放开场',
    }).on('click', () => {
      this.events.post('onShowIntro');
    });

    introFolder.addSeparator();

    introFolder.addInput(THEATRE_JS_CONFIG, 'rate', {
      label: '速度',
      min: 0.3,
      max: 3,
    });
  }

  _initActiveObjectsShowFolder() {
    // const activeObjectsInteractionFolder = this._roomFolder.addFolder({
    //   title: '可交互物件',
    //   expanded: DEBUG_MENU_START_STATE.ActiveObjects,
    // });

    this._highlightActiveObjectsButton = this._roomFolder.addButton({
      title: '高亮可交互物件',
    }).on('click', () => {
      this.highlightAllActiveObjects();
    });

    this._interactWithAllObjectsButton = this._roomFolder.addButton({
      title: '所有物件互动一次',
    }).on('click', () => {
      this.events.post('allObjectsInteraction');
    });
  }

  _initActiveRoomObjectsFolder() {
    const roomObjectsFolder = GUIHelper.getGui().addFolder({
      title: '可交互物件',
      expanded: DEBUG_MENU_START_STATE.ActiveRoomObjects,
    });

    roomObjectsFolder.addInput(ROOM_CONFIG, 'autoOpenActiveDebugFolder', {
      label: '自动展开 ↓',
    });
  }
}
