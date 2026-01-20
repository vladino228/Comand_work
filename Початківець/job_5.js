function checkStrength() {
    const password = document.getElementById('pass-input').value;
    const bar = document.getElementById('strength-bar');
    const timeVal = document.getElementById('time-val');
    const compVal = document.getElementById('complexity-val');
    const status = document.getElementById('vault-status');
    const btn = document.getElementById('finish-btn');

    if (password.length === 0) {
        bar.style.width = "0%";
        timeVal.innerText = "0 сек";
        return;
    }

    // Розрахунок ентропії (спрощений)
    let poolSize = 0;
    if (/[a-z]/.test(password)) poolSize += 26;
    if (/[A-Z]/.test(password)) poolSize += 26;
    if (/[0-9]/.test(password)) poolSize += 10;
    if (/[^a-zA-Z0-9]/.test(password)) poolSize += 32;

    // Складність = комбінації ^ довжина
    const combinations = Math.pow(poolSize, password.length);
    const guessesPerSecond = 100000000000; // 100 мільярдів спроб/сек
    const secondsToCrack = combinations / guessesPerSecond;

    // Конвертація часу
    let displayTime = "";
    let years = secondsToCrack / (3600 * 24 * 365);

    if (secondsToCrack < 60) displayTime = Math.floor(secondsToCrack) + " сек";
    else if (secondsToCrack < 3600) displayTime = Math.floor(secondsToCrack / 60) + " хв";
    else if (secondsToCrack < 86400) displayTime = Math.floor(secondsToCrack / 3600) + " год";
    else if (years < 1) displayTime = Math.floor(secondsToCrack / 86400) + " днів";
    else if (years < 1000) displayTime = Math.floor(years) + " років";
    else displayTime = "1000+ років";

    timeVal.innerText = displayTime;

    // Візуалізація прогресу (макс 100% при 1000 років)
    let progress = Math.min((years / 1000) * 100, 100);
    bar.style.width = progress + "%";

    // Колір бару
    if (progress < 30) {
        bar.style.background = "#ff5252";
        compVal.innerText = "Слабкий";
    } else if (progress < 100) {
        bar.style.background = "#ffd740";
        compVal.innerText = "Середній";
    } else {
        bar.style.background = "#4caf50";
        compVal.innerText = "Надстійкий";
    }

    // Перевірка умови перемоги
    if (years >= 1000) {
        status.innerText = "🔓 СЕЙФ ВІДКРИТО";
        status.classList.add('vault-unlocked');
        btn.classList.remove('hidden');
    } else {
        status.innerText = "🔒 СЕЙФ ЗАБЛОКОВАНО";
        status.classList.remove('vault-unlocked');
        btn.classList.add('hidden');
    }
}

function completeCourse() {
    alert("Вітаємо! Ви успішно пройшли всі випробування курсу Початківець!");
    window.location.href = "../profile.html";
}