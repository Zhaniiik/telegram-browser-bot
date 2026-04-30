# Telegram Browser Bot

Telegram бот з вбудованим веб-браузером через Mini App. Дозволяє переглядати сайти прямо в Telegram, обходячи блокування в мережах (школа, робота).

## Можливості

- 🌐 Повноцінний браузер в Telegram
- 🔍 Пошук Google прямо з адресної строки
- ⬅️➡️ Навігація назад/вперед
- 🔄 Оновлення сторінки
- 🏠 Домашня сторінка (Google)
- 📱 Адаптивний дизайн для мобільних

## Налаштування

### 1. Створення Telegram бота

1. Відкрий Telegram і знайди [@BotFather](https://t.me/BotFather)
2. Відправ команду `/newbot`
3. Введи ім'я бота (наприклад: `My Browser Bot`)
4. Введи username бота (має закінчуватись на `bot`, наприклад: `my_browser_bot`)
5. Скопіюй **Bot Token** (виглядає як `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz`)

### 2. Встановлення залежностей

```bash
cd telegram-browser-bot
npm install
```

### 3. Налаштування змінних середовища

Створи файл `.env` в корені проекту:

```env
BOT_TOKEN=твій_токен_від_BotFather
WEB_APP_URL=http://localhost:3000
PORT=3000
```

**Важливо:** Після деплою на Render, зміни `WEB_APP_URL` на твій Render URL.

### 4. Локальний запуск

```bash
npm start
```

Бот запуститься на `http://localhost:3000`

Відкрий свого бота в Telegram і відправ `/start`

## Деплой на Render (безкоштовно)

### 1. Підготовка

1. Створи GitHub репозиторій
2. Завантаж код проекту на GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/твій-username/telegram-browser-bot.git
git push -u origin main
```

### 2. Створення Web Service на Render

1. Зайди на [render.com](https://render.com) і зареєструйся
2. Натисни **New +** → **Web Service**
3. Підключи свій GitHub репозиторій
4. Налаштування:
   - **Name:** `telegram-browser-bot` (або будь-яке ім'я)
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free`

### 3. Додавання змінних середовища

В розділі **Environment** додай:

```
BOT_TOKEN=твій_токен_від_BotFather
WEB_APP_URL=https://твій-сервіс.onrender.com
PORT=3000
```

**Важливо:** `WEB_APP_URL` має бути твоїм Render URL (наприклад `https://telegram-browser-bot.onrender.com`)

### 4. Деплой

Натисни **Create Web Service**

Render автоматично:
- Встановить залежності
- Запустить сервер
- Надасть публічний HTTPS URL

### 5. Оновлення бота

Після деплою:
1. Скопіюй свій Render URL (наприклад `https://telegram-browser-bot.onrender.com`)
2. Онови змінну `WEB_APP_URL` в Render Environment на цей URL
3. Перезапусти сервіс (Manual Deploy → Deploy latest commit)

## Використання

1. Відкрий бота в Telegram
2. Відправ `/start`
3. Натисни кнопку **🌐 Відкрити браузер**
4. Введи URL або пошуковий запит в адресну строку
5. Натисни **Go** або Enter

### Приклади:

- `youtube.com` - відкриє YouTube
- `wikipedia.org` - відкриє Wikipedia
- `cat videos` - пошук в Google

## Обмеження

- Деякі складні сайти (YouTube, Google Maps) можуть працювати обмежено через iframe обмеження
- Render безкоштовний план засинає після 15 хв неактивності (перший запит може бути повільним)
- Немає підтримки cookies між сесіями
- Немає завантаження файлів

## Структура проекту

```
telegram-browser-bot/
├── bot/
│   └── index.js          # Telegram bot + Express сервер
├── public/
│   ├── index.html        # Mini App інтерфейс
│   ├── style.css         # Стилі
│   └── app.js            # Frontend логіка
├── package.json
├── .env                  # Змінні середовища (не комітити!)
├── .gitignore
└── README.md
```

## Troubleshooting

### Бот не відповідає

- Перевір чи правильний `BOT_TOKEN` в `.env`
- Перевір чи запущений сервер (`npm start`)
- Подивись логи в консолі

### Mini App не відкривається

- Перевір чи правильний `WEB_APP_URL` в `.env`
- Переконайся що URL доступний (відкрий в браузері)
- На Render: перевір чи сервіс запущений (Logs)

### Сайт не завантажується

- Деякі сайти блокують завантаження в iframe (X-Frame-Options)
- Спробуй інший сайт
- Перевір логи сервера для деталей помилки

## Ліцензія

MIT
