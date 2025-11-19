// === Глобальные переменные ===
let cart = [];
let cartIcon = null;
let cartDropdown = null;

// === Инициализация при загрузке ===
document.addEventListener('DOMContentLoaded', () => {
    // Создаём иконку корзины один раз
    createCartIcon();

    // Применяем изменения к продуктам
    updateProductCards();

    // Настраиваем кнопки "Подробнее"
    setupDetailButtons();
});

// === Обновление карточек продуктов ===
function updateProductCards() {
    // Убираем AirPods Max и заменяем AirPods Pro → AirPods Pro 2
    const detailCards = document.querySelectorAll('#product-detail-page .detail-card h3');
    detailCards.forEach(card => {
        if (card.textContent === 'AirPods Max') {
            card.closest('.detail-card').remove();
        } else if (card.textContent === 'AirPods Pro') {
            card.textContent = 'AirPods Pro 2';
        }
    });

    // Добавляем кнопки "В корзину"
    const productCards = document.querySelectorAll('#product-detail-page .detail-card');
    productCards.forEach(card => {
        // Убираем дубли, если переключались на страницу несколько раз
        if (card.querySelector('.btn-cart')) return;

        const buyBtn = document.createElement('button');
        buyBtn.className = 'btn btn-secondary btn-cart';
        buyBtn.textContent = 'В корзину';
        buyBtn.style.marginTop = '10px';
        buyBtn.addEventListener('click', () => addToCart(card));
        card.appendChild(buyBtn);
    });
}

