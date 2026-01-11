# PC Expert Builder

Експертна система для підбору комплектуючих ПК.

## Функціонал
- Підбір компонентів за бюджетом та потребами.
- Підтримка SQLite для зберігання бази даних комплектуючих.
- Сумісність з Linux (через Makefile).

## Швидкий старт (Linux)

Для зручності використовуйте `Makefile`:

1. **Встановлення залежностей**:
   ```bash
   make install
   ```
2. **Ініціалізація бази даних SQLite**:
   ```bash
   make db-init
   ```
3. **Запуск проекту**:
   ```bash
   make run
   ```

## Команди Makefile
- `make install` - Встановлення npm пакетів.
- `make db-init` - Генерація `data/hardware.db` з вихідних даних.
- `make run` - Запуск Vite dev-сервера.
- `make server` - Запуск API сервера (Node.js).
- `make build` - Збірка проекту.
- `make clean` - Очищення тимчасових файлів.

## Пошук та API
Проект тепер підтримує розширений пошук по базі даних комплектуючих:
- **У браузері**: Використовуйте рядок пошуку на сторінці "База Знань".
- **Через API**: Ви можете робити запити до сервера:
  `http://localhost:3001/api/components?search=RTX` — пошук за моделлю або брендом.
  `http://localhost:3001/api/components?type=CPU&search=Ryzen` — фільтрація за типом та пошук.

## Технології
- React 19 + Vite
- TypeScript
- SQLite (better-sqlite3)
- Express.js (для API)
- Lucide React (іконки)
