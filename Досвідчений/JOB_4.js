// === БАЗА ЗАГРОЗ (POOL) ===
const threatPool = [
    {
        icon: '📸',
        title: 'Геолокація в Instagram',
        desc: 'Знайдено фото біля твого під\'їзду з гетегом "Мій дім".',
        risk: '🔴 Високий (Сталкінг)',
        btnText: 'Видалити гетег'
    },
    {
        icon: '📄',
        title: 'Старе резюме (2019)',
        desc: 'На сайті пошуку роботи висить файл з твоєю домашньою адресою та паспортом.',
        risk: '🔴 Критичний (Крадіжка особистості)',
        btnText: 'Надіслати запит на видалення'
    },
    {
        icon: '🗺️',
        title: 'Історія пересувань Google',
        desc: 'Google Maps записує кожен твій крок за останні 3 роки.',
        risk: '🟠 Середній (Профілювання)',
        btnText: 'Вимкнути та очистити'
    },
    {
        icon: '🍪',
        title: 'Сторонні Cookies',
        desc: '142 рекламні трекери стежать за твоїм браузером.',
        risk: '🟡 Низький (Спам)',
        btnText: 'Увімкнути "Do Not Track"'
    },
    {
        icon: '🐦',
        title: 'Старі твіти',
        desc: 'Знайдено агресивні коментарі за 2015 рік, які можуть зіпсувати репутацію.',
        risk: '🟠 Середній (Репутація)',
        btnText: 'Видалити історію'
    },
    {
        icon: '📞',
        title: 'Номер телефону в базі',
        desc: 'Твій номер знайдено у злитій базі служби доставки їжі.',
        risk: '🟡 Низький (Спам-дзвінки)',
        btnText: 'Змінити прив\'язки'
    },
    {
        icon: '🏃',
        title: 'Фітнес-трекер Strava',
        desc: 'Твій щоденний маршрут пробіжки є публічним для всіх користувачів.',
        risk: '🔴 Високий (Фізична безпека)',
        btnText: 'Приховати маршрути'
    },
    {
        icon: '🏷️',
        title: 'Відмітка на фото',
        desc: 'Тебе відмітили на фото з вечірки, де видно твій робочий бейдж.',
        risk: '🟠 Середній (Соціальна інженерія)',
        btnText: 'Видалити позначку'
    },
    {
        icon: '📧',
        title: 'Email у LinkedIn',
        desc: 'Твоя особиста пошта видима для всіх контактів, навіть незнайомих.',
        risk: '🟡 Низький (Фішинг)',
        btnText: 'Приховати контакти'
    },
    {
        icon: '💾',
        title: 'Публічний Google Drive',
        desc: 'Папка "Документи" доступна за посиланням, яке ти колись кидав у чат.',
        risk: '🔴 Критичний (Витік даних)',
        btnText: 'Обмежити доступ'
    }
];

// Змінні стану
let currentScore = 0;
const totalTasks = 4;
const scorePerTask = 25; 

// === ІНІЦІАЛІЗАЦІЯ ГРИ ===
document.addEventListener('DOMContentLoaded', initGame);

function initGame() {
    const container = document.getElementById('threats-container');
    container.innerHTML = ''; // Очистка

    // 1. Перемішуємо масив (алгоритм Fisher-Yates або простий sort)
    const shuffled = threatPool.sort(() => 0.5 - Math.random());

    // 2. Беремо перші 4 елементи
    const selectedThreats = shuffled.slice(0, 4);

    // 3. Генеруємо HTML
    selectedThreats.forEach((threat, index) => {
        const cardHTML = `
            <div class="data-card" id="card-${index}">
                <div class="card-icon">${threat.icon}</div>
                <div class="card-info">
                    <h3>${threat.title}</h3>
                    <p class="leak-details">${threat.desc}</p>
                    <p class="risk-level">Ризик: ${threat.risk}</p>
                </div>
                <button class="action-btn" onclick="fixVulnerability(${index})">${threat.btnText}</button>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

// === ЛОГІКА ВИПРАВЛЕННЯ ===
function fixVulnerability(cardId) {
    const card = document.getElementById(`card-${cardId}`);
    const button = card.querySelector('.action-btn');
    
    // Захист від повторного кліку
    if (card.classList.contains('fixed')) return;

    // 1. Візуальна зміна
    card.classList.add('fixed');
    button.innerText = "✅ Видалено";
    
    // Змінюємо текст ризику
    const riskText = card.querySelector('.risk-level');
    riskText.innerHTML = "Ризик: 🟢 Усунено";
    riskText.style.color = "#2ecc71";

    // 2. Оновлення прогресу
    currentScore += scorePerTask;
    updateDashboard();

    // 3. Перевірка перемоги
    if (currentScore >= 100) {
        setTimeout(() => {
            showWinScreen();
        }, 600);
    }
}

function updateDashboard() {
    const progressBar = document.getElementById('progress-bar');
    const scoreVal = document.getElementById('score-val');
    const statusText = document.getElementById('status-text');

    progressBar.style.width = currentScore + '%';
    scoreVal.innerText = currentScore + '%';

    if (currentScore > 0 && currentScore < 100) {
        statusText.innerText = "ОЧИЩЕННЯ...";
        statusText.style.color = "#f1c40f"; 
        statusText.classList.remove('blink-text');
    } else if (currentScore === 100) {
        statusText.innerText = "ЧИСТО";
        statusText.style.color = "#2ecc71"; 
    }
}

function showWinScreen() {
    const modal = document.getElementById('success-screen');
    // Видаляємо клас hidden, щоб показати вікно
    modal.classList.remove('hidden');
}