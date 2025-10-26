@echo off
chcp 65001 >nul
title Jump Game - 跳跃游戏启动器

echo ===============================================
echo     🎮 跳跃游戏 - 启动器
echo ===============================================
echo.

echo 正在检测 Python 环境...
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ 检测到 Python
    echo.
    echo 🚀 启动 HTTP 服务器...
    echo.
    echo 游戏地址: http://localhost:8000
    echo.
    echo 💡 提示: 
    echo    - 在浏览器中访问上述地址即可开始游戏
    echo    - 按 Ctrl+C 可停止服务器
    echo.
    echo ===============================================
    echo.
    python -m http.server 8000
) else (
    echo ❌ 未检测到 Python
    echo.
    echo 请先安装 Python 或使用其他方式启动：
    echo.
    echo 方式1: 安装 Python
    echo    访问 https://www.python.org/downloads/
    echo.
    echo 方式2: 使用 Node.js
    echo    运行命令: npx http-server -p 8000
    echo.
    echo 方式3: 使用 VS Code
    echo    安装 Live Server 扩展后右键 index.html
    echo.
    echo 详细说明请查看 启动说明.txt 文件
    echo.
    pause
)

