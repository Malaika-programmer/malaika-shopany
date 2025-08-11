// --- CART UTILITY FUNCTIONS ---
function getCart() { 
    try { 
        const cart = localStorage.getItem("cart"); 
        return cart ? JSON.parse(cart) : {}; 
    } catch (e) { 
        console.error("Error parsing cart:", e); 
        return {}; 
    } 
}

function saveCart(cart) { 
    localStorage.setItem("cart", JSON.stringify(cart)); 
}

function updateCartCount() { 
    const cart = getCart(); 
    const total = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0); 
    document.querySelectorAll("#cart-count").forEach(el => el.textContent = total); 
}

// --- DYNAMIC HEADER AND FOOTER LOADING ---
function loadHeaderAndFooter() {
    const basePath = window.location.pathname.includes('/pages/') ? '../' : '';

    // Load Header
    fetch(basePath + 'header.html')
        .then(response => {
            if (!response.ok) throw new Error('Header file not found.');
            return response.text();
        })
        .then(data => {
            document.body.insertAdjacentHTML('afterbegin', data);
            
            // FIX: Update cart count AFTER the header is loaded
            updateCartCount();

            // Set up general UI listeners for the newly added header
            setupGeneralUI(); 
            
            // Close sidebar on outside click
            const sidebar = document.querySelector('.sidebar');
            const toggleBtn = document.querySelector('.toggle-btn');
            document.addEventListener('click', (event) => {
                if (sidebar && !sidebar.contains(event.target) && !toggleBtn.contains(event.target) && sidebar.classList.contains('active')) {
                    sidebar.classList.remove('active');
                    document.body.classList.remove('sidebar-open');
                }
            });
        })
        .catch(error => console.error('Error loading header:', error));

    // Load Footer
    fetch(basePath + 'footer.html')
        .then(response => {
            if (!response.ok) throw new Error('Footer file not found.');
            return response.text();
        })
        .then(data => {
            document.body.insertAdjacentHTML('beforeend', data);
        })
        .catch(error => console.error('Error loading footer:', error));
}


// --- MAIN CONTROLLER ---
document.addEventListener('DOMContentLoaded', () => {
    // We now load the header and footer first
    loadHeaderAndFooter();
    
    // Then we set up the other listeners and page-specific rendering
    setupAddToCartListeners();

    if (document.getElementById('video-feature-container')) renderFeaturedVideo();
    if (document.getElementById('cardContainer')) renderIndexProducts();
    else if (document.getElementById('modelGrid')) renderMobileProducts();
    else if (document.getElementById('cart-page-content')) renderCartPage();
    else if (document.querySelector('.accordion')) setupFaqAccordion();
    else if (document.getElementById('checkout-page')) setupCheckoutPage();
    else if (document.getElementById('video-gallery-page')) setupVideoGallery();
    else if (document.querySelector('.chat-container')) setupLiveChat();
});


// --- GENERAL UI & ANIMATIONS ---
function setupGeneralUI() {
    const toggleBtn = document.querySelector('.toggle-btn');
    const closeBtn = document.querySelector('.close-btn');
    const sidebar = document.querySelector('.sidebar');
    const body = document.body;
    
    if (toggleBtn && sidebar && closeBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.add('active');
            body.classList.add('sidebar-open');
        });
        closeBtn.addEventListener('click', () => {
            sidebar.classList.remove('active');
            body.classList.remove('sidebar-open');
        });
    }
}

function observeNewlyRenderedCards() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.card').forEach(card => observer.observe(card));
}

// --- PAGE RENDERING ---
function renderIndexProducts() {
    const container = document.getElementById('cardContainer');
    if (!container) return;
    const products = allProducts.filter(p => p.id <= 20);
    container.innerHTML = products.map(product => {
        const imagePath = product.image.startsWith('/') ? product.image.substring(1) : product.image;
        const detailsLinkHTML = product.detailsLink.includes('mobiles.html') ?
            `<a href="${product.detailsLink}" class="details-link">View Details</a>` : '';

        return `
            <div class="card">
                <div class="card-image-container"><img src="${imagePath}" alt="${product.name}"></div>
                <div class="card-content">
                    <h2>${product.name}</h2>
                    <p class="card-description">${product.description}</p>
                    <p class="card-price">Rs ${product.price.toLocaleString()}</p>
                    <div class="card-actions">
                        <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                        ${detailsLinkHTML}
                    </div>
                </div>
            </div>`;
    }).join('');
    observeNewlyRenderedCards();
}

