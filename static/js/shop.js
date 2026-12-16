// Загрузка товаров для магазина
document.addEventListener('DOMContentLoaded', function() {
    // Товары для отображения (можно заменить на загрузку с сервера)
    const products = [
        {
            id: 1,
            name: "Balenciaga Track 1.0",
            description: "Black leather sneakers with silver accents",
            price: "$299",
            image: "../static/img/product1.jpg",
            badge: "LIMITED",
            category: "limited"
        },
        {
            id: 2,
            name: "Balenciaga Defender Black",
            description: "Minimalist design with gothic embroidery",
            price: "$249",
            image: "../static/img/product2.jpg",
            badge: "NEW",
            category: "classic"
        },
        {
            id: 3,
            name: "New Balance 1906U \"Triple Black\"",
            description: "High-top sneakers with chain details",
            price: "$349",
            image: "../static/img/product3.jpg",
            badge: "LUXURY",
            category: "luxury"
        },
        {
            id: 4,
            name: "LOUIS VUITTON Trainer Black",
            description: "Matte black with reflective elements",
            price: "$279",
            image: "../static/img/product4.jpg",
            badge: "LIMITED",
            category: "limited"
        },
        {
            id: 5,
            name: "Stranger Things x Vans SK8 Reissue",
            description: "Lightweight with cross pattern",
            price: "$229",
            image: "../static/img/product5.jpg",
            badge: null,
            category: "limited"
        },
        {
            id: 6,
            name: "GRAVEYARD SHIFT",
            description: "Premium leather with metal eyelets",
            price: "$319",
            image: "../static/img/product6.jpg",
            badge: "LUXURY",
            category: "luxury"
        }
    ];

    // Загружаем товары в сетку
    loadProducts(products);
    
    // Обработчики фильтров
    setupFilters();
    
    // Обработчики пагинации
    setupPagination();
    
    // Обработчики добавления в корзину
    setupCartButtons();
});

function loadProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// В функции createProductCard добавьте:
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = product.id;
    card.dataset.category = product.category;
    
    let badgeHTML = '';
    if (product.badge) {
        badgeHTML = `<div class="product-badge">${product.badge}</div>`;
    }
    
    card.innerHTML = `
        ${badgeHTML}
        <img src="${product.image}" alt="${product.name}" class="product-image loading">
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price}</div>
            <div class="product-actions">
                <button class="btn-add-cart" data-id="${product.id}">ADD TO CART</button>
                <button class="btn-view" data-id="${product.id}">VIEW</button>
            </div>
        </div>
    `;
    
    // Предзагрузка изображения
    const img = card.querySelector('.product-image');
    const tempImage = new Image();
    tempImage.src = product.image;
    tempImage.onload = function() {
        img.classList.remove('loading');
    };
    tempImage.onerror = function() {
        img.classList.remove('loading');
        img.src = '../static/img/default-product.jpg'; // Резервное изображение
    };
    
    return card;
}

function setupFilters() {
    const categorySelect = document.querySelector('.gothic-select');
    const sizeSelect = document.querySelectorAll('.gothic-select')[1];
    const sortSelect = document.querySelectorAll('.gothic-select')[2];
    
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            console.log('Category selected:', this.value);
            // Здесь будет логика фильтрации
        });
    }
    
    if (sizeSelect) {
        sizeSelect.addEventListener('change', function() {
            console.log('Size selected:', this.value);
            // Здесь будет логика фильтрации по размеру
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            console.log('Sort selected:', this.value);
            // Здесь будет логика сортировки
        });
    }
}

function setupPagination() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            console.log('Previous page');
            // Здесь будет логика пагинации
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            console.log('Next page');
            // Здесь будет логика пагинации
        });
    }
}

function setupCartButtons() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-add-cart')) {
            const productId = e.target.dataset.id;
            addToCart(productId);
        }
        
        if (e.target.classList.contains('btn-view')) {
            const productId = e.target.dataset.id;
            viewProduct(productId);
        }
    });
}

function addToCart(productId) {
    console.log('Adding to cart:', productId);
    // Здесь будет логика добавления в корзину
    alert('Product added to cart!');
}

function viewProduct(productId) {
    console.log('Viewing product:', productId);
    // Здесь будет логика просмотра деталей товара
    window.location.href = `/product/${productId}`;
}


