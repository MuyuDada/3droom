/**
 * 在线音乐接口配置（与博客 musicConfig.ts 保持一致）
 * 想换歌单只改这里：server 支持 netease / tencent / kugou，type 支持 playlist / song / album
 */
const METING_CONFIG = {
  apis: [
    'https://api.qijieya.cn/meting/?server=:server&type=:type&id=:id',
    'https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id',
  ],
  server: 'netease',
  type: 'playlist',
  id: '3778678',
  // 从歌单第几首开始（之后按 3 首一屏滑动，整张歌单都能听到）
  startIndex: 0,
};

export default METING_CONFIG;
