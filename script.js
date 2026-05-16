// ===== INITIAL DATA =====
const initialProducts = [
    {
        id: 1,
        name: "Classic Suit",
        price: 299.99,
        category: "men",
        rating: 4.8,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Navy", "Gray"],
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop"
    },
    {
        id: 2,
        name: "Elegant Dress",
        price: 249.99,
        category: "women",
        rating: 4.9,
        sizes: ["XS", "S", "M", "L"],
        colors: ["Red", "Black", "White"],
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop"
    },
    {
        id: 3,
        name: "Urban Hoodie",
        price: 89.99,
        category: "streetwear",
        rating: 4.7,
        sizes: ["M", "L", "XL", "XXL"],
        colors: ["Black", "Gray", "White"],
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=600&fit=crop"
    },
    {
        id: 4,
        name: "Designer Blazer",
        price: 499.99,
        category: "luxury",
        rating: 5.0,
        sizes: ["S", "M", "L"],
        colors: ["Black", "Burgundy"],
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=600&fit=crop"
    },
    {
        id: 5,
        name: "Silk Kurta",
        price: 179.99,
        category: "traditional",
        rating: 4.6,
        sizes: ["M", "L", "XL"],
        colors: ["White", "Cream", "Gold"],
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&h=600&fit=crop"
    },
    {
        id: 6,
        name: "Linen Shirt",
        price: 79.99,
        category: "summer",
        rating: 4.5,
        sizes: ["S", "M", "L", "XL"],
        colors: ["White", "Blue", "Beige"],
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=600&fit=crop"
    },
    {
        id: 7,
        name: "Leather Jacket",
        price: 399.99,
        category: "men",
        rating: 4.9,
        sizes: ["M", "L", "XL"],
        colors: ["Black", "Brown"],
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop"
    },
    {
        id: 8,
        name: "Evening Gown",
        price: 599.99,
        category: "luxury",
        rating: 5.0,
        sizes: ["XS", "S", "M"],
        colors: ["Gold", "Silver", "Black"],
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&h=600&fit=crop"
    },
    {
        id: 9,
        name: "Denim Jacket",
        price: 129.99,
        category: "streetwear",
        rating: 4.6,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Blue", "Black"],
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&h=600&fit=crop"
    },
    {
        id: 10,
        name: "Maxi Dress",
        price: 159.99,
        category: "women",
        rating: 4.7,
        sizes: ["S", "M", "L"],
        colors: ["Floral", "Black", "Navy"],
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=600&fit=crop"
    },
    {
        id: 11,
        name: "Beach Shorts",
        price: 49.99,
        category: "summer",
        rating: 4.4,
        sizes: ["M", "L", "XL"],
        colors: ["Blue", "Green", "Orange"],
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=600&fit=crop"
    },
    {
        id: 12,
        name: "Embroidered Sherwani",
        price: 449.99,
        category: "traditional",
        rating: 4.8,
        sizes: ["M", "L", "XL"],
        colors: ["Maroon", "Gold", "Cream"],
        image: "https://images.unsplash.com/photo-1622519407650-3df9883f76e5?w=500&h=600&fit=crop"
    },
    {
        id: 13,
        name: "Bridal Gown",
        price: 1299.99,
        category: "bridal",
        rating: 5.0,
        sizes: ["XS", "S", "M", "L"],
        colors: ["White", "Ivory", "Champagne"],
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=600&fit=crop"
    },
    {
        id: 14,
        name: "Wedding Lehenga",
        price: 899.99,
        category: "bridal",
        rating: 4.9,
        sizes: ["S", "M", "L"],
        colors: ["Red", "Pink", "Gold"],
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&h=600&fit=crop"
    },
    {
        id: 15,
        name: "Bridal Veil Set",
        price: 299.99,
        category: "bridal",
        rating: 4.7,
        sizes: ["One Size"],
        colors: ["White", "Ivory"],
        image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500&h=600&fit=crop"
    }
];

// ===== STATE MANAGEMENT =====
let products = [];
let cart = [];
let wishlist = [];
let currentFilter = 'all';

