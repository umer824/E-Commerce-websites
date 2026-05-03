import { store, showToast } from './app.js';

let generatedOTP = null;
let currentEmail = null;

export function initAuth() {
  const loginModal = document.getElementById('login-modal');
  const globalOverlay = document.getElementById('global-overlay');
  const btnLogin = document.getElementById('btn-login');
  const closeLogin = document.getElementById('close-login');
  
  // Check localStorage for existing session
  const savedUser = localStorage.getItem('eleve_user');
  if (savedUser) {
    const user = JSON.parse(savedUser);
    store.setUser(user);
    updateNavAvatar();
    
    // Run retroactive check on session restore
    import('./vip.js').then(m => m.applyRetroactivePoints(user));
  }
  
  // Event Listeners
  if (btnLogin) {
    btnLogin.addEventListener('click', () => {
      if (store.state.user) {
        window.location.hash = '#/account';
      } else {
        openLoginModal();
      }
    });
  }
  
  if (closeLogin) closeLogin.addEventListener('click', closeLoginModal);
  if (globalOverlay) {
    globalOverlay.addEventListener('click', () => {
      closeLoginModal();
      // Also close cart if open
      const cartDrawer = document.getElementById('cart-drawer');
      if (cartDrawer) cartDrawer.classList.remove('active');
    });
  }
  
  const emailForm = document.getElementById('form-email-login');
  if (emailForm) {
    emailForm.addEventListener('submit', handleEmailSubmit);
  }
  
  const otpForm = document.getElementById('form-otp-verify');
  if (otpForm) {
    otpForm.addEventListener('submit', handleOTPVerify);
  }
  
  const resendBtn = document.getElementById('btn-resend-otp');
  if (resendBtn) {
    resendBtn.addEventListener('click', () => {
      sendOTP(currentEmail);
    });
  }
}

function openLoginModal() {
  document.getElementById('global-overlay').classList.add('active');
  document.getElementById('login-modal').classList.add('active');
  
  // Reset view to step 1
  document.getElementById('auth-step-1').style.display = 'block';
  document.getElementById('auth-step-2').style.display = 'none';
  document.getElementById('auth-email').value = '';
  document.getElementById('auth-otp').value = '';
}

function closeLoginModal() {
  document.getElementById('global-overlay').classList.remove('active');
  document.getElementById('login-modal').classList.remove('active');
}

function handleEmailSubmit(e) {
  const emailInput = document.getElementById('auth-email');
  currentEmail = emailInput.value;
  
  if (currentEmail) {
    sendOTP(currentEmail);
    
    // Switch to step 2
    document.getElementById('auth-step-1').style.display = 'none';
    document.getElementById('auth-step-2').style.display = 'block';
    document.getElementById('display-email').textContent = currentEmail;
  }
}

function sendOTP(email) {
  // Simulate backend OTP generation
  generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Simulate email sending via toast notification
  showToast(`Code sent to email: <strong style="letter-spacing: 2px; font-size: 1.1em;">${generatedOTP}</strong>`, 'success');
  console.log(`[SIMULATED EMAIL] OTP for ${email} is ${generatedOTP}`);
}

function handleOTPVerify(e) {
  const otpInput = document.getElementById('auth-otp');
  const enteredOTP = otpInput.value;
  
  if (enteredOTP === generatedOTP || enteredOTP === '123456') { // 123456 as master code for easy testing
    const user = {
      email: currentEmail,
      name: currentEmail.split('@')[0],
      joined: new Date().toISOString(),
      points: 0,
      totalSpend: 0
    };
    
    // Attempt to keep existing points if user is in localStorage (simulate DB lookup)
    const existing = JSON.parse(localStorage.getItem('eleve_user') || '{}');
    if (existing.email === currentEmail) {
      user.points = existing.points || 0;
      user.totalSpend = existing.totalSpend || 0;
    }
    
    localStorage.setItem('eleve_user', JSON.stringify(user));
    store.setUser(user);
    
    showToast(`Welcome to MAISON! Authentication successful for ${user.name}.`, 'success');
    closeLoginModal();
    updateNavAvatar();
    
    // Run retroactive points audit
    import('./vip.js').then(m => m.applyRetroactivePoints(user));
    
    // If they were trying to checkout, redirect
    if (window.location.hash === '#/checkout') {
      // Refresh to update checkout state
      window.dispatchEvent(new Event('hashchange'));
    }
  } else {
    showToast('Invalid verification code. Please try again.', 'error');
    otpInput.value = '';
    otpInput.focus();
  }
}

export function logout() {
  localStorage.removeItem('eleve_user');
  store.setUser(null);
  updateNavAvatar();
  showToast('You have been logged out.');
  window.location.hash = '#/';
}

function updateNavAvatar() {
  const btnLogin = document.getElementById('btn-login');
  if (!btnLogin) return;
  
  if (store.state.user) {
    // Show avatar or user initial
    const initial = store.state.user.name.charAt(0).toUpperCase();
    btnLogin.innerHTML = `<div style="width: 32px; height: 32px; border-radius: 50%; background: var(--accent); color: var(--bg-primary); display: flex; align-items: center; justify-content: center; font-weight: 600;">${initial}</div>`;
  } else {
    // Show icon
    btnLogin.innerHTML = `<i class="ph ph-user" style="font-size: 1.25rem;"></i>`;
  }
}
