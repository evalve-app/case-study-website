// Adds a button (and Cmd/Ctrl+B) that hides and shows the desktop sidebar, and Cmd/Ctrl+Shift+L to switch
// between light and dark. Each shortcut gets a badge styled like the search box's. The sidebar choice is kept in localStorage.
(() => {
  const root = document.documentElement;
  const KEY = 'evalve-sidebar-collapsed';
  const read = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
  const write = (v) => { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {} };
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  // Set before first paint so the page does not flash open then closed.
  if (read()) root.setAttribute('data-sidebar-collapsed', '');

  // Same markup as Starlight's search shortcut: an outer pill holding one <kbd> per key.
  const badge = (...keys) => {
    const el = document.createElement('kbd');
    el.className = 'hotkey';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = keys.map((k) => `<kbd>${k}</kbd>`).join('');
    return el;
  };
  const mod = isMac ? '⌘' : 'Ctrl';
  const typing = (t) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  const modifierMatches = (e, shift) =>
    (isMac ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.metaKey) && !e.altKey && e.shiftKey === shift;

  addEventListener('DOMContentLoaded', () => {
    const toggles = [];

    const select = document.querySelector('starlight-theme-select select');
    if (select) {
      select.closest('starlight-theme-select').append(badge(mod, '⇧', 'L'));
      select.setAttribute('aria-keyshortcuts', `${isMac ? 'Meta' : 'Control'}+Shift+L`);
      // Setting the select and firing `change` lets Starlight apply and store the theme itself.
      toggles.push({ key: 'l', shift: true, run: () => {
        select.value = root.dataset.theme === 'light' ? 'dark' : 'light';
        select.dispatchEvent(new Event('change', { bubbles: true }));
      } });
    }

    if (root.hasAttribute('data-has-sidebar')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sidebar-toggle';
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
      btn.setAttribute('aria-keyshortcuts', `${isMac ? 'Meta' : 'Control'}+B`);
      const hint = badge(mod, 'B');
      hint.classList.add('sidebar-hint');
      const sync = () => {
        const collapsed = root.hasAttribute('data-sidebar-collapsed');
        btn.setAttribute('aria-expanded', String(!collapsed));
        btn.setAttribute('aria-label', collapsed ? 'Show sidebar' : 'Hide sidebar');
        btn.title = `${btn.getAttribute('aria-label')} (${mod}${isMac ? '' : '+'}B)`;
      };
      const toggle = () => {
        const collapsed = root.toggleAttribute('data-sidebar-collapsed');
        write(collapsed);
        sync();
      };
      btn.addEventListener('click', toggle);
      // Desktop layout only: the button (and so the collapsed state) does not exist on mobile.
      toggles.push({ key: 'b', shift: false, run: () => { if (getComputedStyle(btn).display !== 'none') toggle(); } });
      sync();
      document.body.append(btn, hint);
    }

    addEventListener('keydown', (e) => {
      if (typing(e.target)) return;
      const hit = toggles.find((t) => e.key.toLowerCase() === t.key && modifierMatches(e, t.shift));
      if (!hit) return;
      e.preventDefault();
      hit.run();
    });
  });
})();
