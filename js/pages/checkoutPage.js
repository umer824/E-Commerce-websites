import { store, showToast } from '../app.js';
import { getCartTotal } from '../cart.js';

export function renderCheckout(container) {
  if (store.state.cart.length === 0) {
    container.innerHTML = `
      <div class="container" style="padding-top: 120px; text-align: center; min-height: 60vh;">
        <h1 style="margin-bottom: 1rem;">Your Cart is Empty</h1>
        <p class="text-muted" style="margin-bottom: 2rem;">Add items to your cart to checkout.</p>
        <a href="#/products" class="btn btn-primary">Shop Now</a>
      </div>
    `;
    return;
  }

  // Ensure user is logged in
  if (!store.state.user) {
    container.innerHTML = `
      <div class="container" style="padding-top: 120px; text-align: center; min-height: 60vh;">
        <h1 style="margin-bottom: 1rem;">Authentication Required</h1>
        <p class="text-muted" style="margin-bottom: 2rem;">Please log in to complete your checkout.</p>
        <button id="btn-checkout-login" class="btn btn-primary">Login / Sign Up</button>
      </div>
    `;
    setTimeout(() => {
      document.getElementById('btn-checkout-login').addEventListener('click', () => {
        document.getElementById('btn-login').click(); // Trigger global login
      });
    }, 100);
    return;
  }

  const subtotal = getCartTotal();
  const shipping = 0; // Free shipping
  const total = subtotal + shipping;

  container.innerHTML = `
    <div class="container" style="padding-top: 100px; padding-bottom: 60px;">
      <h1 style="margin-bottom: 2rem;">Checkout</h1>
      
      <div class="grid grid-cols-2" style="gap: 4rem;">
        <div>
          <h3 style="margin-bottom: 1.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border);">Shipping Information</h3>
          <form id="checkout-form" onsubmit="event.preventDefault(); window.placeOrder();">
            <div class="grid grid-cols-2" style="gap: 1rem; margin-bottom: 1rem;">
              <div>
                <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">First Name</label>
                <input type="text" class="input" required>
              </div>
              <div>
                <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">Last Name</label>
                <input type="text" class="input" required>
              </div>
            </div>
            
            <div style="margin-bottom: 1rem;">
              <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">Address</label>
              <input type="text" class="input" required>
            </div>
            
            <div class="grid grid-cols-2" style="gap: 1rem; margin-bottom: 2rem;">
              <div>
                <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">City</label>
                <input type="text" class="input" required>
              </div>
              <div>
                <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">Postal Code</label>
                <input type="text" class="input" required>
              </div>
            </div>
            
            <h3 style="margin-bottom: 1.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border);">Payment Method</h3>
            
            <label style="display: flex; align-items: center; gap: 1rem; padding: 1rem; border: 1px solid var(--accent); border-radius: 8px; margin-bottom: 2rem; cursor: pointer; background: rgba(212, 168, 83, 0.05);">
              <input type="radio" name="payment" value="cod" checked style="accent-color: var(--accent);">
              <div>
                <div style="font-weight: 500;">Cash on Delivery (COD)</div>
                <div class="text-muted" style="font-size: 0.875rem;">Pay with cash upon delivery.</div>
              </div>
            </label>
            
            <button type="submit" class="btn btn-accent btn-block" style="font-size: 1.125rem; padding: 1rem;">Place Order • $${total.toFixed(2)}</button>
          </form>
        </div>
        
        <div style="background-color: var(--bg-secondary); padding: 2rem; border-radius: 8px; height: fit-content; position: sticky; top: 100px;">
          <h3 style="margin-bottom: 1.5rem;">Order Summary</h3>
          
          <div style="max-height: 300px; overflow-y: auto; margin-bottom: 1.5rem; padding-right: 0.5rem;">
            ${store.state.cart.map(item => `
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                  <div style="width: 50px; height: 50px; border-radius: 4px; overflow: hidden; position: relative;">
                    <img src="${item.image}" onerror="this.src='https://via.placeholder.com/50x50/141414/d4a853'" style="width: 100%; height: 100%; object-fit: cover;">
                    <div style="position: absolute; top: -5px; right: -5px; background: var(--text-secondary); color: var(--bg-primary); width: 18px; height: 18px; border-radius: 50%; font-size: 0.7rem; display: flex; align-items: center; justify-content: center; font-weight: bold;">
                      ${item.quantity}
                    </div>
                  </div>
                  <div>
                    <div style="font-size: 0.875rem;">${item.name}</div>
                    <div class="text-muted" style="font-size: 0.75rem;">Size: ${item.size}</div>
                  </div>
                </div>
                <div class="product-price">$${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            `).join('')}
          </div>
          
          <div style="border-top: 1px solid var(--border); padding-top: 1.5rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span class="text-muted">Subtotal</span>
              <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 1.5rem;">
              <span class="text-muted">Shipping</span>
              <span class="text-accent">Free</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 1.25rem;">
              <span>Total</span>
              <span class="product-price">$${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Global order placement handler
window.placeOrder = function() {
  const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
  const total = getCartTotal();
  
  const order = {
    id: orderId,
    date: new Date().toISOString(),
    items: [...store.state.cart],
    total: total,
    status: 'Processing'
  };
  
  // Save to history
  const history = JSON.parse(localStorage.getItem('eleve_orders') || '[]');
  history.unshift(order);
  localStorage.setItem('eleve_orders', JSON.stringify(history));
  
  // Add VIP Points
  import('../vip.js').then(m => m.addPointsForPurchase(total));
  
  // Clear cart
  store.setCart([]);
  localStorage.removeItem('eleve_cart');
  
  // Render Success
  const container = document.getElementById('app');
  container.innerHTML = `
    <div class="container" style="padding-top: 120px; text-align: center; min-height: 60vh;">
      <div style="width: 80px; height: 80px; background: var(--success); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem; color: var(--bg-primary); animation: slideUp 0.5s ease;">
        <i class="ph ph-check" style="font-size: 3rem;"></i>
      </div>
      <h1 class="animate-on-scroll slide-up" style="margin-bottom: 1rem;">Order Placed Successfully!</h1>
      <p class="text-muted animate-on-scroll slide-up" style="margin-bottom: 0.5rem; transition-delay: 0.1s;">Your order <strong class="text-primary">#${orderId}</strong> has been received.</p>
      <p class="text-muted animate-on-scroll slide-up" style="margin-bottom: 2rem; transition-delay: 0.2s;">You will pay $${total.toFixed(2)} via Cash on Delivery.</p>
      
      <div class="animate-on-scroll slide-up" style="background-color: var(--bg-secondary); padding: 2rem; border-radius: 8px; max-width: 500px; margin: 0 auto 3rem; text-align: left; transition-delay: 0.3s; border: 1px solid var(--border);">
        <h3 style="margin-bottom: 1.5rem; border-bottom: 1px solid var(--border); padding-bottom: 0.5rem;">Order Summary</h3>
        <div style="max-height: 200px; overflow-y: auto; margin-bottom: 1rem;">
          ${order.items.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
              <span class="text-muted">${item.quantity}x ${item.name}</span>
              <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          `).join('')}
        </div>
        <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border); padding-top: 1rem; font-weight: bold; font-size: 1.125rem;">
          <span>Total</span>
          <span class="text-accent">$${total.toFixed(2)}</span>
        </div>
      </div>

      <div style="display: flex; justify-content: center; gap: 1rem;" class="animate-on-scroll slide-up" style="transition-delay: 0.4s;">
        <a href="#/account" class="btn btn-outline">View Order History</a>
        <a href="#/products" class="btn btn-accent pulse-anim">Continue Shopping</a>
      </div>
    </div>
  `;
  window.scrollTo(0, 0);
  
  if (window.initScrollAnimations) setTimeout(window.initScrollAnimations, 100);
};
