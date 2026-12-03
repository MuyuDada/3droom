import RoomObjectDebugAbstract from "../room-object-debug.abstract";
import { KEYS_BACKLIGHT_CONFIG } from "./keys-backlight/data/keys-backlight-config";
import { KEYBOARD_CONFIG } from "./data/keyboard-config";
import { KEYS_BACKLIGHT_TYPE } from "./keys-backlight/data/keys-backlight-data";

export default class KeyboardDebugMenu extends RoomObjectDebugAbstract {
  constructor(roomObjectType) {
    super(roomObjectType);

    this._currentTypeController = null;

    this._init();
    this._checkToDisableFolder();
  }

  updateBacklightType() {
    this._currentTypeController.refresh();
  }

  _init() {
    this._debugFolder.addInput(KEYBOARD_CONFIG, 'realKeyboardEnabled', {
      label: '键盘互动',
    }).on('change', () => this.events.post('onChangeRealKeyboardEnabled'));

    this._debugFolder.addSeparator();

    this._debugFolder.addInput(KEYBOARD_CONFIG.keys, 'highlightColor', {
      label: '悬停颜色',
      view: 'color',
    });

    this._debugFolder.addSeparator();

    this._currentTypeController = this._debugFolder.addInput(KEYS_BACKLIGHT_CONFIG, 'currentType', {
      label: '当前灯效',
      disabled: true,
    });
    this._currentTypeController.customDisabled = true;

    this._debugFolder.addButton({
      title: '切换灯效',
    }).on('click', () => this.events.post('onChangeBacklightType'));

    this._debugFolder.addSeparator();

    let selectedBacklightType = KEYS_BACKLIGHT_TYPE.FromLeftToRight;

    this._debugFolder.addBlade({
      view: 'list',
      label: '类型',
      options: [
        { text: 'From left to right', value: KEYS_BACKLIGHT_TYPE.FromLeftToRight },
        { text: 'From top to bottom', value: KEYS_BACKLIGHT_TYPE.FromTopToBottom },
        { text: 'From center to sides', value: KEYS_BACKLIGHT_TYPE.FromCenterToSides },
        { text: 'Same color', value: KEYS_BACKLIGHT_TYPE.SameColor },
        { text: 'Random colors', value: KEYS_BACKLIGHT_TYPE.RandomColors },
        { text: 'From first key to last key', value: KEYS_BACKLIGHT_TYPE.FromFirstToLastKey },
        { text: 'Pressed key', value: KEYS_BACKLIGHT_TYPE.PressKey },
        { text: 'From pressed key to sides', value: KEYS_BACKLIGHT_TYPE.PressKeyToSides },
        { text: 'From pressed key to sides single row', value: KEYS_BACKLIGHT_TYPE.PressKeyToSidesRow },
      ],
      value: KEYS_BACKLIGHT_TYPE.FromLeftToRight,
    }).on('change', (backlightType) => {
      selectedBacklightType = backlightType.value;
    });

    this._debugFolder.addButton({
      title: '应用选中灯效',
    }).on('click', () => this.events.post('onSetBacklightType', selectedBacklightType));
  }
}
