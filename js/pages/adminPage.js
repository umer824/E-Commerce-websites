import { store, showToast } from '../app.js';
import { addProduct } from '../products.js';

export function renderAdmin(container) {
  // Simple check for admin role, in a real app this would be server validated
  const user = store.state.user;
  
  if (!user) {
    container.innerHTML = `
      <div class="container" style="padding-top: 120px; text-align: center; min-height: 60vh;">
        <h1 style="margin-bottom: 1rem;">Admin Access Required</h1>
        <p class="text-muted" style="margin-bottom: 2rem;">Please log in to access the administration panel.</p>
        <button id="btn-admin-login" class="btn btn-primary">Log In</button>
      </div>
    `;
    setTimeout(() => {
      document.getElementById('btn-admin-login').addEventListener('click', () => {
        document.getElementById('btn-login').click();
      });
    }, 100);
    return;
  }

  container.innerHTML = `
    <div class="container" style="padding-top: 100px; padding-bottom: 60px; min-height: 80vh;">
      <h1 style="margin-bottom: 0.5rem;">Admin Dashboard</h1>
      <p class="text-muted" style="margin-bottom: 2rem;">Manage your store catalog and settings.</p>
      
      <div class="grid grid-cols-2" style="gap: 4rem;">
        
        <!-- Add Product Form -->
        <div style="background-color: var(--bg-secondary); padding: 2rem; border-radius: 8px; border: 1px solid var(--border);">
          <h3 style="margin-bottom: 1.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border);">Add New Product</h3>
          
          <form id="admin-add-product-form" onsubmit="event.preventDefault(); window.submitNewProduct();">
            
            <div style="margin-bottom: 1.5rem;">
              <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">Product Title</label>
              <input type="text" id="admin-prod-title" class="input" placeholder="e.g. Gravity Defying Boots" required>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
              <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">Description</label>
              <textarea id="admin-prod-desc" class="input" placeholder="Describe the product..." rows="3" required style="resize: vertical;"></textarea>
            </div>
            
            <div class="grid grid-cols-2" style="gap: 1.5rem; margin-bottom: 1.5rem;">
              <div>
                <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">Price ($)</label>
                <input type="number" id="admin-prod-price" class="input" placeholder="0.00" step="0.01" min="0" required>
              </div>
              <div>
                <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">Category</label>
                <select id="admin-prod-cat" class="input" required style="appearance: auto; padding-right: 1rem;">
                  <option value="outerwear">Outerwear</option>
                  <option value="footwear">Footwear</option>
                  <option value="accessories">Accessories</option>
                  <option value="home">Home</option>
                  <option value="essentials">Essentials</option>
                </select>
              </div>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
              <label class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem; display: block;">Image URL (Optional)</label>
              <input type="url" id="admin-prod-img" class="input" placeholder="https://source.unsplash.com/... or images/...">
            </div>
            
            <div style="margin-bottom: 2rem; display: flex; align-items: center; gap: 0.5rem;">
              <input type="checkbox" id="admin-prod-stock" checked style="width: 18px; height: 18px; accent-color: var(--accent);">
              <label for="admin-prod-stock" style="font-weight: 500;">In Stock</label>
            </div>
            
            <button type="submit" class="btn btn-accent btn-block">Add Product to Catalog</button>
          </form>
        </div>
        
        <!-- Quick Stats -->
        <div>
          <h3 style="margin-bottom: 1.5rem;">Store Overview</h3>
          <div class="grid grid-cols-2" style="gap: 1rem;">
            <div style="background-color: var(--bg-tertiary); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--border);">
              <div class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem;">Total Products</div>
              <div style="font-size: 2rem; font-weight: 600; font-family: var(--font-accent); color: var(--accent);" id="admin-stat-products">0</div>
            </div>
            <div style="background-color: var(--bg-tertiary); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--border);">
              <div class="text-muted" style="font-size: 0.875rem; margin-bottom: 0.5rem;">Custom Products</div>
              <div style="font-size: 2rem; font-weight: 600; font-family: var(--font-accent); color: var(--text-primary);" id="admin-stat-custom">0</div>
            </div>
          </div>
          
          <div style="margin-top: 2rem; padding: 1rem; background: rgba(52, 211, 153, 0.1); border: 1px solid var(--success); border-radius: 8px; color: var(--success);">
            <div style="display: flex; gap: 0.5rem; align-items: flex-start;">
              <i class="ph ph-info" style="font-size: 1.25rem; margin-top: 2px;"></i>
              <div style="font-size: 0.875rem; line-height: 1.5;">
                <strong>Local Storage Mode</strong><br>
                Products added here are saved to your browser's local storage. They will be immediately available in the Shop catalog.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Update stats
  setTimeout(() => {
    updateStats();
  }, 100);
}

function updateStats() {
  const customProducts = JSON.parse(localStorage.getItem('eleve_custom_products') || '[]');
  const totalEl = document.getElementById('admin-stat-products');
  const customEl = document.getElementById('admin-stat-custom');
  
  if (totalEl) totalEl.textContent = store.state.products.length;
  if (customEl) customEl.textContent = customProducts.length;
}

window.submitNewProduct = function() {
  const title = document.getElementById('admin-prod-title').value;
  const desc = document.getElementById('admin-prod-desc').value;
  const price = parseFloat(document.getElementById('admin-prod-price').value);
  const cat = document.getElementById('admin-prod-cat').value;
  let img = document.getElementById('admin-prod-img').value;
  const inStock = document.getElementById('admin-prod-stock').checked;
  
  if (!img) {
    // Generate a fallback image URL based on category
    img = `https://source.unsplash.com/random/400x500/?fashion,${cat}`;
  }
  
  const newProduct = {
    name: title,
    description: desc,
    price: price,
    category: cat,
    image: img,
    inStock: inStock,
    rating: 5.0 // default rating
  };
  
  addProduct(newProduct);
  
  showToast(`Product "${title}" added successfully!`);
  
  // Reset form
  document.getElementById('admin-add-product-form').reset();
  
  // Update UI
  updateStats();
};
