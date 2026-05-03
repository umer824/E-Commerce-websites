import { store } from './app.js';

const TIERS = [
  { name: 'Silver', minPoints: 0, perks: ['Standard Shipping', '30-Day Returns'] },
  { name: 'Gold', minPoints: 1000, perks: ['Free VIP Shipping', '60-Day Returns', 'Early Access'] },
  { name: 'Black', minPoints: 5000, perks: ['Free Priority Shipping', '90-Day Returns', 'VIP Events', 'Personal Stylist'] }
];

export function getVipStatus(points = 0) {
  let currentTier = TIERS[0];
  let nextTier = TIERS[1];
  
  for (let i = 0; i < TIERS.length; i++) {
    if (points >= TIERS[i].minPoints) {
      currentTier = TIERS[i];
      nextTier = TIERS[i+1] || null;
    }
  }
  
  let progress = 100;
  let pointsToNext = 0;
  
  if (nextTier) {
    const range = nextTier.minPoints - currentTier.minPoints;
    const pointsInTier = points - currentTier.minPoints;
    progress = Math.min(100, (pointsInTier / range) * 100);
    pointsToNext = nextTier.minPoints - points;
  }
  
  return {
    tier: currentTier,
    nextTier,
    progress,
    pointsToNext
  };
}

export function addPointsForPurchase(orderTotal) {
  const user = store.state.user;
  if (!user) return;
  
  // 10 points per dollar
  const pointsEarned = Math.floor(orderTotal * 10);
  
  user.points = (user.points || 0) + pointsEarned;
  user.totalSpend = (user.totalSpend || 0) + orderTotal;
  
  localStorage.setItem('eleve_user', JSON.stringify(user));
  store.setUser(user);
}

export function applyRetroactivePoints(user) {
  if (!user) return;
  
  // Audit the backward-credit logic based on best-practices
  // We only count orders stored in eleve_orders
  const history = JSON.parse(localStorage.getItem('eleve_orders') || '[]');
  
  if (history.length === 0) return;
  
  // Calculate total spend from past valid orders
  const validTotal = history.reduce((acc, order) => {
    // Exclude refunded/cancelled orders (in our case all are Processing/Delivered)
    if (order.status === 'Cancelled' || order.status === 'Refunded') return acc;
    return acc + order.total;
  }, 0);
  
  const expectedPoints = Math.floor(validTotal * 10);
  
  // Check if we need to apply retro points
  if (user.points === undefined || user.points < expectedPoints) {
    const retroPoints = expectedPoints - (user.points || 0);
    
    // Apply points
    user.points = expectedPoints;
    user.totalSpend = validTotal;
    
    // Save state
    localStorage.setItem('eleve_user', JSON.stringify(user));
    store.setUser(user);
    
    // Communicate the retro-credit as a VIP welcome gift
    setTimeout(() => {
      import('./app.js').then(m => {
        m.showToast(`🎁 VIP Welcome Gift: We've rewarded your past loyalty! ${retroPoints} retro-points have been added to your account.`, 'success');
      });
    }, 2000);
  }
}
