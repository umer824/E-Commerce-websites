export const store = {
  state: {
    cart: [],
    user: null,
    products: [],
    wishlist: [],
    recentlyViewed: []
  },
  
  listeners: [],
  
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  },
  
  notify() {
    this.listeners.forEach(listener => listener(this.state));
  },
  
  setCart(cart) {
    this.state.cart = cart;
    this.notify();
  },
  
  setUser(user) {
    this.state.user = user;
    this.notify();
  },
  
  setProducts(products) {
    this.state.products = products;
    this.notify();
  }
};

// Simple hash-based router
const routes = {
  '/': renderHome,
  '/products': renderProducts,
  '/product': renderProductDetail,
  '/checkout': renderCheckout,
  '/account': renderAccount,
  '/admin': renderAdmin,
  '/wishlist': renderWishlist
};

export function navigate(path) {
  window.location.hash = path;
}

function router() {
  const hash = window.location.hash || '#/';
  // Basic route matching handling query params
  const path = hash.slice(1).split('?')[0] || '/';
  
  const appDiv = document.getElementById('app');
  
  if (routes[path]) {
    routes[path](appDiv);
    // Re-initialize animations for new content
    if (window.initScrollAnimations) {
      setTimeout(() => {
        window.initScrollAnimations();
        if (window.init3DEffects) window.init3DEffects();
      }, 100);
    }
  } else {
    appDiv.innerHTML = `
      <div class="container" style="padding-top: 120px; text-align: center; min-height: 60vh;">
        <h1 style="font-size: 4rem; margin-bottom: 1rem;">404</h1>
        <p class="text-muted" style="margin-bottom: 2rem;">Page not found floating in this space.</p>
        <a href="#/" class="btn btn-primary">Return to Base</a>
      </div>
    `;
  }
  
  window.scrollTo(0, 0);
}

// Render Functions
import { renderHome } from './pages/home.js';
import { renderProducts } from './pages/productsPage.js';
import { renderProductDetail } from './pages/productDetail.js';
import { renderCheckout } from './pages/checkoutPage.js';
import { renderAccount } from './pages/accountPage.js';
import { renderAdmin } from './pages/adminPage.js';
import { renderWishlist } from './pages/wishlistPage.js';

import { initAuth } from './auth.js';
import { initCart } from './cart.js';
import { initProducts } from './products.js';
import { initAnimations } from './animations.js';
import { initWishlist } from './wishlist.js';

// Toast System
export function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icon = type === 'success' ? 'ph-check-circle' : 'ph-warning-circle';
  
  toast.innerHTML = `
    <i class="ph ${icon}" style="font-size: 1.5rem; color: var(--${type});"></i>
    <div>${message}</div>
  `;
  
  container.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove after 4s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// App Initialization
export function initApp() {
  // Initialize modules
  initProducts();
  initCart();
  initAuth();
  initAnimations();
  initWishlist();

  // Listen to hash changes for routing
  window.addEventListener('hashchange', router);
  
  // Initial route
  router();
  
  // Global event delegation for ripples, etc.
  document.addEventListener('click', (e) => {
    if (e.target.closest('.btn')) {
      if (window.rippleEffect) window.rippleEffect(e);
    }
  });

  // Scroll to Top Logic
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      // Scroll to top button logic
      if (window.scrollY > 100) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
      } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
      }
      
      // Navbar shrink logic
      const navbar = document.getElementById('navbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Theme Toggle Logic
  const themeToggle = document.getElementById('btn-theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  if (themeToggle) {
    const currentTheme = localStorage.getItem('maison_theme') || 'dark';
    if (currentTheme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      themeIcon.classList.replace('ph-moon', 'ph-sun');
    }

    themeToggle.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('maison_theme', 'dark');
        themeIcon.classList.replace('ph-sun', 'ph-moon');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('maison_theme', 'light');
        themeIcon.classList.replace('ph-moon', 'ph-sun');
      }
    });
  }

  // Mobile Menu Logic
  const mobileMenuBtn = document.getElementById('btn-mobile-menu');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });

    // Close menu when clicking links
    mobileMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
      });
    });
  }

  // Search Logic
  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      const query = e.target.value.trim();
      if (query) {
        window.location.hash = `#/products?search=${encodeURIComponent(query)}`;
        if (mobileMenu) mobileMenu.classList.remove('active');
      }
    }
  };

  const globalSearch = document.getElementById('global-search');
  if (globalSearch) globalSearch.addEventListener('keypress', handleSearch);
  
  const mobileSearch = document.getElementById('mobile-search');
  if (mobileSearch) mobileSearch.addEventListener('keypress', handleSearch);
}

// Boot up
document.addEventListener('DOMContentLoaded', initApp);
