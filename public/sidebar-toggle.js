// Adds a button (and Cmd/Ctrl+B) that hides and shows the desktop sidebar. The choice is kept in localStorage.
(() => {
  const root = document.documentElement;
  const KEY = 'evalve-sidebar-collapsed';
  const read = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
  const write = (v) => { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {} };

  // Set before first paint so the page does not flash open then closed.
  if (read()) root.setAttribute('data-sidebar-collapsed', '');

  addEventListener('DOMContentLoaded', () => {
    if (!root.hasAttribute('data-has-sidebar')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sidebar-toggle';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    const keys = isMac ? '\u2318B' : 'Ctrl+B';
    const hint = document.createElement('div');
    hint.className = 'sidebar-hint';
    hint.innerHTML = `<kbd>${keys}</kbd> toggle sidebar`;
    const sync = () => {
      const collapsed = root.hasAttribute('data-sidebar-collapsed');
      btn.setAttribute('aria-expanded', String(!collapsed));
      btn.setAttribute('aria-label', collapsed ? 'Show sidebar' : 'Hide sidebar');
      btn.title = `${btn.getAttribute('aria-label')} (${keys})`;
    };
    const toggle = () => {
      const collapsed = root.toggleAttribute('data-sidebar-collapsed');
      write(collapsed);
      sync();
    };
    btn.addEventListener('click', toggle);
    addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() !== 'b' || e.altKey || e.shiftKey) return;
      if (isMac ? !e.metaKey || e.ctrlKey : !e.ctrlKey || e.metaKey) return;
      // Desktop layout only: the button (and so the collapsed state) does not exist on mobile.
      if (getComputedStyle(btn).display === 'none') return;
      const t = e.target;
      if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault();
      toggle();
    });
    sync();
    document.body.append(btn, hint);
  });
})();
