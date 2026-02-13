// =====================================
// TESSA'S MALL — Cart System (Fixed)
// =====================================

const CART_KEY = 'tessa_cart';

// Load cart from localStorage
function loadCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    if (!data) return [];
    const cart = JSON.parse(data);
    if (!Array.isArray(cart)) return [];
    
    // Filter and validate each item
    return cart.filter(item => 
      item && 
      typeof item.id === 'string' &&
      typeof item.name === 'string' &&
      typeof item.price === 'number' &&
      typeof item.qty === 'number' &&
      item.qty > 0
    ).map(item => ({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      image: item.image || '',
      category: item.category || '',
      qty: item.qty
    }));
  } catch (e) {
    console.error('Cart error:', e);
    return [];
  }
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateAllCartUI();
}

// Add product to cart
function addToCart(productId) {
  const product = getProductById(productId);
  
  if (!product) {
    showToast('Product not found!', 'error');
    return false;
  }
  
  // Validate product data - prevent undefined
  if (!product.id || !product.name || !product.price) {
    console.warn('Invalid product data:', product);
    showToast('Unable to add product. Please try again.', 'error');
    return false;
  }
  
  const cart = loadCart();
  const existing = cart.find(item => item.id === productId);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: String(product.id),
      name: String(product.name),
      price: Number(product.price),
      image: String(product.image || ''),
      category: String(product.category || ''),
      qty: 1
    });
  }
  
  saveCart(cart);
  showToast(`${product.name} added to cart ✓`);
  return true;
}

// Remove item from cart
function removeFromCart(productId) {
  const cart = loadCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    showToast(`${item.name} removed`);
  }
  const filtered = cart.filter(i => i.id !== productId);
  saveCart(filtered);
}

// Update quantity
function updateQty(productId, change) {
  const cart = loadCart();
  const item = cart.find(i => i.id === productId);
  
  if (!item) return;
  
  item.qty += change;
  
  if (item.qty < 1) {
    removeFromCart(productId);
  } else {
    saveCart(cart);
  }
}

// Set quantity directly
function setQty(productId, qty) {
  if (qty < 1) {
    removeFromCart(productId);
    return;
  }
  
  const cart = loadCart();
  const item = cart.find(i => i.id === productId);
  
  if (item) {
    item.qty = qty;
    saveCart(cart);
  }
}

// Clear entire cart with confirmation
function clearCart() {
  const cart = loadCart();
  if (cart.length === 0) {
    showToast('Cart is already empty', 'error');
    return;
  }
  
  if (confirm('Clear all items from your cart?')) {
    localStorage.removeItem(CART_KEY);
    saveCart([]);
    showToast('Cart cleared');
  }
}

// Get cart summary
function getCartSummary() {
  const cart = loadCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal > 0 ? 20 : 0;
  const total = subtotal + shipping;
  
  return { cart, totalQty, subtotal, shipping, total };
}

// Format price
function formatPrice(price) {
  return 'GHS ' + Number(price).toFixed(2);
}

// =====================================
// UI UPDATES
// =====================================

// Update all cart UI elements
function updateAllCartUI() {
  const summary = getCartSummary();
  
  // Update header badge
  const badge = document.getElementById('cartCount');
  if (badge) {
    badge.textContent = summary.totalQty;
    badge.style.display = summary.totalQty > 0 ? 'flex' : 'none';
  }
  
  // Update mobile badge
  const mobileBadge = document.getElementById('mobileCartCount');
  if (mobileBadge) {
    mobileBadge.textContent = summary.totalQty;
  }
  
  // Update orders page
  updateOrdersPage();
  
  // Update drawer
  updateCartDrawer();
}

