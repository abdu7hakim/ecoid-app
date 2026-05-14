/* ============================================
   EcoID — Telegram Mini App Scripts
   Theme toggle, interactions, animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Theme Toggle ----------
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Load saved theme
  const savedTheme = localStorage.getItem('ecoid-theme') || 'light';
  html.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('ecoid-theme', next);
  });

  // ---------- Bottom Nav Active State ----------
  const navItems = document.querySelectorAll('.nav-item:not(.nav-scan)');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // ---------- Scan Button Ripple Effect ----------
  const scanBtn = document.getElementById('scanHeroBtn');
  const navScan = document.getElementById('navScan');

  [scanBtn, navScan].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      btn.style.transform = 'scale(0.95)';
      setTimeout(() => {
        btn.style.transform = '';
      }, 150);
    });
  });

  // ---------- Stat Counter Animation ----------
  const statValues = document.querySelectorAll('.stat-value');

  const animateCounter = (el) => {
    const target = parseInt(el.textContent, 10);
    if (isNaN(target)) return;

    let current = 0;
    const duration = 800;
    const step = target / (duration / 16);

    el.textContent = '0';

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, 16);
  };

  // Use IntersectionObserver for stat animation
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const values = entry.target.querySelectorAll('.stat-value');
        values.forEach(v => animateCounter(v));
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // ---------- Alert Card Interaction ----------
  const alertCards = document.querySelectorAll('.alert-card');
  alertCards.forEach(card => {
    card.addEventListener('click', () => {
      card.style.background = 'var(--accent-light)';
      setTimeout(() => {
        card.style.background = '';
      }, 300);
    });
  });

  // ---------- Tree Card Interaction ----------
  const treeCards = document.querySelectorAll('.tree-card');
  treeCards.forEach(card => {
    card.addEventListener('click', () => {
      card.style.boxShadow = '0 0 0 2px var(--accent)';
      setTimeout(() => {
        card.style.boxShadow = '';
      }, 400);
    });
  });

  // ---------- Notification Button ----------
  const notifBtn = document.getElementById('notificationBtn');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => {
      const dot = notifBtn.querySelector('.notification-dot');
      if (dot) {
        dot.style.display = dot.style.display === 'none' ? '' : 'none';
      }
    });
  }

  // ---------- Scroll Header Shadow ----------
  const appContent = document.getElementById('appContent');
  const appHeader = document.getElementById('appHeader');

  if (appContent && appHeader) {
    appContent.addEventListener('scroll', () => {
      if (appContent.scrollTop > 8) {
        appHeader.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
      } else {
        appHeader.style.boxShadow = 'none';
      }
    });
  }
});
