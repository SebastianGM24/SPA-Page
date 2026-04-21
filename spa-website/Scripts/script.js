// Configuración del carrusel
class HeroCarousel {
  constructor() {
    this.currentSlide = 0;
    this.slides = document.querySelectorAll('.carousel-slide');
    this.indicators = document.querySelectorAll('.indicator');
    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');
    this.slideInfo = document.querySelector('.slide-info');
    this.carousel = document.querySelector('.hero-carousel');
    
    // Datos de las slides - CORREGIDOS con las rutas exactas del HTML
    this.slideData = [
      { title: 'Facial Treatments', bg: '/Programas/spa-website/img/facials.jpg' },
      { title: 'Body Sculpting', bg: '/Programas/spa-website/img/body-sculping.jpg' },
      { title: 'Head Spa', bg: '/Programas/spa-website/img/head-spa.png' },
      { title: 'Permanent Makeup', bg: '/Programas/spa-website/img/permanent-makeup.png' },
      { title: 'Eyelash Extensions', bg: '/Programas/spa-website/img/eyelash-extensions.png' }
    ];
    
    this.autoSlideInterval = null;
    this.isTransitioning = false;
    this.autoSlideDelay = 8000; // Aumentado a 8 segundos para mejor transición
    
    this.init();
  }
  
  init() {
    this.setupSlides();
    this.bindEvents();
    this.updateSlideInfo();
    this.startAutoSlide();
    
    // Pausar auto-slide cuando el mouse está sobre el hero
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mouseenter', () => this.pauseAutoSlide());
      hero.addEventListener('mouseleave', () => this.resumeAutoSlide());
    }
  }
  
  setupSlides() {
    this.slides.forEach((slide, index) => {
      const bgImage = this.slideData[index].bg;
      slide.style.backgroundImage = `url(${bgImage})`;
      
      // Precargar imágenes para transiciones suaves
      const img = new Image();
      img.src = bgImage;
      
      // Verificar si la imagen se carga correctamente
      img.onload = () => {
        console.log(`Imagen ${index + 1} cargada: ${bgImage}`);
        slide.classList.add('loaded');
      };
      
      img.onerror = () => {
        console.warn(`Error cargando imagen ${index + 1}: ${bgImage}`);
        // Fallback a imagen por defecto o gradiente
        slide.style.backgroundImage = 'linear-gradient(135deg, var(--primary-green), var(--secondary-green))';
      };
    });
  }
  
  bindEvents() {
    // Botones de navegación
    if (this.prevBtn && this.nextBtn) {
      this.prevBtn.addEventListener('click', () => this.previousSlide());
      this.nextBtn.addEventListener('click', () => this.nextSlide());
    }
    
    // Indicadores
    this.indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => this.goToSlide(index));
    });
    
    // Navegación por teclado
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.previousSlide();
      if (e.key === 'ArrowRight') this.nextSlide();
    });
    
    // Touch/swipe support para móviles
    this.setupTouchEvents();
  }
  
  setupTouchEvents() {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    hero.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    
    hero.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      endY = e.changedTouches[0].clientY;
      
      const deltaX = startX - endX;
      const deltaY = startY - endY;
      
      // Solo procesar swipes horizontales (no verticales)
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
          this.nextSlide();
        } else {
          this.previousSlide();
        }
      }
    }, { passive: true });
  }
  
  goToSlide(index, direction = 'forward') {
    if (this.isTransitioning || index === this.currentSlide || !this.slides.length) return;
    
    this.isTransitioning = true;
    this.carousel.classList.add('transitioning');
    
    const currentSlide = this.slides[this.currentSlide];
    const nextSlide = this.slides[index];
    
    // EFECTO DE OPACIDAD MEJORADO
    // Paso 1: Fade out de la slide actual
    currentSlide.style.transition = 'opacity 1s ease-out';
    currentSlide.style.opacity = '0.1';
    
    setTimeout(() => {
      // Paso 2: Cambiar a la nueva slide con opacidad mínima
      this.slides.forEach(slide => {
        slide.classList.remove('active', 'next', 'prev');
        slide.style.opacity = '0';
      });
      
      // Paso 3: Activar nueva slide con fade in progresivo
      nextSlide.classList.add('active');
      nextSlide.style.transition = 'opacity 1.5s ease-in-out';
      nextSlide.style.opacity = '0.15'; // Opacidad inicial baja
      
      setTimeout(() => {
        // Paso 4: Aumentar gradualmente la opacidad
        nextSlide.style.opacity = '0.45'; // Opacidad final
      }, 100);
      
      // Calcular slides adyacentes para efecto de profundidad
      const prevIndex = index === 0 ? this.slides.length - 1 : index - 1;
      const nextIndex = index === this.slides.length - 1 ? 0 : index + 1;
      
      this.slides[nextIndex].classList.add('next');
      this.slides[prevIndex].classList.add('prev');
      this.slides[nextIndex].style.opacity = '0.08';
      this.slides[prevIndex].style.opacity = '0.08';
      
      this.currentSlide = index;
      this.updateIndicators();
      this.updateSlideInfo();
      
      // Animación de entrada del contenido
      this.animateContent();
      
    }, 500);
    
    // Finalizar transición
    setTimeout(() => {
      this.isTransitioning = false;
      this.carousel.classList.remove('transitioning');
      
      // Limpiar estilos temporales
      this.slides.forEach(slide => {
        slide.style.transition = '';
      });
      
    }, 2500); // Tiempo total de transición aumentado
    
    // Reiniciar auto-slide
    this.resetAutoSlide();
  }
  
  nextSlide() {
    const nextIndex = this.currentSlide === this.slides.length - 1 ? 0 : this.currentSlide + 1;
    this.goToSlide(nextIndex, 'forward');
  }
  
  previousSlide() {
    const prevIndex = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
    this.goToSlide(prevIndex, 'backward');
  }
  
  updateIndicators() {
    this.indicators.forEach((indicator, index) => {
      indicator.classList.toggle('active', index === this.currentSlide);
    });
  }
  
  updateSlideInfo() {
    if (!this.slideInfo) return;
    
    const titleElement = this.slideInfo.querySelector('.slide-title');
    const counterElement = this.slideInfo.querySelector('.slide-counter');
    
    if (titleElement) titleElement.textContent = this.slideData[this.currentSlide].title;
    if (counterElement) counterElement.textContent = `${this.currentSlide + 1} / ${this.slides.length}`;
    
    // Animación de actualización
    this.slideInfo.style.animation = 'slideInfoUpdate 0.8s ease-out';
    setTimeout(() => {
      this.slideInfo.style.animation = '';
    }, 800);
  }
  
  animateContent() {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.animation = 'contentRefresh 1.2s ease-out';
      setTimeout(() => {
        heroContent.style.animation = '';
      }, 1200);
    }
  }
  
  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      if (!this.isTransitioning) {
        this.nextSlide();
      }
    }, this.autoSlideDelay);
  }
  
  pauseAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      if (this.carousel) this.carousel.classList.add('paused');
    }
  }
  
  resumeAutoSlide() {
    if (this.carousel) this.carousel.classList.remove('paused');
    this.startAutoSlide();
  }
  
  resetAutoSlide() {
    this.pauseAutoSlide();
    setTimeout(() => {
      this.resumeAutoSlide();
    }, 100);
  }
}

