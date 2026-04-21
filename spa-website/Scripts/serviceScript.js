// Initialize AOS at the top, but only if available
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 100
  });
}

// Global variables
let currentCategory = 'all';
const categoryTitles = {
  'all': 'Our Services',
  'facials': 'Facial Treatments',
  'brows': 'Brows & Lashes',
  'body': 'Body Treatments',
  'waxing': 'Waxing Services'
};

const categorySubtitles = {
  'all': 'Discover our premium treatments designed to enhance your natural beauty',
  'facials': 'Rejuvenate and revitalize your skin with our expert facial treatments',
  'brows': 'Perfect your brows and enhance your lashes with precision and artistry',
  'body': 'Professional body treatments for your wellness and beauty needs',
  'waxing': 'Smooth, professional waxing services with premium products'
};

// DOM Elements - Safe element selection
const servicesGrid = document.getElementById('services-grid');
const servicesCounter = document.getElementById('services-counter');
const heroTitle = document.getElementById('hero-title');
const heroSubtitle = document.getElementById('hero-subtitle');
const categoryButtons = document.querySelectorAll('.category-btn');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

// Check URL parameters on page load
document.addEventListener('DOMContentLoaded', function() {
  // Initialize AOS only if available
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100
    });
  }
  
  // Check if there's a hash in the URL
  const hash = window.location.hash.substring(1);
  if (hash && categoryTitles[hash]) {
    showCategory(hash);
  }
  
  // Initialize components only if elements exist
  initializeNavbar();
  initializeMobileMenu();
  initializeSmoothScrolling();
  initializeCardEffects();
  initializeScrollAnimations();
});

// Main function to show/hide services by category
function showCategory(category) {
  currentCategory = category;
  
  // Update active button only if category buttons exist
  if (categoryButtons.length > 0) {
    categoryButtons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.getAttribute('data-category') === category) {
        btn.classList.add('active');
      }
    });
  }
  
  // Update hero content
  updateHeroContent(category);
  
  // Show loading state only if services grid exists
  if (servicesGrid) {
    servicesGrid.classList.add('loading');
    
    // Filter services with animation
    setTimeout(() => {
      filterServices(category);
      servicesGrid.classList.remove('loading');
    }, 200);
  }
  
  // Update URL
  if (category !== 'all') {
    window.history.pushState(null, null, `#${category}`);
  } else {
    window.history.pushState(null, null, window.location.pathname);
  }
}

const categoryNav = document.querySelector('.category-nav');
if (categoryNav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 150) {
      categoryNav.classList.add('scrolled');
    } else {
      categoryNav.classList.remove('scrolled');
    }
  });
}

// Filter services function
function filterServices(category) {
  if (!servicesGrid) return;
  
  const serviceCards = document.querySelectorAll('.service-card');
  let visibleCount = 0;
  
  serviceCards.forEach((card, index) => {
    const cardCategory = card.classList;
    const shouldShow = category === 'all' || cardCategory.contains(category);
    
    if (shouldShow) {
      card.style.display = 'block';
      card.classList.remove('hidden');
      card.classList.add('visible');
      
      // Add staggered animation
      setTimeout(() => {
        card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
      }, 50);
      
      visibleCount++;
    } else {
      card.classList.add('hidden');
      card.classList.remove('visible');
      setTimeout(() => {
        card.style.display = 'none';
      }, 400);
    }
  });
  
  // Update counter
  updateServicesCounter(visibleCount, category);
  
  // Refresh AOS animations if available
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
}

// Update hero content based on category
function updateHeroContent(category) {
  if (heroTitle && heroSubtitle) {
    heroTitle.style.animation = 'none';
    heroSubtitle.style.animation = 'none';
    
    setTimeout(() => {
      heroTitle.textContent = categoryTitles[category];
      heroSubtitle.textContent = categorySubtitles[category];
      
      heroTitle.style.animation = 'fadeInUp 0.6s ease-out';
      heroSubtitle.style.animation = 'fadeInUp 0.6s ease-out 0.2s both';
    }, 100);
  }
}

