// Змінні стану
let selectedApp = null;

// Функція вибору програми (Крок 1)
function selectSoftware(element) {
    // Знімаємо виділення з усіх
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    
    // Виділяємо поточний
    element.classList.add('selected');
    selectedApp = true;
    
    // Активуємо кнопку "Далі"
    document.getElementById('btn-step-1').classList.remove('disabled');
}

// Функція переходу між кроками
function nextStep(stepNumber) {
    // Ховаємо всі кроки
    document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
    
    // Показуємо потрібний
    document.getElementById(`step-${stepNumber}`).classList.add('active');
}

// Логіка перевірки пароля (Крок 2)
const passwordInput = document.getElementById('master-password');
const meterBar = document.getElementById('meter-bar');
const feedback = document.getElementById('password-feedback');
const step2Btn = document.getElementById('btn-step-2');

if (passwordInput) {
    passwordInput.addEventListener('input', function() {
        const val = this.value;
        let strength = 0;

        // Проста логіка оцінки
        if (val.length > 5) strength += 20;
        if (val.length > 10) strength += 30; // Довжина - головне
        if (/[A-Z]/.test(val)) strength += 20; // Велика літера
        if (/[0-9]/.test(val)) strength += 20; // Цифра
        if (/[^A-Za-z0-9]/.test(val)) strength += 10; // Спецсимвол

        // Візуалізація
        meterBar.style.width = strength + '%';
        
        if (strength < 40) {
            meterBar.style.backgroundColor = 'red';
            feedback.innerText = "Слабкий (потрібно більше символів)";
            step2Btn.classList.add('disabled');
        } else if (strength < 80) {
            meterBar.style.backgroundColor = 'orange';
            feedback.innerText = "Нормальний (додайте цифри або символи)";
            step2Btn.classList.add('disabled');
        } else {
            meterBar.style.backgroundColor = '#00bcd4'; // Cyan
            feedback.innerText = "Чудовий пароль! ✅";
            feedback.style.color = '#00bcd4';
            step2Btn.classList.remove('disabled');
        }
    });
}

// Фініш (Крок 3 -> Фінал)
function finishTask() {
    nextStep('final');
}