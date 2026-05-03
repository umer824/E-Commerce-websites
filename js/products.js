import { store } from './app.js';
import { addToCart } from './cart.js';
import { toggleWishlist, addRecentlyViewed } from './wishlist.js';

// MAISON Theme Products
export const catalog = [
  {
    id: 'p1',
    name: 'Classic White Shirt',
    price: 29.99,
    pricePKR: 8500,
    category: 'casual',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?auto=format&fit=crop&q=80&w=400',
    description: 'A timeless classic white shirt crafted from premium Egyptian cotton. Perfect for both formal and casual settings.',
    rating: 4.8,
    inStock: true
  },
  {
    id: 'p2',
    name: 'Leather Handbag',
    price: 89.99,
    pricePKR: 25000,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=400',
    description: 'Minimalist leather handbag with gold accents. Spacious interior with multiple compartments.',
    rating: 4.9,
    inStock: true
  },
  {
    id: 'p3',
    name: 'Signature Chelsea Boots',
    price: 120.00,
    pricePKR: 33500,
    category: 'shoes',
    image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&q=80&w=400',
    description: 'Sleek suede Chelsea boots designed for urban comfort and effortless style.',
    rating: 4.7,
    inStock: true
  },
  {
    id: 'p4',
    name: 'Tapered Vintage Jeans',
    price: 55.00,
    pricePKR: 15500,
    category: 'casual',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=400',
    description: 'High-waisted tapered jeans featuring a vintage wash and comfortable stretch denim.',
    rating: 4.5,
    inStock: true
  },
  {
    id: 'p5',
    name: 'Chronograph Minimal Watch',
    price: 145.00,
    pricePKR: 40500,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400',
    description: 'A sophisticated timepiece featuring a matte black dial and genuine leather strap.',
    rating: 4.6,
    inStock: false
  },
  {
    id: 'p6',
    name: 'Cashmere Knit Sweater',
    price: 95.00,
    pricePKR: 26500,
    category: 'outerwear',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=400',
    description: 'Ultra-soft cashmere blend sweater. Lightweight yet incredibly warm.',
    rating: 4.9,
    inStock: true
  },
  {
    id: 'p7',
    name: 'Oversized Trench Coat',
    price: 180.00,
    pricePKR: 50500,
    category: 'outerwear',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=400',
    description: 'A modern take on the classic trench, featuring water-resistant fabric and an oversized drape.',
    rating: 4.8,
    inStock: true
  },
  {
    id: 'p8',
    name: 'Silk Evening Dress',
    price: 210.00,
    pricePKR: 58800,
    category: 'dresses',
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=400',
    description: 'Elegant slip dress made from 100% pure mulberry silk. A true showstopper.',
    rating: 4.9,
    inStock: true
  },
  {
    id: 'p9',
    name: 'Classic Leather Loafers',
    price: 130.00,
    pricePKR: 36400,
    category: 'shoes',
    image: 'https://images.unsplash.com/photo-1614252332812-05441ae3c6eb?auto=format&fit=crop&q=80&w=400',
    description: 'Handcrafted Italian leather loafers for everyday elegance.',
    rating: 4.6,
    inStock: true
  },
  {
    id: 'p10',
    name: 'Oversized Blazer',
    price: 160.00,
    pricePKR: 44800,
    category: 'outerwear',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400',
    description: 'Structured wool-blend oversized blazer. A versatile wardrobe staple.',
    rating: 4.8,
    inStock: true
  },
  {
    id: 'p11',
    name: 'Canvas Tote Bag',
    price: 45.00,
    pricePKR: 12600,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1597486450682-f54497a7e8be?auto=format&fit=crop&q=80&w=400',
    description: 'Heavyweight organic cotton canvas tote for your daily essentials.',
    rating: 4.4,
    inStock: true
  },
  {
    id: 'p12',
    name: 'Ribbed Turtleneck',
    price: 65.00,
    pricePKR: 18200,
    category: 'casual',
    image: 'https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?auto=format&fit=crop&q=80&w=400',
    description: 'Form-fitting ribbed turtleneck sweater made with breathable cotton blend.',
    rating: 4.7,
    inStock: false
  },
  {
    id: 'p13',
    name: 'Aviator Sunglasses',
    price: 185.00,
    pricePKR: 51800,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=400',
    description: 'Classic aviator silhouette with polarized lenses and gold-tone titanium frame.',
    rating: 4.8,
    inStock: true
  },
  {
    id: 'p14',
    name: 'Pleated Midi Skirt',
    price: 75.00,
    pricePKR: 21000,
    category: 'dresses',
    image: 'https://images.unsplash.com/photo-1582142306909-195724d33ffc?auto=format&fit=crop&q=80&w=400',
    description: 'High-waisted pleated midi skirt in a lightweight, flowing fabric. Perfect for effortless movement.',
    rating: 4.6,
    inStock: true
  },
  {
    id: 'p15',
    name: 'Suede Biker Jacket',
    price: 320.00,
    pricePKR: 89600,
    category: 'outerwear',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=400',
    description: 'Premium suede biker jacket featuring asymmetrical zip closure and silver hardware.',
    rating: 4.9,
    inStock: true
  }
];

