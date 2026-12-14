/* HDACSIST v1.1 - Minimalist UI Script */
(function () {
  'use strict';

  var THEME_KEY = 'hdacsist-ui-theme';
  var themeBtn = document.getElementById('theme-toggle');

  function setDark(isDark) {
    document.body.classList.toggle('dark', isDark);
    if (themeBtn) {
      themeBtn.textContent = isDark ? 'Light mode' : 'Dark mode';
      themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }
    try {
      window.localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch (_) {
      /* ignore storage errors */
    }
  }

  try {
    setDark(window.localStorage.getItem(THEME_KEY) === 'dark');
  } catch (_) {
    setDark(false);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setDark(!document.body.classList.contains('dark'));
    });
  }

  var modal = document.getElementById('shot-modal');
  var modalImg = document.getElementById('shot-modal-img');
  var modalTitle = document.getElementById('shot-modal-title');
  var modalCaption = document.getElementById('shot-modal-caption');

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.shot-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!modal || !modalImg) return;
      modalImg.src = btn.getAttribute('data-src');
      modalImg.alt = btn.getAttribute('data-title') || 'HDACSIST Screenshot';
      if (modalTitle) modalTitle.textContent = btn.getAttribute('data-title') || 'Screenshot';
      if (modalCaption) modalCaption.textContent = btn.getAttribute('data-caption') || '';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
})();
