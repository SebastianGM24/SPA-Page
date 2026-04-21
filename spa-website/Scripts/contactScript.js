// Initialize AOS animations
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 800,
    easing: "ease-out-cubic",
    once: true,
    offset: 100,
  });
}

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation();
  initializeContactForm();
  initializeFAQ();
  setMinDate();
});

// Navigation functionality
function initializeNavigation() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const navbar = document.getElementById("navbar");

  // Mobile menu toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-active");
    });
  }

  // Navbar scroll effect
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (navLinks && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove("mobile-active");
    }
  });
}

// Contact form functionality
function initializeContactForm() {
  const form = document.getElementById("contactForm");
  const submitBtn = form.querySelector(".submit-btn");
  const btnText = submitBtn.querySelector(".btn-text");
  const btnLoading = submitBtn.querySelector(".btn-loading");
  const formSuccess = document.getElementById("formSuccess");

  // Form submission
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    if (!validateForm(form)) {
      return;
    }

    // Show loading state
    showLoadingState(submitBtn, btnText, btnLoading);

    // Simulate form submission (replace with actual API call)
    try {
      await simulateFormSubmission(form);
      showSuccess(form, formSuccess);
    } catch (error) {
      showError("There was an error sending your message. Please try again.");
      resetSubmitButton(submitBtn, btnText, btnLoading);
    }
  });

  // Form reset
  const resetBtn = form.querySelector(".reset-btn");
  resetBtn.addEventListener("click", () => {
    resetForm(form);
  });

  // Real-time validation
  const inputs = form.querySelectorAll("input, textarea, select");
  inputs.forEach(input => {
    input.addEventListener("blur", () => {
      validateField(input);
    });
    
    input.addEventListener("input", () => {
      clearFieldError(input);
    });
  });
}

// Form validation
function validateForm(form) {
  let isValid = true;
  const formData = new FormData(form);
  
  // Required fields validation
  const requiredFields = ["firstName", "lastName", "email"];
  requiredFields.forEach(fieldName => {
    const field = form.querySelector(`[name="${fieldName}"]`);
    if (!formData.get(fieldName) || formData.get(fieldName).trim() === "") {
      showFieldError(field, "This field is required");
      isValid = false;
    }
  });

  // Email validation
  const email = formData.get("email");
  if (email && !isValidEmail(email)) {
    const emailField = form.querySelector('[name="email"]');
    showFieldError(emailField, "Please enter a valid email address");
    isValid = false;
  }

  // Phone validation (if provided)
  const phone = formData.get("phone");
  if (phone && !isValidPhone(phone)) {
    const phoneField = form.querySelector('[name="phone"]');
    showFieldError(phoneField, "Please enter a valid phone number");
    isValid = false;
  }

  return isValid;
}

