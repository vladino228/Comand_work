        document.addEventListener('DOMContentLoaded', function () {
            const accordionItems = document.querySelectorAll('.module-item');

            accordionItems.forEach(item => {
                const header = item.querySelector('.module-header');
                const body = item.querySelector('.module-body');

                header.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');
                    
                    if (!isActive) {
                        item.classList.add('active');
                        body.style.maxHeight = body.scrollHeight + 'px';
                    } else {
                        item.classList.remove('active');
                        body.style.maxHeight = 0;
                    }
                });
            });

            const startButton = document.getElementById('start-course-btn');
            const firstModule = document.getElementById('module-1-1');

            if (startButton && firstModule) {
                startButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    if (!firstModule.classList.contains('active')) {
                        firstModule.querySelector('.module-header').click();
                    }
                    
                    firstModule.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                });
            }
        });