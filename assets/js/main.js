(function () {
  var root = document.documentElement;
  var toggleBtn = document.getElementById('themeToggle');
  var menuBtn = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');
  var yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggleBtn) {
      var isDark = theme === 'dark';
      toggleBtn.textContent = isDark ? '☀️' : '🌙';
      toggleBtn.setAttribute('aria-label', isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
      toggleBtn.setAttribute('title', isDark ? 'Mode terang' : 'Mode gelap');
    }
  }

  var initial = root.getAttribute('data-theme') || 'light';
  applyTheme(initial);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('dk-theme', next); } catch (e) {}
      applyTheme(next);
    });
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open');
    });
  }
})();