// ===== INITIALIZE APP =====
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    renderProducts();
    setupEventListeners();
    updateCartCount();
    updateWishlistCount();
});

// ===== DATA MANAGEMENT =====
function loadData() {
    const savedProducts = localStorage.getItem('products');
    products = savedProducts ? JSON.parse(savedProducts) : initialProducts;
    
    const savedCart = localStorage.getItem('cart');
    cart = savedCart ? JSON.parse(savedCart) : [];
    
    const savedWishlist = localStorage.getItem('wishlist');
    wishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
}

function saveData() {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Navigation
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        }
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
        renderProducts(filteredProducts);
    });

    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderProducts();
        });
    });

    // Collection cards
    const collectionCards = document.querySelectorAll('.collection-card');
    collectionCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            currentFilter = category;
            
            // Update filter buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.filter === category) {
                    btn.classList.add('active');
                }
            });
            
            // Scroll to products
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            renderProducts();
        });
    });

    // Cart sidebar
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const overlay = document.getElementById('overlay');

    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        overlay.classList.add('active');
        renderCart();
    });

    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Wishlist sidebar
    const wishlistBtn = document.getElementById('wishlistBtn');
    const wishlistSidebar = document.getElementById('wishlistSidebar');
    const closeWishlist = document.getElementById('closeWishlist');

    wishlistBtn.addEventListener('click', () => {
        wishlistSidebar.classList.add('active');
        overlay.classList.add('active');
        renderWishlist();
    });

    closeWishlist.addEventListener('click', () => {
        wishlistSidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Close sidebars when clicking overlay
    overlay.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
        wishlistSidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your cart is empty!');
            return;
        }
        openCheckout();
    });

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        showToast('Thank you for subscribing!');
        e.target.reset();
    });
}

// ===== RENDER PRODUCTS =====
function renderProducts(productsToRender = null) {
    const productsGrid = document.getElementById('productsGrid');
    
    let displayProducts = productsToRender || products;
    
    if (!productsToRender && currentFilter !== 'all') {
        displayProducts = products.filter(p => p.category === currentFilter);
    }
    
    if (displayProducts.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">No products found</p>';
        return;
    }
    
    productsGrid.innerHTML = displayProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="wishlist-icon ${isInWishlist(product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                    <i class="fas fa-heart"></i>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                    <span>(${product.rating})</span>
                </div>
                <div class="product-sizes">
                    ${product.sizes.map(size => `
                        <button class="size-btn" onclick="selectSize(this)">${size}</button>
                    `).join('')}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// ===== SIZE SELECTION =====
function selectSize(btn) {
    const card = btn.closest('.product-card');
    card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// ===== CART FUNCTIONS =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const card = document.querySelector(`[data-id="${productId}"]`);
    const selectedSize = card.querySelector('.size-btn.active');
    
    if (!selectedSize) {
        showToast('Please select a size');
        return;
    }
    
    const existingItem = cart.find(item => 
        item.id === productId && item.size === selectedSize.textContent
    );
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            size: selectedSize.textContent,
            quantity: 1
        });
    }
    
    saveData();
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveData();
    updateCartCount();
    renderCart();
    showToast('Item removed from cart');
}

function updateQuantity(productId, size, change) {
    const item = cart.find(i => i.id === productId && i.size === size);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId, size);
        return;
    }
    
    saveData();
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        cartTotal.textContent = '$0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div style="font-size: 0.85rem; color: #666; margin-bottom: 0.5rem;">Size: ${item.size}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, '${item.size}', -1)">-</button>
                    <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, '${item.size}', 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id}, '${item.size}')">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// ===== WISHLIST FUNCTIONS =====
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const index = wishlist.findIndex(item => item.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Removed from wishlist');
    } else {
        wishlist.push(product);
        showToast('Added to wishlist!');
    }
    
    saveData();
    updateWishlistCount();
    renderProducts();
    
    if (document.getElementById('wishlistSidebar').classList.contains('active')) {
        renderWishlist();
    }
}

function isInWishlist(productId) {
    return wishlist.some(item => item.id === productId);
}

