// Дані для гри
const scenarios = [
    {
        text: "Вам прийшло СМС: 'Ваш акаунт Apple ID заблоковано. Увійдіть для розблокування: apple-security-check.info'",
        isFraud: true,
        explanation: "Це фішинг! Офіційні сайти Apple завжди використовують домен apple.com."
    },
    {
        text: "Лист від вашого банку: 'Нагадуємо, що термін дії вашої картки закінчується через місяць. Нову карту можна забрати у будь-якому відділенні'.",
        isFraud: false,
        explanation: "Це звичайне інформаційне повідомлення. Воно не просить вводити паролі або переходити за посиланнями."
    },
    {
        text: "Повідомлення у Telegram від 'Техпідтримки': 'Ми помітили підозрілий вхід. Надішліть нам код, який зараз прийде вам у СМС, щоб захистити акаунт'.",
        isFraud: true,
        explanation: "Шахрайство! Служба підтримки ніколи не просить коди підтвердження з СМС."
    },
    {
        text: "Оголошення: 'Виграйте iPhone за 1 гривню! Просто заповніть анкету та введіть дані вашої картки для оплати доставки'.",
        isFraud: true,
        explanation: "Класична пастка. Шахраї хочуть отримати дані вашої картки (номер, термін дії та CVV)."
    },
    {
        text: "Повідомлення від Google: 'З вашим акаунтом пов'язано новий номер телефону. Якщо це були не ви, перевірте налаштування безпеки'. Посилань немає.",
        isFraud: false,
        explanation: "Це безпечне сповіщення про зміну налаштувань. Воно спонукає вас самостійно зайти в акаунт."
    }
];

let currentStep = 0;
let score = 0;

// Елементи DOM
const scenarioContent = document.getElementById('scenario-content');
const progressText = document.getElementById('progress-text');
const feedbackArea = document.getElementById('feedback-area');
const feedbackText = document.getElementById('feedback-text');
const actionButtons = document.getElementById('action-buttons');
const resultScreen = document.getElementById('result-screen');
const gameCard = document.getElementById('game-card');
const scoreDisplay = document.getElementById('score-display');

function startLevel() {
    if (currentStep < scenarios.length) {
        const scenario = scenarios[currentStep];
        scenarioContent.innerText = scenario.text;
        progressText.innerText = `Ситуація ${currentStep + 1} з ${scenarios.length}`;
        
        // Скидання стану
        feedbackArea.classList.add('hidden');
        actionButtons.classList.remove('hidden');
    } else {
        finishGame();
    }
}

function processAnswer(userSaysFraud) {
    const scenario = scenarios[currentStep];
    actionButtons.classList.add('hidden');
    feedbackArea.classList.remove('hidden');

    if (userSaysFraud === scenario.isFraud) {
        score++;
        feedbackText.innerHTML = `<span style="color: #4caf50; font-weight: bold;">Правильно! ✅</span><br>${scenario.explanation}`;
    } else {
        feedbackText.innerHTML = `<span style="color: #ff5252; font-weight: bold;">Помилка! ❌</span><br>${scenario.explanation}`;
    }
}

function loadNextStep() {
    currentStep++;
    startLevel();
}

function finishGame() {
    gameCard.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    progressText.innerText = "Гру завершено";
    scoreDisplay.innerText = `Ви розпізнали ${score} з ${scenarios.length} ситуацій правильно!`;
}

// Запуск гри при завантаженні сторінки
window.onload = startLevel;