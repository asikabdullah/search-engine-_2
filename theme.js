(() => {
  let theme = 'dark';
  try { const saved = localStorage.getItem('socialscope-theme'); if (saved === 'light' || saved === 'dark') theme = saved; } catch {}
  document.documentElement.dataset.theme = theme;
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    const render = () => {
      const dark = document.documentElement.dataset.theme === 'dark';
      document.getElementById('theme-icon').textContent = dark ? '☀' : '☾';
      document.getElementById('theme-label').textContent = dark ? 'Light mode' : 'Dark mode';
      toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    };
    toggle.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('socialscope-theme', next); } catch {}
      render();
    });
    render();
  });
})();