function renderWishlist() {
    const wishlistItems = document.getElementById('wishlistItems');
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-heart"></i>
                <p>Your wishlist is empty</p>
            </div>
        `;
        return;
    }
    
    wishlistItems.innerHTML = wishlist.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="product-rating" style="margin-top: 0.5rem;">
                    ${'★'.repeat(Math.floor(item.rating))}${'☆'.repeat(5 - Math.floor(item.rating))}
                </div>
            </div>
            <button class="remove-item" onclick="toggleWishlist(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

function updateWishlistCount() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// ===== ADMIN PANEL FUNCTIONALITY =====

// Admin credentials
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Admin state
let isAdminLoggedIn = false;
let adminSettings = {
    storeName: 'VELOURA',
    brandTagline: 'by Abdullah Chudhary',
    websiteTitle: 'Veloura - Premium Fashion',
    storeDescription: 'Redefining luxury fashion with timeless elegance and modern sophistication.',
    ownerName: 'Abdullah Chudhary',
    ownerEmail: 'abdullah@veloura.com',
    ownerPhone: '+1 234 567 8900',
    ownerWhatsapp: '+1 234 567 8900',
    storeLocation: 'New York, USA',
    socialInstagram: '',
    socialFacebook: '',
    socialTiktok: '',
    socialYoutube: '',
    socialTwitter: '',
    heroTitle: 'Elevate Your Style',
    heroSubtitle: 'Discover the finest collection of luxury fashion curated for the modern individual',
    footerText: '2026 Veloura by Abdullah Chudhary. All rights reserved.',
    themeMode: 'light'
};

// Initialize admin panel
function initAdminPanel() {
    // Check if admin is already logged in
    const savedSession = localStorage.getItem('adminSession');
    if (savedSession === 'active') {
        isAdminLoggedIn = true;
    }

    // Load admin settings
    const savedSettings = localStorage.getItem('adminSettings');
    if (savedSettings) {
        adminSettings = JSON.parse(savedSettings);
    }
    
    // Apply settings immediately on page load
    applySettings();
    setupAdminEventListeners();
}

// Setup admin event listeners
function setupAdminEventListeners() {
    // Admin button click
    const adminBtn = document.getElementById('adminBtn');
    if (adminBtn) {
        adminBtn.addEventListener('click', () => {
            if (isAdminLoggedIn) {
                openAdminDashboard();
            } else {
                openAdminLogin();
            }
        });
    }

    // Admin profile nav click
    const adminProfileNav = document.getElementById('adminProfileNav');
    if (adminProfileNav) {
        adminProfileNav.addEventListener('click', () => {
            if (isAdminLoggedIn) {
                openAdminDashboard();
            } else {
                openAdminLogin();
            }
        });
    }

    // Admin login form
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', handleAdminLogin);
    }

    // Close admin login
    const closeAdminLogin = document.getElementById('closeAdminLogin');
    if (closeAdminLogin) {
        closeAdminLogin.addEventListener('click', () => {
            document.getElementById('adminLoginModal').classList.remove('active');
        });
    }

    // Admin logout
    const adminLogoutBtn = document.getElementById('adminLogoutBtn');
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', handleAdminLogout);
    }

    // Admin navigation
    const adminNavItems = document.querySelectorAll('.admin-nav-item');
    adminNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            switchAdminSection(section);
        });
    });

    // Add product button
    const addProductBtn = document.getElementById('addProductBtn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', openAddProductModal);
    }

    // Product form
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }

    // Close product form
    const closeProductForm = document.getElementById('closeProductForm');
    if (closeProductForm) {
        closeProductForm.addEventListener('click', () => {
            document.getElementById('productFormModal').classList.remove('active');
        });
    }

    // Settings forms
    const storeInfoForm = document.getElementById('storeInfoForm');
    if (storeInfoForm) {
        storeInfoForm.addEventListener('submit', handleStoreInfoSubmit);
    }

    const personalInfoForm = document.getElementById('personalInfoForm');
    if (personalInfoForm) {
        personalInfoForm.addEventListener('submit', handlePersonalInfoSubmit);
    }

    const socialMediaForm = document.getElementById('socialMediaForm');
    if (socialMediaForm) {
        socialMediaForm.addEventListener('submit', handleSocialMediaSubmit);
    }

    const customizationForm = document.getElementById('customizationForm');
    if (customizationForm) {
        customizationForm.addEventListener('submit', handleCustomizationSubmit);
    }
}

// Open admin login modal
function openAdminLogin() {
    document.getElementById('adminLoginModal').classList.add('active');
}

// Handle admin login
function handleAdminLogin(e) {
    e.preventDefault();
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        isAdminLoggedIn = true;
        localStorage.setItem('adminSession', 'active');
        document.getElementById('adminLoginModal').classList.remove('active');
        openAdminDashboard();
        showToast('Welcome to Admin Dashboard!');
    } else {
        showToast('Invalid credentials!');
    }
}

// Handle admin logout
function handleAdminLogout() {
    isAdminLoggedIn = false;
    localStorage.removeItem('adminSession');
    document.getElementById('adminDashboard').classList.remove('active');
    showToast('Logged out successfully');
}

// Open admin dashboard
function openAdminDashboard() {
    console.log('Opening admin dashboard...');
    console.log('Admin settings:', adminSettings);
    
    document.getElementById('adminDashboard').classList.add('active');
    updateDashboardStats();
    loadProductsTable();
    loadSettingsForms();
    loadProfileData();
    
    // Update admin profile display in header
    const adminUserName = document.getElementById('adminUserName');
    const adminAvatar = document.querySelector('.admin-avatar');
    
    console.log('Admin user name element:', adminUserName);
    console.log('Admin avatar element:', adminAvatar);
    
    if (adminUserName) {
        adminUserName.textContent = adminSettings.ownerName;
        console.log('Set admin name to:', adminSettings.ownerName);
    }
    
    if (adminAvatar) {
        const initials = adminSettings.ownerName
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
        adminAvatar.textContent = initials;
        console.log('Set avatar initials to:', initials);
    }
}

// Switch admin section
function switchAdminSection(section) {
    // Update navigation
    document.querySelectorAll('.admin-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`).classList.add('active');

    // Update sections
    document.querySelectorAll('.admin-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${section}Section`).classList.add('active');

    // Update title
    const titles = {
        dashboard: 'Dashboard',
        profile: 'My Profile',
        products: 'Products Management',
        orders: 'Orders',
        customers: 'Customers',
        settings: 'Settings'
    };
    document.getElementById('adminSectionTitle').textContent = titles[section];

    // Load data for specific sections
    if (section === 'products') {
        loadProductsTable();
    } else if (section === 'profile') {
        loadProfileData();
    } else if (section === 'settings') {
        loadSettingsForms();
    }
}

