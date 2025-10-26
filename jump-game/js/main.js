import { game } from './game.js';
import { getScale, loadImage, loadAudio } from './utils.js';
import { WIDTH, HEIGHT, ASSETS } from './constants.js';

/**
 * 游戏主入口
 */
class GameApp {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.canvas.width = WIDTH;
    this.canvas.height = HEIGHT;
    this.lastTime = 0;
    this.running = false;
  }

  /**
   * 初始化游戏
   */
  async init() {
    console.log('🎮 游戏初始化中...');
    
    // 初始化游戏对象（先创建对象）
    game.init();
    
    // 加载资源（再设置图片）
    await this.loadAssets();
    
    // 设置输入处理
    this.setupInput();
    
    // 设置窗口缩放
    this.setupResize();
    
    console.log('✅ 游戏准备完成！');
    
    // 启动游戏循环
    this.start();
  }

  /**
   * 加载游戏资源
   */
  async loadAssets() {
    console.log('📦 加载资源中...');
    console.log('📝 资源配置文件: js/constants.js');
    
    // 从配置文件加载资源路径
    const [playerImg, enemyImg, backgroundImg, groundImg, jumpSound, hitSound, bgMusic] = await Promise.all([
      ASSETS.PLAYER_IMAGE ? loadImage(ASSETS.PLAYER_IMAGE) : Promise.resolve(null),
      ASSETS.ENEMY_IMAGE ? loadImage(ASSETS.ENEMY_IMAGE) : Promise.resolve(null),
      ASSETS.BACKGROUND_IMAGE ? loadImage(ASSETS.BACKGROUND_IMAGE) : Promise.resolve(null),
      ASSETS.GROUND_IMAGE ? loadImage(ASSETS.GROUND_IMAGE) : Promise.resolve(null),
      ASSETS.JUMP_SOUND ? loadAudio(ASSETS.JUMP_SOUND) : Promise.resolve(null),
      ASSETS.HIT_SOUND ? loadAudio(ASSETS.HIT_SOUND) : Promise.resolve(null),
      ASSETS.BACKGROUND_MUSIC ? loadAudio(ASSETS.BACKGROUND_MUSIC) : Promise.resolve(null)
    ]);

    game.setImages(playerImg, enemyImg);
    game.setBackgroundImages(backgroundImg, groundImg);
    game.setAudio(jumpSound, hitSound, bgMusic);
    
    console.log('✅ 资源加载完成');
    if (playerImg) console.log('  ✓ 玩家图片已加载');
    if (enemyImg) console.log('  ✓ 敌人图片已加载');
    if (backgroundImg) console.log('  ✓ 背景图片已加载');
    if (groundImg) console.log('  ✓ 地面图片已加载');
    if (jumpSound) console.log('  ✓ 跳跃音效已加载');
    if (hitSound) console.log('  ✓ 碰撞音效已加载');
    if (bgMusic) console.log('  ✓ 背景音乐已加载');
    console.log('💡 可在 js/constants.js 中修改资源路径');
  }

  /**
   * 设置输入事件
   */
  setupInput() {
    // 鼠标点击
    this.canvas.addEventListener('click', () => {
      game.handleClick();
    });

    // 键盘空格键
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        game.handleClick();
      } else if (e.code === 'KeyM') {
        // M键切换背景音乐
        e.preventDefault();
        game.toggleBackgroundMusic();
      }
    });

    // 触摸事件（移动端支持）
    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      game.handleClick();
    }, { passive: false });
  }

  /**
   * 设置窗口缩放自适应
   */
  setupResize() {
    const resize = () => {
      const scale = getScale();
      this.canvas.style.width = `${WIDTH * scale}px`;
      this.canvas.style.height = `${HEIGHT * scale}px`;
    };
    
    window.addEventListener('resize', resize);
    resize();
  }

  /**
   * 游戏主循环
   */
  loop(timestamp) {
    if (!this.running) return;

    // 计算时间增量（秒）
    const deltaTime = Math.min((timestamp - this.lastTime) / 1000, 0.033);
    this.lastTime = timestamp;

    // 更新游戏状态
    game.update(deltaTime);

    // 渲染游戏画面
    game.render(this.ctx);

    // 继续循环
    requestAnimationFrame((ts) => this.loop(ts));
  }

  /**
   * 启动游戏
   */
  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    requestAnimationFrame((ts) => this.loop(ts));
  }

  /**
   * 停止游戏
   */
  stop() {
    this.running = false;
  }
}

// 创建并启动游戏
const app = new GameApp();
app.init().catch(err => {
  console.error('❌ 游戏初始化失败:', err);
});

// 导出用于调试
window.game = game;
window.app = app;

