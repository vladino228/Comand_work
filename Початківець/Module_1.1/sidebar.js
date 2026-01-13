// sidebar.js - ОНОВЛЕНИЙ

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. ТЕМА 1 ЗАВЖДИ ВІДКРИТА (Прибираємо замок примусово)
    unlockTopic('nav-topic-1');
    if (localStorage.getItem('task-1-1') === 'true') {
        markAsDone('nav-topic-1');
    }

    // 2. ТЕМА 2
    if (localStorage.getItem('task-1-1') === 'true') {
        unlockTopic('nav-topic-2'); // Відкриваємо, якщо 1 зроблена
    }
    if (localStorage.getItem('task-1-2') === 'true') {
        markAsDone('nav-topic-2');  // Ставимо галочку, якщо 2 зроблена
    }

    // 3. ТЕМА 3
    if (localStorage.getItem('task-1-2') === 'true') {
        unlockTopic('nav-topic-3'); // Відкриваємо, якщо 2 зроблена
    }
    if (localStorage.getItem('topic-3-done') === 'true') {
        markAsDone('nav-topic-3');  // Ставимо галочку, якщо 3 зроблена
    }

    // 4. ТЕМА 4
    if (localStorage.getItem('topic-3-done') === 'true') {
        unlockTopic('nav-topic-4'); // Відкриваємо, якщо 3 зроблена
    }
    if (localStorage.getItem('topic-4-done') === 'true') {
        markAsDone('nav-topic-4');
    }
});

// Функція: Зняти замок
function unlockTopic(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.remove('locked'); // Знімаємо блокування
        
        // Якщо це посилання <a>, переконуємось, що воно веде куди треба
        // (Якщо href був #, міняємо його, але краще це робити в HTML)
        
        const circle = element.querySelector('.progress-circle span');
        // Якщо там замок, міняємо на 0% (або залишаємо галочку, якщо вона вже є)
        if (circle && circle.innerText === '🔒') {
            circle.innerText = '0%';
        }
    }
}

// Функція: Поставити галочку
function markAsDone(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.remove('locked');
        const circle = element.querySelector('.progress-circle span');
        if (circle) {
            circle.innerText = '✔';
        }
    }
}