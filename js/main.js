// ===== PROGRESS BAR =====
const progressBar = document.querySelector('.progress-bar');
if (progressBar) {
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  });
}

// ===== NAVBAR SCROLL =====
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
  });
  // Close on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
    });
  });
  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !mobileNav.contains(e.target)) {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
    }
  });
}

// ===== SCROLL TO TOP =====
const scrollTopBtn = document.querySelector('.scroll-top');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== FADE-UP ANIMATIONS (Intersection Observer) =====
const animateEls = document.querySelectorAll('.fade-up, .fade-in');
if (animateEls.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children if parent has data-stagger
        const parent = entry.target.closest('[data-stagger]');
        if (parent) {
          const siblings = parent.querySelectorAll('.fade-up, .fade-in');
          siblings.forEach((el, idx) => {
            setTimeout(() => el.classList.add('visible'), idx * 100);
          });
        } else {
          entry.target.classList.add('visible');
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  animateEls.forEach(el => observer.observe(el));
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'default') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', default: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.default}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ===== VIDEO PLAY BUTTON =====
const playBtn = document.querySelector('.play-btn');
if (playBtn) {
  playBtn.addEventListener('click', () => {
    showToast('Video player coming soon! 🎬', 'default');
  });
}

// ===== AUTH TABS =====
const authTabs = document.querySelectorAll('.auth-tab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
if (authTabs.length > 0) {
  authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      authTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      if (loginForm) loginForm.classList.toggle('hidden', target !== 'login');
      if (registerForm) registerForm.classList.toggle('hidden', target !== 'register');
    });
  });
}

// ===== PASSWORD TOGGLE =====
document.querySelectorAll('.input-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling || btn.closest('.input-wrapper').querySelector('input');
    if (input) {
      const isText = input.type === 'text';
      input.type = isText ? 'password' : 'text';
      btn.textContent = isText ? '👁️' : '🙈';
    }
  });
});

// ===== PASSWORD STRENGTH =====
const passwordInput = document.querySelector('#registerPassword');
const strengthBars = document.querySelectorAll('.strength-bar');
const strengthText = document.querySelector('.strength-text');
if (passwordInput) {
  passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    const levels = ['', 'weak', 'medium', 'strong', 'strong'];
    const labels = ['', 'Weak', 'Fair', 'Strong', 'Very Strong'];
    strengthBars.forEach((bar, i) => {
      bar.className = `strength-bar${i < score ? ' ' + levels[score] : ''}`;
    });
    if (strengthText) {
      strengthText.textContent = val ? labels[score] || '' : '';
      strengthText.className = `strength-text ${levels[score] || ''}`;
    }
  });
}

// ===== LOGIN FORM SUBMIT =====
const loginFormEl = document.getElementById('loginForm');
if (loginFormEl) {
  loginFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginFormEl.querySelector('input[type="email"]')?.value;
    const btn = loginFormEl.querySelector('button[type="submit"]');
    if (btn) {
      btn.textContent = 'Signing in...';
      btn.disabled = true;
    }
    setTimeout(() => {
      showToast(`Welcome back! Redirecting...`, 'success');
      if (btn) { btn.textContent = 'Sign In'; btn.disabled = false; }
      setTimeout(() => { window.location.href = 'index.html'; }, 1500);
    }, 1200);
  });
}

// ===== REGISTER FORM SUBMIT =====
const registerFormEl = document.getElementById('registerForm');
if (registerFormEl) {
  registerFormEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = document.getElementById('registerPassword')?.value;
    const confirm = document.getElementById('confirmPassword')?.value;
    if (password && confirm && password !== confirm) {
      showToast('Passwords do not match!', 'error');
      return;
    }
    const btn = registerFormEl.querySelector('button[type="submit"]');
    if (btn) { btn.textContent = 'Creating account...'; btn.disabled = true; }
    setTimeout(() => {
      showToast('Account created successfully! 🎉', 'success');
      if (btn) { btn.textContent = 'Create Account'; btn.disabled = false; }
      setTimeout(() => { window.location.href = 'index.html'; }, 1500);
    }, 1200);
  });
}

// ===== COURSES FILTER (courses.html) =====
const filterBtns = document.querySelectorAll('.filter-btn[data-category]');
const courseCards = document.querySelectorAll('.course-card[data-category]');
const resultsCount = document.querySelector('.courses-results');

function updateResults() {
  const visible = document.querySelectorAll('.course-card[data-category]:not([style*="display: none"])');
  if (resultsCount) resultsCount.textContent = `${visible.length} courses found`;
}

