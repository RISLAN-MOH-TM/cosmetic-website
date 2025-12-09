// Initialize products from localStorage or use default products
let products = JSON.parse(localStorage.getItem('products')) || [
    {
        id: 1,
        name: "Hydrating Face Cream",
        category: "cream",
        price: 2950,
        stock: 50,
        description: "Deeply moisturizing face cream with hyaluronic acid and vitamin E for all skin types.",
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400"
    },
    {
        id: 2,
        name: "Matte Lipstick Set",
        category: "makeup",
        price: 1850,
        stock: 35,
        description: "Long-lasting matte lipstick collection with 5 stunning shades for every occasion.",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400"
    },
    {
        id: 3,
        name: "Vitamin C Serum",
        category: "skincare",
        price: 3450,
        stock: 42,
        description: "Brightening serum with 20% vitamin C to reduce dark spots and improve skin tone.",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400"
    },
    {
        id: 4,
        name: "Anti-Aging Night Cream",
        category: "cream",
        price: 3750,
        stock: 28,
        description: "Rich night cream with retinol and peptides to reduce fine lines and wrinkles.",
        image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400"
    },
    {
        id: 5,
        name: "Eyeshadow Palette",
        category: "makeup",
        price: 2650,
        stock: 20,
        description: "Professional 12-color eyeshadow palette with shimmer and matte finishes.",
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400"
    },
    {
        id: 6,
        name: "Cleansing Foam",
        category: "skincare",
        price: 1450,
        stock: 60,
        description: "Gentle foaming cleanser that removes makeup and impurities without drying.",
        image: "https://images.unsplash.com/photo-1556228852-80a5e2c3c6c1?w=400"
    },
    {
        id: 7,
        name: "BB Cream SPF 30",
        category: "cream",
        price: 2250,
        stock: 45,
        description: "Multi-purpose BB cream with sun protection and light coverage.",
        image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400"
    },
    {
        id: 8,
        name: "Mascara Volumizing",
        category: "makeup",
        price: 1650,
        stock: 55,
        description: "Volumizing mascara for dramatic lashes with long-lasting formula.",
        image: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=400"
    },
    {
        id: 9,
        name: "Rose Gold Perfume",
        category: "fragrance",
        price: 4950,
        stock: 30,
        description: "Elegant floral fragrance with notes of rose, jasmine, and vanilla. Long-lasting scent.",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400"
    },
    {
        id: 10,
        name: "Luxury Body Spray",
        category: "fragrance",
        price: 1950,
        stock: 45,
        description: "Refreshing body spray with citrus and floral notes. Perfect for daily use.",
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400"
    },
    {
        id: 11,
        name: "Argan Oil Hair Serum",
        category: "haircare",
        price: 2850,
        stock: 38,
        description: "Nourishing hair serum with pure argan oil for smooth, shiny, and healthy hair.",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400"
    },
    {
        id: 12,
        name: "Keratin Shampoo",
        category: "haircare",
        price: 1750,
        stock: 52,
        description: "Strengthening shampoo with keratin protein for damaged and weak hair.",
        image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400"
    },
    {
        id: 13,
        name: "Deep Conditioning Mask",
        category: "haircare",
        price: 2450,
        stock: 40,
        description: "Intensive hair mask for deep hydration and repair. Use weekly for best results.",
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400"
    },
    {
        id: 14,
        name: "Foundation Liquid",
        category: "makeup",
        price: 2950,
        stock: 33,
        description: "Full coverage liquid foundation with SPF 15. Available in multiple shades.",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400"
    },
    {
        id: 15,
        name: "Blush & Highlighter Duo",
        category: "makeup",
        price: 1950,
        stock: 28,
        description: "Dual-purpose compact with blush and highlighter for a radiant glow.",
        image: "https://images.unsplash.com/photo-1596704017254-9b121068ec31?w=400"
    },
    {
        id: 16,
        name: "Hyaluronic Acid Moisturizer",
        category: "skincare",
        price: 3250,
        stock: 36,
        description: "Lightweight moisturizer with hyaluronic acid for intense hydration.",
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=400"
    },
    {
        id: 17,
        name: "Exfoliating Face Scrub",
        category: "skincare",
        price: 1650,
        stock: 48,
        description: "Gentle exfoliating scrub with natural ingredients to remove dead skin cells.",
        image: "https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=400"
    },
    {
        id: 18,
        name: "Eye Cream Anti-Puffiness",
        category: "cream",
        price: 2750,
        stock: 32,
        description: "Cooling eye cream to reduce puffiness and dark circles. Caffeine-infused formula.",
        image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400"
    },
    {
        id: 19,
        name: "Vanilla Musk Perfume",
        category: "fragrance",
        price: 5450,
        stock: 25,
        description: "Warm and sensual fragrance with vanilla, musk, and amber notes.",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400"
    },
    {
        id: 20,
        name: "Hair Growth Oil",
        category: "haircare",
        price: 2250,
        stock: 44,
        description: "Natural oil blend to promote hair growth and prevent hair fall.",
        image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400"
    }
];

// Save products to localStorage
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

// Format price in Sri Lankan Rupees
function formatPrice(price) {
    return 'Rs. ' + price.toLocaleString('en-LK', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Display products
function displayProducts(filter = 'all') {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;

    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    const filteredProducts = products.filter(product => {
        const matchesFilter = filter === 'all' || product.category === filter;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm);
        return matchesFilter && matchesSearch;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; font-size: 1.2rem; color: #666;">No products found.</p>';
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/400x250?text=No+Image'">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <span class="product-stock ${product.stock === 0 ? 'out-of-stock' : ''}">
                        ${product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                    </span>
                </div>
            </div>
        </div>
    `).join('');

    // Add click event to product cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            showProductModal(productId);
        });
    });
}

// Show product modal
function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalCategory').textContent = product.category;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = formatPrice(product.price);
    document.getElementById('modalStock').textContent = product.stock > 0 ? 
        `In Stock: ${product.stock} units` : 'Out of Stock';
    document.getElementById('modalStock').className = product.stock > 0 ? 
        'modal-stock' : 'modal-stock out-of-stock';

    modal.style.display = 'block';
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Display products
    displayProducts();

    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            displayProducts(this.dataset.filter);
        });
    });

    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            document.querySelector(`[data-filter="${category}"]`)?.click();
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
            displayProducts(activeFilter);
        });
    }

    // Modal close
    const modal = document.getElementById('productModal');
    const closeBtn = modal?.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
