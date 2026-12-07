// Pointer craft. Fine pointers only; never hides the native cursor.
// Checks elementFromPoint on scroll so cursor labels never get stuck over scrolled content.
import { gsap } from 'gsap';
import { isTouch, prefersReducedMotion } from './env';
import { onScroll } from './scroll';

export function initMagnetic(root: ParentNode = document) {
  if (isTouch() || prefersReducedMotion()) return;
  root.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || '0.3');
    const x = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { x(0); y(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
  });
}

let follower: HTMLElement | null = null;
export function initCursor() {
  if (follower || isTouch() || prefersReducedMotion()) return;
  follower = document.getElementById('cursor');
  if (!follower) return;
  const label = follower.querySelector<HTMLElement>('[data-cursor-label]');
  const x = gsap.quickTo(follower, 'x', { duration: 0.4, ease: 'power3.out' });
  const y = gsap.quickTo(follower, 'y', { duration: 0.4, ease: 'power3.out' });
  let px = -1;
  let py = -1;

  const updateTarget = (el: Element | null) => {
    if (!follower) return;
    const target = el?.closest<HTMLElement>('[data-cursor]');
    const text = target?.dataset.cursor || '';
    follower.classList.toggle('is-active', !!text);
    if (label && label.textContent !== text) label.textContent = text;
  };

  addEventListener('pointermove', (e) => {
    px = e.clientX;
    py = e.clientY;
    x(px);
    y(py);
    updateTarget(e.target as Element | null);
  }, { passive: true });

  onScroll(() => {
    if (px < 0 || py < 0) return;
    updateTarget(document.elementFromPoint(px, py));
  });

  document.addEventListener('pointerleave', () => follower?.classList.remove('is-active'));
  follower.classList.add('is-ready');
}
