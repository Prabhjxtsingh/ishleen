// ===== Theme Management =====
class ThemeManager {
  constructor() {
    this.themeToggle = document.getElementById('theme-toggle');
    this.themeIcon = document.getElementById('theme-icon');
    this.currentTheme = localStorage.getItem('theme') || 'light';
    
    this.init();
  }
  
  init() {
    this.setTheme(this.currentTheme);
    this.bindEvents();
  }
  
  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    this.currentTheme = theme;
    localStorage.setItem('theme', theme);
    
    // Update icon
    if (this.themeIcon) {
      this.themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
  }
  
  toggleTheme() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
    
    // Add animation class
    if (this.themeToggle) {
      this.themeToggle.style.transform = 'scale(0.8) rotate(180deg)';
      setTimeout(() => {
        this.themeToggle.style.transform = 'scale(1) rotate(360deg)';
      }, 150);
    }
  }
  
  bindEvents() {
    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }
  }
}

// ===== Typewriter Animation =====
class Typewriter {
  constructor(element, texts, speed = 100) {
    this.element = element;
    this.texts = texts;
    this.speed = speed;
    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.isActive = false;
  }
  
  start() {
    this.isActive = true;
    this.type();
  }
  
  stop() {
    this.isActive = false;
  }
  
  type() {
    if (!this.isActive) return;
    
    const currentText = this.texts[this.textIndex];
    
    if (this.isDeleting) {
      this.charIndex--;
    } else {
      this.charIndex++;
    }
    
    this.element.textContent = currentText.substring(0, this.charIndex);
    
    let typeSpeed = this.speed;
    
    if (this.isDeleting) {
      typeSpeed /= 2;
    }
    
    if (!this.isDeleting && this.charIndex === currentText.length) {
      typeSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex++;
      if (this.textIndex >= this.texts.length) {
        this.textIndex = 0;
      }
      typeSpeed = 500;
    }
    
    setTimeout(() => this.type(), typeSpeed);
  }
}

// ===== Scroll Animations =====
class ScrollAnimator {
  constructor() {
    this.elements = document.querySelectorAll('.fade-in, .slide-up');
    this.init();
  }
  
  init() {
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              this.observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px'
        }
      );
      
      this.elements.forEach(element => {
        this.observer.observe(element);
      });
    } else {
      // Fallback for older browsers
      this.elements.forEach(element => {
        element.classList.add('visible');
      });
    }
  }
}

// ===== Navigation =====
class Navigation {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.navMenu = document.getElementById('nav-menu');
    this.hamburger = document.getElementById('hamburger');
    this.navLinks = document.querySelectorAll('.nav-link');
    
    this.init();
  }
  
  init() {
    this.bindEvents();
    this.handleScroll();
  }
  
  bindEvents() {
    // Mobile menu toggle
    if (this.hamburger) {
      this.hamburger.addEventListener('click', () => this.toggleMobileMenu());
    }
    
    // Smooth scroll for navigation links
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
          
          // Close mobile menu if open
          this.closeMobileMenu();
        }
      });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.navbar.contains(e.target)) {
        this.closeMobileMenu();
      }
    });
    
    // Handle scroll for navbar effects
    window.addEventListener('scroll', () => this.handleScroll());
  }
  
  toggleMobileMenu() {
    this.navMenu.classList.toggle('active');
    this.hamburger.classList.toggle('active');
  }
  
  closeMobileMenu() {
    this.navMenu.classList.remove('active');
    this.hamburger.classList.remove('active');
  }
  
  handleScroll() {
    const scrolled = window.scrollY > 50;
    this.navbar.classList.toggle('scrolled', scrolled);
    
    // Update active navigation link
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        this.navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

// ===== Contact Form =====
class ContactForm {
  constructor() {
    this.form = document.getElementById('contact-form');
    this.init();
  }
  
  init() {
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }
  
  async handleSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(this.form);
    const submitButton = this.form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = '<span class="loading"></span> Sending...';
    submitButton.disabled = true;
    
    try {
      // Simulate form submission (replace with actual API call)
      await this.simulateFormSubmission(formData);
      
      // Show success message
      this.showMessage('Thank you! Your message has been sent successfully.', 'success');
      this.form.reset();
      
    } catch (error) {
      // Show error message
      this.showMessage('Sorry, there was an error sending your message. Please try again.', 'error');
      console.error('Form submission error:', error);
    } finally {
      // Reset button state
      submitButton.innerHTML = originalButtonText;
      submitButton.disabled = false;
    }
  }
  
  simulateFormSubmission(formData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate random success/failure (90% success rate)
        if (Math.random() > 0.1) {
          resolve({ success: true });
        } else {
          reject(new Error('Network error'));
        }
      }, 2000);
    });
  }
  
  showMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `alert alert-${type}`;
    messageDiv.textContent = text;
    messageDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 2rem;
      border-radius: 0.5rem;
      color: white;
      font-weight: 500;
      z-index: 9999;
      max-width: 300px;
      text-align: center;
      background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)'};
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      transform: translateX(100%);
      transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(messageDiv);
    
    // Animate in
    setTimeout(() => {
      messageDiv.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
      messageDiv.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (messageDiv.parentNode) {
          messageDiv.parentNode.removeChild(messageDiv);
        }
      }, 300);
    }, 5000);
  }
}

