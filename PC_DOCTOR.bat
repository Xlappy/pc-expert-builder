@echo off
:: Перехід у директорію, де знаходиться цей файл
cd /d "%~dp0"

echo [INFO] Перевірка наявності Node.js...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js не встановлено! Будь ласка, встанови Node.js з офіційного сайту.
    pause
    exit
)

:: Перевірка, чи встановлені модулі. Якщо папки немає - встановлюємо.
if not exist "node_modules" (
    echo [INFO] Папка node_modules відсутня. Встановлюю залежності...
    call npm install
) else (
    echo [INFO] Залежності вже встановлені.
)

echo.
echo [INFO] Запуск експертної системи PC DOCTOR...
echo.

:: Запуск команди dev, яка прописана у package.json
call npm run dev

:: Пауза, щоб вікно не закрилося одразу у випадку помилки
pause