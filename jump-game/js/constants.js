// ============================================
// 游戏常量配置文件
// ============================================

// 画布尺寸
export const WIDTH = 1600;
export const HEIGHT = 900;

// 玩家属性
export const PLAYER_W = 60;
export const PLAYER_H = 60;
export const PLAYER_X = 200;

// 物理参数
export const JUMP_V = -800;      // 跳跃初速度（向上为负）
export const GRAVITY = 2400;     // 重力加速度
export const GROUND_Y = 800;     // 地面Y坐标

// 敌人属性
export const ENEMY_W = 50;
export const ENEMY_H = 50;
export const ENEMY_SPEED = 400;  // 敌人移动速度（像素/秒）

// 敌人生成参数
export const FIRST_DELAY = 2.0;  // 首个敌人延迟（秒）
export const SPAWN_BASE = 1.5;   // 基础生成间隔（秒）
export const SPAWN_RAND = 0.8;   // 随机波动范围（秒）

// 游戏状态枚举
export const STATE = {
  READY: 'ready',
  PLAYING: 'playing',
  GAMEOVER: 'gameover'
};

// 本地存储键名
export const STORAGE_KEY = 'jumpGameHighScore';

// ============================================
// 🎨 资源文件路径配置（可自由修改）
// ============================================
// 💡 提示：如果不想使用某个资源，可以将路径设为空字符串 ''
// 游戏会自动使用默认图形替代

// 图片资源路径
export const ASSETS = {
  // 玩家图片（支持 .png, .jpg, .gif, .webp）
  PLAYER_IMAGE: 'assets/images/player.png',
  
  // 敌人图片
  ENEMY_IMAGE: 'assets/images/enemy.png',
  
  // 背景图片（可选，留空则使用渐变色背景）
  BACKGROUND_IMAGE: 'assets/images/background.png',
  
  // 地面图片（可选，留空则使用纯色地面）
  GROUND_IMAGE: 'assets/images/ground.png',
  
  // 音效资源路径（支持 .mp3, .wav, .ogg）
  JUMP_SOUND: 'assets/audio/jump.mp3',
  HIT_SOUND: 'assets/audio/hit.mp3',
  
  // 背景音乐（可选，留空则无背景音乐）
  BACKGROUND_MUSIC: 'assets/audio/bgm.mp3'
};

// ============================================
// 📝 快速更换资源示例：
// ============================================
// 例如，如果你想使用自己的角色图片：
// 1. 把你的图片放到 assets/images/ 文件夹
// 2. 修改上面的路径，比如：
//    PLAYER_IMAGE: 'assets/images/my-hero.png',
//
// 如果不想使用背景图片，只需：
//    BACKGROUND_IMAGE: '',
//
// 🎵 背景音乐说明：
// - 音乐会在游戏开始时自动播放并循环
// - 按 M 键可以开启/关闭背景音乐
// - 不想使用背景音乐时，设置为空字符串：
//    BACKGROUND_MUSIC: '',
// ============================================

