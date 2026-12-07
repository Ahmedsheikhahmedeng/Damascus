'use client';
// Global motion setup: runs once on client before first page init.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ease,
  isMobile,
  isTouch,
  onPage,
  onScroll,
  prefersReducedMotion,
  setTransition,
} from '@/engine';
import { startIdle } from './idle';
import { startAblak } from './ablak';

gsap.registerPlugin(ScrollTrigger);

function buttonFill() {
  return onPage(() => {
    if (isTouch() || prefersReducedMotion()) return;
    const off: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-fill]').forEach((btn) => {
      const fill = btn.querySelector<HTMLElement>('.btn__fill');
      if (!fill) return;
      const from = (e: PointerEvent) => {
        const r = btn.getBoundingClientRect();
        return `${e.clientX - r.left}px ${e.clientY - r.top}px`;
      };
      let closed = true;
      const open = (at: string) => {
        if (closed) gsap.set(fill, { clipPath: `circle(0% at ${at})` });
        closed = false;
        btn.classList.add('is-filled');
        gsap.to(fill, { clipPath: `circle(155% at ${at})`, duration: 0.48, ease: ease.soft, overwrite: true });
      };
      const close = (at: string) => {
        btn.classList.remove('is-filled');
        gsap.to(fill, {
          clipPath: `circle(0% at ${at})`,
          duration: 0.38,
          ease: ease.soft,
          overwrite: true,
          onComplete: () => { closed = true; },
        });
      };
      const enter = (e: PointerEvent) => open(from(e));
      const leave = (e: PointerEvent) => close(from(e));
      const focus = () => btn.matches(':focus-visible') && open('50% 50%');
      const blur = () => close('50% 50%');
      btn.addEventListener('pointerenter', enter);
      btn.addEventListener('pointerleave', leave);
      btn.addEventListener('focus', focus);
      btn.addEventListener('blur', blur);
      off.push(() => {
        btn.removeEventListener('pointerenter', enter);
        btn.removeEventListener('pointerleave', leave);
        btn.removeEventListener('focus', focus);
        btn.removeEventListener('blur', blur);
      });
    });
    return () => off.forEach((f) => f());
  });
}

function indexPreview() {
  return onPage(() => {
    const list = document.querySelector('[data-index]');
    const box = document.querySelector<HTMLElement>('.preview');
    if (!list || !box || isTouch() || prefersReducedMotion()) return;
    const img = box.querySelector('img');
    if (!img) return;
    const x = gsap.quickTo(box, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(box, 'y', { duration: 0.5, ease: 'power3.out' });
    const rot = gsap.quickTo(box, 'rotate', { duration: 0.7, ease: 'power3.out' });
    let lastX = 0, px = 0, py = 0;

    const getLaneX = () => {
      const isRtl = document.documentElement.dir === 'rtl';
      return isRtl
        ? Math.min(innerWidth * 0.1, 120)
        : Math.max(innerWidth * 0.76, innerWidth - 290);
    };

    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      x(getLaneX());
      y(Math.max(180, Math.min(innerHeight - 180, py)));
      rot(gsap.utils.clamp(-5, 5, (px - lastX) * 0.25));
      lastX = px;
    };
    const show = (e: Event) => {
      const src = (e.currentTarget as HTMLElement).dataset.preview;
      if (!src) return;
      img.src = src;
      gsap.set(box, { x: getLaneX() });
      gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.38, ease: ease.out, overwrite: 'auto' });
    };
    const hide = () => gsap.to(box, { autoAlpha: 0, scale: 0.92, duration: 0.28, ease: ease.out, overwrite: 'auto' });

    list.querySelectorAll<HTMLAnchorElement>('a[data-preview]').forEach((a) => {
      a.addEventListener('pointerenter', show);
      a.addEventListener('focus', show);
    });
    list.addEventListener('pointerleave', hide);
    addEventListener('pointermove', move, { passive: true });
    const offScroll = onScroll(() => {
      if (!list.contains(document.elementFromPoint(px, py))) hide();
    });
    return () => {
      removeEventListener('pointermove', move);
      offScroll();
    };
  });
}

function pinnedAnatomy() {
  return onPage(() => {
    const chapters = gsap.utils.toArray<HTMLElement>('[data-chapter]');
    const stage = document.querySelector<HTMLElement>('[data-stage]');
    if (!chapters.length || !stage) return;

    const activate = (idx: number) => {
      stage.setAttribute('data-state', String(idx));
      chapters.forEach((ch, j) => ch.classList.toggle('is-current', j === idx));
      const nodes = stage.querySelectorAll<HTMLElement>('[data-stage-item]');
      nodes.forEach((node, j) => node.classList.toggle('is-active', j === idx));
      const tabs = stage.querySelectorAll<HTMLElement>('[data-stage-tab]');
      tabs.forEach((tab, j) => tab.classList.toggle('is-active', j === idx));
    };

    activate(0);
    if (prefersReducedMotion() || isMobile()) return;

    const triggers = chapters.map((ch, i) =>
      ScrollTrigger.create({
        trigger: ch,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) activate(i);
        },
      }),
    );

    return () => triggers.forEach((t) => t.kill());
  });
}

function frameStepAside() {
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    document.documentElement.classList.toggle('frame-away', y > 220 && y > last);
    last = y;
  });
}

export function setupMotion() {
  setTransition({
    leave: (c) =>
      gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(
          c.querySelector('.curtain__panel'),
          { clipPath: 'inset(0% 0% 0% 100%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.52, ease: ease.inOut },
        ),
    enter: (c) =>
      gsap.timeline()
        .to(c.querySelector('.curtain__panel'), { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.58, ease: ease.inOut })
        .set(c, { autoAlpha: 0 }),
  });

  startIdle();
  startAblak();
  frameStepAside();
  buttonFill();
  indexPreview();
  pinnedAnatomy();
}
