document.addEventListener("DOMContentLoaded", function() {
    // Перевіряємо поточну сторінку, щоб знати які ID підсвічувати
    // Припускаємо, що ми в модулі 1.5
    
    // 1. Тема 1 (Завжди відкрита)
    checkStatus('M1_5_T1', 'nav-item-1'); // Тобі треба додати id="nav-item-1" до посилання в HTML

    // 2. Тема 2 (Відкривається, якщо 1 готова)
    if (localStorage.getItem('M1_5_T1') === 'true') {
        unlockItem('nav-item-2');
    }
    checkStatus('M1_5_T2', 'nav-item-2');

    // 3. Тема 3
    if (localStorage.getItem('M1_5_T2') === 'true') {
        unlockItem('nav-item-3');
    }
    checkStatus('M1_5_T3', 'nav-item-3');

    // 4. Тема 4
    if (localStorage.getItem('M1_5_T3') === 'true') {
        unlockItem('nav-item-4');
    }
    checkStatus('M1_5_T4', 'nav-item-4');
});

function unlockItem(elementId) {
    const el = document.getElementById(elementId);
    if(el) {
        el.classList.remove('locked'); // У CSS має бути клас .locked { pointer-events: none; opacity: 0.5; }
        const circle = el.querySelector('.progress-circle span');
        if(circle && circle.innerText === '🔒') circle.innerText = 'Start';
    }
}

function checkStatus(storageKey, elementId) {
    if (localStorage.getItem(storageKey) === 'true') {
        const el = document.getElementById(elementId);
        if(el) {
            el.classList.remove('locked');
            const circle = el.querySelector('.progress-circle');
            if(circle) {
                circle.innerHTML = '<span>✔</span>';
                circle.style.background = '#22c55e'; // Зелений
            }
        }
    }
}