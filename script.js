document.addEventListener('DOMContentLoaded', () => {
  // 1. Custom Cursor
  const cursorRing = document.getElementById('cursor-ring');
  const cursorDot = document.getElementById('cursor-dot');
  
  if (cursorRing && cursorDot) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Update dot immediately
      cursorDot.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
    });

    // Smooth animation for ring
    const animateRing = () => {
      // Ease ring towards mouse
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      
      cursorRing.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`;
      requestAnimationFrame(animateRing);
    };
    animateRing();

    // Hover effects
    const expandables = document.querySelectorAll('a, button, input, textarea, select, .gallery-card, .service-card, .t-dot');
    expandables.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-expanded'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-expanded'));
    });
  }

  // 2. Navigation Scroll Effect
  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // 3. Mobile Menu Toggle
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (hamburger && mobileMenu) {
    const toggleMenu = () => {
      const isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      } else {
        mobileMenu.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
      }
    };

    hamburger.addEventListener('click', toggleMenu);
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Testimonials Tabs
  const tDots = document.querySelectorAll('.t-dot');
  const tTrack = document.getElementById('testimonials-track');
  
  if (tDots.length > 0 && tTrack) {
    tDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        // Remove active class from all
        tDots.forEach(d => d.classList.remove('t-dot-active'));
        // Add to clicked
        dot.classList.add('t-dot-active');
        
        // Scroll track to card
        const cards = tTrack.querySelectorAll('.testimonial-card');
        if (cards[index]) {
          cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    });
  }

  // 5. Contact Form Simulation
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');
  const submitBtn = document.getElementById('form-submit-btn');

  if (form && successMsg && submitBtn) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic validation
      if (form.checkValidity()) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="submit-text" style="padding-right: 10px;">Sending...</span><span class="submit-arrow">→</span>';
        
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          form.reset();
          
          // Show success message temporarily
          successMsg.style.display = 'flex';
          successMsg.style.opacity = '1';
          successMsg.style.transition = 'opacity 0.3s ease';
          
          setTimeout(() => {
             successMsg.style.opacity = '0';
             setTimeout(() => {
               successMsg.style.display = 'none';
               // Clear inline styles to revert to css rules
               successMsg.style.cssText = '';
             }, 300);
          }, 4000);
        }, 1500);
      } else {
        form.reportValidity();
      }
    });
  }
});
