document.addEventListener('DOMContentLoaded', function () {
    
    // 1. АКОРДЕОН
    const accordionItems = document.querySelectorAll('.module-item');

    accordionItems.forEach(item => {
        // Пропускаємо блоки фінальних завдань
        if (item.classList.contains('final-task-item')) return;

        const header = item.querySelector('.module-header');
        const body = item.querySelector('.module-body');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Закриваємо інші модулі
            accordionItems.forEach(otherItem => {
                // Перевіряємо, щоб це не був фінальний таск
                if (otherItem !== item && !otherItem.classList.contains('final-task-item') && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.module-body').style.maxHeight = 0;
                }
            });

            if (!isActive) {
                item.classList.add('active');
                body.style.maxHeight = body.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                body.style.maxHeight = 0;
            }
        });
    });

    // 2. ЛОГІКА КНОПКИ З ПЛАВНИМ СПУСКОМ
    const startButton = document.getElementById('start-course-btn');
    const firstModule = document.getElementById('module-2-1');

    if (startButton && firstModule) {
        startButton.addEventListener('click', function(e) {
            e.preventDefault(); 
            
            // Якщо модуль закритий — відкриваємо його
            if (!firstModule.classList.contains('active')) {
                firstModule.querySelector('.module-header').click();
            }
            
            setTimeout(() => {
                firstModule.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }, 100);
        });
    }
});