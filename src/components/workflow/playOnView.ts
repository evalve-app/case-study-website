// Plays a figure's one-time animation the first time it is on screen.
// `.armed` hides the end state until `.play`. Readers who prefer reduced motion, or have no JS, see it finished.
export function playOnView(
  selector: string,
  onPlay?: (fig: HTMLElement) => void,
  threshold = 0.45,
  onArm?: (fig: HTMLElement) => void, // set the figure to its starting state
) {
  const figs = document.querySelectorAll<HTMLElement>(selector);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const fig = e.target as HTMLElement;
      fig.classList.add('play');
      onPlay?.(fig);
      io.unobserve(fig);
    }
  }, { threshold });
  figs.forEach((f) => { f.classList.add('armed'); onArm?.(f); io.observe(f); });
}
