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
    const select = document.querySelector('.theme select');
    if (select) select.value = mode;
  }
  function choose(mode) {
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
  return {apply, choose};
})();
