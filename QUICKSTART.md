# Швидкий старт - Telegram Browser Bot

## Крок 1: Створи Telegram бота

1. Відкрий Telegram
2. Знайди [@BotFather](https://t.me/BotFather)
3. Відправ `/newbot`
4. Введи ім'я: `My Browser Bot` (або будь-яке інше)
5. Введи username: `my_browser_bot` (має закінчуватись на `bot`)
6. **СКОПІЮЙ TOKEN** - виглядає так: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz`

## Крок 2: Налаштуй проект

1. Відкрий папку `telegram-browser-bot` в терміналі:
```bash
cd C:\scripts\telegram-browser-bot
```

2. Встанови залежності:
```bash
npm install
```

3. Створи файл `.env` (скопіюй з `.env.example`):
```bash
copy .env.example .env
```

4. Відкрий `.env` в блокноті і вставте свій токен:
```
BOT_TOKEN=твій_токен_тут
WEB_APP_URL=http://localhost:3000
PORT=3000
```

## Крок 3: Запусти бота локально (для тестування)

```bash
npm start
```

Побачиш:
```
✅ Server running on port 3000
✅ Bot is active
📱 Web App URL: http://localhost:3000
```

Відкрий свого бота в Telegram і відправ `/start`

**ВАЖЛИВО:** Локально Mini App може не працювати повністю, бо Telegram вимагає HTTPS. Тому переходимо до деплою на Render.

## Крок 4: Деплой на Render (безкоштовно)

### 4.1 Створи GitHub репозиторій

1. Зайди на [github.com](https://github.com)
2. Натисни **New repository**
3. Назва: `telegram-browser-bot`
4. Натисни **Create repository**

### 4.2 Завантаж код на GitHub

В терміналі (в папці `telegram-browser-bot`):

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/твій-username/telegram-browser-bot.git
git push -u origin main
```

### 4.3 Створи Web Service на Render

1. Зайди на [render.com](https://render.com)
2. Зареєструйся (можна через GitHub)
3. Натисни **New +** → **Web Service**
4. Натисни **Connect GitHub** і вибери репозиторій `telegram-browser-bot`
5. Налаштування:
   - **Name:** `telegram-browser-bot`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`

6. В розділі **Environment Variables** додай:
   - `BOT_TOKEN` = твій токен від BotFather
   - `WEB_APP_URL` = `https://telegram-browser-bot.onrender.com` (або твоя назва)
   - `PORT` = `3000`

7. Натисни **Create Web Service**

### 4.4 Дочекайся деплою

Render покаже логи. Дочекайся поки побачиш:
```
✅ Server running on port 3000
✅ Bot is active
```

### 4.5 Скопіюй свій URL

Вгорі сторінки побачиш URL типу: `https://telegram-browser-bot.onrender.com`

**ВАЖЛИВО:** Якщо ти використав іншу назву, URL буде інший!

### 4.6 Оновити WEB_APP_URL

1. В Render перейди в **Environment**
2. Знайди змінну `WEB_APP_URL`
3. Зміни на свій Render URL: `https://твоя-назва.onrender.com`
4. Натисни **Save Changes**
5. Render автоматично перезапустить сервіс

## Крок 5: Використовуй бота!

1. Відкрий свого бота в Telegram
2. Відправ `/start`
3. Натисни **🌐 Відкрити браузер**
4. Введи URL або пошуковий запит
5. Натисни **Go**

### Приклади:

- `youtube.com` - YouTube
- `wikipedia.org` - Wikipedia  
- `reddit.com` - Reddit
- `cat videos` - пошук в Google

## Troubleshooting

### "Bot is not responding"
- Перевір чи правильний `BOT_TOKEN` в Render Environment
- Перевір логи на Render

### "Mini App не відкривається"
- Перевір чи `WEB_APP_URL` правильний (має бути твій Render URL)
- Спробуй перезапустити сервіс на Render

### "Сайт не завантажується"
- Деякі сайти блокують iframe (YouTube може працювати обмежено)
- Спробуй інший сайт
- Перевір логи на Render для деталей

## Що далі?

Бот готовий! Тепер можеш:
- Використовувати його на шкільному Chromebook
- Ділитись ботом з друзями (відправ їм посилання на бота)
- Покращити функціонал (додати закладки, історію, темну тему)

Якщо щось не працює - напиши мені!
