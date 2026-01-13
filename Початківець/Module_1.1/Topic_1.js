        document.getElementById('complete-btn').addEventListener('click', function() {
            localStorage.setItem('task-1-1', 'true'); // Зберігаємо прогрес
            document.querySelector('.content-container').style.opacity = '0';
            document.querySelector('.content-container').style.transform = 'translateY(-20px)';
            setTimeout(() => { window.location.href = 'Topic_2.html'; }, 300);
        });