// Update dashboard stats
function updateDashboardStats() {
    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('totalOrders').textContent = '0';
    document.getElementById('totalCustomers').textContent = '0';
    
    const revenue = products.reduce((sum, p) => sum + p.price, 0);
    document.getElementById('totalRevenue').textContent = `$${revenue.toFixed(2)}`;
    
    // Update welcome message
    const welcomeMsg = document.querySelector('.admin-welcome h2');
    if (welcomeMsg) {
        welcomeMsg.textContent = `Welcome back, ${adminSettings.ownerName}! 👋`;
    }
}

// Load products table
function loadProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #7f8c8d;">No products available</td></tr>';
        return;
    }

    tbody.innerHTML = products.map(product => `
        <tr>
            <td><img src="${product.image}" alt="${product.name}" class="product-img-small"></td>
            <td>${product.name}</td>
            <td><span style="text-transform: capitalize;">${product.category}</span></td>
            <td>$${product.price.toFixed(2)}</td>
            <td>${product.stock || 10}</td>
            <td>
                <div class="table-actions">
                    <button class="btn-edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Open add product modal
function openAddProductModal() {
    document.getElementById('productFormTitle').textContent = 'Add New Product';
    document.getElementById('productForm').reset();
    document.getElementById('editProductId').value = '';
    document.getElementById('productFormModal').classList.add('active');
}

// Edit product
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('productFormTitle').textContent = 'Edit Product';
    document.getElementById('editProductId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productStock').value = product.stock || 10;
    document.getElementById('productSizes').value = product.sizes.join(', ');
    document.getElementById('productColors').value = product.colors.join(', ');
    document.getElementById('productImage').value = product.image;
    document.getElementById('productRating').value = product.rating;
    
    document.getElementById('productFormModal').classList.add('active');
}

// Delete product
function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    products = products.filter(p => p.id !== productId);
    saveData();
    loadProductsTable();
    renderProducts();
    updateDashboardStats();
    showToast('Product deleted successfully!');
}

// Handle product submit
function handleProductSubmit(e) {
    e.preventDefault();

    const editId = document.getElementById('editProductId').value;
    const productData = {
        name: document.getElementById('productName').value,
        price: parseFloat(document.getElementById('productPrice').value),
        category: document.getElementById('productCategory').value,
        stock: parseInt(document.getElementById('productStock').value),
        sizes: document.getElementById('productSizes').value.split(',').map(s => s.trim()),
        colors: document.getElementById('productColors').value.split(',').map(c => c.trim()),
        image: document.getElementById('productImage').value,
        rating: parseFloat(document.getElementById('productRating').value)
    };

    if (editId) {
        // Update existing product
        const index = products.findIndex(p => p.id === parseInt(editId));
        if (index !== -1) {
            products[index] = { ...products[index], ...productData };
            showToast('Product updated successfully!');
        }
    } else {
        // Add new product
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, ...productData });
        showToast('Product added successfully!');
    }

    saveData();
    loadProductsTable();
    renderProducts();
    updateDashboardStats();
    document.getElementById('productFormModal').classList.remove('active');
}

// Load settings forms
function loadSettingsForms() {
    // Store info
    document.getElementById('storeName').value = adminSettings.storeName;
    document.getElementById('brandTagline').value = adminSettings.brandTagline;
    document.getElementById('websiteTitle').value = adminSettings.websiteTitle;
    document.getElementById('storeDescription').value = adminSettings.storeDescription;

    // Personal info
    document.getElementById('ownerName').value = adminSettings.ownerName;
    document.getElementById('ownerEmail').value = adminSettings.ownerEmail;
    document.getElementById('ownerPhone').value = adminSettings.ownerPhone;
    document.getElementById('ownerWhatsapp').value = adminSettings.ownerWhatsapp;
    document.getElementById('storeLocation').value = adminSettings.storeLocation;

    // Social media
    document.getElementById('socialInstagram').value = adminSettings.socialInstagram;
    document.getElementById('socialFacebook').value = adminSettings.socialFacebook;
    document.getElementById('socialTiktok').value = adminSettings.socialTiktok;
    document.getElementById('socialYoutube').value = adminSettings.socialYoutube;
    document.getElementById('socialTwitter').value = adminSettings.socialTwitter;

    // Customization
    document.getElementById('heroTitle').value = adminSettings.heroTitle;
    document.getElementById('heroSubtitle').value = adminSettings.heroSubtitle;
    document.getElementById('footerText').value = adminSettings.footerText;
    document.getElementById('themeMode').value = adminSettings.themeMode;
}

// Handle store info submit
function handleStoreInfoSubmit(e) {
    e.preventDefault();
    
    adminSettings.storeName = document.getElementById('storeName').value;
    adminSettings.brandTagline = document.getElementById('brandTagline').value;
    adminSettings.websiteTitle = document.getElementById('websiteTitle').value;
    adminSettings.storeDescription = document.getElementById('storeDescription').value;

    saveAdminSettings();
    applySettings();
    showToast('Store information updated!');
}

// Handle personal info submit
function handlePersonalInfoSubmit(e) {
    e.preventDefault();
    
    adminSettings.ownerName = document.getElementById('ownerName').value;
    adminSettings.ownerEmail = document.getElementById('ownerEmail').value;
    adminSettings.ownerPhone = document.getElementById('ownerPhone').value;
    adminSettings.ownerWhatsapp = document.getElementById('ownerWhatsapp').value;
    adminSettings.storeLocation = document.getElementById('storeLocation').value;

    saveAdminSettings();
    applySettings();
    showToast('Personal information updated!');
}

// Handle social media submit
function handleSocialMediaSubmit(e) {
    e.preventDefault();
    
    adminSettings.socialInstagram = document.getElementById('socialInstagram').value;
    adminSettings.socialFacebook = document.getElementById('socialFacebook').value;
    adminSettings.socialTiktok = document.getElementById('socialTiktok').value;
    adminSettings.socialYoutube = document.getElementById('socialYoutube').value;
    adminSettings.socialTwitter = document.getElementById('socialTwitter').value;

    saveAdminSettings();
    applySettings();
    showToast('Social media links updated!');
}

// Handle customization submit
function handleCustomizationSubmit(e) {
    e.preventDefault();
    
    adminSettings.heroTitle = document.getElementById('heroTitle').value;
    adminSettings.heroSubtitle = document.getElementById('heroSubtitle').value;
    adminSettings.footerText = document.getElementById('footerText').value;
    adminSettings.themeMode = document.getElementById('themeMode').value;

    saveAdminSettings();
    applySettings();
    showToast('Customization settings updated!');
}

// Save admin settings
function saveAdminSettings() {
    localStorage.setItem('adminSettings', JSON.stringify(adminSettings));
}

// Apply settings to website
function applySettings() {
    // Update page title
    document.title = adminSettings.websiteTitle;

    // Update logo
    const logoElement = document.querySelector('.nav-logo h1');
    if (logoElement) {
        logoElement.textContent = adminSettings.storeName;
    }

    const byText = document.querySelector('.by-text');
    if (byText) {
        byText.textContent = adminSettings.brandTagline;
    }

    // Update hero section
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.textContent = adminSettings.heroTitle;
    }

    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.textContent = adminSettings.heroSubtitle;
    }

    // Update footer
    const footerDesc = document.querySelector('.footer-desc');
    if (footerDesc) {
        footerDesc.textContent = adminSettings.storeDescription;
    }

    const footerBottom = document.querySelector('.footer-bottom p');
    if (footerBottom) {
        footerBottom.textContent = `© ${adminSettings.footerText}`;
    }

    const footerBrand = document.querySelector('.footer-brand');
    if (footerBrand) {
        footerBrand.textContent = adminSettings.brandTagline;
    }

    const footerTitle = document.querySelector('.footer-col h3');
    if (footerTitle) {
        footerTitle.textContent = adminSettings.storeName;
    }

    // Update admin user name
    const adminUserName = document.getElementById('adminUserName');
    if (adminUserName) {
        adminUserName.textContent = adminSettings.ownerName;
    }

    // Update admin avatar
    const adminAvatar = document.querySelector('.admin-avatar');
    if (adminAvatar) {
        const initials = adminSettings.ownerName
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
        adminAvatar.textContent = initials;
    }

    // Update navbar admin profile
    const navAdminAvatar = document.querySelector('.admin-profile-avatar');
    if (navAdminAvatar) {
        const initials = adminSettings.ownerName
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
        navAdminAvatar.textContent = initials;
    }

    const navAdminName = document.querySelector('.admin-profile-name');
    if (navAdminName) {
        navAdminName.textContent = adminSettings.ownerName;
    }

    // Update social media links
    updateSocialLinks();
}

// Initialize admin panel on page load
document.addEventListener('DOMContentLoaded', () => {
    initAdminPanel();
});

// Update social media links
function updateSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-links a');
    const socialMap = {
        'instagram': adminSettings.socialInstagram,
        'facebook': adminSettings.socialFacebook,
        'twitter': adminSettings.socialTwitter,
        'pinterest': adminSettings.socialTiktok || '#'
    };

    socialLinks.forEach(link => {
        const icon = link.querySelector('i');
        if (icon) {
            if (icon.classList.contains('fa-instagram') && adminSettings.socialInstagram) {
                link.href = adminSettings.socialInstagram;
            } else if (icon.classList.contains('fa-facebook') && adminSettings.socialFacebook) {
                link.href = adminSettings.socialFacebook;
            } else if (icon.classList.contains('fa-twitter') && adminSettings.socialTwitter) {
                link.href = adminSettings.socialTwitter;
            } else if (icon.classList.contains('fa-pinterest') && adminSettings.socialTiktok) {
                link.href = adminSettings.socialTiktok;
            }
        }
    });
}


// ===== PROFILE SECTION FUNCTIONS =====

// Load profile data
function loadProfileData() {
    // Personal Information
    document.getElementById('profileOwnerName').value = adminSettings.ownerName;
    document.getElementById('profileOwnerEmail').value = adminSettings.ownerEmail;
    document.getElementById('profileOwnerPhone').value = adminSettings.ownerPhone;
    document.getElementById('profileOwnerWhatsapp').value = adminSettings.ownerWhatsapp;
    document.getElementById('profileStoreLocation').value = adminSettings.storeLocation;

    // Profile Header
    document.getElementById('profileDisplayName').textContent = adminSettings.ownerName;
    document.getElementById('profileDisplayEmail').textContent = adminSettings.ownerEmail;
    
    // Avatar
    const initials = adminSettings.ownerName
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
    document.getElementById('profileAvatarText').textContent = initials;

    // Store Information
    document.getElementById('profileStoreName').textContent = adminSettings.storeName;
    document.getElementById('profileBrandTagline').textContent = adminSettings.brandTagline;
    document.getElementById('profileTotalProducts').textContent = products.length;

    // Social Media
    document.getElementById('profileInstagram').textContent = adminSettings.socialInstagram || 'Not connected';
    document.getElementById('profileFacebook').textContent = adminSettings.socialFacebook || 'Not connected';
    document.getElementById('profileTwitter').textContent = adminSettings.socialTwitter || 'Not connected';
    document.getElementById('profileTiktok').textContent = adminSettings.socialTiktok || 'Not connected';

    // Activity
    document.getElementById('activityProductCount').textContent = products.length;
}

// Enable profile editing
function enableEditProfile() {
    const inputs = document.querySelectorAll('#profilePersonalForm input');
    inputs.forEach(input => {
        input.disabled = false;
    });
    
    document.getElementById('saveProfileBtn').style.display = 'block';
    showToast('You can now edit your profile');
}

// Handle profile form submission
function handleProfileSubmit(e) {
    e.preventDefault();
    
    // Update admin settings
    adminSettings.ownerName = document.getElementById('profileOwnerName').value;
    adminSettings.ownerEmail = document.getElementById('profileOwnerEmail').value;
    adminSettings.ownerPhone = document.getElementById('profileOwnerPhone').value;
    adminSettings.ownerWhatsapp = document.getElementById('profileOwnerWhatsapp').value;
    adminSettings.storeLocation = document.getElementById('profileStoreLocation').value;

    // Save to localStorage
    saveAdminSettings();
    
    // Apply changes to website
    applySettings();
    
    // Reload profile data
    loadProfileData();
    
    // Disable inputs again
    const inputs = document.querySelectorAll('#profilePersonalForm input');
    inputs.forEach(input => {
        input.disabled = true;
    });
    
    document.getElementById('saveProfileBtn').style.display = 'none';
    
    showToast('Profile updated successfully!');
}

// Quick add product from profile
function quickAddProduct() {
    switchAdminSection('products');
    setTimeout(() => {
        openAddProductModal();
    }, 300);
}

// View storefront
function viewStorefront() {
    document.getElementById('adminDashboard').classList.remove('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Viewing storefront');
}

// Setup profile event listeners
function setupProfileEventListeners() {
    const profileForm = document.getElementById('profilePersonalForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileSubmit);
    }
}

// Initialize profile when opening admin
document.addEventListener('DOMContentLoaded', () => {
    setupProfileEventListeners();
});


// ===== CHECKOUT SYSTEM =====

// Open checkout modal
function openCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }

    // Close cart sidebar
    document.getElementById('cartSidebar').classList.remove('active');
    
    // Open checkout modal
    document.getElementById('checkoutModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
    
    // Load checkout items
    loadCheckoutItems();
    calculateCheckoutTotals();
}

// Load checkout items
function loadCheckoutItems() {
    const checkoutItems = document.getElementById('checkoutItems');
    
    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <div class="checkout-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="checkout-item-details">
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-meta">Size: ${item.size} | Qty: ${item.quantity}</div>
                <div class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        </div>
    `).join('');
}

