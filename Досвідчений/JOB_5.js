// === DRAG & DROP ФУНКЦІОНАЛ ===

function allowDrop(ev) {
    ev.preventDefault();
    // Додаємо візуальний ефект при наведенні
    if (ev.target.classList.contains('drop-zone')) {
        ev.target.classList.add('drag-over');
    }
}

function drag(ev) {
    // Зберігаємо ID елемента, який перетягуємо
    ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const draggedElement = document.getElementById(data);
    
    // Знаходимо цільову зону (куди кинули)
    let targetZone = ev.target;

    // Якщо кинули прямо на текст всередині зони, шукаємо батьківський блок
    if (!targetZone.classList.contains('drop-zone') && !targetZone.classList.contains('items-container')) {
        targetZone = targetZone.closest('.drop-zone') || targetZone.closest('.items-container');
    }

    // Прибираємо підсвітку
    document.querySelectorAll('.drop-zone').forEach(z => z.classList.remove('drag-over'));

    if (targetZone) {
        // Якщо в зоні вже щось є (і це не інвентар), повертаємо старе в інвентар
        if (targetZone.classList.contains('drop-zone') && targetZone.children.length > 2) {
             // Це спрощена логіка: просто додаємо елемент, старі не виганяємо, 
             // але CSS дозволить бачити тільки останні. 
             // Для ідеалу - краще очистити зону, але для навчальної цілі так теж ок.
        }
        
        // Переміщуємо елемент
        targetZone.appendChild(draggedElement);
    }
}

// Подія, коли елемент залишає зону (щоб прибрати підсвітку)
document.addEventListener('dragleave', (ev) => {
    if (ev.target.classList.contains('drop-zone')) {
        ev.target.classList.remove('drag-over');
    }
});


// === ЛОГІКА ПЕРЕВІРКИ ===

function checkStrategy() {
    const slot1 = document.getElementById('slot-1');
    const slot2 = document.getElementById('slot-2');
    
    // Отримуємо елементи всередині слотів
    const item1 = slot1.querySelector('.draggable-item');
    const item2 = slot2.querySelector('.draggable-item');

    // 1. Перевірка: чи заповнені обидва слоти?
    if (!item1 || !item2) {
        showModal('⚠️ Неповна стратегія', 'Ви повинні заповнити обидва слоти, щоб мати 3 копії (1 оригінал + 2 бекапи).', 'error');
        return;
    }

    const type1 = item1.getAttribute('data-type');
    const type2 = item2.getAttribute('data-type');
    const id1 = item1.id;
    const id2 = item2.id;

    // 2. Перевірка: Чи не використали "Папку на ПК"?
    if (id1 === 'item-folder' || id2 === 'item-folder') {
        showModal('❌ Помилка!', 'Створювати копію в іншій папці на тому ж комп\'ютері — це не бекап. Якщо згорить жорсткий диск, зникнуть обидві копії.', 'error');
        return;
    }

    // 3. Перевірка: Чи є хоча б один хмарний бекап (офсайт)?
    const hasCloud = (type1 === 'cloud' || type2 === 'cloud');
    
    if (!hasCloud) {
        showModal('🏠 Ризик локальної катастрофи', 'Ви обрали тільки фізичні носії (HDD/USB). Якщо у квартирі станеться пожежа або крадіжка, ви втратите все. Потрібна "Хмара" для принципу "1 офсайт".', 'warning');
        return;
    }

    // 4. Перевірка: Чи різні носії? (Ідеал: Фізичний + Хмара)
    if (type1 === 'cloud' && type2 === 'cloud') {
        // Дві хмари - це непогано, але краще мати і фізичний доступ.
        showModal('☁️ Майже ідеально', 'Дві хмари — це надійно, але повільно при відновленні великих файлів. Краще мати один швидкий локальний диск (HDD) + Хмару.', 'warning');
        // Можна зарахувати як перемогу, але з порадою.
        // Але для 3-2-1 краще 2 РІЗНІ медіа.
        return; 
    }

    // ПЕРЕМОГА: Один фізичний + Одна хмара
    showModal('🏆 Ідеальна стратегія!', 'Вітаємо! Ви використали зовнішній носій для швидкого доступу та хмару для захисту від фізичних загроз. Ваші дані в безпеці.', 'success');
}


// === УПРАВЛІННЯ МОДАЛКОЮ ===

function showModal(title, desc, type) {
    const modal = document.getElementById('result-modal');
    const titleEl = document.getElementById('modal-title');
    const descEl = document.getElementById('modal-desc');
    const iconEl = document.getElementById('modal-icon');
    const contentBox = document.querySelector('.modal-content');
    const finishBtn = document.getElementById('finish-course-btn');

    titleEl.innerText = title;
    descEl.innerText = desc;
    finishBtn.classList.add('hidden'); // Ховаємо кнопку фінішу за замовчуванням

    if (type === 'error') {
        iconEl.innerText = '❌';
        contentBox.style.borderColor = '#ff4757';
    } else if (type === 'warning') {
        iconEl.innerText = '⚠️';
        contentBox.style.borderColor = '#f1c40f';
    } else if (type === 'success') {
        iconEl.innerText = '🎉';
        contentBox.style.borderColor = '#2ecc71';
        finishBtn.classList.remove('hidden'); // Показуємо кнопку фінішу
    }

    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('result-modal').classList.add('hidden');
}