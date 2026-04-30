// Ініціалізація Telegram Web App
const tg = window.Telegram.WebApp;
tg.expand();
tg.enableClosingConfirmation();

// DOM елементи
const urlInput = document.getElementById('urlInput');
const goBtn = document.getElementById('goBtn');
const backBtn = document.getElementById('backBtn');
const forwardBtn = document.getElementById('forwardBtn');
const refreshBtn = document.getElementById('refreshBtn');
const homeBtn = document.getElementById('homeBtn');
const browserFrame = document.getElementById('browserFrame');
const loadingBar = document.getElementById('loadingBar');
const errorMessage = document.getElementById('errorMessage');

// Історія навігації
let history = [];
let currentIndex = -1;
const HOME_URL = 'https://www.google.com';

// Функція для нормалізації URL
function normalizeUrl(input) {
    input = input.trim();

    // Якщо це схоже на пошуковий запит (не містить крапки або пробіли)
    if (!input.includes('.') || input.includes(' ')) {
        return `https://www.google.com/search?q=${encodeURIComponent(input)}`;
    }

    // Додаємо https:// якщо протокол не вказано
    if (!input.startsWith('http://') && !input.startsWith('https://')) {
        input = 'https://' + input;
    }

    return input;
}

// Функція для завантаження сайту
async function loadUrl(url) {
    const normalizedUrl = normalizeUrl(url);

    try {
        showLoading(true);
        hideError();

        // Використовуємо proxy endpoint
        const proxyUrl = `/proxy?url=${encodeURIComponent(normalizedUrl)}`;

        // Оновлюємо iframe
        browserFrame.src = proxyUrl;

        // Оновлюємо адресну строку
        urlInput.value = normalizedUrl;

        // Додаємо в історію
        if (currentIndex < history.length - 1) {
            history = history.slice(0, currentIndex + 1);
        }
        history.push(normalizedUrl);
        currentIndex = history.length - 1;

        updateNavigationButtons();

        // Чекаємо завантаження
        browserFrame.onload = () => {
            showLoading(false);
        };

        browserFrame.onerror = () => {
            showLoading(false);
            showError('Не вдалося завантажити сайт. Спробуй інший URL.');
        };

    } catch (error) {
        showLoading(false);
        showError('Помилка завантаження: ' + error.message);
    }
}

// Показати/сховати індикатор завантаження
function showLoading(show) {
    if (show) {
        loadingBar.classList.add('active');
    } else {
        loadingBar.classList.remove('active');
    }
}

// Показати помилку
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');

    setTimeout(() => {
        hideError();
    }, 5000);
}

// Сховати помилку
function hideError() {
    errorMessage.classList.remove('show');
}

// Оновити стан кнопок навігації
function updateNavigationButtons() {
    backBtn.disabled = currentIndex <= 0;
    forwardBtn.disabled = currentIndex >= history.length - 1;
}

// Обробники подій
goBtn.addEventListener('click', () => {
    const url = urlInput.value;
    if (url) {
        loadUrl(url);
    }
});

urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const url = urlInput.value;
        if (url) {
            loadUrl(url);
        }
    }
});

backBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        const url = history[currentIndex];
        urlInput.value = url;
        browserFrame.src = `/proxy?url=${encodeURIComponent(url)}`;
        updateNavigationButtons();
    }
});

forwardBtn.addEventListener('click', () => {
    if (currentIndex < history.length - 1) {
        currentIndex++;
        const url = history[currentIndex];
        urlInput.value = url;
        browserFrame.src = `/proxy?url=${encodeURIComponent(url)}`;
        updateNavigationButtons();
    }
});

refreshBtn.addEventListener('click', () => {
    if (history[currentIndex]) {
        browserFrame.src = browserFrame.src;
    }
});

homeBtn.addEventListener('click', () => {
    loadUrl(HOME_URL);
});

// Ініціалізація - завантажуємо домашню сторінку
updateNavigationButtons();
urlInput.placeholder = 'Введи URL або пошуковий запит...';

// Фокус на адресну строку при завантаженні
setTimeout(() => {
    urlInput.focus();
}, 300);
