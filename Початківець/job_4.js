// База даних для генерації
const lures = ["google", "facebook", "apple", "privat24", "netflix", "instagram", "paypal", "microsoft"];
const maliciousDomains = ["secure-verify.net", "identity-check.com", "account-update.org", "login-portal.site", "safety-alert.io"];
const paths = ["/verify", "/login", "/security/confirm", "/identity/check"];

let targetDomain = "";

function generateFakeUrl() {
    const lure = lures[Math.floor(Math.random() * lures.length)];
    targetDomain = maliciousDomains[Math.floor(Math.random() * maliciousDomains.length)];
    const path = paths[Math.floor(Math.random() * paths.length)];
    
    // Створюємо складну структуру: https://lure.com.maliciousdomain.com/path
    return `https://${lure}.com.${targetDomain}${path}`;
}

window.onload = function() {
    const urlDisplay = document.getElementById('generated-url');
    urlDisplay.innerText = generateFakeUrl();
};

function verifyDomain() {
    const input = document.getElementById('domain-input').value.trim().toLowerCase();
    const feedback = document.getElementById('feedback');
    feedback.classList.remove('hidden');

    if (input === targetDomain) {
        feedback.innerHTML = `✅ <b>Правильно!</b> Ви успішно виокремили справжній домен. <br><small>Пам'ятайте: все, що стоїть перед головним доменом — це лише піддомени, які шахраї можуть назвати як завгодно (навіть google.com).</small>`;
        feedback.className = "feedback-msg success";
        
        // Перехід до останнього завдання через 4 секунди
        setTimeout(() => {
            window.location.href = "job_5.html";
        }, 4000);
    } else {
        feedback.innerHTML = `❌ <b>Помилка.</b> Спробуйте ще раз. <br><small>Підказка: Домен знаходиться безпосередньо перед першим поодиноким слешем <b>/</b> та включає розширення (наприклад, .net або .com).</small>`;
        feedback.className = "feedback-msg error";
    }
}