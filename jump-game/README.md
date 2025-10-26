# 🎮 跳跃游戏 (Jump Game)

一个使用 HTML5 Canvas 开发的跳跃小游戏，支持手机和电脑！

## 🎯 游戏特色

- 🎨 支持自定义角色、敌人、背景图片
- 🎵 背景音乐和音效系统
- 📱 完美支持移动端触摸操作
- 🏆 本地最高分记录
- 🎮 流畅的游戏体验

## 🕹️ 操作方法

### 电脑端
- **空格键** - 跳跃
- **M 键** - 控制背景音乐

### 手机端
- **点击屏幕** - 跳跃

## 🚀 在线游戏

如果你已经部署到服务器，在这里添加游戏链接：

👉 [点击开始游戏](https://你的网址)

## 📦 本地运行

### 方法一：使用本地服务器（推荐）

1. 安装 Python（如果已安装可跳过）
2. 在游戏目录打开终端
3. 运行以下命令：

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

4. 在浏览器打开：http://localhost:8000

### 方法二：使用 VS Code

1. 安装 VS Code
2. 安装 "Live Server" 插件
3. 右键 `index.html` → "Open with Live Server"

## 🎨 自定义资源

### 替换图片

将你的图片放入 `assets/images/` 文件夹，然后编辑 `js/constants.js`：

```javascript
export const ASSETS = {
  PLAYER_IMAGE: 'assets/images/你的角色.png',
  ENEMY_IMAGE: 'assets/images/你的敌人.png',
  BACKGROUND_IMAGE: 'assets/images/你的背景.png',
  GROUND_IMAGE: 'assets/images/你的地面.png',
  // ...
};
```

### 替换音频

将音频文件放入 `assets/audio/` 文件夹，支持的格式：
- `.mp3` （推荐）
- `.wav`
- `.ogg`

详细说明请查看 `资源替换完全教程.md`

## 🌐 部署到服务器

详细的部署教程请查看 `部署指南.md`，支持以下平台：

- ✅ GitHub Pages（最简单，完全免费）
- ✅ Netlify
- ✅ Vercel
- ✅ 微信小程序

## 📂 项目结构

```
jump-game/
├── index.html              # 游戏入口
├── manifest.json          # PWA 配置
├── README.md              # 项目说明
├── 部署指南.md            # 部署教程
├── 资源替换完全教程.md    # 资源替换教程
├── 背景音乐使用指南.md    # 音乐使用说明
├── css/
│   └── style.css          # 样式文件
├── js/
│   ├── main.js            # 游戏入口
│   ├── game.js            # 游戏主逻辑
│   ├── player.js          # 玩家类
│   ├── enemy.js           # 敌人类
│   ├── constants.js       # 配置文件 ⭐
│   └── utils.js           # 工具函数
└── assets/
    ├── images/            # 图片资源
    │   ├── player.png
    │   ├── enemy.png
    │   ├── background.png
    │   └── ground.png
    └── audio/             # 音频资源
        ├── jump.mp3
        ├── hit.mp3
        └── bgm.mp3
```

## ⚙️ 游戏配置

所有游戏参数都可以在 `js/constants.js` 中修改：

```javascript
// 画布尺寸
export const WIDTH = 1600;
export const HEIGHT = 900;

// 物理参数
export const JUMP_V = -800;      // 跳跃力度
export const GRAVITY = 2400;     // 重力
export const ENEMY_SPEED = 400;  // 敌人速度

// 资源路径
export const ASSETS = {
  PLAYER_IMAGE: 'assets/images/player.png',
  ENEMY_IMAGE: 'assets/images/enemy.png',
  // ...
};
```

## 🐛 常见问题

### Q: 音频无法播放？
A: 现代浏览器需要用户交互后才能播放音频，点击屏幕即可。

### Q: 图片无法加载？
A: 检查文件路径是否正确，确保图片文件存在。

### Q: 游戏画面太小/太大？
A: 游戏会自动适应窗口大小，刷新页面或调整浏览器窗口。

### Q: 如何修改游戏难度？
A: 编辑 `js/constants.js`，调整 `ENEMY_SPEED`（敌人速度）和 `SPAWN_BASE`（生成间隔）。

## 📝 开发说明

### 技术栈
- 原生 JavaScript (ES6+)
- HTML5 Canvas
- CSS3

### 浏览器支持
- Chrome/Edge (推荐)
- Firefox
- Safari
- 移动端浏览器

### 特性
- 模块化代码结构
- 响应式设计
- PWA 支持
- 移动端优化

## 📄 许可证

MIT License - 可自由使用、修改和分发

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系方式

如有问题或建议，请提交 Issue。

---

## 🎉 快速开始

1. **下载项目**
2. **准备资源文件**（放入 assets 文件夹）
3. **修改配置**（编辑 js/constants.js）
4. **本地测试**（使用本地服务器）
5. **部署上线**（上传到 GitHub Pages）

**详细教程：**
- 📖 [资源替换教程](资源替换完全教程.md)
- 📖 [部署指南](部署指南.md)
- 📖 [背景音乐使用说明](背景音乐使用指南.md)

---

祝你玩得开心！🎮✨