function renderMobileProducts() {
    const container = document.getElementById('modelGrid');
    if (!container) return;
    const mobileProducts = allProducts.filter(p => p.id >= 101);
    container.innerHTML = mobileProducts.map(product => {
        const imagePath = product.image.startsWith('/') ? product.image.substring(1) : product.image;
        return `
            <div class="card">
                <div class="card-image-container"><img src="../${imagePath}" alt="${product.name}"></div>
                <div class="card-content">
                    <h2>${product.name}</h2>
                    <p class="card-description">${product.description}</p>
                    <p class="card-price">Rs ${product.price.toLocaleString()}</p>
                    <div class="card-actions">
                        <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                    </div>
                </div>
            </div>`;
    }).join('');
    observeNewlyRenderedCards();
}

function renderCartPage() {
    const container = document.getElementById("cart-items-container");
    const summary = document.querySelector(".cart-summary");
    const emptyMsg = document.getElementById("empty-cart-message");
    if (!container || !summary || !emptyMsg) return;

    const cart = getCart();
    const cartKeys = Object.keys(cart);

    if (cartKeys.length === 0) {
        emptyMsg.style.display = 'block';
        summary.style.display = 'none';
        container.style.display = 'none';
        return;
    }

    emptyMsg.style.display = 'none';
    summary.style.display = 'block';
    container.style.display = 'flex';
    let totalQuantity = 0;
    let totalPrice = 0;

    container.innerHTML = cartKeys.map(id => {
        const item = cart[id];
        const itemSubtotal = item.price * item.quantity;
        totalQuantity += item.quantity;
        totalPrice += itemSubtotal;
        const imagePath = item.image.startsWith('/') ? item.image.substring(1) : item.image;

        return `
            <div class="cart-item">
                <img src="../${imagePath}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>Price: Rs ${item.price.toLocaleString()}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="change-qty-btn" data-id="${id}" data-change="-1">-</button>
                    <span>${item.quantity}</span>
                    <button class="change-qty-btn" data-id="${id}" data-change="1">+</button>
                </div>
                <p class="cart-item-subtotal">Rs ${itemSubtotal.toLocaleString()}</p>
                <button class="remove-item-btn" data-id="${id}"><i class="fas fa-trash-alt"></i></button>
            </div>`;
    }).join('');

    document.getElementById("total-qty").textContent = totalQuantity;
    document.getElementById("total-price").textContent = "Rs " + totalPrice.toLocaleString();
    setupCartPageEventListeners();
}

// --- EVENT LISTENERS ---
function setupAddToCartListeners() {
    document.body.addEventListener("click", e => {
        if (e.target.matches(".add-to-cart-btn")) {
            const id = parseInt(e.target.dataset.id, 10);
            const product = allProducts.find(p => p.id === id);
            if (product) {
                const cart = getCart();
                cart[id] ? cart[id].quantity++ : cart[id] = { ...product, quantity: 1 };
                saveCart(cart);
                updateCartCount();
            }
        }
    });
}

function setupCartPageEventListeners() {
    document.getElementById('cart-items-container').addEventListener('click', e => {
        const button = e.target.closest('button');
        if (!button) return;
        const id = button.dataset.id;
        const cart = getCart();
        if (button.classList.contains('remove-item-btn')) {
            delete cart[id];
        } else if (button.classList.contains('change-qty-btn')) {
            const change = parseInt(button.dataset.change, 10);
            if (cart[id]) {
                cart[id].quantity += change;
                if (cart[id].quantity <= 0) delete cart[id];
            }
        }
        saveCart(cart);
        renderCartPage();
        updateCartCount();
    });

    const checkoutButton = document.querySelector('.checkout-button');
    if(checkoutButton) {
        checkoutButton.addEventListener('click', () => {
            window.location.href = 'checkout.html';
        });
    }
}

function setupFaqAccordion() {
    document.querySelectorAll('.accordion-button').forEach(button => {
        button.addEventListener('click', () => {
            const item = button.parentElement;
            const currentlyActive = document.querySelector('.accordion-item.active');
            if (currentlyActive && currentlyActive !== item) {
                currentlyActive.classList.remove('active');
            }
            item.classList.toggle('active');
        });
    });
}

