// === БАНК СЦЕНАРІЇВ ===
const scenarios = [
    {
        id: 1,
        type: 'phishing', // Це фішинг
        displayFrom: 'Monobank Support <support@monobank.ua>',
        subject: 'Ваш рахунок заблоковано через підозрілу активність',
        body: '<p>Шановний клієнте,</p><p>Ми помітили підозрілий вхід. Терміново підтвердіть особу.</p><button class="fake-link-btn">Розблокувати рахунок</button>',
        headers: {
            from: '"Monobank Support" <support@monobank.ua>',
            returnPath: '<admin@free-gifts-online.net>', // ПІДРОБКА
            received: 'from mail.free-gifts-online.net'
        },
        explanation: 'У полі From вказано Monobank, але Return-Path веде на підозрілий домен "free-gifts-online.net".'
    },
    {
        id: 2,
        type: 'legit', // Це справжній лист
        displayFrom: 'Google Security <no-reply@accounts.google.com>',
        subject: 'Сповіщення безпеки: Новий вхід у систему',
        body: '<p>Ми помітили новий вхід у ваш Google Акаунт на пристрої Windows.</p><p>Якщо це були ви, ігноруйте цей лист.</p>',
        headers: {
            from: '"Google" <no-reply@accounts.google.com>',
            returnPath: '<no-reply@accounts.google.com>', // СПІВПАДАЄ
            received: 'from mail.google.com'
        },
        explanation: 'Поля From та Return-Path співпадають і належать офіційному домену google.com.'
    },
    {
        id: 3,
        type: 'phishing', // Фішинг (Nova Poshta)
        displayFrom: 'Nova Poshta <info@novaposhta.ua>',
        subject: 'Ваша посилка затримується на митниці',
        body: '<p>Для отримання вантажу №29384920 необхідно сплатити митний збір (45 грн).</p><button class="fake-link-btn">Сплатити онлайн</button>',
        headers: {
            from: '"Nova Poshta" <info@novaposhta.ua>',
            returnPath: '<billing@delivery-express-fake.xyz>', // ПІДРОБКА
            received: 'from server.delivery-express-fake.xyz'
        },
        explanation: 'Лист нібито від Нової Пошти, але технічний відправник (Return-Path) — це лівий сайт "delivery-express-fake.xyz".'
    },
    {
        id: 4,
        type: 'legit', // Справжній (Facebook)
        displayFrom: 'Facebook <notification@facebookmail.com>',
        subject: 'У вас 1 новий запит на дружбу',
        body: '<p>Олесь Коваленко хоче додати вас у друзі.</p><button class="fake-link-btn" style="background:#1877f2">Переглянути профіль</button>',
        headers: {
            from: 'Facebook <notification@facebookmail.com>',
            returnPath: '<notification@facebookmail.com>', // СПІВПАДАЄ
            received: 'from mx.facebookmail.com'
        },
        explanation: 'Це офіційний службовий домен Facebook (facebookmail.com), адреси співпадають.'
    }
];

// Змінні стану
let currentScenario = null;
let headersOpen = false;

// Функція запуску гри
function initGame() {
    // 1. Скидання інтерфейсу
    document.getElementById('result-message').style.display = 'none';
    document.getElementById('headers-view').style.display = 'none';
    document.getElementById('controls-area').classList.add('hidden');
    document.querySelector('.decision-block').classList.remove('unlocked');
    headersOpen = false;

    // 2. Вибір випадкового сценарію
    const randomIndex = Math.floor(Math.random() * scenarios.length);
    currentScenario = scenarios[randomIndex];

    // 3. Відображення візуальної частини (те, що бачить користувач)
    document.getElementById('display-from').innerText = currentScenario.displayFrom;
    document.getElementById('display-subject').innerText = currentScenario.subject;
    document.getElementById('display-body').innerHTML = currentScenario.body;
    
    // Встановлення актуальної дати
    const now = new Date();
    document.getElementById('display-date').innerText = `Сьогодні, ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

    // 4. Генерація коду заголовків
    const headersHTML = `Delivered-To: user@email.com
Received: by 2002:a05:6a:123 with SMTP id; Tue, 21 Jan 2026 ${now.getHours()}:${now.getMinutes()}:15
<span id="clue-return">Return-Path: ${currentScenario.headers.returnPath}</span>
Received: ${currentScenario.headers.received} ([192.168.0.1])
Message-ID: <${Math.random().toString(36).substr(2, 9)}@server.net>
<span id="clue-from">From: ${currentScenario.headers.from}</span>
Subject: ${currentScenario.subject}
To: user@email.com
Content-Type: text/html; charset="UTF-8"`;

    document.getElementById('headers-code').innerHTML = headersHTML;
}

// Показати/сховати заголовки
function toggleHeaders() {
    const panel = document.getElementById('headers-view');
    const decisionBlock = document.querySelector('.decision-block');
    
    if (panel.style.display === 'block') {
        panel.style.display = 'none';
    } else {
        panel.style.display = 'block';
        headersOpen = true;
        // Розблокування кнопок вибору
        decisionBlock.classList.add('unlocked');
    }
}

// Перевірка результату
function checkResult(isUserThinkingLegit) {
    if (!headersOpen) {
        alert("Спочатку відкрийте 'Технічні заголовки'!");
        return;
    }

    const resultBox = document.getElementById('result-message');
    const isScenarioLegit = (currentScenario.type === 'legit');
    
    resultBox.style.display = 'block';

    if (isUserThinkingLegit === isScenarioLegit) {
        // ПРАВИЛЬНО
        resultBox.className = 'result-box success';
        resultBox.innerHTML = `🎉 Правильно! <br> ${currentScenario.explanation}`;
        
        // Підсвітка в коді для наочності
        if (currentScenario.type === 'phishing') {
            document.getElementById('clue-return').classList.add('highlight-bad');
        } else {
            document.getElementById('clue-return').classList.add('highlight-good');
            document.getElementById('clue-from').classList.add('highlight-good');
        }

        // Показати кнопку "Завершити" або "Ще раз"
        document.getElementById('controls-area').classList.remove('hidden');

    } else {
        // ПОМИЛКА
        resultBox.className = 'result-box error';
        if (currentScenario.type === 'phishing') {
            resultBox.innerHTML = "❌ Помилка. Це був фішинг! Зверніть увагу: Return-Path не співпадає з адресою відправника.";
        } else {
            resultBox.innerHTML = "❌ Помилка. Це був безпечний лист. Адреси в From та Return-Path ідентичні.";
        }
    }
}

// Запуск при завантаженні сторінки
document.addEventListener('DOMContentLoaded', initGame);