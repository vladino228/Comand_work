document.addEventListener('DOMContentLoaded', () => {

    const courseModules = [
        {
            name: "Модуль 1: Початок",
            // УВАГА: Тут мають бути ті самі назви, що ти вказав у кнопках onclick="saveTask('...')"
            topics: ['Topic_1', 'Topic_2', 'Topic_3', 'Topic_4'] 
        },
        // ... інші модулі поки можна не чіпати або видалити для тесту
    ];

    // ДАЛІ ЙДЕ ТВІЙ КОД ПІДРАХУНКУ (він правильний)
    let totalTopics = 0;
    let completedTopics = 0;
    const modulesContainer = document.getElementById('modules-list-container');
    
    if(modulesContainer) modulesContainer.innerHTML = '';

    courseModules.forEach(module => {
        let moduleDoneCount = 0;
        
        module.topics.forEach(topicKey => {
            // Тут ми перевіряємо: чи є в пам'яті 'Topic_1'?
            if (localStorage.getItem(topicKey) === 'true') {
                moduleDoneCount++;
                completedTopics++;
            }
            totalTopics++;
        });

        // Рахуємо відсоток ТІЛЬКИ ЦЬОГО модуля
        const modulePercent = Math.round((moduleDoneCount / module.topics.length) * 100);

        // ... код малювання рядка ...
        if (modulesContainer) {
            modulesContainer.innerHTML += `
            <div class="module-row">
                <div class="mod-info">${module.name}</div>
                <div class="mod-status">
                    ${moduleDoneCount} з ${module.topics.length} (${modulePercent}%)
                </div>
            </div>`;
        }
    });

    // ОНОВЛЕННЯ ЗАГАЛЬНОЇ СМУЖКИ ПРОГРЕСУ
    // Якщо ти пройшов 1 тему з 4, тут буде 25%
    const totalPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    
    // Оновлюємо текст і смужку
    const setTxt = (id, val) => { if(document.getElementById(id)) document.getElementById(id).innerText = val; };
    setTxt('total-percent', totalPercent + '%');
    
    const bar = document.getElementById('total-course-fill');
    if(bar) bar.style.width = totalPercent + '%';
});