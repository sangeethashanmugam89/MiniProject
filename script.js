// Sample product data
const products = [
    {
        id: 1,
        name: "Laptop Pro 15",
        price: 1299.99,
        image: "/assests/images/laptop-pro-15.avif",
        description: "High-performance laptop with 15-inch display, perfect for professionals and creators.",
         specs: ["15.6\" Full HD Display", "Intel Core i7 Processor", "16GB RAM", "512GB SSD", "NVIDIA GTX 1650"]
    },
    {
        id: 2,
        name: "Smartphone X",
        price: 899.99,
        image: "/assests/images/smartphone.jpg",
        description: "Latest smartphone with advanced camera system and 5G connectivity.",
        specs: ["6.5\" AMOLED Display", "5G Connectivity", "128GB Storage", "48MP Camera", "All-day Battery"]
    },
    {
        id: 3,
        name: "Wireless Headphones",
        price: 199.99,
        image: "/assests/images/wirelessheadphone.jpg",
        description: "Premium noise-cancelling wireless headphones with superior sound quality.",
        specs: ["Active Noise Cancellation", "30-hour Battery", "Bluetooth 5.0", "Premium Sound", "Comfortable Fit"]
    },
    {
        id: 4,
        name: "Smart Watch Ultra",
        price: 449.99,
        image: "/assests/images/SmartWatchUltra.jpg",
       
        description: "Advanced fitness tracking smartwatch with health monitoring features.",
        specs: ["1.4\" AMOLED Display", "GPS Tracking", "Heart Rate Monitor", "Water Resistant", "7-day Battery"]
    },
    {
        id: 5,
        name: "Tablet Pro 12",
        price: 799.99,
        image: "/assests/images/Tablet Pro 12.jpg",
        description: "Professional tablet with stunning display and powerful performance.",
        specs: ["12.9\" Retina Display", "M1 Chip", "256GB Storage", "5G Support", "All-day Battery"]
    },
    {
        id: 6,
        name: "Gaming Console",
        price: 499.99,
        image: "/assests/images/gaming-console.jpg",
        description: "Next-generation gaming console for immersive gaming experience.",
        specs: ["4K Gaming", "1TB Storage", "Ray Tracing", "Fast Loading", "Wireless Controller"]
    }
];

function loadHeader()
{
    const placeholder = document.getElementById('header-placeholder');
    fetch('header.html').then(response => response.text()).then(data=>{
     placeholder.innerHTML = data;
     const currentPath = window.location.pathname;
    const navlinks = placeholder.querySelectorAll('nav a');
    console.log(navlinks,'navlinks');
     navlinks.forEach(link => {
        if (currentPath.endsWith(link.getAttribute('href'))) {
            link.classList.add('active');
        }
    })

    })
}
loadHeader();

function loadFooter()
{
    const placeholder = document.getElementById('footer-placeholder');
    fetch('footer.html').then(response => response.text()).then(data=>{
     placeholder.innerHTML = data;
     const currentPath = window.location.pathname;
    const navlinks = placeholder.querySelectorAll('nav a');
    console.log(navlinks,'navlinks');
     navlinks.forEach(link => {
        if (currentPath.endsWith(link.getAttribute('href'))) {
            link.classList.add('active');
        }
    })

    })
}
loadFooter();

// Shopping cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Load products on homepage
    if (document.getElementById('feature-products-grid')) {
        loadFeatureProducts();
    }

    if (document.getElementById('products-grid')) {
        loadProducts();
    }
    
    // Load product details
    if (document.getElementById('product-name')) {
        loadProductDetails();
    }
    
    // Load cart items
    if (document.getElementById('cart-items-container')) {
        loadCartItems();
    }
    
    // Load order summary
    if (document.getElementById('order-items')) {
        loadOrderSummary();
    }
    
    // Update cart count
    updateCartCount();
    
    // Setup event listeners
    //setupEventListeners();
});



// Load products on homepage
function loadFeatureProducts() {
    const productsGrid = document.getElementById('feature-products-grid');
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product, false);
        productsGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product, isHomePage = true) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const buttonHtml = isHomePage 
        ? `<button class="view-product" onclick="window.location.href='product_detail.html?id=${product.id}'">
            View Product
        </button>`
        : `<button class="add-to-cart" onclick="addToCart(${product.id})">
            <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>`;
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            
            <p class="product-description">${product.description}</p>
            ${buttonHtml}
        </div>
    `;
    
    // Add click event to product card for navigation (only on home page)
    if (isHomePage) {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('view-product')) {
                window.location.href = `product_detail.html?id=${product.id}`;
            }
        });
    }
    
    return card;
}

// Load product details
function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    const product = products.find(p => p.id === productId);
    if (product) {
        document.getElementById('product-image').src = product.image;
        document.getElementById('product-name').textContent = product.name;
        document.getElementById('product-price').textContent = `$${product.price.toFixed(2)}`;
        document.getElementById('product-description').textContent = product.description;
        
        // Load specifications
        const specsList = document.getElementById('product-specs');
        specsList.innerHTML = '';
        product.specs.forEach(spec => {
            const li = document.createElement('li');
            li.textContent = spec;
            specsList.appendChild(li);
        });
        
            
        // Setup add to cart button
        const addToCartBtn = document.getElementById('add-to-cart');
        addToCartBtn.addEventListener('click', function() {
            const quantity = parseInt(document.getElementById('quantity').value);
            addToCart(productId, quantity);
        });
        
       
    }
}

// Add product to cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                ...product,
                quantity: quantity
            });
        }
        
        saveCart();
        updateCartCount();
        
        // Show success message
        showNotification(`${product.name} added to cart!`);
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    loadCartItems();
}

// Update item quantity in cart
function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            loadCartItems();
        }
    }
}

// Load cart items
function loadCartItems() {
    const cartContainer = document.getElementById('cart-items-container');
    const emptyCart = document.getElementById('empty-cart');
    
    if (cart.length === 0) {
        cartContainer.style.display = 'none';
        emptyCart.style.display = 'block';
    } else {
        cartContainer.style.display = 'block';
        emptyCart.style.display = 'none';
        
        cartContainer.innerHTML = '';
        cart.forEach(item => {
            const cartItem = createCartItem(item);
            cartContainer.appendChild(cartItem);
        });
    }
    
    updateCartSummary();
}

// Create cart item element
function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        </div>
        <div class="cart-item-quantity">
            <div class="quantity-controls">
                <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, parseInt(this.value))">
                <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `;
    return cartItem;
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 10;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Load order summary on checkout page
function loadOrderSummary() {
    const orderItemsContainer = document.getElementById('order-items');
    
    if (cart.length === 0) {
        orderItemsContainer.innerHTML = '<p>Your cart is empty</p>';
    } else {
        orderItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            orderItem.innerHTML = `
                <div class="order-item-info">
                    <h4>${item.name}</h4>
                    <p>Quantity: ${item.quantity}</p>
                </div>
                <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            `;
            orderItemsContainer.appendChild(orderItem);
        });
    }
    
    updateOrderSummary();
}

// Update order summary
function updateOrderSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 10;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('order-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('order-shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('order-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('order-total').textContent = `$${total.toFixed(2)}`;
}

// Update cart count
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
    });
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Setup event listeners
function setupEventListeners() {
  
      
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}