if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.category;
      courseCards.forEach(card => {
        const show = cat === 'all' || card.dataset.category === cat;
        card.style.display = show ? '' : 'none';
        card.style.animation = show ? 'fadeIn 0.3s ease' : '';
      });
      updateResults();
    });
  });
}

// ===== SEARCH FILTER =====
const searchInput = document.querySelector('.search-input-wrap input');
if (searchInput && courseCards.length > 0) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    courseCards.forEach(card => {
      const title = card.querySelector('.course-title')?.textContent.toLowerCase() || '';
      const cat = card.querySelector('.course-category')?.textContent.toLowerCase() || '';
      const show = !q || title.includes(q) || cat.includes(q);
      card.style.display = show ? '' : 'none';
    });
    updateResults();
  });
}

// ===== SORT SELECT =====
const sortSelect = document.querySelector('.sort-select');
if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    showToast(`Sorting by: ${sortSelect.options[sortSelect.selectedIndex].text}`, 'default');
  });
}

// ===== ENROLL MODAL =====
const enrollModal = document.getElementById('enrollModal');
const enrollBtns = document.querySelectorAll('.enroll-btn');
const closeModal = document.querySelector('.modal-close');

enrollBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (enrollModal) {
      const card = btn.closest('.course-card');
      const title = card?.querySelector('.course-title')?.textContent || 'Course';
      const price = card?.querySelector('.course-price')?.childNodes[0]?.textContent || '$49';
      const modalTitle = enrollModal.querySelector('.enroll-course-title');
      const modalPrice = enrollModal.querySelector('.enroll-price');
      if (modalTitle) modalTitle.textContent = title;
      if (modalPrice) modalPrice.textContent = price.trim();
      enrollModal.classList.add('open');
    }
  });
});

if (closeModal) {
  closeModal.addEventListener('click', () => enrollModal?.classList.remove('open'));
}
if (enrollModal) {
  enrollModal.addEventListener('click', (e) => {
    if (e.target === enrollModal) enrollModal.classList.remove('open');
  });
  const enrollConfirm = enrollModal.querySelector('.enroll-confirm-btn');
  if (enrollConfirm) {
    enrollConfirm.addEventListener('click', () => {
      enrollModal.classList.remove('open');
      showToast('Successfully enrolled! Check your email. 🎉', 'success');
    });
  }
}

// ===== NEWSLETTER SUBSCRIBE =====
document.querySelectorAll('.newsletter-form, .footer-newsletter').forEach(form => {
  const btn = form.querySelector('button');
  const input = form.querySelector('input[type="email"], input');
  if (btn && input) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = input.value.trim();
      if (!email || !email.includes('@')) {
        showToast('Please enter a valid email address!', 'error');
        return;
      }
      showToast('Subscribed successfully! 📧', 'success');
      input.value = '';
    });
  }
});

// ===== LOAD MORE BUTTON =====
const loadMoreBtn = document.querySelector('.load-more-btn');
if (loadMoreBtn) {
  loadMoreBtn.addEventListener('click', () => {
    loadMoreBtn.textContent = 'Loading...';
    loadMoreBtn.disabled = true;
    setTimeout(() => {
      loadMoreBtn.textContent = 'No more courses';
      showToast('All courses loaded!', 'default');
    }, 1200);
  });
}

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start).toLocaleString() + (el.dataset.suffix || '');
    if (start >= target) clearInterval(timer);
  }, 16);
}

const counterEls = document.querySelectorAll('[data-count]');
if (counterEls.length > 0) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.count), 1800);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => counterObserver.observe(el));
}

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

// ===== ACTIVE NAV LINK =====
const navLinks = document.querySelectorAll('.nav-link[href]');
navLinks.forEach(link => {
  const href = link.getAttribute('href');
  if (href && window.location.pathname.endsWith(href)) {
    link.classList.add('active');
  }
});

// ===== HERO TYPING ANIMATION =====
const typingEl = document.querySelector('.typing-text');
if (typingEl) {
  const words = ['Design', 'Development', 'Data Science', 'Marketing', 'AI & ML'];
  let wordIndex = 0, charIndex = 0, deleting = false;
  function type() {
    const word = words[wordIndex];
    if (!deleting) {
      typingEl.textContent = word.slice(0, ++charIndex);
      if (charIndex === word.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      typingEl.textContent = word.slice(0, --charIndex);
      if (charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; }
    }
    setTimeout(type, deleting ? 60 : 110);
  }
  setTimeout(type, 800);
}

console.log('🎓 E-Learning Platform JS loaded!');