// Calculate checkout totals
function calculateCheckoutTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 10.00;
    const tax = subtotal * 0.10;
    const grandTotal = subtotal + shipping + tax;

    document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkoutShipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('checkoutTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkoutGrandTotal').textContent = `$${grandTotal.toFixed(2)}`;
}

// Close checkout
const closeCheckout = document.getElementById('closeCheckout');
if (closeCheckout) {
    closeCheckout.addEventListener('click', () => {
        document.getElementById('checkoutModal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
    });
}

// Handle payment method change
document.addEventListener('change', (e) => {
    if (e.target.name === 'paymentMethod') {
        const cardSection = document.getElementById('cardPaymentSection');
        if (e.target.value === 'card') {
            cardSection.style.display = 'block';
            document.getElementById('cardNumber').required = true;
            document.getElementById('cardExpiry').required = true;
            document.getElementById('cardCVV').required = true;
        } else {
            cardSection.style.display = 'none';
            document.getElementById('cardNumber').required = false;
            document.getElementById('cardExpiry').required = false;
            document.getElementById('cardCVV').required = false;
        }
    }
});

// Format card number
const cardNumberInput = document.getElementById('cardNumber');
if (cardNumberInput) {
    cardNumberInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
}

// Format expiry date
const cardExpiryInput = document.getElementById('cardExpiry');
if (cardExpiryInput) {
    cardExpiryInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    });
}

