        document.getElementById('complete-btn').addEventListener('click', function() {
            // Зберігаємо, що тема 2 пройдена
            localStorage.setItem('task-1-2', 'true');
            
            // Анімація
            document.querySelector('.content-container').style.opacity = '0';
            document.querySelector('.content-container').style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                window.location.href = 'Topic_3.html'; 
            }, 300);
        });