// Update cart drawer content
function updateCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  if (!drawer) return;
  
  const { cart, subtotal, shipping, total } = getCartSummary();
  const emptyState = drawer.querySelector('.cart-empty');
  const itemsContainer = drawer.querySelector('.cart-items');
  const totalSection = drawer.querySelector('.cart-total');
  
  if (cart.length === 0) {
    if (emptyState) emptyState.style.display = 'flex';
    if (itemsContainer) itemsContainer.style.display = 'none';
    if (totalSection) totalSection.style.display = 'none';
    return;
  }
  
  if (emptyState) emptyState.style.display = 'none';
  if (itemsContainer) {
    itemsContainer.style.display = 'block';
    itemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23eee%22 width=%22100%22 height=%22100%22/></svg>'">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${formatPrice(item.price)}</p>
        </div>
        <div class="cart-item-actions">
          <button onclick="updateQty('${item.id}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty('${item.id}', 1)">+</button>
          <button class="remove-btn" onclick="removeFromCart('${item.id}')" title="Remove">×</button>
        </div>
      </div>
    `).join('');
  }
  
  if (totalSection) {
    totalSection.style.display = 'block';
    totalSection.innerHTML = `
      <div class="cart-summary-row">
        <span>Subtotal</span>
        <span>${formatPrice(subtotal)}</span>
      </div>
      <div class="cart-summary-row">
        <span>Shipping</span>
        <span>${formatPrice(shipping)}</span>
      </div>
      <div class="cart-summary-row total">
        <span>Total</span>
        <span>${formatPrice(total)}</span>
      </div>
      <button class="checkout-btn whatsapp-btn" onclick="startCheckout()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Checkout via WhatsApp
      </button>
      <button class="clear-cart-btn" onclick="clearCart()">Clear Cart</button>
    `;
  }
}

// Toggle cart drawer
function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  
  if (!drawer) return;
  
  const isOpen = drawer.classList.contains('open');
  
  if (isOpen) {
    closeCart();
  } else {
    drawer.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateCartDrawer();
  }
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  
  if (drawer) drawer.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// =====================================
// CHECKOUT VIA WHATSAPP
// =====================================

function startCheckout() {
  const { cart, total } = getCartSummary();
  
  if (cart.length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }
  
  // Get customer details
  const name = document.getElementById('checkoutName')?.value?.trim();
  const phone = document.getElementById('checkoutPhone')?.value?.trim();
  const location = document.getElementById('checkoutLocation')?.value?.trim();
  const note = document.getElementById('checkoutNote')?.value?.trim();
  
  if (!name || !phone || !location) {
    showToast('Please fill in all required fields!', 'error');
    // Focus on first empty field
    const nameInput = document.getElementById('checkoutName');
    if (nameInput && !name) { nameInput.focus(); return; }
    const phoneInput = document.getElementById('checkoutPhone');
    if (phoneInput && !phone) { phoneInput.focus(); return; }
    const locationInput = document.getElementById('checkoutLocation');
    if (locationInput && !location) { locationInput.focus(); return; }
    return;
  }
  
  // Confirm before opening WhatsApp
  if (confirm('Open WhatsApp to send your order?')) {
    sendToWhatsApp(name, phone, location, note);
  }
}

function sendToWhatsApp(name, phone, location, note = '') {
  const { cart, total } = getCartSummary();
  
  let message = `*Hello Tessa's Mall, I want to place an order:*\n\n`;
  
  cart.forEach(item => {
    message += `• ${item.name} — GHS ${item.price} x ${item.qty}\n`;
  });
  
  message += `\n*Total: GHS ${total.toFixed(2)}*\n\n`;
  message += `*My Details:*\n\n`;
  message += `Name: ${name}\n`;
  message += `Phone: ${phone}\n`;
  message += `Location: ${location}`;
  
  if (note) {
    message += `\nNote: ${note}`;
  }
  
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/233504580903?text=${encoded}`;
  
  window.open(url, '_blank');
  
  showToast('Order sent via WhatsApp! ✓');
}

// =====================================
// ORDERS PAGE FUNCTIONS
// =====================================

function updateOrdersPage() {
  const container = document.getElementById('ordersContent');
  if (!container) return;
  
  const { cart, totalQty, subtotal, shipping, total } = getCartSummary();
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-orders">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.45c-.16.29-.25.63-.25.96 0 1.1.9 2 2 2h8v-2h-8l1.1-2h5.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49-1.86-1.03L18 9H8.53l-.94-2z"/>
        </svg>
        <h2>Your cart is empty</h2>
        <p>Add some items from the shop first</p>
        <a href="index.html" class="hero-btn">Start Shopping</a>
      </div>
    `;
    return;
  }
  
  container.innerHTML = `
    <div class="orders-layout">
      <!-- Order Items -->
      <div class="order-items-section">
        <h2>Order Summary (${totalQty} items)</h2>
        <div class="order-items-list">
          ${cart.map(item => `
            <div class="order-item-row">
              <img src="${item.image}" alt="${item.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect fill=%22%23eee%22 width=%22100%22 height=%22100%22/></svg>'">
              <div class="order-item-details">
                <h4>${item.name}</h4>
                <span class="category-badge">${item.category}</span>
                <p>${formatPrice(item.price)} each</p>
              </div>
              <div class="order-item-actions">
                <div class="qty-controls">
                  <button onclick="updateQty('${item.id}', -1)">−</button>
                  <span>${item.qty}</span>
                  <button onclick="updateQty('${item.id}', 1)">+</button>
                </div>
                <p class="item-subtotal">${formatPrice(item.price * item.qty)}</p>
                <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="orders-actions">
          <button class="clear-cart-btn" onclick="clearCart()">Clear Cart</button>
          <a href="index.html" class="continue-shopping-btn">Continue Shopping</a>
        </div>
      </div>
      
      <!-- Checkout Form -->
      <div class="checkout-section">
        <div class="checkout-summary">
          <h3>Order Total</h3>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>${formatPrice(subtotal)}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span>${formatPrice(shipping)}</span>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <span>${formatPrice(total)}</span>
          </div>
        </div>
        
        <div class="customer-form">
          <h3>Your Details</h3>
          <div class="form-group">
            <label>Name *</label>
            <input type="text" id="checkoutName" placeholder="Your full name">
          </div>
          <div class="form-group">
            <label>Phone *</label>
            <input type="tel" id="checkoutPhone" placeholder="e.g., 0241234567">
          </div>
          <div class="form-group">
            <label>Location *</label>
            <input type="text" id="checkoutLocation" placeholder="Delivery address">
          </div>
          <div class="form-group">
            <label>Note (optional)</label>
            <input type="text" id="checkoutNote" placeholder="Size, color, etc.">
          </div>
          
          <button class="checkout-btn whatsapp-btn" onclick="startCheckout()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Checkout via WhatsApp
          </button>
        </div>
      </div>
    </div>
  `;
}

// =====================================
// TOAST NOTIFICATION
// =====================================

function showToast(message, type = 'success') {
  const existing = document.querySelectorAll('.toast');
  existing.forEach(t => t.remove());
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  
  const style = document.createElement('style');
  style.textContent = `
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #222;
      color: white;
      padding: 14px 20px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 500;
      z-index: 9999;
      animation: toastSlideIn 0.3s ease;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .toast.error { background: #e74c3c; }
    .toast.success { background: #27ae60; }
    @keyframes toastSlideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'toastSlideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

// =====================================
// INITIALIZATION
// =====================================

document.addEventListener('DOMContentLoaded', function() {
  updateAllCartUI();
  
  // Cart toggle button
  const cartBtn = document.getElementById('cartToggle');
  if (cartBtn) cartBtn.addEventListener('click', toggleCart);
  
  // Close buttons
  const closeBtn = document.getElementById('closeCart');
  if (closeBtn) closeBtn.addEventListener('click', closeCart);
  
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.addEventListener('click', closeCart);
  
  // Orders page
  updateOrdersPage();
});

// Expose functions globally
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.setQty = setQty;
window.clearCart = clearCart;
window.toggleCart = toggleCart;
window.closeCart = closeCart;
window.startCheckout = startCheckout;
window.sendToWhatsApp = sendToWhatsApp;
window.getCartSummary = getCartSummary;
window.formatPrice = formatPrice;
window.showToast = showToast;

