import { store, showToast } from '../app.js';
import { addToCart } from '../cart.js';

export function renderProductDetail(container) {
  // Parse ID from hash
  const hash = window.location.hash;
  const productId = hash.split('?id=')[1];
  
  if (!productId) {
    window.location.hash = '#/products';
    return;
  }
  
  const products = store.state.products;
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    container.innerHTML = `
      <div class="container" style="padding-top: 120px; text-align: center; min-height: 60vh;">
        <h1 style="margin-bottom: 1rem;">Product Not Found</h1>
        <p class="text-muted" style="margin-bottom: 2rem;">The luxury item you are looking for does not exist.</p>
        <a href="#/products" class="btn btn-primary">Return to Shop</a>
      </div>
    `;
    return;
  }

  // Generate mocked thumbnails
  const thumbnails = [
    product.image,
    product.image.replace('w=400', 'w=401'),
    product.image.replace('w=400', 'w=402')
  ];

  // Get reviews from localStorage or use mock
  const storageKey = `reviews_${productId}`;
  let reviews = JSON.parse(localStorage.getItem(storageKey));
  
  if (!reviews) {
    reviews = [
      { name: "Eleanor V.", rating: 5, date: "Oct 12, 2025", text: "Absolutely stunning. The quality is unmatched and the fit is perfect." },
      { name: "Marcus T.", rating: 4, date: "Sep 28, 2025", text: "Premium feel. Slightly longer delivery time than expected, but worth the wait." }
    ];
    localStorage.setItem(storageKey, JSON.stringify(reviews));
  }

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  // Render Layout
  container.innerHTML = `
    <div class="container pdp-container">
      
      <!-- Gallery -->
      <div class="pdp-gallery animate-on-scroll fade-in">
        <img src="${product.image}" id="main-product-img" alt="${product.name}">
        <div class="pdp-thumbnails">
          ${thumbnails.map((src, i) => `
            <img src="${src}" class="${i === 0 ? 'active' : ''}" onclick="document.getElementById('main-product-img').src=this.src; document.querySelectorAll('.pdp-thumbnails img').forEach(img=>img.classList.remove('active')); this.classList.add('active');" alt="Thumbnail">
          `).join('')}
        </div>
      </div>
      
      <!-- Info -->
      <div class="pdp-info animate-on-scroll slide-up">
        <h1 style="font-size: 2.5rem; margin-bottom: 0.5rem;">${product.name}</h1>
        <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem;">
          <p class="product-price" style="font-size: 1.5rem;">$${product.price.toFixed(2)}</p>
          <span style="background: rgba(212, 168, 83, 0.1); color: var(--accent); padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: 600; display: flex; align-items: center; gap: 0.25rem;">
            <i class="ph ph-star"></i> Earn ${Math.floor(product.price * 10)} pts
          </span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem;">
          <div style="color: var(--accent); display: flex;">
            ${Array(5).fill().map((_, i) => `<i class="ph-fill ph-star" style="opacity: ${i < Math.round(averageRating) ? 1 : 0.3}"></i>`).join('')}
          </div>
          <span class="text-muted" style="font-size: 0.875rem;">${averageRating} (${reviews.length} reviews)</span>
        </div>
        
        <p class="text-muted" style="line-height: 1.6; margin-bottom: 2rem;">
          ${product.description}
          <br><br>
          Engineered with uncompromising attention to detail, this piece embodies the MAISON anti-gravity philosophy: weightless feel, premium durability, and effortless style.
        </p>
        
        <!-- Variants -->
        <div style="margin-bottom: 2rem;">
          <h4 style="margin-bottom: 1rem;">Select Size</h4>
          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;" id="size-selector">
            ${['XS', 'S', 'M', 'L', 'XL'].map(size => `
              <button class="variant-btn ${size === 'M' ? 'active' : ''}" onclick="document.querySelectorAll('#size-selector .variant-btn').forEach(btn=>btn.classList.remove('active')); this.classList.add('active');">
                ${size}
              </button>
            `).join('')}
          </div>
        </div>
        
        <div style="margin-bottom: 3rem;">
          <h4 style="margin-bottom: 1rem;">Color Options</h4>
          <div style="display: flex; gap: 1rem;" id="color-selector">
            <div style="width: 30px; height: 30px; border-radius: 50%; background: #111; cursor: pointer; border: 2px solid var(--accent);"></div>
            <div style="width: 30px; height: 30px; border-radius: 50%; background: #fafafa; cursor: pointer; border: 1px solid var(--border);"></div>
            <div style="width: 30px; height: 30px; border-radius: 50%; background: #cca660; cursor: pointer; border: 1px solid var(--border);"></div>
          </div>
        </div>
        
        <!-- Add to Cart / Wishlist -->
        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
          <button id="pdp-add-to-cart" class="btn btn-accent" style="flex: 1; font-size: 1.125rem; padding: 1.2rem; position: relative; overflow: hidden;">
            Add to Cart — $${product.price.toFixed(2)}
          </button>
          <button id="pdp-add-wishlist" class="btn btn-outline" style="padding: 0 1.5rem;" title="Add to Wishlist">
            <i class="ph ${store.state.wishlist && store.state.wishlist.includes(product.id) ? 'ph-fill text-accent' : 'ph'} ph-heart" style="font-size: 1.5rem;" id="pdp-wish-icon"></i>
          </button>
        </div>
        ${product.inStock ? '<p class="text-muted" style="font-size: 0.875rem; display: flex; align-items: center; gap: 0.5rem;"><i class="ph ph-check-circle" style="color: var(--success);"></i> In Stock and ready to ship.</p>' : '<p style="color: var(--error); font-size: 0.875rem; display: flex; align-items: center; gap: 0.5rem;"><i class="ph ph-x-circle"></i> Out of Stock.</p>'}
      </div>
    </div>
    
    <!-- Reviews Section -->
    <div class="container animate-on-scroll slide-up" style="max-width: 800px; padding-bottom: 80px;">
      <h3 style="font-size: 2rem; margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1rem;">Customer Reviews</h3>
      
      <div id="reviews-list">
        ${reviews.map(r => `
          <div class="review-card">
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
              <div>
                <strong style="display: block; margin-bottom: 0.25rem;">${r.name}</strong>
                <div style="color: var(--accent); font-size: 0.875rem;">
                  ${Array(5).fill().map((_, i) => `<i class="ph-fill ph-star" style="opacity: ${i < r.rating ? 1 : 0.3}"></i>`).join('')}
                </div>
              </div>
              <span class="text-muted" style="font-size: 0.875rem;">${r.date}</span>
            </div>
            <p class="text-muted" style="line-height: 1.5;">${r.text}</p>
          </div>
        `).join('')}
      </div>
      
      <!-- Add Review Form -->
      <div style="margin-top: 3rem; background: var(--bg-secondary); padding: 2rem; border-radius: 8px;">
        <h4 style="margin-bottom: 1.5rem;">Write a Review</h4>
        <form id="review-form" onsubmit="event.preventDefault(); window.submitReview('${productId}');">
          <div style="margin-bottom: 1rem;">
            <label class="text-muted" style="display: block; margin-bottom: 0.5rem;">Rating</label>
            <select id="review-rating" class="input" style="width: 100px;">
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
          <div style="margin-bottom: 1rem;">
            <label class="text-muted" style="display: block; margin-bottom: 0.5rem;">Your Name</label>
            <input type="text" id="review-name" class="input" required>
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label class="text-muted" style="display: block; margin-bottom: 0.5rem;">Review</label>
            <textarea id="review-text" class="input" rows="4" required style="resize: vertical;"></textarea>
          </div>
          <button type="submit" class="btn btn-primary">Submit Review</button>
        </form>
      </div>
    </div>
  `;

  // Hook up Add To Cart
  const addBtn = document.getElementById('pdp-add-to-cart');
  if (addBtn && product.inStock) {
    addBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // 1. Trigger Pulse Animation
      addBtn.classList.remove('pulse-anim');
      void addBtn.offsetWidth;
      addBtn.classList.add('pulse-anim');
      
      // 2. Trigger GSAP-like Fly-to-cart animation
      const sourceImg = document.getElementById('main-product-img');
      const targetIcon = document.getElementById('btn-cart');
      if (window.flyToCart) {
        window.flyToCart(sourceImg, targetIcon);
      }
      
      // 3. Add to store cart
      // Wait for fly animation to finish (800ms) to open drawer
      setTimeout(() => {
        addToCart(productId, 1);
        const cartDrawer = document.getElementById('cart-drawer');
        if (cartDrawer) {
          cartDrawer.classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      }, 800);
    });
  }

  // Hook up Add To Wishlist
  const wishBtn = document.getElementById('pdp-add-wishlist');
  if (wishBtn) {
    wishBtn.addEventListener('click', (e) => {
      e.preventDefault();
      import('../wishlist.js').then(m => {
        m.toggleWishlist(productId);
        const icon = document.getElementById('pdp-wish-icon');
        if (icon.classList.contains('ph-fill')) {
          icon.classList.remove('ph-fill', 'text-accent');
        } else {
          icon.classList.add('ph-fill', 'text-accent');
        }
      });
    });
  }

  // Global Review Submit Function
  window.submitReview = (id) => {
    const name = document.getElementById('review-name').value;
    const rating = parseInt(document.getElementById('review-rating').value);
    const text = document.getElementById('review-text').value;
    
    const newReview = {
      name, rating, text,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    
    const sKey = `reviews_${id}`;
    const revs = JSON.parse(localStorage.getItem(sKey) || '[]');
    revs.unshift(newReview);
    localStorage.setItem(sKey, JSON.stringify(revs));
    
    showToast('Review submitted successfully!', 'success');
    
    // Re-render
    renderProductDetail(container);
  };

  // Render "You May Also Like" (Personalization)
  import('../products.js').then(m => {
    const similarProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    if (similarProducts.length > 0) {
      const recContainer = document.createElement('div');
      recContainer.className = 'container animate-on-scroll slide-up';
      recContainer.style.paddingBottom = '80px';
      recContainer.innerHTML = `
        <h3 style="font-size: 2rem; margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1rem;">You May Also Like</h3>
        <div class="grid grid-cols-4">
          ${similarProducts.map(p => m.generateProductCardHTML(p)).join('')}
        </div>
      `;
      container.appendChild(recContainer);
      if (window.initScrollAnimations) window.initScrollAnimations();
    }
  });
}