export function initProducts() {
  const customProducts = JSON.parse(localStorage.getItem('eleve_custom_products') || '[]');
  const allProducts = [...catalog, ...customProducts];
  store.setProducts(allProducts);
  
  // Attach global event listener for adding to cart from grids
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart-quick');
    if (addBtn) {
      e.preventDefault();
      e.stopPropagation();
      
      // Pulse animation
      addBtn.classList.remove('pulse-anim');
      void addBtn.offsetWidth; // trigger reflow
      addBtn.classList.add('pulse-anim');
      
      const productId = addBtn.dataset.id;
      addToCart(productId, 1);
    }
    
    // Wishlist logic
    const wishBtn = e.target.closest('.wishlist-toggle-btn');
    if (wishBtn) {
      e.preventDefault();
      e.stopPropagation();
      const productId = wishBtn.dataset.id;
      toggleWishlist(productId);
    }
  });
}

export function generateProductCardHTML(product) {
  const stockBadge = product.inStock 
    ? '' 
    : '<span style="position: absolute; top: 1rem; right: 1rem; background: var(--error); color: white; padding: 0.25rem 0.5rem; font-size: 0.75rem; border-radius: 4px; z-index: 10;">Sold Out</span>';
  
  const inWishlist = store.state.wishlist && store.state.wishlist.includes(product.id);
  const heartClass = inWishlist ? 'ph-fill text-accent' : 'ph';

  // We use placeholder images if real ones aren't generated yet
  const imgSrc = product.image;
  const fallbackImg = `https://via.placeholder.com/400x500/141414/d4a853?text=${encodeURIComponent(product.name)}`;

  return `
    <div class="product-card animate-on-scroll fade-in" onclick="import('./wishlist.js').then(m => m.addRecentlyViewed('${product.id}')); window.location.hash='#/product?id=${product.id}'">
      <div class="product-image-wrap">
        ${stockBadge}
        <button class="wishlist-toggle-btn" data-id="${product.id}" style="position: absolute; top: 1rem; left: 1rem; z-index: 10; background: rgba(0,0,0,0.5); border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
          <i class="ph ph-heart ${heartClass} wishlist-icon" data-wishlist-id="${product.id}" style="font-size: 1.125rem; color: #fff;"></i>
        </button>
        <img src="${imgSrc}" onerror="this.src='${fallbackImg}'" alt="${product.name}" class="product-img floating-item" loading="lazy">
        ${product.inStock ? `
          <button class="btn btn-accent add-to-cart-quick" data-id="${product.id}">
            Add to Cart
          </button>
        ` : ''}
      </div>
      <div class="product-info">
        <div>
          <h3 class="product-title">${product.name}</h3>
          <span class="product-category" style="text-transform: capitalize;">${product.category}</span>
        </div>
        <div style="text-align: right;">
          <span class="product-price" style="display: block;">$${product.price.toFixed(2)}</span>
          <span class="text-accent" style="font-size: 0.75rem; font-weight: 600; display: flex; align-items: center; justify-content: flex-end; gap: 0.25rem;"><i class="ph ph-star"></i> ${Math.floor(product.price * 10)} pts</span>
        </div>
      </div>
    </div>
  `;
}

export function addProduct(newProduct) {
  const customProducts = JSON.parse(localStorage.getItem('eleve_custom_products') || '[]');
  newProduct.id = 'c' + Date.now().toString(36);
  customProducts.push(newProduct);
  localStorage.setItem('eleve_custom_products', JSON.stringify(customProducts));
  
  const allProducts = [...catalog, ...customProducts];
  store.setProducts(allProducts);
}
