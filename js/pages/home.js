import { store } from '../app.js';
import { generateProductCardHTML } from '../products.js';

export function renderHome(container) {
  const products = store.state.products || [];
  const trending = products.slice(0, 4);

  container.innerHTML = `
    <!-- Hero Section with Slider -->
    <section style="position: relative; height: 100vh; display: flex; align-items: center; overflow: hidden; background-color: var(--bg-primary);">
      
      <!-- Slider Backgrounds -->
      <div class="hero-slider" id="hero-slider">
        <div class="hero-slide active" style="background-image: linear-gradient(to right, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.2) 100%), url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80');"></div>
        <div class="hero-slide" style="background-image: linear-gradient(to right, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.2) 100%), url('https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80');"></div>
        <div class="hero-slide" style="background-image: linear-gradient(to right, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.2) 100%), url('https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80');"></div>
        <div class="hero-slide" style="background-image: linear-gradient(to right, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.2) 100%), url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80');"></div>
        <div class="hero-slide" style="background-image: linear-gradient(to right, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.2) 100%), url('https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80');"></div>
      </div>
      
      <!-- Dots & Progress -->
      <div class="hero-dots" id="hero-dots">
        <div class="hero-dots-container">
          <div class="hero-dot active" data-idx="0"></div>
          <div class="hero-dot" data-idx="1"></div>
          <div class="hero-dot" data-idx="2"></div>
          <div class="hero-dot" data-idx="3"></div>
          <div class="hero-dot" data-idx="4"></div>
        </div>
        <div class="hero-progress">
          <div class="hero-progress-bar" id="hero-progress-bar"></div>
        </div>
      </div>
      
      <div class="container" style="position: relative; z-index: 5;">
        <div style="max-width: 600px;">
          <span class="text-accent animate-on-scroll fade-in" style="font-family: var(--font-accent); letter-spacing: 0.2em; text-transform: uppercase; font-size: 0.875rem; margin-bottom: 1rem; display: block; color: #fff;">Welcome to MAISON</span>
          <h1 class="animate-on-scroll slide-up" style="font-size: clamp(3rem, 5vw, 5rem); margin-bottom: 1.5rem; line-height: 1.1; color: #fff;">Defy the Elements. <br><span style="color: transparent; -webkit-text-stroke: 1px #fff;">Elevate Style.</span></h1>
          <p class="animate-on-scroll slide-up" style="font-size: 1.125rem; margin-bottom: 2rem; transition-delay: 0.2s; color: #e5e5e5;">Discover premium apparel and gear engineered with elegance. Timeless classics, designed for the future.</p>
          <div class="flex gap-4 animate-on-scroll slide-up" style="transition-delay: 0.4s;">
            <a href="#/products" class="btn btn-accent" style="padding: 1rem 2rem; font-size: 1.125rem;">Shop the Collection</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section style="padding: 6rem 0; background-color: var(--bg-primary);">
      <div class="container">
        <div class="flex justify-between items-center" style="margin-bottom: 3rem;">
          <h2 class="animate-on-scroll slide-up" style="font-size: 2.5rem;">Explore Realms</h2>
          <a href="#/products" class="text-accent hover:underline animate-on-scroll fade-in">View all &rarr;</a>
        </div>
        
        <div class="grid grid-cols-4">
          ${['Outerwear', 'Footwear', 'Accessories', 'Home'].map((cat, i) => `
            <a href="#/products?category=${cat.toLowerCase()}" class="card animate-on-scroll slide-up" style="display: block; position: relative; aspect-ratio: 4/5; overflow: hidden; transition-delay: ${i * 0.1}s;">
              <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); z-index: 1;"></div>
              <img src="https://source.unsplash.com/random/400x500/?fashion,${cat}" onerror="this.src='https://via.placeholder.com/400x500/141414/d4a853'" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
              <div style="position: absolute; bottom: 1.5rem; left: 1.5rem; z-index: 2;">
                <h3 style="font-size: 1.25rem; margin-bottom: 0.25rem;">${cat}</h3>
                <span class="text-accent" style="font-size: 0.875rem;">Shop Now</span>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Trending Products -->
    <section style="padding: 6rem 0; background-color: var(--bg-secondary);">
      <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
          <span class="text-accent animate-on-scroll fade-in" style="font-family: var(--font-accent); letter-spacing: 0.1em; text-transform: uppercase; font-size: 0.875rem;">Top Rated</span>
          <h2 class="animate-on-scroll slide-up" style="font-size: 3rem;">Trending Gear</h2>
        </div>
        
        <div class="grid grid-cols-4">
          ${trending.map(product => generateProductCardHTML(product)).join('')}
        </div>
        
        <div style="text-align: center; margin-top: 4rem;" class="animate-on-scroll fade-in">
          <a href="#/products" class="btn btn-outline" style="padding: 1rem 3rem;">Load More</a>
        </div>
      </div>
    </section>

    <!-- Recently Viewed / Personalization -->
    <section id="recent-views-section" style="padding: 6rem 0; background-color: var(--bg-primary); display: none;">
      <div class="container">
        <div style="margin-bottom: 3rem;">
          <h2 class="animate-on-scroll slide-up" style="font-size: 2.5rem;">Recently Viewed</h2>
        </div>
        <div class="grid grid-cols-4" id="recent-views-grid">
        </div>
      </div>
    </section>

    <!-- Features -->
    <section style="padding: 8rem 0; background-color: var(--bg-primary); border-top: 1px solid var(--border);">
      <div class="container">
        <div class="grid grid-cols-3" style="gap: 4rem; text-align: center;">
          <div class="animate-on-scroll slide-up">
            <i class="ph ph-rocket" style="font-size: 3rem; color: var(--accent); margin-bottom: 1.5rem;"></i>
            <h3 style="margin-bottom: 1rem;">Zero-G Shipping</h3>
            <p class="text-muted">Free expedited shipping worldwide on all orders over $150.</p>
          </div>
          <div class="animate-on-scroll slide-up" style="transition-delay: 0.2s;">
            <i class="ph ph-money" style="font-size: 3rem; color: var(--accent); margin-bottom: 1.5rem;"></i>
            <h3 style="margin-bottom: 1rem;">Cash on Delivery</h3>
            <p class="text-muted">Pay securely at your doorstep. We trust you, you trust us.</p>
          </div>
          <div class="animate-on-scroll slide-up" style="transition-delay: 0.4s;">
            <i class="ph ph-arrow-u-up-left" style="font-size: 3rem; color: var(--accent); margin-bottom: 1.5rem;"></i>
            <h3 style="margin-bottom: 1rem;">30-Day Returns</h3>
            <p class="text-muted">Not feeling the weightlessness? Return it within 30 days.</p>
          </div>
        </div>
      </div>
    </section>
  `;

  // Initialize Slider Logic
  setTimeout(() => {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const progressBar = document.getElementById('hero-progress-bar');
    const sliderContainer = document.getElementById('hero-slider');
    
    if (slides.length > 0) {
      let currentSlide = 0;
      let progress = 0;
      let progressInterval;
      
      const updateSlide = (index) => {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        progress = 0;
      };

      const startProgress = () => {
        clearInterval(progressInterval);
        progressInterval = setInterval(() => {
          progress += 1;
          if (progressBar) progressBar.style.width = `${(progress / 40) * 100}%`;
          
          if (progress >= 40) { // 4 seconds (100ms * 40)
            updateSlide((currentSlide + 1) % slides.length);
          }
        }, 100);
      };

      startProgress();
      
      dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
          updateSlide(parseInt(e.target.dataset.idx));
          startProgress();
        });
      });

      // Swipe Gestures
      let touchStartX = 0;
      if (sliderContainer) {
        sliderContainer.addEventListener('touchstart', e => {
          touchStartX = e.changedTouches[0].screenX;
        }, {passive: true});
        
        sliderContainer.addEventListener('touchend', e => {
          const touchEndX = e.changedTouches[0].screenX;
          if (touchEndX < touchStartX - 50) {
            updateSlide((currentSlide + 1) % slides.length);
            startProgress();
          }
          if (touchEndX > touchStartX + 50) {
            updateSlide((currentSlide - 1 + slides.length) % slides.length);
            startProgress();
          }
        }, {passive: true});
      }
    }
  }, 100);

  // Initialize Recently Viewed Personalization
  setTimeout(() => {
    const recentIds = store.state.recentlyViewed || [];
    if (recentIds.length > 0) {
      const recentProducts = recentIds.map(id => products.find(p => p.id === id)).filter(Boolean).slice(0, 4);
      if (recentProducts.length > 0) {
        document.getElementById('recent-views-section').style.display = 'block';
        document.getElementById('recent-views-grid').innerHTML = recentProducts.map(p => generateProductCardHTML(p)).join('');
      }
    }
  }, 100);
}
