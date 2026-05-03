import { store, showToast } from './app.js';

export function initCart() {
  // Load from localStorage
  const savedCart = localStorage.getItem('eleve_cart');
  if (savedCart) {
    store.setCart(JSON.parse(savedCart));
  }
  
  // UI Listeners
  const btnCart = document.getElementById('btn-cart');
  const closeCart = document.getElementById('close-cart');
  const cartDrawer = document.getElementById('cart-drawer');
  const globalOverlay = document.getElementById('global-overlay');
  
  if (btnCart) btnCart.addEventListener('click', toggleCartDrawer);
  if (closeCart) closeCart.addEventListener('click', toggleCartDrawer);
  
  const btnCheckout = document.getElementById('btn-checkout');
  if (btnCheckout) {
    btnCheckout.addEventListener('click', () => {
      toggleCartDrawer();
      window.location.hash = '#/checkout';
    });
  }
  
  // Listen to store changes to update UI
  store.subscribe((state) => {
    updateCartBadge(state.cart);
    renderCartItems(state.cart);
  });
  
  // Initial render
  updateCartBadge(store.state.cart);
}

export function toggleCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('global-overlay');
  
  if (drawer.classList.contains('active')) {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
  } else {
    drawer.classList.add('active');
    overlay.classList.add('active');
    renderCartItems(store.state.cart);
  }
}

export function addToCart(productId, quantity = 1, size = 'M') {
  const products = store.state.products;
  const product = products.find(p => p.id === productId);
  
  if (!product) return;
  if (!product.inStock) {
    showToast('Item is out of stock', 'error');
    return;
  }
  
  const currentCart = [...store.state.cart];
  const existingItemIndex = currentCart.findIndex(item => item.productId === productId && item.size === size);
  
  if (existingItemIndex > -1) {
    currentCart[existingItemIndex].quantity += quantity;
  } else {
    currentCart.push({
      productId,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      size
    });
  }
  
  store.setCart(currentCart);
  localStorage.setItem('eleve_cart', JSON.stringify(currentCart));
  
  showToast(`${product.name} added to cart`);
  
  // Animate badge
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.classList.remove('bounce');
    void badge.offsetWidth; // trigger reflow
    badge.classList.add('bounce');
  }
}

export function updateQuantity(index, delta) {
  const currentCart = [...store.state.cart];
  if (currentCart[index]) {
    currentCart[index].quantity += delta;
    
    if (currentCart[index].quantity <= 0) {
      currentCart.splice(index, 1);
    }
    
    store.setCart(currentCart);
    localStorage.setItem('eleve_cart', JSON.stringify(currentCart));
  }
}

export function removeFromCart(index) {
  const currentCart = [...store.state.cart];
  currentCart.splice(index, 1);
  store.setCart(currentCart);
  localStorage.setItem('eleve_cart', JSON.stringify(currentCart));
}

export function getCartTotal() {
  return store.state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function updateCartBadge(cart) {
  const badge = document.getElementById('cart-badge');
  const btnCheckout = document.getElementById('btn-checkout');
  if (!badge) return;
  
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
  
  if (btnCheckout) {
    btnCheckout.disabled = count === 0;
  }
}

function renderCartItems(cart) {
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  
  if (!container || !subtotalEl) return;
  
  subtotalEl.textContent = `$${getCartTotal().toFixed(2)}`;
  
  if (cart.length === 0) {
    container.innerHTML = '<p class="text-muted text-center" style="margin-top: 2rem;">Your cart is empty.</p>';
    return;
  }
  
  container.innerHTML = cart.map((item, index) => {
    const fallbackImg = `https://via.placeholder.com/100x100/141414/d4a853?text=IMG`;
    return `
      <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--border);">
        <img src="${item.image}" onerror="this.src='${fallbackImg}'" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 4px;">
        <div style="flex: 1;">
          <div class="flex justify-between">
            <h4 style="font-size: 0.875rem; margin-bottom: 0.25rem;">${item.name}</h4>
            <button class="text-muted" onclick="window.removeCartItem(${index})" style="font-size: 1.25rem;">&times;</button>
          </div>
          <p class="text-muted" style="font-size: 0.75rem; margin-bottom: 0.5rem;">Size: ${item.size}</p>
          <div class="flex justify-between items-center">
            <div style="display: flex; align-items: center; border: 1px solid var(--border); border-radius: 4px;">
              <button onclick="window.updateCartQty(${index}, -1)" style="padding: 0.25rem 0.5rem;">-</button>
              <span style="font-size: 0.875rem; padding: 0 0.5rem;">${item.quantity}</span>
              <button onclick="window.updateCartQty(${index}, 1)" style="padding: 0.25rem 0.5rem;">+</button>
            </div>
            <span class="product-price">$${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Expose functions globally for inline HTML handlers
window.removeCartItem = removeFromCart;
window.updateCartQty = updateQuantity;
