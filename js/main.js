/* Monarch Menswear - Global JavaScript Interactions & Cart Engine */

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileNav();
    initCartEngine();
});

/* ==========================================================================
   1. Dynamic Header Scroll Blur Behavior
   ========================================================================== */
function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('shrink');
        } else {
            header.classList.remove('shrink');
        }
    });
}

/* ==========================================================================
   2. Mobile Drawer Navigation Toggle
   ========================================================================== */
function initMobileNav() {
    const toggle = document.querySelector('.mobile-toggle');
    const menu = document.querySelector('.nav-menu');
    
    if (!toggle || !menu) return;

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('active');
        // Simple animation transformation for the toggle button bars
        const spans = toggle.querySelectorAll('span');
        if (menu.classList.contains('active')) {
            spans[0].style.transform = 'translateY(7px) rotate(45deg)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (menu.classList.contains('active') && !menu.contains(e.target) && !toggle.contains(e.target)) {
            menu.classList.remove('active');
            const spans = toggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

/* ==========================================================================
   3. Global Shopping Cart Engine (Local Storage Backed)
   ========================================================================== */
let cart = [];

function initCartEngine() {
    const cartToggle = document.querySelector('#cartToggle');
    const closeCart = document.querySelector('#closeCart');
    const cartDrawer = document.querySelector('#cartDrawer');
    const cartOverlay = document.querySelector('#cartOverlay');
    const checkoutBtn = document.querySelector('#checkoutBtn');

    // 1. Load cart items from localStorage
    const savedCart = localStorage.getItem('monarch_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
        }
    }

    // 2. Initial Render of Cart Elements
    updateCartUI();

    // 3. Cart Drawer Open/Close Events
    if (cartToggle && cartDrawer && cartOverlay) {
        cartToggle.addEventListener('click', (e) => {
            e.preventDefault();
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
        });
    }

    const closeHandler = () => {
        if (cartDrawer) cartDrawer.classList.remove('active');
        if (cartOverlay) cartOverlay.classList.remove('active');
    };

    if (closeCart) closeCart.addEventListener('click', closeHandler);
    if (cartOverlay) cartOverlay.addEventListener('click', closeHandler);

    // 4. Checkout Simulation Button Clicked
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast("購物車目前是空的，請先挑選商品！", "error");
                return;
            }
            showToast("感謝您的預購！我們已為您保留限量的精緻服飾，客服專員將與您聯繫。", "success");
            cart = [];
            saveCartToStorage();
            updateCartUI();
            closeHandler();
        });
    }
}

// Global API to add products to the cart from other pages
window.addToCart = function(productId, quantity = 1, size = 'M') {
    // Find the product in our "database"
    if (typeof products === 'undefined') {
        console.error("Products catalog is not loaded!");
        return;
    }
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Check if the product already exists with the same size
    const existingIndex = cart.findIndex(item => item.id === productId && item.size === size);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            chn_name: product.chn_name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: quantity
        });
    }

    saveCartToStorage();
    updateCartUI();
    
    // Automatically trigger cart drawer open for feedback
    const cartDrawer = document.querySelector('#cartDrawer');
    const cartOverlay = document.querySelector('#cartOverlay');
    if (cartDrawer && cartOverlay) {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
    }

    showToast(`成功將 ${product.chn_name} 加入購物車！`, "success");
};

function saveCartToStorage() {
    localStorage.setItem('monarch_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update Badge Count Indicators on all pages
    const badgeCounts = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badgeCounts.forEach(badge => {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    });

    // Render Items inside Cart Container
    const cartContainer = document.querySelector('#cartItemsContainer');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="cart-empty-msg">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6e6e73" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:12px;"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                <p>您的購物車目前空無一物</p>
                <a href="category.html" class="btn btn-outline" style="margin-top:20px; font-size:11px; padding:10px 18px;">前往選購</a>
            </div>
        `;
        
        // Update Subtotal to 0
        const subtotalVal = document.querySelector('#cartSubtotalVal');
        if (subtotalVal) subtotalVal.textContent = "NT$ 0";
        return;
    }

    let itemsHTML = '';
    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        itemsHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div>
                        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                            <h4 class="cart-item-title">${item.chn_name}</h4>
                            <button class="remove-cart-item" onclick="removeCartItem(${index})">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                            </button>
                        </div>
                        <p style="font-size:11px; color:#8e8e93; margin-top:3px;">尺寸: ${item.size}</p>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                        <div class="cart-item-qty-control">
                            <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                        </div>
                        <span class="cart-item-price">NT$ ${(itemTotal).toLocaleString()}</span>
                    </div>
                </div>
            </div>
        `;
    });

    cartContainer.innerHTML = itemsHTML;

    // Update Subtotal display
    const subtotalVal = document.querySelector('#cartSubtotalVal');
    if (subtotalVal) {
        subtotalVal.textContent = `NT$ ${subtotal.toLocaleString()}`;
    }
}

window.removeCartItem = function(index) {
    if (index > -1 && index < cart.length) {
        const removedItem = cart[index];
        cart.splice(index, 1);
        saveCartToStorage();
        updateCartUI();
        showToast(`已移除商品: ${removedItem.chn_name}`, "info");
    }
};

window.updateQty = function(index, delta) {
    if (index > -1 && index < cart.length) {
        cart[index].quantity += delta;
        if (cart[index].quantity <= 0) {
            removeCartItem(index);
        } else {
            saveCartToStorage();
            updateCartUI();
        }
    }
};

/* ==========================================================================
   4. Global Toast Notification System
   ========================================================================== */
window.showToast = function(message, type = "success") {
    // Create toast element if it doesn't exist
    let toast = document.querySelector('#globalToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'globalToast';
        toast.className = 'toast-msg';
        document.body.appendChild(toast);
    }

    // Set icon based on notification type
    let icon = '';
    if (type === 'success') {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    } else if (type === 'error') {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff453a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
    } else {
        icon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a0a0a5" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    }

    toast.innerHTML = `${icon}<span>${message}</span>`;
    toast.classList.add('show');

    // Automatically remove toast after 3.5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
};
