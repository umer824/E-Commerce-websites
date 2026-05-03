import { store } from '../app.js';
import { generateProductCardHTML } from '../products.js';

export function renderWishlist(container) {
  const wishlistIds = store.state.wishlist || [];
  const products = store.state.products || [];
  
  const wishlistProducts = wishlistIds.map(id => products.find(p => p.id === id)).filter(Boolean);

  if (wishlistProducts.length === 0) {
    container.innerHTML = `
      <div class="container" style="padding-top: 120px; text-align: center; min-height: 60vh;">
        <div style="width: 80px; height: 80px; background: var(--bg-secondary); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem; color: var(--text-muted);">
          <i class="ph ph-heart" style="font-size: 3rem;"></i>
        </div>
        <h1 style="margin-bottom: 1rem;">Your Wishlist is Empty</h1>
        <p class="text-muted" style="margin-bottom: 2rem;">Save your favorite luxury items for later.</p>
        <a href="#/products" class="btn btn-primary">Discover the Collection</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div style="background-color: var(--bg-secondary); padding: 120px 0 60px;">
      <div class="container text-center">
        <h1 class="animate-on-scroll slide-up" style="font-size: 3.5rem; margin-bottom: 1rem;">Your Wishlist</h1>
        <p class="text-muted animate-on-scroll fade-in" style="max-width: 600px; margin: 0 auto;">${wishlistProducts.length} curated luxury items saved for you.</p>
      </div>
    </div>

    <div class="container" style="padding: 4rem 2rem; min-height: 50vh;">
      <div class="grid grid-cols-4">
        ${wishlistProducts.map(product => generateProductCardHTML(product)).join('')}
      </div>
    </div>
  `;
}
