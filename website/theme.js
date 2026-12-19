// Resolve the theme before the stylesheet paints. Only explicit overrides persist.
const siteTheme = (() => {
  const key = 'robonix.themeMode';
  function apply() {
    document.documentElement.dataset.theme = localStorage.getItem(key) === 'light' ? 'light' : 'dark';
    const button = document.querySelector('button.theme');
    if (button) {
      const dark = document.documentElement.dataset.theme === 'dark';
      button.title = document.documentElement.lang.startsWith('zh')
        ? (dark ? '切换到浅色' : '切换到深色') : (dark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('aria-label', button.title);
    }
  }
  function toggle() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(key, next);
    apply();
  }
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) apply();
  });
  window.addEventListener('pageshow', apply);
  apply();
  return {apply, toggle};
})();