// Variables globales
let carouselInstance = null;
let ticking = false;

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
});

// Hero background animation on scroll (para compatibilidad con código original)
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  
  if (hero) {
    const heroHeight = hero.offsetHeight;
    
    // Only animate while hero is visible
    if (scrolled < heroHeight) {
      const scrollPercent = scrolled / heroHeight;
      
      // Apply transform to the hero background
      hero.style.transform = `translateY(${scrolled * 0.3}px)`;
      
      // Change opacity based on scroll
      const newOpacity = 0.15 - (scrollPercent * 0.05);
      hero.style.setProperty('--bg-opacity', Math.max(0.08, newOpacity));
    }
  }
});

// Smooth scrolling for CTA button
function initializeCTAButton() {
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('click', (e) => {
      e.preventDefault();
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  }
}

// Scroll reveal animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, observerOptions);

// Enhanced service card hover effects
function initializeServiceCards() {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });
}

// Optimized parallax effect for floating elements
function updateScrollEffects() {
  const scrolled = window.pageYOffset;
  
  // Update navbar
  const navbar = document.getElementById('navbar');
  if (navbar) {
    if (scrolled > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  // Update parallax elements
  const parallaxElements = document.querySelectorAll('.floating-element');
  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + (index * 0.1);
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
  
  ticking = false;
}

// Optimized scroll listener
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateScrollEffects);
    ticking = true;
  }
});

// Mobile menu toggle
function initializeMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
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
  }
}

