import { ENEMY_W, ENEMY_H, ENEMY_SPEED, SPAWN_BASE, SPAWN_RAND, FIRST_DELAY, WIDTH, GROUND_Y } from './constants.js';

/**
 * 敌人类
 */
class Enemy {
  constructor(x, img = null) {
    this.x = x;
    this.y = GROUND_Y - ENEMY_H;
    this.w = ENEMY_W;
    this.h = ENEMY_H;
    this.scored = false; // 是否已经计分
    this.img = img;
  }

  /**
   * 更新敌人位置
   */
  update(dt) {
    this.x -= ENEMY_SPEED * dt;
  }

  /**
   * 获取碰撞边界
   */
  bounds() {
    return {
      x: this.x,
      y: this.y,
      w: this.w,
      h: this.h
    };
  }

  /**
   * 渲染敌人
   */
  render(ctx) {
    if (this.img) {
      ctx.drawImage(this.img, this.x, this.y, ENEMY_W, ENEMY_H);
    } else {
      // Fallback: 绘制蓝色方块
      ctx.fillStyle = '#4444ff';
      ctx.fillRect(this.x, this.y, ENEMY_W, ENEMY_H);
      
      // 添加简单的眼睛
      ctx.fillStyle = '#fff';
      ctx.fillRect(this.x + 10, this.y + 12, 8, 8);
      ctx.fillRect(this.x + 32, this.y + 12, 8, 8);
      ctx.fillStyle = '#f00';
      ctx.fillRect(this.x + 12, this.y + 14, 4, 4);
      ctx.fillRect(this.x + 34, this.y + 14, 4, 4);
    }
  }
}

/**
 * 敌人管理器
 */
export class EnemyManager {
  constructor() {
    this.enemies = [];
    this.timer = FIRST_DELAY;
    this.img = null;
  }

  /**
   * 设置敌人图片
   */
  setImage(img) {
    this.img = img;
  }

  /**
   * 重置敌人管理器
   */
  reset() {
    this.enemies = [];
    this.timer = FIRST_DELAY;
  }

  /**
   * 更新所有敌人
   */
  update(dt) {
    // 生成新敌人的计时器
    this.timer -= dt;
    if (this.timer <= 0) {
      // 创建新敌人，传入图片
      this.enemies.push(new Enemy(WIDTH, this.img));
      // 随机设置下一个敌人的生成时间
      this.timer = SPAWN_BASE + (Math.random() - 0.5) * 2 * SPAWN_RAND;
    }

    // 更新所有敌人位置
    for (const enemy of this.enemies) {
      enemy.update(dt);
    }

    // 移除已经移出屏幕的敌人
    this.enemies = this.enemies.filter(enemy => enemy.x + enemy.w > 0);
  }

  /**
   * 渲染所有敌人
   */
  render(ctx) {
    for (const enemy of this.enemies) {
      enemy.render(ctx);
    }
  }
}

