# 牧屿的 3D 小屋 · My Interactive Workspace

<p align="center">
  <img src="https://github.com/Snokke/my-interactive-workspace/assets/36459180/3ef10ed6-2d94-4834-8ca4-d81df48f5fc1" />
</p>

**Live: 待部署（原项目：[andriibabintsev.com](https://www.andriibabintsev.com/)）**

这是一个可以随手翻动的 3D 小屋：拖椅子、开窗、开空调、翻书、放音乐，还能玩一局「Transfer it」。项目 fork 自 [Snokke/my-interactive-workspace](https://github.com/Snokke/my-interactive-workspace)，个人信息已按本站内容替换，见下方「自定义」一节。

## Interactive objects

<p align="center">
  <img src="https://github.com/Snokke/my-interactive-workspace/assets/36459180/c99ea9c2-b08c-4dd5-85fe-73697d675965" />
</p>

There are 14 active objects in this project. To highlight all the active objects, you can use the «Highlight active objects» button located in the control panel.
For each object I tried to add some interesting interactions. Here are a few examples:

- The window can be opened in two ways: standard and ventilation
- The keyboard has 9 different highlight types. Each key can be pressed, including the keys on a real keyboard. Some keys have specific functionalities. For instance, pressing F8 will «play/pause» the song, F10 will «mute», and F12 will «increase the volume»
- The speed and size of particles from the air conditioner are dependent on the temperature set on the air conditioner remote
- Inside the locker, you can find a photo of my real workspace

Furthermore, there is a control panel located in the top right corner. It provides options for general settings such as displaying the FPS meter, adjusting the volume, playing an intro, and more. Additionally, each active object has its own folder in control panel for specific settings.

## Game «Transfer it»

<p align="center">
  <img src="https://github.com/Snokke/my-interactive-workspace/assets/36459180/d28e6ef6-bb01-4cde-8cc8-1f647ef59c0a" />
</p>

Additionally, there is a small and enjoyable game included in the project. The goal of the game is to correctly place furniture in their designated locations. Some levels feature a robot vacuum cleaner that you must avoid damaging. The controls are quite simple: either click on the screen or press the Spacebar or Enter key. Challenge yourself to complete all 10 levels!

## Some technical details and links
- 3D engine: [Three.js](https://threejs.org/)
- 2D engine: [Blacksmith 2D](https://blacksmith2d.io/)
- Physics for the «Transfer it» game: [Cannon-es](https://pmndrs.github.io/cannon-es/)
- Intro camera movement: [Theatre.js](https://www.theatrejs.com/)
- Reading pdf: [PDF.js](https://mozilla.github.io/pdf.js/)
- Control panel: [Tweakpane](https://cocopon.github.io/tweakpane/)
- All models (except the «Transfer it» game) are done with [Blender](https://www.blender.org/)
- Inspired by [«My room in 3D» by Bruno Simon](https://my-room-in-3d.vercel.app/)

## Setup
Download [Node.js](https://nodejs.org/en/download). Run this followed commands:

```
# Install dependencies
npm install

# Run the local server at localhost:5173
npm start

# Build for production in the dist/ directory
npm run build
```

## 自定义（本站改动）

这个仓库 fork 自 [Snokke/my-interactive-workspace](https://github.com/Snokke/my-interactive-workspace)，
已按 [muyudada.dpdns.org](https://muyudada.dpdns.org/) 的内容替换了个人信息。

**改个人信息只需要动一个文件：`src/core/configs/profile-config.js`**

| 字段 | 作用 |
| --- | --- |
| `name` / `nameZh` | 名字 |
| `nameIntro` / `occupation` | 开场动画里的名字和头衔 |
| `blog` / `github` / `gitee` / `bilibili` / `email` | 各处链接 |
| `cv` | 桌面上那张纸（PDF 放在 `public/pdf/`） |
| `projects.*` | 显示器屏幕上的项目入口 |

笔记本屏幕是一个**能联网播放的音乐播放器**：启动时从博客同款 Meting 接口拉歌单
（`src/core/music/meting-config.js` 里可换歌单/平台），把前 3 首解码进 Web Audio，
点歌单里的三行即可播放，屏幕上的封面、歌名、歌手、进度条都是运行时用 canvas 画的。
接口或解码失败时会自动退回 `public/audio/music/` 里的本地 mp3，不会白屏。

两块屏幕的内容都已按 [muyudada.dpdns.org](https://muyudada.dpdns.org/) 重做：
显示器是博客横幅壁纸 + 六个博客页面缩略图（视频 / 小游戏 / 文章 / 项目 / 相册 / 关于），
笔记本是博客风格的音乐播放器。贴图尺寸必须保持不变（显示器 922x518、图标 128x128、
笔记本 518x324、列表行 300x47），这些面片的大小是写死在模型里的。

配套的静态资源需要自己替换（这些是烘焙进贴图或素材里的，改代码改不掉）：

- `public/pdf/muyudada-about.pdf` —— 桌面纸张的内容
- `public/favicon/favicon-muyu.webp` —— 站点图标
- `public/video/games_showreel.mp4` —— 显示器里的 showreel 视频
- `public/audio/music/*` —— 笔记本里的三首歌
- `public/textures/baked-textures/` —— 储物柜里的“工作台照片”等烘焙贴图

