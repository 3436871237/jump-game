/**
 * 游戏工具函数集合
 */

/**
 * AABB (Axis-Aligned Bounding Box) 碰撞检测
 * @param {Object} r1 - 矩形1 {x, y, w, h}
 * @param {Object} r2 - 矩形2 {x, y, w, h}
 * @returns {boolean} 是否发生碰撞
 */
export function aabbCollide(r1, r2) {
  return r1.x < r2.x + r2.w &&
         r1.x + r1.w > r2.x &&
         r1.y < r2.y + r2.h &&
         r1.y + r1.h > r2.y;
}

/**
 * 图片加载器：失败返回 null，游戏会自动使用矩形代替
 * @param {string} src - 图片路径
 * @returns {Promise<HTMLImageElement|null>}
 */
export function loadImage(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.src = src;
    img.onload = () => resolve(img);
    img.onerror = () => {
      console.warn(`图片加载失败: ${src}，将使用默认图形`);
      resolve(null);
    };
  });
}

/**
 * 音频加载器：失败返回 null
 * @param {string} src - 音频路径
 * @returns {Promise<HTMLAudioElement|null>}
 */
export function loadAudio(src) {
  return new Promise(resolve => {
    const audio = new Audio();
    audio.src = src;
    audio.oncanplaythrough = () => resolve(audio);
    audio.onerror = () => {
      console.warn(`音频加载失败: ${src}`);
      resolve(null);
    };
  });
}

/**
 * 计算画布缩放比例，保持 16:9 宽高比
 * @returns {number} 缩放比例
 */
export function getScale() {
  const scaleX = window.innerWidth / 1600;
  const scaleY = window.innerHeight / 900;
  return Math.min(scaleX, scaleY, 1);
}

/**
 * 播放音效（如果存在）
 * @param {HTMLAudioElement|null} audio - 音频对象
 */
export function playSound(audio) {
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }
}