// Update services counter
function updateServicesCounter(count, category) {
  const categoryName = categoryTitles[category].toLowerCase();
  let counterText;
  
  if (category === 'all') {
    counterText = `Showing all ${count} services`;
  } else {
    counterText = `${count} ${categoryName} available`;
  }
  
  if (servicesCounter) {
    servicesCounter.textContent = counterText;
    servicesCounter.style.animation = 'fadeInUp 0.4s ease-out';
  }
}

// Initialize navbar scroll effects
function initializeNavbar() {
  if (!navbar) return; // Exit if navbar doesn't exist
  
  let scrollTimeout;
  
  const handleScroll = () => {
    clearTimeout(scrollTimeout);
    
    scrollTimeout = setTimeout(() => {
      if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, 10);
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
}

// Initialize mobile menu
function initializeMobileMenu() {
  // Check if elements exist before adding event listeners
  if (!hamburger || !navLinks) return;
  
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-active');
    hamburger.textContent = navLinks.classList.contains('mobile-active') ? '✕' : '☰';
  });
  
  // Close mobile menu when clicking on a link
  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('mobile-active');
      hamburger.textContent = '☰';
    }
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('mobile-active');
      hamburger.textContent = '☰';
    }
  });
}

// Initialize smooth scrolling
function initializeSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Initialize service card effects
function initializeCardEffects() {
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach(card => {
    // Add hover effect with throttling
    let hoverTimeout;
    
    card.addEventListener('mouseenter', () => {
      clearTimeout(hoverTimeout);
      card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      hoverTimeout = setTimeout(() => {
        card.style.transform = 'translateY(0) scale(1)';
      }, 50);
    });
    
    // Add click effect for book buttons
    const bookBtn = card.querySelector('.book-btn');
    if (bookBtn) {
      bookBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.cssText = `
          position: absolute;
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s linear;
          background-color: rgba(255, 255, 255, 0.7);
          pointer-events: none;
        `;
        
        const rect = bookBtn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        bookBtn.style.position = 'relative';
        bookBtn.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
        
        // Simulate booking action
        setTimeout(() => {
          alert(`Booking appointment for: ${card.querySelector('.service-title').textContent}`);
        }, 300);
      });
    }
  });
}

// Initialize scroll animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.8s ease-out';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe elements that need animation
  document.querySelectorAll('.service-card, .cta-content').forEach(el => {
    observer.observe(el);
  });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(style);

// Performance optimization - debounce scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Parallax effect for hero section
const parallaxHero = debounce(() => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.services-hero');
  if (hero && scrolled < hero.offsetHeight) {
    const scrollPercent = scrolled / hero.offsetHeight;
    hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    hero.style.opacity = 1 - scrollPercent * 0.3;
  }
}, 10);

window.addEventListener('scroll', parallaxHero, { passive: true });

// Keyboard navigation for category buttons
if (categoryButtons.length > 0) {
  categoryButtons.forEach((btn, index) => {
    btn.addEventListener('keydown', (e) => {
      switch(e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          const prevIndex = index === 0 ? categoryButtons.length - 1 : index - 1;
          categoryButtons[prevIndex].focus();
          break;
        case 'ArrowRight':
          e.preventDefault();
          const nextIndex = index === categoryButtons.length - 1 ? 0 : index + 1;
          categoryButtons[nextIndex].focus();
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          btn.click();
          break;
      }
    });
  });
}

// Add loading states and error handling
function showLoadingState() {
  if (servicesGrid) {
    servicesGrid.style.opacity = '0.6';
    servicesGrid.style.pointerEvents = 'none';
  }
}

function hideLoadingState() {
  if (servicesGrid) {
    servicesGrid.style.opacity = '1';
    servicesGrid.style.pointerEvents = 'auto';
  }
}

window.showCategory = showCategory;
console.log('LARA Services page initialized successfully!');