// Handle checkout form submission
const checkoutForm = document.getElementById('checkoutForm');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        processOrder();
    });
}

// Process order
function processOrder() {
    // Get form data
    const orderData = {
        orderId: generateOrderId(),
        customer: {
            firstName: document.getElementById('checkoutFirstName').value,
            lastName: document.getElementById('checkoutLastName').value,
            email: document.getElementById('checkoutEmail').value,
            phone: document.getElementById('checkoutPhone').value,
            address: {
                street: document.getElementById('checkoutAddress').value,
                city: document.getElementById('checkoutCity').value,
                state: document.getElementById('checkoutState').value,
                zip: document.getElementById('checkoutZip').value,
                country: document.getElementById('checkoutCountry').value
            }
        },
        items: cart,
        payment: {
            method: document.querySelector('input[name="paymentMethod"]:checked').value
        },
        totals: {
            subtotal: parseFloat(document.getElementById('checkoutSubtotal').textContent.replace('$', '')),
            shipping: parseFloat(document.getElementById('checkoutShipping').textContent.replace('$', '')),
            tax: parseFloat(document.getElementById('checkoutTax').textContent.replace('$', '')),
            total: parseFloat(document.getElementById('checkoutGrandTotal').textContent.replace('$', ''))
        },
        date: new Date().toISOString(),
        status: 'pending'
    };

    // Save order to localStorage
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Show success modal
    showOrderSuccess(orderData);

    // Clear cart
    cart = [];
    saveData();
    updateCartCount();

    // Close checkout modal
    document.getElementById('checkoutModal').classList.remove('active');
}

// Generate order ID
function generateOrderId() {
    return '#' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Show order success
function showOrderSuccess(orderData) {
    document.getElementById('orderIdDisplay').textContent = orderData.orderId;
    document.getElementById('orderTotalDisplay').textContent = `$${orderData.totals.total.toFixed(2)}`;
    document.getElementById('orderSuccessModal').classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

// Close order success
function closeOrderSuccess() {
    document.getElementById('orderSuccessModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
    
    // Reset checkout form
    document.getElementById('checkoutForm').reset();
    
    showToast('Thank you for your order!');
}

// Close modals when clicking overlay
document.getElementById('overlay').addEventListener('click', () => {
    document.getElementById('checkoutModal').classList.remove('active');
    document.getElementById('orderSuccessModal').classList.remove('active');
});
