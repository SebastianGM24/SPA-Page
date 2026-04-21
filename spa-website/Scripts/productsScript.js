// Initialize AOS animations
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 800,
    easing: "ease-out-cubic",
    once: true,
    offset: 100,
  });
}

// Mobile menu functionality
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-active");
    });
  }

  // Navbar scroll effect
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }
});

// Enhanced product filtering system
class ProductFilter {
  constructor() {
    this.categoryBtns = document.querySelectorAll(".category-btn");
    this.productCards = document.querySelectorAll(".product-card");
    this.productsGrid = document.getElementById("products-grid");
    this.productsCounter = document.getElementById("products-counter");
    
    this.init();
  }

  init() {
    // Add click event listeners to category buttons
    this.categoryBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        this.handleCategoryClick(btn);
      });
    });

    // Initialize counter
    this.updateCounter("all");
  }

  handleCategoryClick(clickedBtn) {
    // Remove active class from all buttons
    this.categoryBtns.forEach(btn => btn.classList.remove("active"));
    
    // Add active class to clicked button
    clickedBtn.classList.add("active");
    
    // Get selected category
    const category = clickedBtn.dataset.category;
    
    // Filter products with animation
    this.filterProducts(category);
    
    // Update counter
    this.updateCounter(category);
  }

  filterProducts(category) {
    // Add loading class for smooth transition
    if (this.productsGrid) {
      this.productsGrid.classList.add("loading");
    }

    setTimeout(() => {
      this.productCards.forEach((card, index) => {
        const shouldShow = category === "all" || card.classList.contains(category);
        
        if (shouldShow) {
          this.showCard(card, index);
        } else {
          this.hideCard(card);
        }
      });

      // Remove loading class
      if (this.productsGrid) {
        this.productsGrid.classList.remove("loading");
      }
    }, 200);
  }

  showCard(card, index) {
    card.classList.remove("hidden");
    card.classList.add("visible");
    card.style.display = "block";
    
    // Stagger animation for better visual effect
    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "scale(1) translateY(0)";
    }, index * 100);
  }

  hideCard(card) {
    card.classList.add("hidden");
    card.classList.remove("visible");
    card.style.opacity = "0";
    card.style.transform = "scale(0.8) translateY(20px)";
    
    setTimeout(() => {
      card.style.display = "none";
    }, 300);
  }

  updateCounter(category) {
    if (!this.productsCounter) return;

    const visibleProducts = category === "all" 
      ? this.productCards.length 
      : document.querySelectorAll(`.product-card.${category}`).length;

    const categoryName = this.getCategoryDisplayName(category);
    this.productsCounter.textContent = `Showing ${visibleProducts} ${categoryName} product${visibleProducts !== 1 ? 's' : ''}`;
  }

  getCategoryDisplayName(category) {
    const categoryNames = {
      'all': '',
      'skincare': 'skincare',
      'essential-oils': 'essential oil',
      'haircare': 'haircare',
      'wellness': 'wellness'
    };
    
    return categoryNames[category] || category;
  }
}

// Global function for onclick handlers (backward compatibility)
function showCategory(category) {
  const categoryBtn = document.querySelector(`[data-category="${category}"]`);
  if (categoryBtn && window.productFilter) {
    window.productFilter.handleCategoryClick(categoryBtn);
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize product filter
  window.productFilter = new ProductFilter();

  // Add to cart functionality
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
  addToCartButtons.forEach(btn => {
    btn.addEventListener("click", function() {
      handleAddToCart(this);
    });
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
});

// Add to cart functionality
function handleAddToCart(button) {
  const productCard = button.closest(".product-card");
  const productTitle = productCard.querySelector(".product-title").textContent;
  const productPrice = productCard.querySelector(".price").textContent;
  
  // Visual feedback
  button.style.transform = "scale(0.95)";
  button.textContent = "Adding...";
  
  // Simulate add to cart process
  setTimeout(() => {
    button.textContent = "Added ✓";
    button.style.background = "#28a745";
    
    // Reset after delay
    setTimeout(() => {
      button.textContent = "Add to Cart";
      button.style.background = "";
      button.style.transform = "";
    }, 2000);
    
    // Show success notification (optional)
    showNotification(`${productTitle} added to cart!`);
  }, 500);
}

// Notification system (optional)
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(135deg, #7fb069, #a7c957);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    z-index: 10000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    font-weight: 600;
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);
  
  // Remove after delay
  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Search functionality (optional enhancement)
function initializeSearch() {
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search products...";
  searchInput.className = "product-search";
  searchInput.style.cssText = `
    width: 100%;
    max-width: 400px;
    padding: 0.8rem 1rem;
    border: 2px solid #e9ecef;
    border-radius: 25px;
    font-size: 1rem;
    margin: 1rem auto;
    display: block;
    transition: border-color 0.3s ease;
  `;
  
  // Add search input to page (you can insert this where needed)
  const categoryNav = document.querySelector(".category-nav .container");
  if (categoryNav) {
    categoryNav.insertBefore(searchInput, categoryNav.firstChild);
  }
  
  // Search functionality
  searchInput.addEventListener("input", function() {
    const searchTerm = this.value.toLowerCase();
    
    window.productFilter.productCards.forEach(card => {
      const title = card.querySelector(".product-title").textContent.toLowerCase();
      const description = card.querySelector(".product-description").textContent.toLowerCase();
      const features = Array.from(card.querySelectorAll(".feature"))
        .map(f => f.textContent.toLowerCase()).join(" ");
      
      const matches = title.includes(searchTerm) || 
                    description.includes(searchTerm) || 
                    features.includes(searchTerm);
      
      if (searchTerm === "" || matches) {
        window.productFilter.showCard(card, 0);
      } else {
        window.productFilter.hideCard(card);
      }
    });
    
    // Update counter for search results
    if (searchTerm) {
      const visibleCards = Array.from(window.productFilter.productCards)
        .filter(card => card.style.display !== "none").length;
      window.productFilter.productsCounter.textContent = 
        `Found ${visibleCards} product${visibleCards !== 1 ? 's' : ''} matching "${searchTerm}"`;
    }
  });
  
  // Style focus state
  searchInput.addEventListener("focus", function() {
    this.style.borderColor = "#7fb069";
    this.style.boxShadow = "0 0 0 3px rgba(127, 176, 105, 0.1)";
  });
  
  searchInput.addEventListener("blur", function() {
    this.style.borderColor = "#e9ecef";
    this.style.boxShadow = "none";
  });
}