function setupLiveChat() {
    const chatMessages = document.getElementById("chatMessages");
    const messageInput = document.getElementById("messageInput");
    const sendButton = document.getElementById("sendButton");
    if (!sendButton) return;

    const sendMessage = async () => {
        const message = messageInput.value.trim();
        if (!message) return;
        appendMessage(message, "sent");
        messageInput.value = "";
        try {
            const res = await fetch("../netlify/functions/chat", { method: "POST", body: JSON.stringify({ message }) });
            const data = await res.json();
            appendMessage(data.reply || "Sorry, I couldn't get a response.", "received");
        } catch (error) {
            appendMessage("Error: Could not connect to the chat service.", "received");
        }
    };
    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', e => e.key === 'Enter' && sendMessage());

    function appendMessage(text, type) {
        const msgDiv = document.createElement("div");
        msgDiv.className = `message ${type}`;
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

function setupCheckoutPage() {
    const summaryContainer = document.getElementById('summary-items-container');
    const summaryTotal = document.getElementById('summary-total-price');
    const placeOrderBtn = document.getElementById('place-order-btn');
    if (!summaryContainer) return;

    const cart = getCart();
    const cartKeys = Object.keys(cart);

    if (cartKeys.length === 0) {
        summaryContainer.innerHTML = "<p>Your cart is empty.</p>";
        placeOrderBtn.disabled = true;
        return;
    }

    let totalPrice = 0;
    summaryContainer.innerHTML = cartKeys.map(id => {
        const item = cart[id];
        totalPrice += item.price * item.quantity;
        return `
            <div class="summary-item">
                <span>${item.name} x ${item.quantity}</span>
                <strong>Rs ${ (item.price * item.quantity).toLocaleString() }</strong>
            </div>
        `;
    }).join('');

    summaryTotal.textContent = "Rs " + totalPrice.toLocaleString();

    placeOrderBtn.addEventListener('click', () => {
        const form = document.getElementById('shipping-form');
        if (form.checkValidity()) {
            alert('Thank you for your order! (This is a demo - no order was placed).');
            localStorage.removeItem('cart');
            window.location.href = '../index.html';
        } else {
            form.reportValidity();
        }
    });
}

function renderFeaturedVideo() {
    const container = document.getElementById('video-feature-container');
    if (!container || !allVideos || allVideos.length === 0) return;

    const featuredVideo = allVideos[0];

    container.innerHTML = `
        <div class="video-feature-player">
            <video src="${featuredVideo.videoSrc}" controls muted poster="${featuredVideo.thumbnailSrc}"></video>
        </div>
        <div class="video-feature-content">
            <h3>${featuredVideo.title}</h3>
            <p>${featuredVideo.description}</p>
            <a href="pages/videos.html" class="btn btn-secondary">View All Videos <i class="fas fa-arrow-right"></i></a>
        </div>
    `;
}

function setupVideoGallery() {
    const mainPlayer = document.getElementById('main-video-player');
    const videoTitle = document.getElementById('video-title');
    const videoDesc = document.getElementById('video-description');
    const playlistContainer = document.getElementById('video-playlist');

    if (!mainPlayer || !playlistContainer || !allVideos || allVideos.length === 0) return;
    
    function loadVideo(video) {
        const videoPath = video.videoSrc.startsWith('assets') ? `../${video.videoSrc}` : video.videoSrc;
        const posterPath = video.thumbnailSrc.startsWith('assets') ? `../${video.thumbnailSrc}` : video.thumbnailSrc;

        mainPlayer.src = videoPath;
        mainPlayer.poster = posterPath;
        videoTitle.textContent = video.title;
        videoDesc.textContent = video.description;
        mainPlayer.play();

        document.querySelectorAll('.playlist-item').forEach(item => {
            item.classList.toggle('active', item.dataset.id == video.id);
        });
    }

    playlistContainer.innerHTML = allVideos.map(video => {
        const thumbPath = video.thumbnailSrc.startsWith('assets') ? `../${video.thumbnailSrc}` : video.thumbnailSrc;
        return `
            <div class="playlist-item" data-id="${video.id}">
                <img src="${thumbPath}" alt="${video.title}">
                <div class="playlist-item-details">
                    <h4>${video.title}</h4>
                    <p>${video.description.substring(0, 40)}...</p>
                </div>
            </div>
        `;
    }).join('');
    
    loadVideo(allVideos[0]);

    playlistContainer.addEventListener('click', (e) => {
        const clickedItem = e.target.closest('.playlist-item');
        if (!clickedItem) return;

        const videoId = parseInt(clickedItem.dataset.id, 10);
        const videoToPlay = allVideos.find(v => v.id === videoId);
        
        if (videoToPlay) {
            loadVideo(videoToPlay);
        }
    });
}