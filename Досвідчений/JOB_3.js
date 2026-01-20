// === НАВІГАЦІЯ ПО ТАБАХ ===
function switchTab(tabId) {
    // 1. Ховаємо всі таби
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });

    // 2. Деактивуємо всі кнопки
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // 3. Показуємо потрібний таб і кнопку
    document.getElementById(tabId).classList.add('active');
    
    // Знаходимо кнопку, яку натиснули (по події click) або через цикл
    const buttons = document.querySelectorAll('.nav-btn');
    if(tabId === 'tab-admin') buttons[0].classList.add('active');
    if(tabId === 'tab-wifi') buttons[1].classList.add('active');
    if(tabId === 'tab-security') buttons[2].classList.add('active');
}

// === ЛОГІКА ПЕРЕВІРКИ БЕЗПЕКИ ===
function checkConfiguration() {
    let score = 0;
    
    // --- 1. ПЕРЕВІРКА ПАРОЛЯ АДМІНА ---
    const adminPass = document.getElementById('admin-pass').value;
    const isWeakAdmin = (adminPass === 'admin' || adminPass === '1234' || adminPass === '');
    if (!isWeakAdmin && adminPass.length >= 8) {
        score += 25;
    }

    // --- 2. ПЕРЕВІРКА WI-FI НАЛАШТУВАНЬ ---
    const wifiSecurity = document.getElementById('wifi-security').value;
    const wifiPass = document.getElementById('wifi-pass').value;
    
    // WPA2 обрано?
    if (wifiSecurity === 'wpa2') {
        score += 25;
    }
    
    // Пароль не стандартний (12345678) і достатньо довгий?
    if (wifiPass !== '12345678' && wifiPass.length >= 8) {
        score += 25;
    }

    // --- 3. ПЕРЕВІРКА WPS ТА ГОСТЬОВОЇ МЕРЕЖІ ---
    const wpsEnabled = document.getElementById('wps-toggle').checked;
    const guestEnabled = document.getElementById('guest-toggle').checked;

    // WPS має бути ВИМКНЕНО
    if (!wpsEnabled) {
        score += 15;
    }

    // Гостьова мережа має бути УВІМКНЕНА
    if (guestEnabled) {
        score += 10;
    }

    // === ОНОВЛЕННЯ ІНТЕРФЕЙСУ ===
    updateProgress(score);
}

function updateProgress(score) {
    const bar = document.getElementById('security-bar');
    const text = document.getElementById('score-text');

    bar.style.width = score + '%';
    text.innerText = score + '%';

    // Зміна кольору в залежності від прогресу
    if (score < 50) {
        bar.style.backgroundColor = '#e74c3c'; // Червоний
    } else if (score < 100) {
        bar.style.backgroundColor = '#f1c40f'; // Жовтий
    } else {
        bar.style.backgroundColor = '#2ecc71'; // Зелений
        showSuccess();
    }
}

function showSuccess() {
    setTimeout(() => {
        document.getElementById('success-modal').classList.remove('hidden');
        // Ефект конфетті (опціонально, тут просто модалка)
    }, 500);
}