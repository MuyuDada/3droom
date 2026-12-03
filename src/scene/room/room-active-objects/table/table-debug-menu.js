import RoomObjectDebugAbstract from "../room-object-debug.abstract";
import TABLE_CONFIG from "./data/table-config";
import { TABLE_STATE } from "./data/table-data";

export default class TableDebugMenu extends RoomObjectDebugAbstract {
  constructor(roomObjectType) {
    super(roomObjectType);

    this._currentTableState = { value: TABLE_STATE.SittingMode };

    this._stateController = null;

    this._init();
    this._checkToDisableFolder();
  }

  updateTableState(tableState) {
    this._currentTableState.value = tableState;
    this._stateController.refresh();
  }

  _init() {
    this._stateController = this._debugFolder.addInput(this._currentTableState, 'value', {
      label: '状态',
      disabled: true,
    });
    this._stateController.customDisabled = true;

    this._debugFolder.addButton({
      title: '切换状态',
    }).on('click', () => {
      this.events.post('changeState');
    });

    this._debugFolder.addSeparator();

    this._debugFolder.addInput(TABLE_CONFIG, 'handleRotationSpeed', {
      label: '旋转速度',
      min: 1,
      max: 50,
    });

    this._debugFolder.addInput(TABLE_CONFIG, 'handleMaxRotations', {
      label: '旋转圈数',
      min: 1,
      max: 20,
      step: 1,
    });

    this._debugFolder.addInput(TABLE_CONFIG, 'handle360RotationDeltaY', {
      label: '抬升',
      min: 0.01,
      max: 0.5,
    });
  }
}
