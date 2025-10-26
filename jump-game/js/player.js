import { JUMP_V, GRAVITY, GROUND_Y, PLAYER_W, PLAYER_H, PLAYER_X } from './constants.js';

/**
 * 玩家类
 */
export class Player {
  constructor() {
    this.x = PLAYER_X;
    this.y = GROUND_Y - PLAYER_H;
    this.vy = 0;          // Y轴速度
    this.onGround = true; // 是否在地面上
    this.img = null;      // 玩家图片
  }

  /**
   * 设置玩家图片
   */
  setImage(img) {
    this.img = img;
  }

  /**
   * 跳跃
   */
  jump() {
    if (this.onGround) {
      this.vy = JUMP_V;
      this.onGround = false;
    }
  }

  /**
   * 更新玩家状态
   * @param {number} dt - 时间增量（秒）
   */
  update(dt) {
    // 应用重力
    this.vy += GRAVITY * dt;
    
    // 更新位置
    this.y += this.vy * dt;
    
    // 地面碰撞检测
    if (this.y >= GROUND_Y - PLAYER_H) {
      this.y = GROUND_Y - PLAYER_H;
      this.vy = 0;
      this.onGround = true;
    }
  }

  /**
   * 获取碰撞边界
   */
  bounds() {
    return {
      x: this.x,
      y: this.y,
      w: PLAYER_W,
      h: PLAYER_H
    };
  }

  /**
   * 渲染玩家
   */
  render(ctx) {
    if (this.img) {
      ctx.drawImage(this.img, this.x, this.y, PLAYER_W, PLAYER_H);
    } else {
      // Fallback: 绘制红色方块
      ctx.fillStyle = '#ff4444';
      ctx.fillRect(this.x, this.y, PLAYER_W, PLAYER_H);
      
      // 添加简单的眼睛
      ctx.fillStyle = '#fff';
      ctx.fillRect(this.x + 15, this.y + 15, 10, 10);
      ctx.fillRect(this.x + 35, this.y + 15, 10, 10);
      ctx.fillStyle = '#000';
      ctx.fillRect(this.x + 18, this.y + 18, 4, 4);
      ctx.fillRect(this.x + 38, this.y + 18, 4, 4);
    }
  }
}

