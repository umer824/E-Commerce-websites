import { store } from '../app.js';
import { generateProductCardHTML } from '../products.js';

export function renderProducts(container) {
  // Get category or search from URL if present
  const hash = window.location.hash;
  let activeCategory = 'all';
  let searchQuery = '';
  
  if (hash.includes('?category=')) {
    activeCategory = hash.split('?category=')[1];
  } else if (hash.includes('?search=')) {
    searchQuery = decodeURIComponent(hash.split('?search=')[1]).toLowerCase();
  }

  const products = store.state.products || [];
  const categories = ['all', ...new Set(products.map(p => p.category))];
  
  let filteredProducts = products;
  
  if (searchQuery) {
    filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchQuery) || p.description.toLowerCase().includes(searchQuery) || p.category.includes(searchQuery));
  } else if (activeCategory !== 'all') {
    filteredProducts = products.filter(p => p.category === activeCategory);
  }

  container.innerHTML = `
    <div style="background-color: var(--bg-secondary); padding: 120px 0 60px;">
      <div class="container text-center">
        <h1 class="animate-on-scroll slide-up" style="font-size: 3.5rem; margin-bottom: 1rem;">The Collection</h1>
        <p class="text-muted animate-on-scroll fade-in" style="max-width: 600px; margin: 0 auto;">Discover our complete range of anti-gravity apparel, footwear, and accessories.</p>
      </div>
    </div>

    <div class="container" style="padding: 4rem 2rem;">
      <div class="flex justify-between items-center" style="margin-bottom: 3rem; flex-wrap: wrap; gap: 1rem;">
        
        <!-- Filter Tabs -->
        <div style="display: flex; gap: 1rem; overflow-x: auto; padding-bottom: 0.5rem;" class="animate-on-scroll fade-in">
          ${categories.map(cat => `
            <a href="#/products${cat === 'all' ? '' : `?category=${cat}`}" 
               style="padding: 0.5rem 1.5rem; border-radius: 99px; font-size: 0.875rem; text-transform: capitalize; white-space: nowrap; transition: all 0.2s;
                      ${cat === activeCategory 
                        ? 'background-color: var(--text-primary); color: var(--bg-primary);' 
                        : 'background-color: transparent; color: var(--text-muted); border: 1px solid var(--border);'}">
              ${cat}
            </a>
          `).join('')}
        </div>
        
        <div class="text-muted" style="font-size: 0.875rem;">
          Showing ${filteredProducts.length} results
        </div>
      </div>

      <div class="grid grid-cols-4" id="products-grid-container">
        <!-- Skeletons will be injected here first -->
      </div>
    </div>
  `;

  const gridContainer = document.getElementById('products-grid-container');
  
  // 1. Generate Skeleton HTML
  const skeletonCount = filteredProducts.length > 0 ? Math.min(filteredProducts.length, 8) : 4;
  const skeletonHTML = Array(skeletonCount).fill(`
    <div style="width: 100%; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; background: var(--bg-secondary);">
      <div class="skeleton" style="width: 100%; aspect-ratio: 4/5; border-radius: 0;"></div>
      <div style="padding: 1rem;">
        <div class="skeleton" style="height: 20px; width: 70%; margin-bottom: 0.5rem;"></div>
        <div class="skeleton" style="height: 14px; width: 40%; margin-bottom: 1rem;"></div>
        <div class="skeleton" style="height: 18px; width: 30%;"></div>
      </div>
    </div>
  `).join('');

  gridContainer.innerHTML = skeletonHTML;

  // 2. Artificial Network Delay (800ms) before rendering real products
  setTimeout(() => {
    if (filteredProducts.length > 0) {
      gridContainer.innerHTML = filteredProducts.map(product => generateProductCardHTML(product)).join('');
      
      // Re-trigger 3D animations for the newly injected cards
      if (window.init3DEffects) window.init3DEffects();
    } else {
      gridContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 4rem 0;"><h3 class="text-muted">No products found matching your criteria.</h3></div>';
    }
  }, 800);
}
