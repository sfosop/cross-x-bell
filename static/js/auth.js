// Проверка формы регистрации и входа
document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signup-form');
    const signinForm = document.getElementById('signin-form');

    // Обработка регистрации
    if (signupForm) {
        signupForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Получаем значения полей
            const formData = {
                username: this.querySelector('input[name="username"]').value,
                email: this.querySelector('input[name="email"]').value,
                password: this.querySelector('input[name="password"]').value,
                confirm_password: this.querySelector('input[name="confirm_password"]').value
            };
            
            // Проверка совпадения паролей
            if (formData.password !== formData.confirm_password) {
                showError(signupForm, 'Passwords do not match');
                return;
            }
            
            // Проверка сложности пароля
            if (formData.password.length < 6) {
                showError(signupForm, 'Password must be at least 6 characters long');
                return;
            }
            
            // Проверка email
            if (!isValidEmail(formData.email)) {
                showError(signupForm, 'Please enter a valid email address');
                return;
            }
            
            // Проверка username
            if (formData.username.length < 3) {
                showError(signupForm, 'Username must be at least 3 characters long');
                return;
            }
            
            // Показываем индикатор загрузки
            showLoading(signupForm);
            
            try {
                // Отправляем POST запрос на сервер
                const response = await fetch('/auth/sign-up', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });
                
                // Убираем индикатор загрузки
                hideLoading(signupForm);
                
                // Проверяем ответ сервера
                if (response.ok) {
                    const result = await response.json();
                    showSuccess(signupForm, 'Registration successful! Redirecting...');
                    
                    // Перенаправляем на страницу входа через 2 секунды
                    setTimeout(() => {
                        window.location.href = '/auth/sign-in';
                    }, 2000);
                    
                } else {
                    const errorData = await response.json();
                    showError(signupForm, errorData.error || errorData.message || 'Registration failed. Please try again.');
                }
                
            } catch (error) {
                // Убираем индикатор загрузки
                hideLoading(signupForm);
                
                // Ошибка сети или другая ошибка
                showError(signupForm, 'Network error. Please check your connection and try again.');
                console.error('Registration error:', error);
            }
        });
    }

    // Обработка входа
    if (signinForm) {
        signinForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Получаем значения полей
            const formData = {
                email: this.querySelector('input[name="email"]').value,
                password: this.querySelector('input[name="password"]').value
            };
            
            // Проверка email
            if (!isValidEmail(formData.email)) {
                showError(signinForm, 'Please enter a valid email address');
                return;
            }
            
            // Проверка пароля
            if (formData.password.length < 6) {
                showError(signinForm, 'Password must be at least 6 characters long');
                return;
            }
            
            // Показываем индикатор загрузки
            showLoading(signinForm);
            
            try {
                // Отправляем POST запрос на сервер
                const response = await fetch('/auth/sign-in', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });
                
                // Убираем индикатор загрузки
                hideLoading(signinForm);
                
                // Проверяем ответ сервера
                if (response.ok) {
                    const result = await response.json();
                    showSuccess(signinForm, 'Login successful! Redirecting...');
                    
                    // Перенаправляем на главную страницу через 1 секунду
                    setTimeout(() => {
                        window.location.href = '/';
                    }, 1000);
                    
                } else {
                    const errorData = await response.json();
                    showError(signinForm, errorData.error || errorData.message || 'Login failed. Please check your credentials and try again.');
                }
                
            } catch (error) {
                // Убираем индикатор загрузки
                hideLoading(signinForm);
                
                // Ошибка сети или другая ошибка
                showError(signinForm, 'Network error. Please check your connection and try again.');
                console.error('Login error:', error);
            }
        });
    }

    // Функция проверки email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Функция показа ошибки
    function showError(form, message) {
        // Удаляем предыдущие сообщения
        removeMessages(form);
        
        // Создаем элемент с ошибкой
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            background: rgba(139, 0, 0, 0.8);
            color: white;
            padding: 6px 10px;
            margin-top: 8px;
            border: 1px solid #8B0000;
            text-align: center;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.8px;
        `;
        errorDiv.textContent = message;
        
        // Вставляем перед кнопкой
        const button = form.querySelector('button[type="submit"]');
        form.insertBefore(errorDiv, button);
        
        // Автоматическое скрытие через 5 секунд
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    }
    
    // Функция показа успешного сообщения
    function showSuccess(form, message) {
        removeMessages(form);
        
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            background: rgba(0, 100, 0, 0.8);
            color: white;
            padding: 6px 10px;
            margin-top: 8px;
            border: 1px solid #006400;
            text-align: center;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.8px;
        `;
        successDiv.textContent = message;
        
        const button = form.querySelector('button[type="submit"]');
        form.insertBefore(successDiv, button);
    }
    
    // Функция показа индикатора загрузки
    function showLoading(form) {
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        button.innerHTML = '<span class="loading-spinner"></span> PROCESSING...';
        button.disabled = true;
        
        // Сохраняем оригинальный текст для восстановления
        button.dataset.originalText = originalText;
    }
    
    // Функция скрытия индикатора загрузки
    function hideLoading(form) {
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.dataset.originalText || 'SIGN IN';
        button.textContent = originalText;
        button.disabled = false;
    }
    
    // Функция удаления всех сообщений для конкретной формы
    function removeMessages(form) {
        const messages = form.querySelectorAll('.error-message, .success-message');
        messages.forEach(msg => {
            if (msg.parentNode) {
                msg.remove();
            }
        });
    }
    
    // Добавляем стили для спиннера загрузки
    const style = document.createElement('style');
    style.textContent = `
        .loading-spinner {
            display: inline-block;
            width: 12px;
            height: 12px;
            border: 2px solid rgba(255,255,255,.3);
            border-radius: 50%;
            border-top-color: #fff;
            animation: spin 1s ease-in-out infinite;
            margin-right: 8px;
            vertical-align: middle;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Добавляем стили для инпутов при фокусе
    const inputs = document.querySelectorAll('.form-group input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = 'rgba(255, 255, 255, 0.7)';
            this.style.background = 'rgba(255, 255, 255, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.style.borderColor = '';
            this.style.background = '';
        });
    });
});