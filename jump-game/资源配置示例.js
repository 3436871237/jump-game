// ============================================
// 资源配置示例文件
// ============================================
// 这个文件展示了几种常见的资源配置方案
// 复制你喜欢的配置，粘贴到 js/constants.js 中的 ASSETS 部分即可

// ============================================
// 示例 1：默认配置（当前使用的配置）
// ============================================
export const ASSETS_DEFAULT = {
  PLAYER_IMAGE: 'assets/images/player.png',
  ENEMY_IMAGE: 'assets/images/enemy.png',
  BACKGROUND_IMAGE: 'assets/images/background.png',
  GROUND_IMAGE: 'assets/images/ground.png',
  JUMP_SOUND: 'assets/audio/jump.mp3',
  HIT_SOUND: 'assets/audio/hit.mp3'
};

// ============================================
// 示例 2：极简模式（无任何资源，使用彩色方块）
// ============================================
export const ASSETS_MINIMAL = {
  PLAYER_IMAGE: '',
  ENEMY_IMAGE: '',
  BACKGROUND_IMAGE: '',
  GROUND_IMAGE: '',
  JUMP_SOUND: '',
  HIT_SOUND: ''
};

// ============================================
// 示例 3：太空主题
// ============================================
export const ASSETS_SPACE = {
  PLAYER_IMAGE: 'assets/images/spaceship.png',      // 太空飞船
  ENEMY_IMAGE: 'assets/images/asteroid.png',        // 小行星
  BACKGROUND_IMAGE: 'assets/images/stars-bg.jpg',   // 星空背景
  GROUND_IMAGE: 'assets/images/moon-surface.png',   // 月球表面
  JUMP_SOUND: 'assets/audio/rocket-boost.mp3',      // 火箭推进音效
  HIT_SOUND: 'assets/audio/explosion.mp3'           // 爆炸音效
};

// ============================================
// 示例 4：像素风格
// ============================================
export const ASSETS_PIXEL = {
  PLAYER_IMAGE: 'assets/images/pixel-hero.png',
  ENEMY_IMAGE: 'assets/images/pixel-monster.png',
  BACKGROUND_IMAGE: '',                              // 使用默认渐变背景
  GROUND_IMAGE: 'assets/images/brick-pattern.png',   // 砖块地面
  JUMP_SOUND: 'assets/audio/8bit-jump.wav',
  HIT_SOUND: 'assets/audio/8bit-hit.wav'
};

// ============================================
// 示例 5：卡通风格
// ============================================
export const ASSETS_CARTOON = {
  PLAYER_IMAGE: 'assets/images/cute-bunny.png',      // 可爱兔子
  ENEMY_IMAGE: 'assets/images/carrot.png',           // 胡萝卜障碍物
  BACKGROUND_IMAGE: 'assets/images/grass-field.jpg', // 草地背景
  GROUND_IMAGE: 'assets/images/dirt.png',            // 泥土地面
  JUMP_SOUND: 'assets/audio/boing.mp3',              // 弹跳音效
  HIT_SOUND: 'assets/audio/bonk.mp3'                 // 碰撞音效
};

// ============================================
// 示例 6：忍者主题
// ============================================
export const ASSETS_NINJA = {
  PLAYER_IMAGE: 'assets/images/ninja.png',
  ENEMY_IMAGE: 'assets/images/shuriken.png',         // 手里剑
  BACKGROUND_IMAGE: 'assets/images/bamboo-forest.jpg',
  GROUND_IMAGE: 'assets/images/bamboo-floor.png',
  JUMP_SOUND: 'assets/audio/whoosh.wav',
  HIT_SOUND: 'assets/audio/slash.mp3'
};

// ============================================
// 示例 7：海洋主题
// ============================================
export const ASSETS_OCEAN = {
  PLAYER_IMAGE: 'assets/images/fish.png',
  ENEMY_IMAGE: 'assets/images/jellyfish.png',
  BACKGROUND_IMAGE: 'assets/images/underwater.jpg',
  GROUND_IMAGE: 'assets/images/coral.png',
  JUMP_SOUND: 'assets/audio/bubble.mp3',
  HIT_SOUND: 'assets/audio/splash.mp3'
};

// ============================================
// 示例 8：只使用图片，不用音效（静音模式）
// ============================================
export const ASSETS_SILENT = {
  PLAYER_IMAGE: 'assets/images/player.png',
  ENEMY_IMAGE: 'assets/images/enemy.png',
  BACKGROUND_IMAGE: 'assets/images/background.png',
  GROUND_IMAGE: 'assets/images/ground.png',
  JUMP_SOUND: '',                                     // 静音
  HIT_SOUND: ''                                       // 静音
};

// ============================================
// 示例 9：使用网络图片（需要支持跨域）
// ============================================
export const ASSETS_ONLINE = {
  PLAYER_IMAGE: 'https://example.com/images/hero.png',
  ENEMY_IMAGE: 'https://example.com/images/enemy.png',
  BACKGROUND_IMAGE: '',
  GROUND_IMAGE: '',
  JUMP_SOUND: '',
  HIT_SOUND: ''
};

// ============================================
// 示例 10：混搭模式（部分资源使用，部分使用默认）
// ============================================
export const ASSETS_MIX = {
  PLAYER_IMAGE: 'assets/images/my-character.gif',    // 使用 GIF 动图
  ENEMY_IMAGE: '',                                    // 使用默认蓝色方块
  BACKGROUND_IMAGE: 'assets/images/sky.jpg',
  GROUND_IMAGE: '',                                   // 使用默认褐色地面
  JUMP_SOUND: 'assets/audio/jump.mp3',
  HIT_SOUND: ''                                       // 碰撞时静音
};

// ============================================
// 💡 使用方法：
// ============================================
// 1. 选择一个你喜欢的示例
// 2. 复制整个配置对象
// 3. 打开 js/constants.js 文件
// 4. 找到 ASSETS 配置
// 5. 替换成你复制的内容
// 6. 修改文件路径为你实际的文件名
// 7. 保存并刷新浏览器

// ============================================
// 📝 注意事项：
// ============================================
// • 确保文件路径正确（区分大小写）
// • 图片格式：.png, .jpg, .gif, .webp
// • 音频格式：.mp3, .wav, .ogg
// • 留空字符串 '' 将使用默认图形/静音
// • GIF 图片会自动循环播放动画

// ============================================



