require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const token = process.env.BOT_TOKEN;
const webAppUrl = process.env.WEB_APP_URL || 'http://localhost:3000';

const bot = new TelegramBot(token, { polling: true });
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Proxy endpoint для завантаження сайтів
app.get('/proxy', async (req, res) => {
  const targetUrl = req.query.url;

  if (!targetUrl) {
    return res.status(400).json({ error: 'URL parameter is required' });
  }

  try {
    const response = await axios.get(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      maxRedirects: 5,
      timeout: 10000
    });

    let html = response.data;

    // Додаємо base href для коректної роботи відносних посилань
    const baseTag = `<base href="${targetUrl}">`;
    html = html.replace('<head>', `<head>${baseTag}`);

    res.send(html);
  } catch (error) {
    console.error('Proxy error:', error.message);
    res.status(500).json({
      error: 'Failed to load website',
      message: error.message
    });
  }
});

// Telegram Bot команди
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;

  bot.sendMessage(chatId, '🌐 Вітаю! Це Telegram Browser Bot.\n\nНатисни кнопку нижче, щоб відкрити браузер:', {
    reply_markup: {
      keyboard: [
        [{
          text: '🌐 Відкрити браузер',
          web_app: { url: webAppUrl }
        }]
      ],
      resize_keyboard: true
    }
  });
});

bot.on('message', (msg) => {
  if (msg.text && !msg.text.startsWith('/')) {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Натисни кнопку "🌐 Відкрити браузер" щоб почати');
  }
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`✅ Bot is active`);
  console.log(`📱 Web App URL: ${webAppUrl}`);
});
