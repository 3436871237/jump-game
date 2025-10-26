import { aabbCollide } from './utils.js';
import { Player } from './player.js';
import { EnemyManager } from './enemy.js';
import { STATE, STORAGE_KEY, WIDTH, HEIGHT, GROUND_Y } from './constants.js';

/**
 * 游戏主类
 */
class Game {
  constructor() {
    this.state = STATE.READY;
    this.player = null;
    this.enemyMgr = null;
    this.score = 0;
    this.highScore = parseInt(localStorage.getItem(STORAGE_KEY)) || 0;
    this.jumpSound = null;
    this.hitSound = null;
    this.bgMusic = null;        // 背景音乐
    this.isMusicPlaying = false; // 音乐播放状态
    this.backgroundImg = null;  // 背景图片
    this.groundImg = null;      // 地面图片
    this.playerImg = null;      // 保存玩家图片
    this.enemyImg = null;       // 保存敌人图片
  }

  /**
   * 初始化游戏
   */
  init() {
    this.player = new Player();
    this.enemyMgr = new EnemyManager();
    this.score = 0;
    this.state = STATE.READY;
    
    // 重新设置图片（游戏重置时需要）
    if (this.playerImg) {
      this.player.setImage(this.playerImg);
    }
    if (this.enemyImg) {
      this.enemyMgr.setImage(this.enemyImg);
    }
  }

  /**
   * 设置音效
   */
  setAudio(jumpSound, hitSound, bgMusic) {
    this.jumpSound = jumpSound;
    this.hitSound = hitSound;
    
    // 设置背景音乐
    if (bgMusic) {
      this.bgMusic = bgMusic;
      this.bgMusic.loop = true;  // 循环播放
      this.bgMusic.volume = 0.3; // 设置音量为30%（避免太吵）
    }
  }

  /**
   * 播放背景音乐
   */
  playBackgroundMusic() {
    if (this.bgMusic && !this.isMusicPlaying) {
      this.bgMusic.play().then(() => {
        this.isMusicPlaying = true;
      }).catch(err => {
        console.log('⚠️ 背景音乐播放失败（浏览器可能阻止自动播放）:', err.message);
      });
    }
  }

  /**
   * 暂停背景音乐
   */
  pauseBackgroundMusic() {
    if (this.bgMusic && this.isMusicPlaying) {
      this.bgMusic.pause();
      this.isMusicPlaying = false;
    }
  }

  /**
   * 切换背景音乐播放状态
   */
  toggleBackgroundMusic() {
    if (this.isMusicPlaying) {
      this.pauseBackgroundMusic();
    } else {
      this.playBackgroundMusic();
    }
  }

  /**
   * 设置图片资源
   */
  setImages(playerImg, enemyImg) {
    // 保存图片引用
    this.playerImg = playerImg;
    this.enemyImg = enemyImg;
    
    // 设置到当前对象
    if (this.player && playerImg) {
      this.player.setImage(playerImg);
    }
    if (this.enemyMgr && enemyImg) {
      this.enemyMgr.setImage(enemyImg);
    }
  }

  /**
   * 设置背景和地面图片
   */
  setBackgroundImages(backgroundImg, groundImg) {
    this.backgroundImg = backgroundImg;
    this.groundImg = groundImg;
  }

