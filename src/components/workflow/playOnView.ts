// Plays a figure's animation the first time it is on screen, then again each time the mouse moves onto it.
// `.armed` hides the end state until `.play`. Readers who prefer reduced motion, or have no JS, see it finished.

// Off for now: every figure shows its finished state. Set to true to bring the animations back.
const ANIMATE = false;

export function playOnView(
  selector: string,
  onPlay?: (fig: HTMLElement) => void,
  threshold = 0.45,
  onArm?: (fig: HTMLElement) => void, // set the figure to its starting state
) {
  const figs = document.querySelectorAll<HTMLElement>(selector);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!ANIMATE || still || !('IntersectionObserver' in window)) return;
  const play = (fig: HTMLElement) => {
    fig.classList.add('play');
    onPlay?.(fig);
  };
  const replay = (fig: HTMLElement) => {
    // Skip if it hasn't played yet or is still playing, so moving the mouse around doesn't restart it.
    if (!fig.classList.contains('play')) return;
    if (fig.getAnimations({ subtree: true }).some((a) => a.playState === 'running')) return;
    fig.classList.remove('play');
    void fig.offsetWidth; // let the browser see the reset before the animation starts again
    play(fig);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      play(e.target as HTMLElement);
      io.unobserve(e.target);
    }
  }, { threshold });
  figs.forEach((f) => {
    f.classList.add('armed');
    onArm?.(f);
    io.observe(f);
    f.addEventListener('mouseenter', () => replay(f));
  });
}
