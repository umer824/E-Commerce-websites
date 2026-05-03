export function initAnimations() {
  // 1. Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  window.initScrollAnimations = () => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
    
    // Setup anti-gravity float effect on specific elements
    const floatingElements = document.querySelectorAll('.floating-item');
    floatingElements.forEach((el, index) => {
      // Randomize animation delay and duration so they don't all float in sync
      const delay = Math.random() * 2;
      const duration = 3 + Math.random() * 3;
      el.style.animation = `float ${duration}s ease-in-out ${delay}s infinite alternate`;
    });
  };

  // Add the keyframes for float if not present
  if (!document.getElementById('anti-gravity-keyframes')) {
    const style = document.createElement('style');
    style.id = 'anti-gravity-keyframes';
    style.innerHTML = `
      @keyframes float {
        0% { transform: translateY(0px); }
        100% { transform: translateY(-15px); }
      }
    `;
    document.head.appendChild(style);
  }

  // 2. Parallax effect for hero (if present)
  window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero-bg');
    if (hero) {
      const scrollPosition = window.pageYOffset;
      hero.style.transform = `translateY(${scrollPosition * 0.4}px)`;
    }
    
    // Navbar glass effect on scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.9)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
      } else {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.5)';
        navbar.style.boxShadow = 'none';
      }
    }
  });

  // 3. Button Ripple Effect
  window.rippleEffect = function(event) {
    const btn = event.target.closest('.btn');
    if (!btn || btn.classList.contains('btn-outline')) return;

    const rect = btn.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.width = ripple.style.height = Math.max(rect.width, rect.height) * 2 + 'px';
    ripple.style.left = x - Math.max(rect.width, rect.height) + 'px';
    ripple.style.top = y - Math.max(rect.width, rect.height) + 'px';
    ripple.style.background = 'rgba(255, 255, 255, 0.3)';
    ripple.style.borderRadius = '50%';
    ripple.style.transform = 'scale(0)';
    ripple.style.transition = 'transform 0.5s linear, opacity 0.5s linear';
    ripple.style.pointerEvents = 'none';

    btn.appendChild(ripple);

    setTimeout(() => {
      ripple.style.transform = 'scale(1)';
      ripple.style.opacity = '0';
    }, 10);

    setTimeout(() => {
      ripple.remove();
    }, 500);
  };

  // 4. 3D Card Tilt Effect
  window.init3DEffects = () => {
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
      // Mouse move tilt
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Calculate rotation based on distance from center (max 10 degrees)
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        card.style.transition = 'transform 0.1s ease-out';
        card.style.zIndex = '10';
        
        // Add dynamic glare effect to the image wrap
        const imgWrap = card.querySelector('.product-image-wrap');
        if (imgWrap) {
           const glareX = (x / rect.width) * 100;
           const glareY = (y / rect.height) * 100;
           imgWrap.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.2) 0%, transparent 50%)`;
        }
      });
      
      // Reset on mouse leave
      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        card.style.transition = 'transform 0.5s ease-out';
        card.style.zIndex = '1';
        
        const imgWrap = card.querySelector('.product-image-wrap');
        if (imgWrap) {
          imgWrap.style.background = 'var(--bg-secondary)';
        }
      });
    });

    // Dynamic scroll perspective response
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        // If card is in viewport
        if(rect.top < window.innerHeight && rect.bottom > 0) {
           // Subtle vertical tilt based on scroll position relative to screen center
           const screenCenter = window.innerHeight / 2;
           const cardCenter = rect.top + (rect.height / 2);
           const distanceFromCenter = cardCenter - screenCenter;
           
           // Only apply if not currently hovered
           if(card.style.zIndex !== '10') {
             const scrollTiltX = (distanceFromCenter / screenCenter) * 5; // Max 5 deg tilt
             card.style.transform = `perspective(1000px) rotateX(${scrollTiltX}deg) translateY(${scrollY * -0.02}px)`;
           }
        }
      });
    }, { passive: true });
  };

  // 5. Fly To Cart Anti-Gravity Animation
  window.flyToCart = (sourceImg, targetIcon) => {
    if (!sourceImg || !targetIcon) return;
    
    // Get coordinates
    const sourceRect = sourceImg.getBoundingClientRect();
    const targetRect = targetIcon.getBoundingClientRect();
    
    // Create clone
    const clone = sourceImg.cloneNode();
    clone.classList.add('fly-clone');
    
    // Initial position & size
    clone.style.top = `${sourceRect.top}px`;
    clone.style.left = `${sourceRect.left}px`;
    clone.style.width = `${sourceRect.width}px`;
    clone.style.height = `${sourceRect.height}px`;
    
    document.body.appendChild(clone);
    
    // Force reflow
    void clone.offsetWidth;
    
    // Animate to target
    clone.style.top = `${targetRect.top + targetRect.height/2}px`;
    clone.style.left = `${targetRect.left + targetRect.width/2}px`;
    clone.style.width = '20px';
    clone.style.height = '20px';
    clone.style.opacity = '0';
    clone.style.transform = 'scale(0.1) rotate(180deg)';
    
    // Remove clone after transition & shake cart
    setTimeout(() => {
      clone.remove();
      const cartBtn = document.getElementById('btn-cart');
      if (cartBtn) {
        cartBtn.classList.remove('shake-anim');
        void cartBtn.offsetWidth;
        cartBtn.classList.add('shake-anim');
      }
    }, 800);
  };
}
