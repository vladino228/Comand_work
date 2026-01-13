        document.getElementById('complete-btn').addEventListener('click', function() {
            localStorage.setItem('topic-3-done', 'true');
            
            document.querySelector('.content-container').style.opacity = '0';
            document.querySelector('.content-container').style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                window.location.href = 'Topic_4.html'; 
            }, 300);
        });
