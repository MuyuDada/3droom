/**
 * 个人资料集中配置
 *
 * 站内所有出现姓名、头衔、社交链接、简历 PDF 的地方都读这里，
 * 想换成自己的信息只需要改这一个文件，不用再去翻各个对象目录。
 */
const BLOG = 'https://muyudada.dpdns.org';

const PROFILE = {
  // 名字
  name: 'MuyuDada',
  nameZh: '牧屿',
  // 开场动画里的名字
  nameIntro: '牧屿',
  // 开场动画里的头衔
  occupation: '前端开发者',
  // 签名
  bio: '永远相信美好的事情即将发生',

  // 链接
  blog: `${BLOG}/`,
  blogArchive: `${BLOG}/archive/`,
  blogProjects: `${BLOG}/projects/`,
  blogGallery: `${BLOG}/gallery/`,
  blogAbout: `${BLOG}/about/`,
  github: 'https://github.com/MuyuDada',
  gitee: 'https://gitee.com/muyudada',
  bilibili: 'https://space.bilibili.com/349764263',
  email: 'muyu_dada@qq.com',
  emailHref: 'mailto:muyu_dada@qq.com',

  // 桌面上那张纸显示的内容（放在 public/pdf 下，用浏览器另存为 PDF 生成）
  cv: '/pdf/muyudada-about.pdf',

  // 显示器屏幕上的项目入口
  projects: {
    blog: 'https://muyudada.dpdns.org/',
    firefly: 'https://github.com/MuyuDada/firefly-yuan',
    vgnKeyboardBattery: 'https://github.com/MuyuDada/VGNKeyboardBattery',
    smartNotes: 'https://github.com/MuyuDada/Smart-notes',
    widget: 'https://github.com/MuyuDada/widget',
  },
};

export default PROFILE;
