document.addEventListener('DOMContentLoaded', () => {
    
    // СТРУКТУРА ВАШОГО КУРСУ
    // Тут вказані ID (назви файлів без .html) для кожного модуля
    const courseModules = [
        {
            name: "Модуль 1.1: Паролі",
            topics: ['M1_1_T1', 'M1_1_T2', 'M1_1_T3', 'M1_1_T4']
        },
        {
            name: "Модуль 1.2: Фішинг",
            topics: ['M1_2_T1', 'M1_2_T2', 'M1_2_T3', 'M1_2_T4']
        },
        {
            name: "Модуль 1.3: Безпечний інтернет",
            topics: ['M1_3_T1', 'M1_3_T2', 'M1_3_T3', 'M1_3_T4']
        },
        {
            name: "Модуль 1.4: Ваші дані",
            topics: ['M1_4_T1', 'M1_4_T2', 'M1_4_T3', 'M1_4_T4']
        },
        {
            name: "Модуль 1.5: Що робити, якщо...",
            topics: ['M1_5_T1', 'M1_5_T2', 'M1_5_T3', 'M1_5_T4']
        }
    ];

    // ЗМІННІ ДЛЯ ПІДРАХУНКУ
    let totalTopics = 0;
    let completedTopics = 0;
    const modulesContainer = document.getElementById('modules-list-container');

    // Очищаємо список перед заповненням
    if(modulesContainer) modulesContainer.innerHTML = '';

    // ПРОХОДИМО ПО КОЖНОМУ МОДУЛЮ
    courseModules.forEach(module => {
        let moduleDoneCount = 0;
        
        // Перевіряємо кожну тему
        module.topics.forEach(topicKey => {
            if (localStorage.getItem(topicKey) === 'true') {
                moduleDoneCount++;
                completedTopics++;
            }
            totalTopics++;
        });

        // Рахуємо відсоток проходження модуля
        const modulePercent = Math.round((moduleDoneCount / module.topics.length) * 100);
        
        // Малюємо рядок модуля в профілі (якщо елемент існує)
        if (modulesContainer) {
            const moduleHTML = `
                <div class="module-row">
                    <div class="mod-info">
                        ${module.name}
                    </div>
                    <div class="mod-status ${modulePercent === 100 ? 'done' : ''}">
                        ${moduleDoneCount}/${module.topics.length} (${modulePercent}%)
                        ${modulePercent === 100 ? '<i class="fas fa-check-circle"></i>' : ''}
                    </div>
                </div>
            `;
            modulesContainer.innerHTML += moduleHTML;
        }
    });

    // ОНОВЛЮЄМО ЗАГАЛЬНУ СТАТИСТИКУ НА СТОРІНЦІ
    const totalPercent = Math.round((completedTopics / totalTopics) * 100) || 0;
    const xp = completedTopics * 150; 
    const level = Math.floor(xp / 500) + 1; 

    // Заповнюємо елементи (перевіряємо, чи вони існують, щоб не було помилок)
    const setTxt = (id, txt) => { if(document.getElementById(id)) document.getElementById(id).innerText = txt; };
    
    setTxt('xp-counter', xp);
    setTxt('user-level-badge', `LVL ${level}`);
    setTxt('topics-done-count', `${completedTopics}/${totalTopics}`);
    setTxt('total-percent', `${totalPercent}%`);
    setTxt('course-percent', `${totalPercent}%`); // Для верхньої картки

    // Оновлюємо смужку прогресу
    const fillBar = document.getElementById('total-course-fill');
    if(fillBar) fillBar.style.width = `${totalPercent}%`;
    const headerBar = document.getElementById('course-fill');
    if(headerBar) headerBar.style.width = `${totalPercent}%`;

    // РАНГИ
    const rankElement = document.getElementById('user-rank-text');
    if (rankElement) {
        let rankName = "Новачок";
        let rankColor = "#888";

        if (totalPercent >= 100) { rankName = "Легенда Кібербезпеки"; rankColor = "#ffd700"; }
        else if (totalPercent >= 80) { rankName = "Елітний Агент"; rankColor = "#e056fd"; }
        else if (totalPercent >= 50) { rankName = "Досвідчений Користувач"; rankColor = "#00bcd4"; }
        else if (totalPercent >= 20) { rankName = "Студент"; rankColor = "#22c55e"; }

        rankElement.innerText = rankName;
        rankElement.style.color = rankColor;
    }

    // БЕЙДЖІ
    const unlockBadge = (id) => {
        const el = document.getElementById(id);
        if(el) el.classList.remove('lock');
    };

    if (completedTopics >= 1) unlockBadge('badge-first');
    if (totalPercent >= 50) unlockBadge('badge-half');
    if (totalPercent >= 100) unlockBadge('badge-finish');
    
    // Перевірка Модуля 1.1 для бейджа "Експерт з паролів"
    const m1Done = courseModules[0].topics.every(t => localStorage.getItem(t) === 'true');
    if (m1Done) unlockBadge('badge-security');
});

function resetProgress() {
    if(confirm("Ви впевнені? Весь прогрес буде втрачено!")) {
        localStorage.clear();
        location.reload();
    }
}