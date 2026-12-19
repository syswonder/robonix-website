// Resolve the theme before the stylesheet paints. Only explicit overrides persist.
const siteTheme = (() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'robonix.themeMode';
  function readMode() {
    const saved = localStorage.getItem(key);
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  }
  function apply() {
    const mode = readMode();
    document.documentElement.dataset.theme = mode === 'system'
      ? (system.matches ? 'dark' : 'light') : mode;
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
    const mode = next === (system.matches ? 'dark' : 'light') ? 'system' : next;
    if (mode === 'system') localStorage.removeItem(key);
    else localStorage.setItem(key, mode);
    apply();
  }
  system.addEventListener('change', apply);
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) apply();
  });
  window.addEventListener('pageshow', apply);
  apply();
  return {apply, toggle};
})();
