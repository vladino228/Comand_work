document.addEventListener('DOMContentLoaded', () => {
    // 1. Списки ключів, які ми шукаємо (мають збігатися з тими, що в кнопках уроків)
    const beginnerTopics = ['task-1-1', 'task-1-2', 'topic-3-done', 'topic-4-done', 'm1-2-t1-done', 'm1-2-t2-done'];
    const advancedTopics = ['adv-m2-1', 'adv-m2-2', 'adv-m2-3', 'adv-m2-4', 'adv-m2-5'];

    // 2. Рахуємо реальний прогрес із пам'яті
    const getDone = (list) => list.filter(t => localStorage.getItem(t) === 'true').length;
    
    const bDone = getDone(beginnerTopics);
    const aDone = getDone(advancedTopics);

    // 3. Визначаємо активний курс
    let currentDone = bDone;
    let currentTotal = beginnerTopics.length;
    let courseName = "Початківець";

    if (aDone > 0 && aDone >= bDone) {
        currentDone = aDone;
        currentTotal = advancedTopics.length;
        courseName = "Досвідчений користувач";
        document.getElementById('course-fill').style.background = 'linear-gradient(90deg, #bb86fc, #6200ee)';
    }

    // 4. Оновлюємо цифри
    const percent = Math.round((currentDone / currentTotal) * 100);
    const xp = currentDone * 150;
    const level = Math.floor(xp / 400) + 1;

    document.getElementById('xp-counter').innerText = xp;
    document.getElementById('user-level-badge').innerText = `LVL ${level}`;
    document.getElementById('course-percent').innerText = `${percent}%`;
    document.getElementById('course-fill').style.width = `${percent}%`;
    document.getElementById('active-course-name').innerText = `Курс: ${courseName}`;
    document.getElementById('course-info-text').innerText = `Пройдено тем: ${currentDone} з ${currentTotal}`;

    // Ранг
    const rank = document.getElementById('user-rank-text');
    if (percent === 100) rank.innerText = "Майстер безпеки";
    else if (percent >= 50) rank.innerText = "Старший аналітик";
    else if (percent > 0) rank.innerText = "Агент у навчанні";
    else rank.innerText = "Новачок";

    // Бейджі
    if (currentDone >= 1) document.getElementById('badge-1').classList.remove('lock');
    if (percent >= 50) document.getElementById('badge-half').classList.remove('lock');
    if (percent === 100) document.getElementById('badge-finish').classList.remove('lock');
});