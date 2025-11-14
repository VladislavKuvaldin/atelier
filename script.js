// Обработчик события DOMContentLoaded гарантирует, что скрипт выполнится только после полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // --- МОБИЛЬНОЕ МЕНЮ ---
    // Получение элементов бургер-меню и мобильного меню
    const burger = document.querySelector('.burger');
    const mobileMenu = document.querySelector('.mobile-menu');

    // Обработчик клика по бургер-кнопке
    burger.addEventListener('click', function() {
        // Переключение класса 'active' у бургер-кнопки (анимация открытия/закрытия)
        this.classList.toggle('active');
        // Переключение класса 'show' у мобильного меню (отображение/скрытие)
        mobileMenu.classList.toggle('show');
        // Блокировка прокрутки страницы при открытом меню
        document.body.style.overflow = mobileMenu.classList.contains('show') ? 'hidden' : 'auto';
    });

    // Закрытие мобильного меню при клике на ссылку
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('show');
            document.body.style.overflow = 'auto';
        });
    });

    // --- LIGHTBOX ГАЛЕРЕЯ ---
    // Получение всех элементов галереи
    const galleryItems = document.querySelectorAll('.gallery-item');
    // Создание контейнера для модального окна
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    // HTML-структура Lightbox (кнопки закрытия, навигации и изображение)
    lightbox.innerHTML = `
        <span class="close-lightbox">&times;</span>
        <span class="prev">&#10094;</span>
        <span class="next">&#10095;</span>
        <div class="lightbox-content">
            <img class="lightbox-img" src="" alt="">
        </div>
    `;
    // Добавление Lightbox в конец body
    document.body.appendChild(lightbox);

    // Хранение индекса текущего изображения и массива ссылок на изображения
    let currentImageIndex = 0;
    const images = Array.from(galleryItems).map(item => item.querySelector('img').src);

    // --- ОТКРЫТИЕ ИЗОБРАЖЕНИЙ В LIGHTBOX ---
    // Обработчик клика по элементам галереи
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Установка текущего индекса изображения
            currentImageIndex = index;
            // Обновление источника изображения в Lightbox
            updateLightboxImage();
            // Показ Lightbox
            lightbox.classList.add('show');
            // Блокировка скролла страницы
            document.body.style.overflow = 'hidden';
        });
    });

    // --- ФУНКЦИЯ ОБНОВЛЕНИЯ ИЗОБРАЖЕНИЯ ---
    function updateLightboxImage() {
        // Обновление src у изображения в Lightbox
        const lightboxImg = document.querySelector('.lightbox-img');
        lightboxImg.src = images[currentImageIndex];
    }

    // --- ЗАКРЫТИЕ LIGHTBOX ---
    // Обработчик клика по крестику
    document.querySelector('.close-lightbox').addEventListener('click', () => {
        lightbox.classList.remove('show');
        document.body.style.overflow = 'auto';
    });

    // --- НАВИГАЦИЯ ПО ГАЛЕРЕЕ ---
    // Обработчики клика по стрелкам "Назад"
    document.querySelector('.prev').addEventListener('click', (e) => {
        e.stopPropagation(); // Предотвращение всплытия события
        // Обновление индекса с циклическим переходом
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    });

    // Обработчики клика по стрелкам "Вперёд"
    document.querySelector('.next').addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
    });

    // --- ЗАКРЫТИЕ ПРИ КЛИКЕ ВНЕ ИЗОБРАЖЕНИЯ ---
    lightbox.addEventListener('click', (e) => {
        // Закрытие Lightbox при клике на затемнённый фон
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });

    // --- КЛАВИАТУРНАЯ НАВИГАЦИЯ ---
    // Обработка событий клавиатуры для Lightbox
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('show')) {
            // Закрытие по ESC
            if (e.key === 'Escape') {
                lightbox.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
            // Переключение влево по ArrowLeft
            else if (e.key === 'ArrowLeft') {
                currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
                updateLightboxImage();
            }
            // Переключение вправо по ArrowRight
            else if (e.key === 'ArrowRight') {
                currentImageIndex = (currentImageIndex + 1) % images.length;
                updateLightboxImage();
            }
        }
    });

    // --- АНИМАЦИЯ ПРИ СКРОЛЛЕ ---
    // Функция анимации элементов при прокрутке
    const animateOnScroll = function() {
        // Выборка анимируемых элементов
        const elements = document.querySelectorAll('.service-card, .team-member, .contact-card');

        elements.forEach(element => {
            // Позиция элемента относительно экрана
            const elementPosition = element.getBoundingClientRect().top;
            // Порог активации анимации
            const screenPosition = window.innerHeight / 1.2;

            // Запуск анимации при достижении порога
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // --- НАЧАЛЬНЫЕ СТИЛИ ДЛЯ АНИМАЦИИ ---
    // Установка начального состояния анимируемых элементов
    document.querySelectorAll('.service-card, .team-member, .contact-card').forEach(element => {
        element.style.opacity = '0'; // Прозрачность
        element.style.transform = 'translateY(20px)'; // Смещение вниз
        element.style.transition = 'all 0.6s ease'; // Плавность анимации
    });

    // --- ИНИЦИАЛИЗАЦИЯ АНИМАЦИИ ---
    // Подписка на событие scroll
    window.addEventListener('scroll', animateOnScroll);
    // Первичный запуск анимации при загрузке
    animateOnScroll();
});