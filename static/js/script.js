const images = [
    { src: '../static/img/main-img1-with-logo.jpg', alt: 'Gothic Sneakers Collection 1' },
    { src: '../static/img/main-img2.jpg', alt: 'Gothic Sneakers Collection 2' },
    { src: '../static/img/main-img3.jpg', alt: 'Gothic Sneakers Collection 3' },
    { src: '../static/img/main-img4.jpg', alt: 'Gothic Sneakers Collection 4' },
    { src: '../static/img/main-img5.jpg', alt: 'Gothic Sneakers Collection 5' }
];

let currentIndex = 0;
const sliderImg = document.getElementById('slider-img');
const slidebar = document.getElementById('slidebar');
const slideIndicator = document.getElementById('slide-indicator');
let autoSlideInterval;
let userInteracted = false;
let interactionTimeout;
const NORMAL_INTERVAL = 2750; // 2.25 секунды
const INTERACTION_INTERVAL = 3000; // 7 секунд после взаимодействия

// Инициализация слайд-бара и индикаторов
function initializeSlider() {
    // Очищаем слайд-бар и индикаторы
    slidebar.innerHTML = '';
    slideIndicator.innerHTML = '';
    
    // Создаем миниатюры и индикаторы
    images.forEach((image, index) => {
        // Создаем миниатюру для слайд-бара
        const thumbnail = document.createElement('img');
        thumbnail.src = image.src;
        thumbnail.alt = `Thumbnail ${index + 1}`;
        thumbnail.className = 'thumbnail';
        if (index === 0) thumbnail.classList.add('active');
        
        thumbnail.addEventListener('click', () => {
            userInteracted = true;
            goToSlide(index, true); // true - моментальное переключение
            resetAutoSlide(INTERACTION_INTERVAL);
        });
        
        slidebar.appendChild(thumbnail);
        
        // Создаем индикатор точки
        const dot = document.createElement('div');
        dot.className = 'indicator-dot';
        if (index === 0) dot.classList.add('active');
        
        dot.addEventListener('click', () => {
            userInteracted = true;
            goToSlide(index, true); // true - моментальное переключение
            resetAutoSlide(INTERACTION_INTERVAL);
        });
        
        slideIndicator.appendChild(dot);
    });
}

// Переход к конкретному слайду
function goToSlide(index, instant = false) {
    // Если уже на этом слайде, ничего не делаем
    if (index === currentIndex && !instant) return;
    
    // Очищаем предыдущий таймаут если был
    if (interactionTimeout) {
        clearTimeout(interactionTimeout);
    }
    
    currentIndex = index;
    
    if (instant) {
        // Мгновенное переключение без анимации
        updateSlider();
    } else {
        // Плавное переключение с анимацией
        sliderImg.classList.add('hidden');
        
        setTimeout(() => {
            updateSlider();
        }, 500);
    }
}

// Обновление слайдера
function updateSlider() {
    // Обновляем основное изображение
    sliderImg.src = images[currentIndex].src;
    sliderImg.alt = images[currentIndex].alt;
    
    // Предзагрузка следующего изображения для плавности
    const nextIndex = (currentIndex + 1) % images.length;
    const nextImage = new Image();
    nextImage.src = images[nextIndex].src;
    
    // Убираем класс hidden после загрузки изображения
    sliderImg.onload = () => {
        sliderImg.classList.remove('hidden');
    };
    
    // Обновляем активную миниатюру
    document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
        thumb.classList.toggle('active', index === currentIndex);
    });
    
    // Обновляем активный индикатор
    document.querySelectorAll('.indicator-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

// Следующий слайд
function nextSlide() {
    goToSlide((currentIndex + 1) % images.length);
}

// Предыдущий слайд
function prevSlide() {
    goToSlide((currentIndex - 1 + images.length) % images.length);
}

// Автоматическая смена слайдов
function startAutoSlide(interval = NORMAL_INTERVAL) {
    // Убедимся, что нет предыдущего интервала
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
    }
    
    autoSlideInterval = setInterval(() => {
        // Если пользователь взаимодействовал, ждем дольше
        if (userInteracted) {
            userInteracted = false;
            resetAutoSlide(NORMAL_INTERVAL);
        } else {
            nextSlide();
        }
    }, 2750);
}

// Сброс автоматической смены
function resetAutoSlide(interval = NORMAL_INTERVAL) {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
    }
    
    // Если задан специальный интервал для взаимодействия
    if (interval === INTERACTION_INTERVAL) {
        startAutoSlide(INTERACTION_INTERVAL);
        
        // Сбрасываем обратно к нормальному интервалу через 7 секунд
        interactionTimeout = setTimeout(() => {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
            }
            startAutoSlide(NORMAL_INTERVAL);
            userInteracted = false;
        }, 3000);
    } else {
        startAutoSlide(interval);
    }
}

// Инициализация
// Устанавливаем первое изображение один раз при загрузке
window.addEventListener('DOMContentLoaded', () => {
    initializeSlider();
    
    // Устанавливаем обработчики для кнопок навигации
    document.querySelector('.prev-btn').addEventListener('click', () => {
        userInteracted = true;
        prevSlide();
        resetAutoSlide(INTERACTION_INTERVAL);
    });
    
    document.querySelector('.next-btn').addEventListener('click', () => {
        userInteracted = true;
        nextSlide();
        resetAutoSlide(INTERACTION_INTERVAL);
    });
    
    // Запускаем автоматическую смену слайдов с задержкой
    // чтобы первое изображение показалось только один раз
    setTimeout(() => {
        startAutoSlide(NORMAL_INTERVAL);
    }, 10);
    
    // Останавливаем автопрокрутку при наведении на слайдер
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
            }
            // Очищаем таймаут взаимодействия
            if (interactionTimeout) {
                clearTimeout(interactionTimeout);
            }
        });
        
        // Возобновляем автопрокрутку когда убираем мышь
        sliderContainer.addEventListener('mouseleave', () => {
            resetAutoSlide(NORMAL_INTERVAL);
        });
    }
});

// Предотвращаем двойное выполнение
let initialized = false;
if (!initialized) {
    initialized = true;
}