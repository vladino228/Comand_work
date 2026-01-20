document.addEventListener('DOMContentLoaded', () => {
    const accordionItems = document.querySelectorAll('.module-item');

    accordionItems.forEach(item => {
        // пропускаємо фінальні завдання
        if (item.classList.contains('final-task-item')) return;

        const header = item.querySelector('.module-header');
        const body = item.querySelector('.module-body');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // закриваємо всі інші модулі
            accordionItems.forEach(other => {
                if (other !== item && other.classList.contains('active')) {
                    other.classList.remove('active');
                    const otherBody = other.querySelector('.module-body');
                    if (otherBody) otherBody.style.maxHeight = null;
                }
            });

            // відкриваємо / закриваємо поточний
            if (!isActive) {
                item.classList.add('active');
                body.style.maxHeight = body.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                body.style.maxHeight = null;
            }
        });
    });
});