  /**
   * 增加分数
   */
  addScore() {
    this.score++;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem(STORAGE_KEY, this.highScore.toString());
    }
  }

  /**
   * 玩家跳跃
   */
  jump() {
    if (this.player && this.state === STATE.PLAYING) {
      this.player.jump();
      this.playSound(this.jumpSound);
    }
  }

  /**
   * 播放音效
   */
  playSound(sound) {
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch(() => {});
    }
  }

  /**
   * 更新游戏状态
   */
  update(dt) {
    if (this.state === STATE.PLAYING) {
      this.player.update(dt);
      this.enemyMgr.update(dt);

      // 碰撞检测
      const playerBounds = this.player.bounds();
      for (const enemy of this.enemyMgr.enemies) {
        // 检测碰撞
        if (aabbCollide(playerBounds, enemy.bounds())) {
          this.state = STATE.GAMEOVER;
          this.playSound(this.hitSound);
          // 游戏结束时暂停背景音乐
          this.pauseBackgroundMusic();
          break;
        }

        // 检测是否跳过敌人（计分）
        if (!enemy.scored && enemy.x + enemy.w < this.player.x) {
          enemy.scored = true;
          this.addScore();
        }
      }
    }
  }

  /**
   * 渲染游戏画面
   */
  render(ctx) {
    // 绘制天空背景
    if (this.backgroundImg) {
      // 如果有背景图片，绘制背景图片
      ctx.drawImage(this.backgroundImg, 0, 0, WIDTH, HEIGHT);
    } else {
      // 否则使用渐变色背景
      const gradient = ctx.createLinearGradient(0, 0, 0, HEIGHT);
      gradient.addColorStop(0, '#87CEEB');
      gradient.addColorStop(1, '#E0F6FF');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
    }

    // 绘制地面
    const groundHeight = HEIGHT - GROUND_Y;
    if (this.groundImg) {
      // 如果有地面图片，平铺绘制地面图片
      const pattern = ctx.createPattern(this.groundImg, 'repeat');
      ctx.fillStyle = pattern;
      ctx.fillRect(0, GROUND_Y, WIDTH, groundHeight);
    } else {
      // 否则使用纯色地面
      ctx.fillStyle = '#8B7355';
      ctx.fillRect(0, GROUND_Y, WIDTH, groundHeight);
      
      // 绘制地面装饰线
      ctx.fillStyle = '#654321';
      ctx.fillRect(0, GROUND_Y, WIDTH, 5);
    }

    // 绘制游戏实体
    if (this.player) this.player.render(ctx);
    if (this.enemyMgr) this.enemyMgr.render(ctx);

    // 绘制UI
    this.renderUI(ctx);
  }

  /**
   * 渲染UI界面
   */
  renderUI(ctx) {
    // 绘制分数
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 48px Arial';
    ctx.fillText(`分数: ${this.score}`, 30, 70);
    ctx.fillText(`最高: ${this.highScore}`, 30, 130);
    
    ctx.restore();

    // 绘制音乐状态指示器
    if (this.bgMusic) {
      ctx.save();
      ctx.font = 'bold 32px Arial';
      ctx.textAlign = 'right';
      const musicIcon = this.isMusicPlaying ? '🔊' : '🔇';
      const musicText = `${musicIcon} (M)`;
      
      // 添加阴影
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
      
      ctx.fillStyle = this.isMusicPlaying ? '#fff' : '#999';
      ctx.fillText(musicText, WIDTH - 30, 70);
      ctx.restore();
    }

    // 绘制状态提示
    if (this.state === STATE.READY) {
      this.drawCenteredText(ctx, '点击屏幕开始游戏', WIDTH / 2, HEIGHT / 2, '64px');
      this.drawCenteredText(ctx, '点击跳跃，躲避障碍物！', WIDTH / 2, HEIGHT / 2 + 80, '32px');
      if (this.bgMusic) {
        this.drawCenteredText(ctx, '按 M 键控制音乐 🎵', WIDTH / 2, HEIGHT / 2 + 130, '28px', '#ffdd57');
      }
    } else if (this.state === STATE.GAMEOVER) {
      this.drawCenteredText(ctx, '游戏结束！', WIDTH / 2, HEIGHT / 2 - 50, '72px', '#ff4444');
      this.drawCenteredText(ctx, `得分: ${this.score}`, WIDTH / 2, HEIGHT / 2 + 40, '48px');
      this.drawCenteredText(ctx, '点击重新开始', WIDTH / 2, HEIGHT / 2 + 100, '36px');
    }
  }

  /**
   * 绘制居中文本
   */
  drawCenteredText(ctx, text, x, y, fontSize = '48px', color = '#fff') {
    ctx.save();
    ctx.font = `bold ${fontSize} Arial`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // 文字阴影
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 3;
    
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  /**
   * 处理点击事件
   */
  handleClick() {
    if (this.state === STATE.READY) {
      this.state = STATE.PLAYING;
      // 开始游戏时播放背景音乐
      this.playBackgroundMusic();
    } else if (this.state === STATE.PLAYING) {
      this.jump();
    } else if (this.state === STATE.GAMEOVER) {
      this.init();
      // 重新开始游戏时，音乐不自动播放（等待用户点击开始）
    }
  }

  /**
   * 获取当前状态
   */
  getState() {
    return this.state;
  }
}

// 导出游戏实例
export const game = new Game();

