document.addEventListener('DOMContentLoaded', function() {
    initEventHandlers();
});

function initEventHandlers() {
    setupSearch();
    setupHeaderActions();
    setupCartButtons();
    setupBookmarkButtons();
    setupNewsButtons();
    setupSubscribeButtons();
    setupNavigationArrows();
    setupShowAllLinks();
    setupNavLinks();
    setupFooterLinks();
}

function setupSearch() {
    const searchInput = document.querySelector('.header-search input');
    const searchButton = document.querySelector('.search-btn');
    
    if (!searchButton || !searchInput) return;
    
    const performSearch = () => {
        const query = searchInput.value.trim();
        if (query) {
            alert(`Поиск: ${query}\n(В реальном проекте здесь будет переход на страницу поиска)`);
        }
    };
    
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
}

function setupHeaderActions() {
    const actions = [
        { selector: '.action-item.cart', message: 'Корзина' },
        { selector: '.action-item.favorites', message: 'Отложенные товары' },
        { selector: '.action-item.sign-in', message: 'Вход в личный кабинет' }
    ];
    
    actions.forEach(({ selector, message }) => {
        const element = document.querySelector(selector);
        if (element) {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                alert(`${message}\n(В реальном проекте здесь будет переход на соответствующую страницу)`);
            });
        }
    });
}

function setupCartButtons() {
    const cartButtons = document.querySelectorAll('.btn-cart-new, .btn-add-to-cart-day');
    
    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const bookCard = this.closest('.book-card-new, .book-of-day-block');
            const titleElement = bookCard?.querySelector('.book-title-new, .book-day-book-title');
            const bookTitle = titleElement?.textContent.trim() || 'Книга';
            
            alert(`Товар "${bookTitle}" добавлен в корзину`);
        });
    });
}

function setupBookmarkButtons() {
    const bookmarkButtons = document.querySelectorAll('.btn-bookmark-new, .btn-bookmark-day');
    
    bookmarkButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const bookCard = this.closest('.book-card-new, .book-of-day-block');
            const titleElement = bookCard?.querySelector('.book-title-new, .book-day-book-title');
            const bookTitle = titleElement?.textContent.trim() || 'Книга';
            
            alert(`Товар "${bookTitle}" добавлен в отложенные`);
        });
    });
}

function setupNewsButtons() {
    const newsButtons = document.querySelectorAll('.news-read-btn');
    
    newsButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const newsCard = this.closest('.news-card-new');
            const titleElement = newsCard?.querySelector('.news-title-new');
            const newsTitle = titleElement?.textContent.trim() || 'Новость';
            
            alert(`Чтение новости: "${newsTitle}"\n(В реальном проекте здесь будет переход на страницу новости)`);
        });
    });
}

function setupSubscribeButtons() {
    const subscribeButtons = [
        { button: '.newsletter-btn', input: '.newsletter-input' },
        { button: '.footer-subscribe-btn', input: '.footer-subscribe-input' }
    ];
    
    subscribeButtons.forEach(({ button, input }) => {
        const btnElement = document.querySelector(button);
        if (btnElement) {
            btnElement.addEventListener('click', (e) => {
                e.preventDefault();
                const inputElement = document.querySelector(input);
                const email = inputElement?.value.trim() || '';
                
                if (email) {
                    alert(`Подписка оформлена на email: ${email}`);
                    if (inputElement) inputElement.value = '';
                } else {
                    alert('Пожалуйста, введите email для подписки');
                }
            });
        }
    });
}

function setupNavigationArrows() {
    const arrowButtons = document.querySelectorAll('.promo-arrow, .slider-arrow');
    
    arrowButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const isLeft = this.classList.contains('promo-arrow-left') || 
                          this.classList.contains('slider-arrow-left');
            const direction = isLeft ? 'влево' : 'вправо';
            
            alert(`Навигация ${direction}\n(В реальном проекте здесь будет переключение слайдера)`);
        });
    });
}

function setupShowAllLinks() {
    const showAllLinks = document.querySelectorAll('.show-all-link');
    
    showAllLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const section = this.closest('.new-arrivals, .coming-soon');
            const titleElement = section?.querySelector('.new-arrivals-title');
            const sectionName = titleElement?.textContent.trim().toLowerCase() || 'раздела';
            
            alert(`Показать все книги ${sectionName}\n(В реальном проекте будет переход на страницу раздела)`);
        });
    });
}

function setupNavLinks() {
    const navLinks = document.querySelectorAll('.nav-link, .top-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent.trim();
            alert(`${linkText}\n(В реальном проекте здесь будет переход на соответствующую страницу)`);
        });
    });
}

function setupFooterLinks() {
    const footerLinks = document.querySelectorAll('.footer-links a, .price-list-link, .contact-link, .legal-link');
    
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent.trim();
            alert(`${linkText}\n(В реальном проекте здесь будет переход на соответствующую страницу)`);
        });
    });
}