function validateField(field) {
  const value = field.value.trim();
  const fieldName = field.name;

  clearFieldError(field);

  if (field.required && !value) {
    showFieldError(field, "This field is required");
    return false;
  }

  if (fieldName === "email" && value && !isValidEmail(value)) {
    showFieldError(field, "Please enter a valid email address");
    return false;
  }

  if (fieldName === "phone" && value && !isValidPhone(value)) {
    showFieldError(field, "Please enter a valid phone number");
    return false;
  }

  return true;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

function showFieldError(field, message) {
  clearFieldError(field);
  
  field.style.borderColor = "#dc3545";
  
  const errorDiv = document.createElement("div");
  errorDiv.className = "field-error";
  errorDiv.textContent = message;
  errorDiv.style.cssText = `
    color: #dc3545;
    font-size: 0.85rem;
    margin-top: 0.5rem;
    animation: fadeInUp 0.3s ease;
  `;
  
  field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
  field.style.borderColor = "#e9ecef";
  const existingError = field.parentNode.querySelector(".field-error");
  if (existingError) {
    existingError.remove();
  }
}

function showLoadingState(submitBtn, btnText, btnLoading) {
  submitBtn.disabled = true;
  btnText.style.display = "none";
  btnLoading.style.display = "inline";
  submitBtn.style.opacity = "0.7";
}

function resetSubmitButton(submitBtn, btnText, btnLoading) {
  submitBtn.disabled = false;
  btnText.style.display = "inline";
  btnLoading.style.display = "none";
  submitBtn.style.opacity = "1";
}

async function simulateFormSubmission(form) {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // In a real implementation, you would send the form data to your server
  const formData = new FormData(form);
  console.log("Form data:", Object.fromEntries(formData));
  
  // Simulate random success/failure for demo purposes
  if (Math.random() > 0.1) { // 90% success rate
    return Promise.resolve();
  } else {
    return Promise.reject(new Error("Simulated error"));
  }
}

function showSuccess(form, formSuccess) {
  form.style.display = "none";
  formSuccess.style.display = "block";
  
  // Scroll to success message
  formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
  
  // Reset form after delay
  setTimeout(() => {
    form.style.display = "block";
    formSuccess.style.display = "none";
    resetForm(form);
  }, 5000);
}

function resetForm(form) {
  form.reset();
  
  // Clear any existing errors
  const errorMessages = form.querySelectorAll(".field-error");
  errorMessages.forEach(error => error.remove());
  
  // Reset field styles
  const fields = form.querySelectorAll("input, textarea, select");
  fields.forEach(field => {
    field.style.borderColor = "#e9ecef";
  });
  
  // Reset submit button
  const submitBtn = form.querySelector(".submit-btn");
  const btnText = submitBtn.querySelector(".btn-text");
  const btnLoading = submitBtn.querySelector(".btn-loading");
  resetSubmitButton(submitBtn, btnText, btnLoading);
}

function showError(message) {
  const errorNotification = document.createElement("div");
  errorNotification.className = "error-notification";
  errorNotification.textContent = message;
  errorNotification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: #dc3545;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    z-index: 10000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    font-weight: 600;
  `;
  
  document.body.appendChild(errorNotification);
  
  // Animate in
  setTimeout(() => {
    errorNotification.style.transform = "translateX(0)";
  }, 100);
  
  // Remove after delay
  setTimeout(() => {
    errorNotification.style.transform = "translateX(100%)";
    setTimeout(() => {
      document.body.removeChild(errorNotification);
    }, 300);
  }, 4000);
}

// FAQ functionality
function initializeFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");
  
  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    
    question.addEventListener("click", () => {
      toggleFAQ(question);
    });
  });
}

function toggleFAQ(questionElement) {
  const faqItem = questionElement.closest(".faq-item");
  const isActive = faqItem.classList.contains("active");
  
  // Close all FAQ items
  document.querySelectorAll(".faq-item").forEach(item => {
    item.classList.remove("active");
  });
  
  // Open clicked item if it wasn't already active
  if (!isActive) {
    faqItem.classList.add("active");
  }
}

// Contact action functions
function openMap() {
  const address = "123 Wellness Avenue, Bogotá, Colombia";
  const encodedAddress = encodeURIComponent(address);
  
  // Try to detect mobile device
  const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  if (isMobile) {
    // Use mobile-friendly map apps
    window.open(`https://maps.google.com/maps?q=${encodedAddress}`, '_blank');
  } else {
    // Use Google Maps on desktop
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  }
}

function callUs() {
  window.location.href = "tel:+5715551234567";
}

function emailUs() {
  const subject = encodeURIComponent("Inquiry about LARA Spa Services");
  const body = encodeURIComponent("Hello LARA Spa,\n\nI am interested in learning more about your services. Please contact me at your earliest convenience.\n\nThank you!");
  window.location.href = `mailto:contact@laraspa.com?subject=${subject}&body=${body}`;
}

function followUs() {
  // You can modify these URLs to point to actual social media profiles
  const socialLinks = {
    instagram: "https://instagram.com/laraspa",
    facebook: "https://facebook.com/laraspa",
    twitter: "https://twitter.com/laraspa"
  };
  
  // For demo purposes, just open Instagram
  window.open(socialLinks.instagram, '_blank');
}

// Utility functions
function setMinDate() {
  const dateInput = document.getElementById("preferredDate");
  if (dateInput) {
    // Set minimum date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
  }
}

function scrollToForm() {
  const form = document.getElementById("contactForm");
  if (form) {
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Smooth scroll for internal links
document.addEventListener("DOMContentLoaded", () => {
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

// Form auto-save functionality (optional)
function initializeAutoSave() {
  const form = document.getElementById("contactForm");
  const inputs = form.querySelectorAll("input, textarea, select");
  
  inputs.forEach(input => {
    // Load saved data
    const savedValue = localStorage.getItem(`contactForm_${input.name}`);
    if (savedValue && input.type !== "date") {
      input.value = savedValue;
    }
    
    // Save data on change
    input.addEventListener("input", () => {
      localStorage.setItem(`contactForm_${input.name}`, input.value);
    });
  });
  
  // Clear saved data on successful submission
  form.addEventListener("submit", () => {
    inputs.forEach(input => {
      localStorage.removeItem(`contactForm_${input.name}`);
    });
  });
}

// Character counter for textarea (optional enhancement)
function addCharacterCounter() {
  const textarea = document.getElementById("message");
  if (textarea) {
    const maxLength = 500;
    textarea.setAttribute("maxlength", maxLength);
    
    const counter = document.createElement("div");
    counter.className = "char-counter";
    counter.style.cssText = `
      text-align: right;
      font-size: 0.8rem;
      color: var(--soft-gray);
      margin-top: 0.5rem;
    `;
    
    const updateCounter = () => {
      const remaining = maxLength - textarea.value.length;
      counter.textContent = `${remaining} characters remaining`;
      counter.style.color = remaining < 50 ? "#dc3545" : "var(--soft-gray)";
    };
    
    textarea.addEventListener("input", updateCounter);
    textarea.parentNode.appendChild(counter);
    updateCounter();
  }
}