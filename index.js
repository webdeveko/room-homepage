document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const header = document.getElementById('mainHeader');
  const menuToggle = document.getElementById('menuToggle');
  const backdrop = document.getElementById('menuBackdrop');
  
  function toggleMobileMenu() {
    const isOpen = header.classList.toggle('nav-open');
    backdrop.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
    
    // Prevent body scrolling when mobile menu is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }
  
  function closeMobileMenu() {
    header.classList.remove('nav-open');
    backdrop.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  
  menuToggle.addEventListener('click', toggleMobileMenu);
  backdrop.addEventListener('click', closeMobileMenu);
  
  // Close menu if window is resized above mobile breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      closeMobileMenu();
    }
  });

  /* ==========================================================================
     HERO IMAGE & TEXT SLIDER
     ========================================================================== */
  let currentSlide = 1;
  const totalSlides = 3;
  
  const pictures = document.querySelectorAll('.slide-picture');
  const textContents = document.querySelectorAll('.slide-content');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  function showSlide(index) {
    // Loop boundaries
    if (index > totalSlides) {
      currentSlide = 1;
    } else if (index < 1) {
      currentSlide = totalSlides;
    } else {
      currentSlide = index;
    }
    
    // 1. Transition Images
    pictures.forEach(pic => {
      if (parseInt(pic.getAttribute('data-slide')) === currentSlide) {
        pic.classList.add('active');
      } else {
        pic.classList.remove('active');
      }
    });
    
    // 2. Transition Text content with fade-in and slide-up micro-animation
    textContents.forEach(content => {
      const slideNum = parseInt(content.getAttribute('data-slide'));
      if (slideNum === currentSlide) {
        content.classList.add('active');
        content.setAttribute('aria-hidden', 'false');
        
        // Force reflow to ensure the CSS transition triggers reliably
        void content.offsetWidth;
        
        content.classList.add('fade-in');
      } else {
        content.classList.remove('fade-in');
        content.classList.remove('active');
        content.setAttribute('aria-hidden', 'true');
      }
    });
  }
  
  // Event listeners for prev/next buttons
  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
  });
  
  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
  });
  
  // Add premium keyboard arrow navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      showSlide(currentSlide - 1);
    } else if (e.key === 'ArrowRight') {
      showSlide(currentSlide + 1);
    }
  });
  
  // Initialize slider with the first slide animations pre-triggered
  const activeText = document.querySelector('.slide-content.active');
  if (activeText) {
    void activeText.offsetWidth;
    activeText.classList.add('fade-in');
  }
});
