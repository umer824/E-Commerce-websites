import { store, showToast } from './app.js';

export function initWishlist() {
  const wishlist = JSON.parse(localStorage.getItem('maison_wishlist') || '[]');
  store.state.wishlist = wishlist;
  
  const recentlyViewed = JSON.parse(localStorage.getItem('maison_recent') || '[]');
  store.state.recentlyViewed = recentlyViewed;
  
  updateWishlistBadge();
}

export function toggleWishlist(productId) {
  let wishlist = JSON.parse(localStorage.getItem('maison_wishlist') || '[]');
  const index = wishlist.indexOf(productId);
  
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast('Removed from Wishlist', 'success');
  } else {
    wishlist.push(productId);
    showToast('Added to Wishlist', 'success');
  }
  
  localStorage.setItem('maison_wishlist', JSON.stringify(wishlist));
  store.state.wishlist = wishlist;
  updateWishlistBadge();
  
  // Re-render current page to update heart icons
  const hash = window.location.hash;
  if (hash.includes('/products') || hash.includes('/wishlist')) {
    // re-trigger router or just update icons manually
    document.querySelectorAll(`[data-wishlist-id="${productId}"]`).forEach(el => {
      if (index > -1) {
        el.classList.remove('ph-fill', 'text-accent');
        el.classList.add('ph');
      } else {
        el.classList.remove('ph');
        el.classList.add('ph-fill', 'text-accent');
      }
    });
  }
}

export function updateWishlistBadge() {
  const badge = document.getElementById('wishlist-badge');
  if (badge) {
    const count = store.state.wishlist ? store.state.wishlist.length : 0;
    badge.innerText = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

export function addRecentlyViewed(productId) {
  let recent = JSON.parse(localStorage.getItem('maison_recent') || '[]');
  recent = recent.filter(id => id !== productId); // Remove duplicate
  recent.unshift(productId); // Add to front
  if (recent.length > 8) recent.pop(); // Keep max 8
  
  localStorage.setItem('maison_recent', JSON.stringify(recent));
  store.state.recentlyViewed = recent;
}
