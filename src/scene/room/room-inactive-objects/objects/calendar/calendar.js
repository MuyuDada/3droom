import * as THREE from "three";
import RoomInactiveObjectAbstract from "../../room-inactive-object-abstract";
import vertexShader from './mix-textures-bitmap-shaders/mix-textures-bitmap-vertex.glsl';
import fragmentShader from './mix-textures-bitmap-shaders/mix-textures-bitmap-fragment.glsl';
import Loader from "../../../../../core/loader";
import { CALENDAR_CONFIG } from "./calendar-config";

export default class Calendar extends RoomInactiveObjectAbstract {
  constructor(roomScene, roomObjectType) {
    super(roomScene, roomObjectType);

    this._bitmap = null;
    this._calendarTexture = null;

    this._init();
  }

  onLightPercentChange(lightPercent) {
    this._mesh.material.uniforms.uMixPercent.value = lightPercent;
  }

  _init() {
    this._initCalendarMaterial();
    this._drawCalendar();
  }

  _initCalendarMaterial() {
    const bitmap = this._bitmap = document.createElement('canvas');
    bitmap.width = CALENDAR_CONFIG.canvasSize.width * CALENDAR_CONFIG.canvasResolution;
    bitmap.height = CALENDAR_CONFIG.canvasSize.height * CALENDAR_CONFIG.canvasResolution;

    const bitmapTexture = this._bitmapTexture = new THREE.Texture(bitmap);
    bitmapTexture.flipY = false;

    const bakedTextureLightOn = Loader.assets['baked-textures/baked-calendar'];
    bakedTextureLightOn.flipY = false;

    const bakedTextureLightOff = Loader.assets['baked-textures/baked-calendar-light-off'];
    bakedTextureLightOff.flipY = false;

    const material = new THREE.ShaderMaterial({
      uniforms:
      {
        uTexture01: { value: bakedTextureLightOff },
        uTexture02: { value: bakedTextureLightOn },
        uBitmapTexture: { value: bitmapTexture },
        uMixPercent: { value: 1 },
      },
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
    });

    this._mesh.material = material;
  }

  _drawCalendar() {
    const date = new Date();
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const weekday = CALENDAR_CONFIG.weekdays[date.getDay()];

    const context = this._bitmap.getContext('2d');
    context.clearRect(0, 0, this._bitmap.width, this._bitmap.height);

    // 画布分辨率可能被调高，字号按比例放大，保证排版不变
    const scale = CALENDAR_CONFIG.canvasResolution / CALENDAR_CONFIG.baseResolution;
    const width = this._bitmap.width;
    const height = this._bitmap.height;

    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = CALENDAR_CONFIG.textColor;
    context.font = `${CALENDAR_CONFIG.fonts.month * scale}px ${CALENDAR_CONFIG.fontFamily}`;
    context.fillText(`${month} 月`, width * 0.5, height * 0.14);

    context.font = `bold ${CALENDAR_CONFIG.fonts.day * scale}px ${CALENDAR_CONFIG.fontFamily}`;
    context.fillText(`${day}`, width * 0.5, height * 0.44);

    context.font = `${CALENDAR_CONFIG.fonts.weekday * scale}px ${CALENDAR_CONFIG.fontFamily}`;
    context.fillText(weekday, width * 0.5, height * 0.68);

    context.beginPath();
    context.lineWidth = 1 * scale;
    context.strokeStyle = CALENDAR_CONFIG.textColor;
    context.moveTo(width * 0.12, height * 0.79);
    context.lineTo(width * 0.88, height * 0.79);
    context.stroke();

    context.font = `${CALENDAR_CONFIG.fonts.year * scale}px ${CALENDAR_CONFIG.fontFamily}`;
    context.fillText(`${year} 年`, width * 0.5, height * 0.885);

    this._bitmapTexture.needsUpdate = true;
  }
}