// Smooth scroll for all internal links
function initializeSmoothScroll() {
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

// Initialize additional animations
function initializeAnimations() {
  // Add stagger effect to service cards when they come into view
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
  
  // Add pulse effect to CTA button
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    setInterval(() => {
      ctaButton.style.animation = 'none';
      setTimeout(() => {
        ctaButton.style.animation = 'pulse 2s ease-in-out';
      }, 10);
    }, 12000); // Menos frecuente para no ser molesto
  }
}

// CSS adicional para animaciones mejoradas (se inyecta dinámicamente)
const additionalStyles = `
  /* Hero background dynamic opacity */
  .hero::before {
    opacity: var(--bg-opacity, 0.15) !important;
  }
  
  /* Carousel animations mejoradas */
  @keyframes slideInfoUpdate {
    0% { opacity: 0.5; transform: translateY(15px) scale(0.95); }
    50% { opacity: 0.7; transform: translateY(5px) scale(1.02); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  
  @keyframes contentRefresh {
    0% { opacity: 0.7; transform: scale(0.97) translateY(10px); }
    50% { opacity: 0.9; transform: scale(1.01) translateY(-5px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }
  
  /* Pulse animation for CTA button */
  @keyframes pulse {
    0% { transform: scale(1); box-shadow: 0 8px 30px rgba(127, 176, 105, 0.3); }
    50% { transform: scale(1.02); box-shadow: 0 12px 40px rgba(127, 176, 105, 0.4); }
    100% { transform: scale(1); box-shadow: 0 8px 30px rgba(127, 176, 105, 0.3); }
  }
  
  /* Efectos de profundidad mejorados */
  .carousel-slide.active {
    z-index: 3;
  }
  
  .carousel-slide.next,
  .carousel-slide.prev {
    z-index: 2;
  }
  
  .carousel-slide.loaded {
    transition: opacity 2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  /* Indicador de carga para imágenes */
  .carousel-slide:not(.loaded) {
    background: linear-gradient(135deg, var(--primary-green), var(--secondary-green));
  }
  
  .carousel-slide:not(.loaded)::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%);
    animation: shimmer 2s infinite;
  }
  
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
  
  /* Mejoras en la transición del carrusel */
  .hero-carousel.transitioning .carousel-slide {
    transition: opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1), transform 2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  /* Mejora en floating elements */
  .floating-element {
    will-change: transform, opacity;
  }
`;

// Inyectar estilos adicionales
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Función principal de inicialización
function initializeApp() {
  // Initialize the hero carousel (solo si existe el elemento)
  const carousel = document.querySelector('.hero-carousel');
  if (carousel) {
    carouselInstance = new HeroCarousel();
    
    // Debug: verificar que las imágenes se están cargando
    console.log('Carrusel inicializado con', carousel.querySelectorAll('.carousel-slide').length, 'slides');
  }
  
  // Initialize all other functionalities
  initializeCTAButton();
  initializeMobileMenu();
  initializeSmoothScroll();
  initializeServiceCards();
  initializeAnimations();
  
  // Observe all elements with scroll-reveal class
  document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
  });
  
  // Add loading animation to hero content
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.animation = 'fadeInUp 1.2s ease-out';
  }
  
  // Intersection Observer for performance (solo si hay carrusel)
  if ('IntersectionObserver' in window && carouselInstance) {
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Hero is visible, ensure carousel is running
          if (carouselInstance) {
            carouselInstance.resumeAutoSlide();
          }
        } else {
          // Hero is not visible, pause carousel for performance
          if (carouselInstance) {
            carouselInstance.pauseAutoSlide();
          }
        }
      });
    }, { threshold: 0.1 });
    
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      heroObserver.observe(heroSection);
    }
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);

// Cleanup function for better memory management
window.addEventListener('beforeunload', () => {
  if (carouselInstance) {
    carouselInstance.pauseAutoSlide();
  }
});

// Expose carousel controls globally for debugging/external control
window.heroCarousel = carouselInstance;

// Debug function para verificar imágenes
window.debugCarousel = function() {
  console.log('=== DEBUG CARRUSEL ===');
  console.log('Instancia del carrusel:', carouselInstance);
  console.log('Slides encontradas:', document.querySelectorAll('.carousel-slide').length);
  console.log('Datos de slides:', carouselInstance ? carouselInstance.slideData : 'No disponible');
  
  document.querySelectorAll('.carousel-slide').forEach((slide, index) => {
    console.log(`Slide ${index}:`, {
      elemento: slide,
      backgroundImage: slide.style.backgroundImage,
      clases: slide.classList.toString()
    });
  });
};