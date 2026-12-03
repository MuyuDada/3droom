import RoomObjectDebugAbstract from "../room-object-debug.abstract";
import { SOUND_PARTICLES_CONFIG, SPEAKERS_CONFIG } from "./data/speakers-config";
import { SPEAKERS_POWER_STATUS } from "./data/speakers-data";

export default class SpeakersDebugMenu extends RoomObjectDebugAbstract {
  constructor(roomObjectType) {
    super(roomObjectType);

    this._powerButton = null;
    this._powerStatusController = null;

    this._powerStatus = { value: SPEAKERS_POWER_STATUS.On };

    this._init();
    this._checkToDisableFolder();
  }

  updatePowerStatus(powerStatus) {
    this._powerStatus.value = powerStatus;
    this._powerButton.title = this._powerStatus.value === SPEAKERS_POWER_STATUS.On ? '关闭' : 'Turn on';
    this._powerStatusController.refresh();
  }

  _init() {
    this._initSpeakersDebug();
    this._initParticlesDebug();
  }

  _initSpeakersDebug() {
    this._powerStatusController = this._debugFolder.addInput(this._powerStatus, 'value', {
      label: '电源',
      disabled: true,
    });
    this._powerStatusController.customDisabled = true;

    this._powerButton = this._debugFolder.addButton({
      title: '打开',
    }).on('click', () => this.events.post('switch'));

    this.updatePowerStatus(this._powerStatus.value);

    this._debugFolder.addSeparator();

    this._debugFolder.addInput(SPEAKERS_CONFIG, 'volume', {
      label: '音量',
      min: 0,
      max: 1,
    }).on('change', () => this.events.post('onVolumeChanged'));

    this._debugFolder.addSeparator();
  }

  _initParticlesDebug() {
    this._debugFolder.addInput(SOUND_PARTICLES_CONFIG, 'size', {
      label: '粒子大小',
      min: 1,
      max: 200,
    }).on('change', () => this.events.post('onParticlesSizeChanged'));

    this._debugFolder.addInput(SOUND_PARTICLES_CONFIG, 'amplitudeCoefficient', {
      label: '振幅',
      min: 0.1,
      max: 30,
    });

    this._debugFolder.addSeparator();

    this._debugFolder.addInput(SOUND_PARTICLES_CONFIG.circles, 'circlesCount', {
      label: '圆环',
      min: 1,
      max: 32,
      step: 1,
    });

    this._debugFolder.addInput(SOUND_PARTICLES_CONFIG.circles, 'startParticlesCount', {
      label: '首圈',
      min: 1,
      max: 30,
      step: 1,
    });

    this._debugFolder.addInput(SOUND_PARTICLES_CONFIG.circles, 'particlesIncrement', {
      label: '粒子增量',
      min: 1,
      max: 20,
      step: 1,
    });

    this._debugFolder.addInput(SOUND_PARTICLES_CONFIG.circles, 'startRadius', {
      label: '起始半径',
      min: 0.01,
      max: 1,
    });

    this._debugFolder.addInput(SOUND_PARTICLES_CONFIG.circles, 'radiusIncrement', {
      label: '半径增量',
      min: 0.01,
      max: 0.5,
    });

    this._debugFolder.addButton({
      title: '重建粒子',
    }).on('click', () => this.events.post('onRecreateParticles'));
  }
}
