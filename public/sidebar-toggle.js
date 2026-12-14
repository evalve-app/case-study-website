// Adds a button (and Cmd/Ctrl+B) that hides and shows the desktop sidebar, a handle on the sidebar's edge that
// resizes it, and Cmd/Ctrl+Shift+L to switch between light and dark. Each shortcut gets a badge styled like the
// search box's. The sidebar choices (hidden, width) are kept in localStorage.
(() => {
  const root = document.documentElement;
  const KEY = 'evalve-sidebar-collapsed';
  const read = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
  const write = (v) => { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {} };
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  // The chosen width in px, or null for the default. theme.css keeps it inside its limits.
  const WIDTH_KEY = 'evalve-sidebar-width';
  const WIDTH_VAR = '--evalve-sidebar-width';
  const readWidth = () => { try { const n = parseFloat(localStorage.getItem(WIDTH_KEY)); return n > 0 ? n : null; } catch { return null; } };
  const writeWidth = (px) => { try { px == null ? localStorage.removeItem(WIDTH_KEY) : localStorage.setItem(WIDTH_KEY, String(Math.round(px))); } catch {} };
  const setWidth = (px) => { px == null ? root.style.removeProperty(WIDTH_VAR) : root.style.setProperty(WIDTH_VAR, `${px}px`); };

  // Set before first paint so the page does not flash open then closed, or wide then narrow.
  if (read()) root.setAttribute('data-sidebar-collapsed', '');
  setWidth(readWidth());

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

      // Drag handle on the sidebar's edge. Double-click goes back to the default width.
      const pane = document.getElementById('starlight__sidebar');
      const resizer = document.createElement('div');
      resizer.className = 'sidebar-resizer';
      resizer.tabIndex = 0;
      resizer.title = 'Drag to resize the sidebar. Double-click to reset.';
      for (const [k, v] of Object.entries({ role: 'separator', 'aria-orientation': 'vertical', 'aria-label': 'Resize sidebar', 'aria-controls': 'starlight__sidebar' })) resizer.setAttribute(k, v);
      const paneWidth = () => pane.getBoundingClientRect().width;
      // The width the sidebar really gets for a wanted width, after the limits in theme.css.
      const fit = (px) => { setWidth(px); return paneWidth(); };
      // Tells screen readers the width and its limits. The limits are measured, so they are not repeated here.
      const syncWidth = () => {
        const chosen = root.style.getPropertyValue(WIDTH_VAR);
        const now = paneWidth(), min = fit(0), max = fit(1e5);
        chosen ? root.style.setProperty(WIDTH_VAR, chosen) : setWidth(null);
        resizer.setAttribute('aria-valuemin', String(Math.round(min)));
        resizer.setAttribute('aria-valuemax', String(Math.round(max)));
        resizer.setAttribute('aria-valuenow', String(Math.round(now)));
        resizer.setAttribute('aria-valuetext', `${Math.round(now)} pixels`);
      };
      // Keeps the real width, not the wanted one, so the stored value is always inside the limits.
      const commit = (px) => { const w = fit(px); setWidth(w); writeWidth(w); syncWidth(); };

      let moved = false;
      // Where on the handle it was grabbed, so the edge does not jump to the pointer.
      let grab = 0;
      resizer.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        moved = false;
        grab = e.clientX - paneWidth();
        resizer.setPointerCapture(e.pointerId);
        root.setAttribute('data-sidebar-resizing', '');
      });
      resizer.addEventListener('pointermove', (e) => {
        if (!resizer.hasPointerCapture(e.pointerId)) return;
        moved = true;
        setWidth(e.clientX - grab);
      });
      // Without this the browser can start dragging a sidebar link that slides under the pointer as the
      // sidebar widens, which cancels the resize.
      resizer.addEventListener('mousedown', (e) => e.preventDefault());
      // Fires on release and on cancel. A click without a drag changes nothing.
      resizer.addEventListener('lostpointercapture', () => {
        root.removeAttribute('data-sidebar-resizing');
        if (moved) commit(paneWidth());
      });
      resizer.addEventListener('dblclick', () => { setWidth(null); writeWidth(null); syncWidth(); });
      resizer.addEventListener('keydown', (e) => {
        const to = { ArrowLeft: paneWidth() - 16, ArrowRight: paneWidth() + 16, Home: 0, End: 1e5 }[e.key];
        if (to === undefined || e.metaKey || e.ctrlKey || e.altKey) return;
        e.preventDefault();
        commit(to);
      });
      // The sidebar has no width while it is hidden, so measure again when the handle is next used.
      resizer.addEventListener('focus', syncWidth);
      syncWidth();

      document.body.append(btn, hint, resizer);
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