// ===== Floating Animation =====
class FloatingAnimation {
  constructor() {
    this.elements = document.querySelectorAll('.floating');
    this.init();
  }
  
  init() {
    this.elements.forEach(element => {
      // Set random animation delays for more natural floating
      const delay = Math.random() * 2;
      const duration = 3 + Math.random() * 2;
      element.style.animationDelay = `${delay}s`;
      element.style.animationDuration = `${duration}s`;
    });
  }
}

// ===== Text Gradient Animation =====
class TextGradientAnimation {
  constructor() {
    this.elements = document.querySelectorAll('.section-title, .name');;
    this.init();
  }
  
  init() {
    this.elements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        element.style.backgroundSize = '200%';
      });
      
      element.addEventListener('mouseleave', () => {
        element.style.backgroundSize = '100%';
      });
    });
  }
}

// ===== Main Application =====
class PortfolioApp {
  constructor() {
    this.themeManager = null;
    this.typewriter = null;
    this.scrollAnimator = null;
    this.navigation = null;
    this.contactForm = null;
    this.floatingAnimation = null;
    this.textGradientAnimation = null;
    
    this.init();
  }
  
  init() {
    // Initialize theme manager
    this.themeManager = new ThemeManager();
    
    // Initialize navigation
    this.navigation = new Navigation();
    
    // Initialize typewriter animation
    const typewriterElement = document.getElementById('typewriter-text');
    if (typewriterElement) {
      const texts = [
        'AI & ML Engineering Student',
        'Future AI Innovator',
        'Building Intelligent Solutions'
      ];
      this.typewriter = new Typewriter(typewriterElement, texts);
      this.typewriter.start();
    }
    
    // Initialize scroll animations
    this.scrollAnimator = new ScrollAnimator();
    
    // Initialize contact form
    this.contactForm = new ContactForm();
    
    // Initialize floating animations
    this.floatingAnimation = new FloatingAnimation();
    
    // Initialize text gradient animations
    this.textGradientAnimation = new TextGradientAnimation();
    
    // Add smooth loading effect
    this.addLoadingEffect();
    
    // Handle page visibility changes
    this.handlePageVisibility();
  }
  
  addLoadingEffect() {
    // Add fade-in effect to the whole page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    window.addEventListener('load', () => {
      setTimeout(() => {
        document.body.style.opacity = '1';
      }, 100);
    });
  }
  
  handlePageVisibility() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        // Pause animations when page is not visible
        if (this.typewriter) {
          this.typewriter.stop();
        }
      } else {
        // Resume animations when page becomes visible
        if (this.typewriter) {
          this.typewriter.start();
        }
      }
    });
  }
}

// ===== Initialize Application =====
document.addEventListener('DOMContentLoaded', () => {
  new PortfolioApp();
});

// ===== Utility Functions =====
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

function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// ===== Expose to Global Scope =====
window.PortfolioApp = PortfolioApp;
window.ThemeManager = ThemeManager;
window.Typewriter = Typewriter;
window.ScrollAnimator = ScrollAnimator;
window.Navigation = Navigation;
window.ContactForm = ContactForm;
window.FloatingAnimation = FloatingAnimation;
window.TextGradientAnimation = TextGradientAnimation;