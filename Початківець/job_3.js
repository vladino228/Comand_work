// Дані для генерації
const localCities = ["Київ, UA", "Львів, UA", "Одеса, UA", "Харків, UA", "Дніпро, UA"];
const hackerCities = ["Сінгапур, SG", "Гонконг, HK", "Рейк'явік, IS", "Лагос, NG", "Мумбаї, IN"];
const devices = ["iPhone 14 (Safari)", "Windows PC (Edge)", "Android (Chrome)", "MacBook Pro (Chrome)"];
const hackerDevices = ["Linux (Firefox Focus)", "Tor Browser (Unknown)", "Python-requests/2.28"];

let targetHackerIP = "";

function generateIP() {
    return Array.from({length: 4}, () => Math.floor(Math.random() * 255) + 1).join('.');
}

function initInvestigation() {
    const tableBody = document.querySelector('tbody');
    tableBody.innerHTML = ""; // Очищаємо таблицю
    
    targetHackerIP = generateIP();
    let baseHour = 10 + Math.floor(Math.random() * 5); // Початок між 10 та 15 годиною
    let baseMin = Math.floor(Math.random() * 20);

    // Створюємо 4 записи
    for (let i = 0; i < 4; i++) {
        let row = document.createElement('tr');
        let time, city, device, ip;

        if (i === 2) { // Третій рядок завжди аномалія (хакер)
            time = `${baseHour}:${String(baseMin + 5).padStart(2, '0')}`; // Лише 5 хв різниці
            city = hackerCities[Math.floor(Math.random() * hackerCities.length)];
            device = hackerDevices[Math.floor(Math.random() * hackerDevices.length)];
            ip = targetHackerIP;
        } else {
            baseMin += 25 + Math.floor(Math.random() * 15); // Різниця 25-40 хв
            if (baseMin >= 60) { baseHour++; baseMin -= 60; }
            
            time = `${baseHour}:${String(baseMin).padStart(2, '0')}`;
            city = localCities[Math.floor(Math.random() * localCities.length)];
            device = devices[Math.floor(Math.random() * devices.length)];
            ip = generateIP();
        }

        row.innerHTML = `<td>${time}</td><td>${city}</td><td>${device}</td><td>${ip}</td>`;
        tableBody.appendChild(row);
    }
}

function verifyInvestigation() {
    const input = document.getElementById('ip-input').value.trim();
    const feedback = document.getElementById('feedback');
    feedback.classList.remove('hidden');

    if (input === targetHackerIP) {
        feedback.innerHTML = "✅ Правильно! IP заблоковано. <br><small>Ви помітили аномальну швидкість переміщення між містами.</small>";
        feedback.className = "feedback-msg success";
        setTimeout(() => { window.location.href = "job_4.html"; }, 3000);
    } else {
        feedback.innerText = "❌ Помилка. Цей вхід виглядає безпечним. Перевірте локацію, яка не відповідає вашому маршруту.";
        feedback.className = "feedback-msg error";
    }
}

window.onload = initInvestigation;