let timeLeft = 20;
let timerId = null;
const totalSettings = 5;

function startGame() {
    // 1. Скидаємо час та інтерфейс
    clearInterval(timerId); // про всяк випадок очищуємо старі таймери
    timeLeft = 20;
    document.getElementById('seconds').innerText = timeLeft;
    document.getElementById('shield-percent').innerText = '0%';

    // 2. Вимикаємо всі галочки (перемикачі)
    const toggles = document.querySelectorAll('.security-toggle');
    toggles.forEach(toggle => {
        toggle.checked = false;
    });

    // 3. Керуємо видимістю екранів
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.add('hidden');
    document.getElementById('profile-card').classList.remove('hidden');
    
    // 4. Запускаємо таймер
    timerId = setInterval(() => {
        timeLeft--;
        document.getElementById('seconds').innerText = timeLeft;
        
        if (timeLeft <= 0) {
            endGame(false);
        }
    }, 1000);
}

function updateProgress() {
    const checkedCount = document.querySelectorAll('.security-toggle:checked').length;
    const percent = Math.round((checkedCount / totalSettings) * 100);
    
    document.getElementById('shield-percent').innerText = percent + '%';
    
    if (percent === 100) {
        endGame(true);
    }
}

function endGame(isWin) {
    clearInterval(timerId);
    document.getElementById('profile-card').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    
    const title = document.getElementById('result-title');
    const text = document.getElementById('result-text');
    
    if (isWin) {
        title.innerHTML = "🎉 Фортеця збудована!";
        title.style.color = "#4caf50";
        text.innerText = `Чудово! Ви захистили профіль за ${20 - timeLeft} сек.`;
    } else {
        title.innerHTML = "⌛ Час вичерпано!";
        title.style.color = "#ff5252";
        text.innerText = "Ви не встигли увімкнути всі рівні захисту. Спробуйте ще раз!";
    }
}