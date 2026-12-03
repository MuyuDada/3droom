const CALENDAR_CONFIG = {
  canvasSize: {
    width: 400,
    height: 660,
  },
  // 贴图分辨率倍率：0.2 -> 80x132。调高后文字更清晰，字号按 baseResolution 等比换算
  canvasResolution: 0.5,
  baseResolution: 0.2,
  textColor: '#000000',
  fontFamily: '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", Arial, sans-serif',
  // 字号以 baseResolution 为基准
  fonts: {
    month: 12,
    day: 50,
    weekday: 8,
    year: 11,
  },
  weekdays: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
}

export { CALENDAR_CONFIG };
