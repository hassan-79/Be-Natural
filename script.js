document.addEventListener('DOMContentLoaded', function() {
    
    // =========================================================
    // CART MANAGEMENT SYSTEM
    // =========================================================
    let cart = [];
    let cartTotal = 0;

    // =========================================================
    // 1. FAQ ACCORDION LOGIC (Click to Expand)
    // =========================================================
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const item = this.closest('.accordion-item');
            const isActive = item.classList.contains('active');

            // Close all other active items (optional: keeps only one open at a time)
            document.querySelectorAll('.accordion-item.active').forEach(activeItem => {
                if (activeItem !== item) {
                    activeItem.classList.remove('active');
                }
            });
            
            // Toggle the clicked item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });

    // =========================================================
    // 2. PRODUCT DETAILS PAGE TABS LOGIC
    // =========================================================
    const tabButtons = document.querySelectorAll('.product-tabs .tab-btn');
    const tabContent = document.querySelector('.product-tabs .tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove 'active' from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add 'active' to the clicked button
            this.classList.add('active');
        });
    });
    
    // =========================================================
    // 3. SEARCH ICON TOGGLE LOGIC
    // =========================================================
    const searchIcon = document.getElementById('searchIcon');
    const searchContainer = document.querySelector('.search-container');
    
    if (searchIcon && searchContainer) {
        searchIcon.addEventListener('click', function(e) {
            e.preventDefault(); 
            searchContainer.classList.toggle('active'); 
        });
        
        // Search bar ko bahar click karne par band karne ka logic
        document.addEventListener('click', function(e) {
            if (searchContainer.classList.contains('active') && 
                !searchContainer.contains(e.target) && 
                !searchIcon.contains(e.target)) 
            {
                searchContainer.classList.remove('active');
            }
        });
    }

    // =========================================================
    // 4. CART ICON TOGGLE LOGIC
    // =========================================================
    const cartIcon = document.getElementById('cartIcon'); 
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartOverlay = document.getElementById('cartOverlay');

    // Cart Icon click par sidebar open karna
    if (cartIcon && cartSidebar) {
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault(); 
            cartSidebar.classList.add('open');
            cartOverlay.classList.add('open');
        });
    }

    // Sidebar close button click par band karna
    if (closeCartBtn && cartSidebar) {
        closeCartBtn.addEventListener('click', function() {
            cartSidebar.classList.remove('open');
            cartOverlay.classList.remove('open');
        });
    }

    // Overlay click par band karna
    if (cartOverlay && cartSidebar) {
        cartOverlay.addEventListener('click', function() {
            cartSidebar.classList.remove('open');
            cartOverlay.classList.remove('open');
        });
    }

    // =========================================================
    // 5. ADD TO CART FUNCTIONALITY
    // =========================================================
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    const qtyInput = document.querySelector('.qty-input');
    const minusBtn = document.querySelector('.minus-btn');
    const plusBtn = document.querySelector('.plus-btn');

    // Quantity selector logic
    if (qtyInput && minusBtn && plusBtn) {
        minusBtn.addEventListener('click', function() {
            let currentValue = parseInt(qtyInput.value);
            if (currentValue > 1) {
                qtyInput.value = currentValue - 1;
            }
        });

        plusBtn.addEventListener('click', function() {
            let currentValue = parseInt(qtyInput.value);
            qtyInput.value = currentValue + 1;
        });
        
        // Ensure only numbers are entered
        qtyInput.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '');
            if (this.value === '' || parseInt(this.value) < 1) {
                this.value = 1;
            }
        });
    }

    // Add to cart button functionality
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const productName = document.querySelector('.product-title').textContent;
            const productPrice = parseFloat(document.querySelector('.product-price').textContent.replace('€', ''));
            const quantity = parseInt(qtyInput.value);
            
            // Check if product already exists in cart
            const existingItem = cart.find(item => item.name === productName);
            
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({
                    name: productName,
                    price: productPrice,
                    quantity: quantity,
                    image: 'vitamin capsule (1).jpg' // Default image
                });
            }
            
            updateCartDisplay();
            showAddToCartMessage();
        });
    }

    // =========================================================
    // 6. CART DISPLAY AND MANAGEMENT
    // =========================================================
    function updateCartDisplay() {
        const cartItems = document.querySelector('.cart-items');
        const cartTotalElement = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkoutBtn');
        
        // Clear existing items
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart-message">Your cart is empty.</p>';
            cartTotalElement.textContent = '€0.00';
            checkoutBtn.disabled = true;
            return;
        }
        
        // Calculate total
        cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        cartTotalElement.textContent = '€' + cartTotal.toFixed(2);
        checkoutBtn.disabled = false;
        
        // Display cart items
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">€${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }

    // =========================================================
    // 7. CHECKOUT FUNCTIONALITY
    // =========================================================
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length > 0) {
                alert('Your order has been placed successfully!');
                // Clear cart after successful order
                cart = [];
                updateCartDisplay();
                // Close cart sidebar
                cartSidebar.classList.remove('open');
                cartOverlay.classList.remove('open');
            }
        });
    }

    // =========================================================
    // 8. CART MANAGEMENT FUNCTIONS (Global scope for onclick)
    // =========================================================
    window.updateQuantity = function(index, change) {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        updateCartDisplay();
    };

    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        updateCartDisplay();
    };

    // =========================================================
    // 9. ADD TO CART SUCCESS MESSAGE
    // =========================================================
    function showAddToCartMessage() {
        // Create a temporary success message
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--primary-color);
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1002;
            font-weight: 600;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        `;
        message.textContent = 'Item added to cart!';
        document.body.appendChild(message);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            document.body.removeChild(message);
        }, 3000);
    }

    // =========================================================
    // 10. PRICING CARDS ADD TO CART
    // =========================================================
    const buyNowBtns = document.querySelectorAll('.buy-now-btn');
    buyNowBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.pricing-card');
            const planName = card.querySelector('h3').textContent;
            const priceText = card.querySelector('.price').textContent;
            const price = parseFloat(priceText.replace('$', ''));
            
            // Add to cart
            cart.push({
                name: planName,
                price: price,
                quantity: 1,
                image: 'pricing_icon01.png'
            });
            
            updateCartDisplay();
            showAddToCartMessage();
        });
    });

    // =========================================================
    // 11. NEWSLETTER SUBSCRIPTION ALERT
    // =========================================================
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email) {
                // Show success alert
                alert('Subscribe successfully!');
                
                // Clear the form
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }

    // =========================================================
    // 12. CONTACT FORM SUBMISSION ALERT
    // =========================================================
    const contactForm = document.querySelector('.form-column form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const messageTextarea = this.querySelector('textarea');
            
            const email = emailInput.value.trim();
            const message = messageTextarea.value.trim();
            
            if (email && message) {
                // Show success alert
                alert('Message sent successfully!');
                
                // Clear the form
                emailInput.value = '';
                messageTextarea.value = '';
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }

    // =========================================================
    // 13. GALLERY CLICK NAVIGATION
    // =========================================================
    window.scrollToProduct = function() {
        const productSection = document.querySelector('.product-details-page');
        if (productSection) {
            productSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // =========================================================
    // 14. PRODUCT MENU FILTERING
    // =========================================================
    const menuItems = document.querySelectorAll('.menu-item');
    const gridItems = document.querySelectorAll('.grid-item');

    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all menu items
            menuItems.forEach(menuItem => menuItem.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get the category to filter
            const category = this.getAttribute('data-category');
            
            // Filter grid items
            filterProducts(category);
        });
    });

    function filterProducts(category) {
        gridItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            
            // Hide all items first
            item.classList.add('hidden');
            item.classList.remove('fade-in');
            
            // Show items that match the category or show all if 'all' is selected
            if (category === 'all' || itemCategory === category) {
                setTimeout(() => {
                    item.classList.remove('hidden');
                    item.classList.add('fade-in');
                }, 100);
            }
        });
    }

    // Initialize with 'all' category
    filterProducts('all');

});