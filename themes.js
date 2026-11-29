'use strict';

(() => {
  const storageKey = 'sole-index-theme';
  const themes = { graphite: '#101111', light: '#f4f5ef', midnight: '#101324' };
  const root = document.documentElement;
  const colorMeta = document.querySelector('meta[name="theme-color"]');
  let savedTheme;
  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {}

  function applyTheme(theme) {
    root.dataset.theme = theme;
    colorMeta.content = themes[theme];
  }

  applyTheme(Object.hasOwn(themes, savedTheme) ? savedTheme : 'graphite');

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.getElementById('theme-picker');
    const toggle = document.getElementById('theme-open');
    const panel = document.getElementById('theme-panel');
    const options = [...panel.querySelectorAll('[data-theme-choice]')];

    function syncOptions() {
      for (const option of options) {
        option.setAttribute('aria-pressed', String(option.dataset.themeChoice === root.dataset.theme));
      }
    }

    function setPanel(open, restoreFocus = false) {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      if (open) panel.querySelector('[aria-pressed="true"]').focus();
      else if (restoreFocus) toggle.focus();
    }

    syncOptions();
    toggle.addEventListener('click', () => setPanel(panel.hidden));
    panel.addEventListener('click', event => {
      const option = event.target.closest('[data-theme-choice]');
      if (!option) return;
      const theme = option.dataset.themeChoice;
      applyTheme(theme);
      syncOptions();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {}
      setPanel(false, true);
    });

    picker.addEventListener('keydown', event => {
      if (panel.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        setPanel(false, true);
      }
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        const current = options.indexOf(document.activeElement);
        const step = event.key === 'ArrowUp' ? -1 : 1;
        options[(current + step + options.length) % options.length].focus();
      }
    });
    document.addEventListener('click', event => {
      if (!panel.hidden && !picker.contains(event.target)) setPanel(false);
    });
    picker.addEventListener('focusout', event => {
      if (!panel.hidden && !picker.contains(event.relatedTarget)) setPanel(false);
    });
    window.addEventListener('storage', event => {
      if (event.key !== storageKey) return;
      applyTheme(Object.hasOwn(themes, event.newValue) ? event.newValue : 'graphite');
      syncOptions();
    });
  });
})();
