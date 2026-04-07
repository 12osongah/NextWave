// =====================
// NAV SCROLL
// =====================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
});

// =====================
// HAMBURGER
// =====================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// =====================
// DASHBOARD TABS
// =====================
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    document.querySelectorAll('.full-dashboard').forEach(fd => fd.classList.add('hidden'));
    document.getElementById(`tab-${tab}`).classList.remove('hidden');
  });
});

// =====================
// PRICING TOGGLE
// =====================
const ptSwitch = document.getElementById('ptSwitch');
const ptMonthly = document.getElementById('ptMonthly');
const ptYearly = document.getElementById('ptYearly');
const proPrice = document.getElementById('proPrice');

let isYearly = false;
ptSwitch.addEventListener('click', () => {
  isYearly = !isYearly;
  ptSwitch.classList.toggle('active', isYearly);
  ptMonthly.classList.toggle('active-pt', !isYearly);
  ptYearly.classList.toggle('active-pt', isYearly);
  proPrice.textContent = isYearly ? '₩15,900' : '₩19,900';
});

// =====================
// FAQ ACCORDION
// =====================
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// =====================
// SMOOTH SCROLL FOR NAV LINKS
// =====================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      mobileMenu.classList.remove('open');
    }
  });
});

// =====================
// SCROLL REVEAL ANIMATION
// =====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .price-card, .testi-card, .stat-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

// =====================
// HERO MOCKUP - Animate notification dot
// =====================
setInterval(() => {
  document.querySelectorAll('.unread-dot').forEach(dot => {
    dot.style.transform = 'scale(1.4)';
    setTimeout(() => { dot.style.transform = 'scale(1)'; }, 300);
  });
}, 3000);

// =====================
// CTA FORM
// =====================
const ctaSubmit = document.querySelector('.cta-submit');
const ctaInput = document.querySelector('.cta-input');
if (ctaSubmit && ctaInput) {
  ctaSubmit.addEventListener('click', () => {
    const email = ctaInput.value.trim();
    if (!email || !email.includes('@')) {
      ctaInput.style.border = '1.5px solid rgba(255,100,100,.7)';
      ctaInput.placeholder = '올바른 이메일을 입력해주세요';
      setTimeout(() => {
        ctaInput.style.border = '';
        ctaInput.placeholder = '업무용 이메일 주소';
      }, 2500);
      return;
    }
    ctaSubmit.textContent = '✓ 등록되었습니다!';
    ctaSubmit.style.background = '#D1FAE5';
    ctaSubmit.style.color = '#059669';
    ctaInput.value = '';
    setTimeout(() => {
      ctaSubmit.textContent = '무료로 시작하기 →';
      ctaSubmit.style.background = '';
      ctaSubmit.style.color = '';
    }, 3000);
  });
}
