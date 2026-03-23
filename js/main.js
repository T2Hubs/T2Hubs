/* =========================================================
   T2HUBS — Main JavaScript  (main.js)
   Shared across ALL pages
   ========================================================= */

/* ── NAVBAR: scroll shadow ── */
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  }
});

/* ── MOBILE MENU toggle ── */
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const ham  = document.getElementById('ham');
  if (!menu) return;
  const isOpen = menu.classList.toggle('open');
  // Animate hamburger → X
  const spans = ham.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
}

function closeMenu() {
  const menu = document.getElementById('mobileMenu');
  const ham  = document.getElementById('ham');
  if (!menu) return;
  menu.classList.remove('open');
  if (ham) {
    ham.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  }
}

/* ── FAQ Accordion ── */
function toggleFaq(el) {
  const item    = el.closest('.faq-item');
  const wasOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  // Open clicked if it was closed
  if (!wasOpen) item.classList.add('open');
}

/* ── Contact Form submit ── */
function submitForm() {
  const name  = document.getElementById('fname')  ?.value.trim();
  const email = document.getElementById('femail') ?.value.trim();
  const phone = document.getElementById('fphone') ?.value.trim();
  const prog  = document.getElementById('fprogram')?.value;
  const msg   = document.getElementById('fmsg')   ?.value.trim();

  // Basic validation
  if (!name || !email) {
    showToast('⚠️ Please fill in your <span>Name</span> and <span>Email</span>.', true);
    return;
  }
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailReg.test(email)) {
    showToast('⚠️ Please enter a <span>valid email</span>.', true);
    return;
  }

  // Clear form fields
  ['fname','femail','fphone','fprogram','fmsg'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  showToast('✅ <span>Message sent!</span> We\'ll reply within 24 hours.');
}

/* ── Toast Notification ── */
function showToast(html, isError = false) {
  let notif = document.getElementById('notif');
  if (!notif) {
    notif = document.createElement('div');
    notif.id = 'notif';
    notif.className = 'notif';
    document.body.appendChild(notif);
  }
  notif.innerHTML = html;
  notif.style.borderColor = isError
    ? 'rgba(255,107,53,0.5)'
    : 'rgba(108,63,245,0.4)';
  notif.classList.add('show');
  setTimeout(() => notif.classList.remove('show'), 4000);
}

/* ── Scroll-reveal animation ── */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.feature-card,.program-card,.testimonial-card,.team-card,.faq-item,.contact-item'
  ).forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(el);
  });
}

/* ── Run on DOM ready ── */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();

  // Set active nav link based on current page filename
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page) a.classList.add('active');
  });
});