// === Создание иконки корзины (вызывается один раз) ===
function createCartIcon() {
    // Ищем навбар на любой странице
    const navLinks = document.querySelector('.navbar .nav-links');
    if (!navLinks || navLinks.querySelector('.cart-icon')) return;

    cartIcon = document.createElement('div');
    cartIcon.className = 'cart-icon';
    cartIcon.style.cursor = 'pointer';
    cartIcon.style.marginLeft = '20px';
    cartIcon.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 2L3 6V20C3 20.5523 3.44772 21 4 21H20C20.5523 21 21 20.5523 21 20V6L18 2H6Z" stroke="#1d1d1f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M3 6H21" stroke="#1d1d1f" stroke-width="2" stroke-linecap="round"/>
            <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="#1d1d1f" stroke-width="2" stroke-linecap="round"/>
        </svg>
    `;
    navLinks.appendChild(cartIcon);

    // Создаём дропдаун корзины один раз
    cartDropdown = document.createElement('div');
    cartDropdown.id = 'cart-dropdown';
    cartDropdown.style.cssText = `
        position: absolute;
        top: 44px;
        right: 22px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        padding: 16px;
        width: 300px;
        max-height: 400px;
        overflow-y: auto;
        display: none;
        z-index: 2000;
        font-size: 14px;
    `;
    document.body.appendChild(cartDropdown);

    cartIcon.addEventListener('click', toggleCartDropdown);

    // Закрытие при клике вне корзины
    document.addEventListener('click', (e) => {
        if (
            cartDropdown.style.display === 'block' &&
            !cartIcon.contains(e.target) &&
            !cartDropdown.contains(e.target)
        ) {
            cartDropdown.style.display = 'none';
        }
    });
}

// === Переключение страниц (корзина остаётся) ===
function showPage(pageId) {
    // Скрываем все страницы
    document.getElementById('main-page').style.display = 'none';
    document.getElementById('product-detail-page').style.display = 'none';
    document.getElementById('tech-page').style.display = 'none';
    document.getElementById('support-page').style.display = 'none';

    // Показываем нужную
    if (pageId === 'main') {
        document.getElementById('main-page').style.display = 'block';
    } else if (pageId === 'product-detail') {
        document.getElementById('product-detail-page').style.display = 'block';
        // Обновляем продукты (на случай повторного входа)
        updateProductCards();
    } else if (pageId === 'tech') {
        document.getElementById('tech-page').style.display = 'block';
    } else if (pageId === 'support') {
        document.getElementById('support-page').style.display = 'block';
    }

    // Корзина НЕ скрывается автоматически!
    // Она остаётся открытой, если пользователь этого не отменил
}

// === Функции корзины ===
function addToCart(card) {
    const name = card.querySelector('h3').textContent;
    const desc = card.querySelector('p').textContent;

    let imgSrc = '';
    if (name.includes('AirPods Pro 2')) {
        imgSrc = 'https://placehold.co/80/000000/FFFFFF?text=AP2';
    } else if (name.includes('AirPods (3-го поколения)')) {
        imgSrc = 'https://placehold.co/80/000000/FFFFFF?text=AP3';
    } else if (name.includes('iPhone')) {
        imgSrc = 'https://placehold.co/80/000000/FFFFFF?text=iPhone';
    } else {
        imgSrc = 'https://placehold.co/80/cccccc/000000?text=?';
    }

    cart.push({ name, desc, img: imgSrc });
    updateCartUI();
    showCartDropdown();
}

function toggleCartDropdown() {
    cartDropdown.style.display = cartDropdown.style.display === 'block' ? 'none' : 'block';
}

function showCartDropdown() {
    cartDropdown.style.display = 'block';
}

function updateCartUI() {
    if (!cartDropdown) return;

    if (cart.length === 0) {
        cartDropdown.innerHTML = '<p>Корзина пуста</p>';
        return;
    }

    let html = '<h4 style="margin-bottom:12px;">Ваш заказ:</h4>';
    cart.forEach((item, index) => {
        html += `
            <div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid #eee;position:relative;">
                <img src="${item.img}" width="40" height="40" style="border-radius:6px;">
                <div style="flex:1;">
                    <strong>${item.name}</strong><br>
                    <small style="color:#86868b;">${item.desc}</small>
                </div>
                <button class="remove-from-cart" data-index="${index}" 
                    style="background:none;border:none;font-size:20px;color:#ff3b30;cursor:pointer;padding:0;width:24px;height:24px;display:flex;align-items:center;justify-content:center;">
                    &times;
                </button>
            </div>
        `;
    });

    html += `
        <button id="order-btn" style="
            width:100%;
            margin-top:16px;
            padding:10px;
            background:#0071e3;
            color:white;
            border:none;
            border-radius:8px;
            font-weight:500;
            cursor:pointer;
        ">Заказать в Telegram</button>
    `;

    cartDropdown.innerHTML = html;

    // Удаляем старые обработчики (на всякий случай)
    document.querySelectorAll('.remove-from-cart').forEach(btn => {
        btn.onclick = null;
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = parseInt(btn.getAttribute('data-index'));
            removeFromCart(index);
        });
    });

    document.getElementById('order-btn')?.addEventListener('click', () => {
        window.open('https://t.me/hzjsnsb', '_blank');
    });
}

function removeFromCart(index) {
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        updateCartUI();
    }
}

// === Характеристики ===
function setupDetailButtons() {
    // Удаляем старые обработчики (предотвращаем дубли)
    document.querySelectorAll('.detail-card .btn-primary, .tech-card .btn-primary').forEach(btn => {
        btn.classList.add('specs-btn');
        const hasHandler = btn.dataset.handler;
        if (!hasHandler) {
            btn.dataset.handler = 'true';
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = btn.closest('.detail-card, .tech-card');
                const name = card.querySelector('h3').textContent;
                showSpecsModal(name);
            });
        }
    });
}

function showSpecsModal(productName) {
    const oldModal = document.getElementById('specs-modal');
    if (oldModal) oldModal.remove();

    const specs = getSpecsByProductName(productName);
    if (!specs) return;

    const modal = document.createElement('div');
    modal.id = 'specs-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(0,0,0,0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        padding: 20px;
    `;

    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 18px;
            padding: 30px;
            max-width: 600px;
            width: 100%;
            max-height: 80vh;
            overflow-y: auto;
        ">
            <h2 style="margin-bottom:16px;">${productName}</h2>
            <ul style="text-align:left; line-height:1.6;">
                ${specs.map(s => `<li>${s}</li>`).join('')}
            </ul>
            <button id="close-modal" style="
                margin-top:20px;
                padding:8px 20px;
                background:#0071e3;
                color:white;
                border:none;
                border-radius:20px;
                cursor:pointer;
            ">Закрыть</button>
        </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('close-modal').addEventListener('click', () => modal.remove());
}

function getSpecsByProductName(name) {
    if (name.includes('AirPods Pro 2')) {
        return [
            'Чип H2 для улучшенного звука',
            'Активное шумоподавление до 2x эффективнее',
            'Adaptive Audio — автоматическая настройка звука',
            'Пространственный звук с динамическим отслеживанием головы',
            'До 6 часов прослушивания без подзарядки',
            'Чехол с динамиком и U1 чипом для точного поиска'
        ];
    } else if (name.includes('AirPods (3-го поколения)')) {
        return [
            'Конструкция с открытым наконечником',
            'Пространственный звук с динамическим отслеживанием',
            'Устойчивость к поту и воде (IPX4)',
            'До 6 часов прослушивания',
            'Быстрая зарядка: 5 мин — 1 час работы',
            'Автоматическое переключение между устройствами Apple'
        ];
    } else if (name.includes('iPhone')) {
        return [
            'Экран Super Retina XDR OLED',
            'Чип A14 / A15 / A16 (в зависимости от модели)',
            'Поддержка 5G',
            'Face ID',
            'MagSafe (начиная с iPhone 12)',
            'Улучшенная система камер с ночной съёмкой'
        ];
    }
    return [
        'Информация о характеристиках недоступна',
        'Свяжитесь с поддержкой для уточнения'
    ];
}