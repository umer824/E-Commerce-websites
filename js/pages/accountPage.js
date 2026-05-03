import { store } from '../app.js';
import { logout } from '../auth.js';
import { getVipStatus } from '../vip.js';

export function renderAccount(container) {
  if (!store.state.user) {
    window.location.hash = '#/';
    return;
  }

  const user = store.state.user;
  const history = JSON.parse(localStorage.getItem('eleve_orders') || '[]');
  const vipData = getVipStatus(user.points || 0);

  container.innerHTML = `
    <div class="container" style="padding-top: 100px; padding-bottom: 60px; min-height: 80vh;">
      <div class="grid" style="grid-template-columns: 250px 1fr; gap: 4rem;">
        
        <!-- Sidebar -->
        <aside>
          <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
            <div style="width: 50px; height: 50px; border-radius: 50%; background: var(--accent); color: var(--bg-primary); display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 1.5rem;">
              ${user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style="font-weight: 600;">${user.name}</div>
              <div class="text-muted" style="font-size: 0.75rem;">${user.email}</div>
            </div>
          </div>
          
          <ul style="display: flex; flex-direction: column; gap: 0.5rem;">
            <li><a href="#/account" style="display: block; padding: 0.75rem 1rem; background: var(--bg-secondary); border-radius: 4px; color: var(--accent); font-weight: 500;">VIP Dashboard</a></li>
            <li><button id="btn-logout-account" style="display: block; width: 100%; text-align: left; padding: 0.75rem 1rem; color: var(--error); border-radius: 4px; transition: background 0.2s;">Logout</button></li>
          </ul>
        </aside>
        
        <!-- Main Content -->
        <div>
          <!-- VIP Dashboard -->
          <div style="background: var(--bg-secondary); border-radius: 8px; border: 1px solid var(--border); padding: 2rem; margin-bottom: 3rem; position: relative; overflow: hidden;">
            <div style="position: absolute; top: 0; right: 0; padding: 1rem 1.5rem; background: var(--accent); color: var(--bg-primary); font-weight: bold; border-bottom-left-radius: 8px; text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.75rem;">
              ${vipData.tier.name} Status
            </div>
            <h2 style="margin-bottom: 0.5rem; font-size: 2rem;">VIP Rewards</h2>
            <p class="text-muted" style="margin-bottom: 2rem;">You have <strong style="color: var(--text-primary); font-size: 1.5rem;">${user.points || 0}</strong> points.</p>
            
            ${vipData.nextTier ? `
              <div style="margin-bottom: 0.5rem; display: flex; justify-content: space-between; font-size: 0.875rem;">
                <span class="text-muted">${vipData.pointsToNext} points away from ${vipData.nextTier.name}</span>
                <span class="text-accent">${Math.round(vipData.progress)}%</span>
              </div>
              <div style="width: 100%; height: 6px; background: var(--bg-tertiary); border-radius: 3px; overflow: hidden; margin-bottom: 2rem;">
                <div style="height: 100%; width: ${vipData.progress}%; background: var(--accent); transition: width 1s ease;"></div>
              </div>
            ` : `
              <p class="text-accent" style="margin-bottom: 2rem;">You have reached the maximum VIP tier! Enjoy your exclusive benefits.</p>
            `}
            
            <h4 style="margin-bottom: 1rem;">Your Active Perks</h4>
            <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2rem;">
              ${vipData.tier.perks.map(perk => `
                <div style="background: rgba(212, 168, 83, 0.1); border: 1px solid var(--accent); color: var(--accent); padding: 0.5rem 1rem; border-radius: 4px; font-size: 0.875rem; display: flex; align-items: center; gap: 0.5rem;">
                  <i class="ph ph-star"></i> ${perk}
                </div>
              `).join('')}
            </div>

            <div style="border-top: 1px solid var(--border); padding-top: 1.5rem; margin-top: 1.5rem;">
              <h4 style="margin-bottom: 1rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center;" onclick="const content = document.getElementById('vip-faq-content'); content.style.display = content.style.display === 'none' ? 'block' : 'none';">
                VIP Support & FAQ <i class="ph ph-caret-down text-muted"></i>
              </h4>
              <div id="vip-faq-content" style="display: none; padding-top: 0.5rem;">
                <div style="margin-bottom: 1rem;">
                  <strong style="display: block; margin-bottom: 0.25rem;">Why didn’t I get points earlier?</strong>
                  <p class="text-muted" style="font-size: 0.875rem;">We’re now rewarding your entire purchase history as part of our new loyalty program. Retroactive points are our way of saying thank you for the orders you’ve already placed.</p>
                </div>
                <div style="margin-bottom: 1rem;">
                  <strong style="display: block; margin-bottom: 0.25rem;">Some of my orders are missing from the points.</strong>
                  <p class="text-muted" style="font-size: 0.875rem;">We only apply retroactive points to eligible orders that meet our program rules, such as completed, non-refundable orders. Cancelled or refunded orders are excluded.</p>
                </div>
                <div>
                  <strong style="display: block; margin-bottom: 0.25rem;">Is this just a trick to get me to buy more?</strong>
                  <p class="text-muted" style="font-size: 0.875rem;">We value your loyalty and want to make it clear that we’re rewarding all of your past support. The retro-points are non-expiring, and you’re under no obligation to use them immediately.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Exclusive Events -->
          ${vipData.tier.name === 'Gold' || vipData.tier.name === 'Black' ? `
          <div style="margin-bottom: 3rem;">
            <h2 style="margin-bottom: 1.5rem;">Exclusive VIP Events</h2>
            <div class="grid grid-cols-2" style="gap: 1.5rem;">
              <div style="background: var(--bg-secondary); border: 1px solid var(--border); border-radius: 8px; padding: 1.5rem; display: flex; flex-direction: column;">
                <div style="font-size: 0.75rem; color: var(--accent); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.5rem;">Virtual Presentation</div>
                <h3 style="margin-bottom: 0.5rem;">Winter Collection Preview</h3>
                <p class="text-muted" style="font-size: 0.875rem; margin-bottom: 1.5rem; flex: 1;">Be the first to see the new MAISON winter collection before the public launch.</p>
                <button class="btn btn-outline btn-block" onclick="import('../app.js').then(m => m.showToast('Spot Reserved! We will email you the link.', 'success')); this.innerText = 'Reserved'; this.classList.replace('btn-outline', 'btn-primary');">Reserve Spot</button>
              </div>
              <div style="background: var(--bg-secondary); border: 1px solid var(--border); border-radius: 8px; padding: 1.5rem; display: flex; flex-direction: column;">
                <div style="font-size: 0.75rem; color: var(--accent); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.5rem;">Invite-Only</div>
                <h3 style="margin-bottom: 0.5rem;">Designer Masterclass</h3>
                <p class="text-muted" style="font-size: 0.875rem; margin-bottom: 1.5rem; flex: 1;">An intimate Q&A session with our lead designers on crafting timeless elegance.</p>
                <button class="btn btn-outline btn-block" onclick="import('../app.js').then(m => m.showToast('Spot Reserved! We will email you the link.', 'success')); this.innerText = 'Reserved'; this.classList.replace('btn-outline', 'btn-primary');">RSVP</button>
              </div>
            </div>
          </div>
          ` : `
          <div style="margin-bottom: 3rem; background: var(--bg-secondary); border: 1px dashed var(--border); border-radius: 8px; padding: 2rem; text-align: center;">
            <i class="ph ph-lock-key text-muted" style="font-size: 2rem; margin-bottom: 1rem;"></i>
            <h3 style="margin-bottom: 0.5rem;">Exclusive Events Locked</h3>
            <p class="text-muted" style="font-size: 0.875rem;">Reach Gold or Black tier to access invite-only virtual and physical brand events.</p>
          </div>
          `}

          <!-- Order History -->
          <h2 style="margin-bottom: 1.5rem;">Order History</h2>
          ${history.length === 0 ? `
            <div style="text-align: center; padding: 4rem 0; background: var(--bg-secondary); border-radius: 8px; border: 1px dashed var(--border);">
              <i class="ph ph-package text-muted" style="font-size: 3rem; margin-bottom: 1rem;"></i>
              <h3 style="margin-bottom: 0.5rem;">No orders yet</h3>
              <p class="text-muted" style="margin-bottom: 1.5rem;">When you place orders, they will appear here.</p>
              <a href="#/products" class="btn btn-outline">Start Shopping</a>
            </div>
          ` : `
            <div style="display: flex; flex-direction: column; gap: 1rem;">
              ${history.map(order => `
                <div style="background: var(--bg-secondary); border: 1px solid var(--border); border-radius: 8px; padding: 1.5rem;">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border);">
                    <div>
                      <div style="font-weight: 600; margin-bottom: 0.25rem;">Order #${order.id}</div>
                      <div class="text-muted" style="font-size: 0.875rem;">Placed on ${new Date(order.date).toLocaleDateString()}</div>
                    </div>
                    <div style="text-align: right;">
                      <div class="product-price" style="font-size: 1.25rem; margin-bottom: 0.25rem;">$${order.total.toFixed(2)}</div>
                      <span style="background: rgba(52, 211, 153, 0.1); color: var(--success); padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: 600;">${order.status}</span>
                    </div>
                  </div>
                  
                  <div style="display: flex; gap: 1rem; overflow-x: auto; padding-bottom: 0.5rem;">
                    ${order.items.map(item => `
                      <div style="display: flex; align-items: center; gap: 0.75rem; min-width: 200px;">
                        <img src="${item.image}" onerror="this.src='https://via.placeholder.com/50x50/141414/d4a853'" style="width: 50px; height: 50px; border-radius: 4px; object-fit: cover;">
                        <div>
                          <div style="font-size: 0.875rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 130px;">${item.name}</div>
                          <div class="text-muted" style="font-size: 0.75rem;">Qty: ${item.quantity} | Size: ${item.size}</div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
        
      </div>
    </div>
  `;

  setTimeout(() => {
    document.getElementById('btn-logout-account').addEventListener('click', logout);
  }, 100);
}
