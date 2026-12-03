import RoomObjectDebugAbstract from "../room-object-debug.abstract";
import { CHAIR_CONFIG } from "./data/chair-config";

export default class ChairDebugMenu extends RoomObjectDebugAbstract {
  constructor(roomObjectType) {
    super(roomObjectType);

    this._seatSpeedController = null;
    this._seatRotationDirectionController = null;
    this._chairStateController = null;
    this._chairMovementStateController = null;

    this._movementState = { value: CHAIR_CONFIG.chairMoving.movementState };

    this._init();
    this._checkToDisableFolder();
  }

  updateSeatSpeed() {
    this._seatSpeedController.refresh();
  }

  updateSeatRotationDirection() {
    this._seatRotationDirectionController.refresh();
  }

  updateChairState() {
    this._chairStateController.refresh();
  }

  updateChairMovementState() {
    if (this._movementState.value !== CHAIR_CONFIG.chairMoving.movementState) {
      this._movementState.value = CHAIR_CONFIG.chairMoving.movementState;
      this._chairMovementStateController.refresh();
    }
  }

  _init() {
    this._seatSpeedController = this._debugFolder.addInput(CHAIR_CONFIG.seatRotation, 'speed', {
      label: '旋转速度',
      min: 0,
      max: 100,
      disabled: true,
    });
    this._seatSpeedController.customDisabled = true;

    this._seatRotationDirectionController = this._debugFolder.addInput(CHAIR_CONFIG.seatRotation, 'direction', {
      label: '旋转方向',
      disabled: true,
    });
    this._seatRotationDirectionController.customDisabled = true;

    this._debugFolder.addButton({
      title: '旋转座垫',
    }).on('click', () => this.events.post('rotate'));

    this._debugFolder.addSeparator();

    this._debugFolder.addInput(CHAIR_CONFIG.seatRotation, 'showSeatHelper', {
      label: '辅助显示',
    }).on('change', () => this.events.post('onShowSeatHelper'));

    this._debugFolder.addInput(CHAIR_CONFIG.seatRotation, 'impulse', {
      label: '冲量',
      min: 2,
      max: 30,
    });

    this._debugFolder.addInput(CHAIR_CONFIG.seatRotation, 'maxSpeed', {
      label: '最大速度',
      min: 5,
      max: 100,
    });

    this._debugFolder.addInput(CHAIR_CONFIG.seatRotation, 'speedDecrease', {
      label: '渐隐',
      min: 0,
      max: 10,
    });

    this._debugFolder.addSeparator();

    this._chairMovementStateController = this._debugFolder.addInput(this._movementState, 'value', {
      label: '状态',
      disabled: true,
    });
    this._chairMovementStateController.customDisabled = true;

    this._debugFolder.addButton({
      title: '回到初始位置',
    }).on('click', () => this.events.post('moveChairToStartPosition'));

    this._debugFolder.addSeparator();

    this._debugFolder.addInput(CHAIR_CONFIG.chairMoving, 'showMovingArea', {
      label: '辅助显示',
    }).on('change', () => this.events.post('onShowMovingArea'));

    this._debugFolder.addInput(CHAIR_CONFIG.chairMoving, 'lerpSpeed', {
      label: '位置插值系数',
      min: 0.01,
      max: 1,
    });

    this._debugFolder.addInput(CHAIR_CONFIG.chairMoving, 'bouncingCoefficient', {
      label: '回弹系数',
      min: 1,
      max: 2,
    });
  }
}
