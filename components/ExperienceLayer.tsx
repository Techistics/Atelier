'use client';

import { useEffect } from 'react';

/** Lightweight global polish: reading progress, desktop cursor and magnetic CTAs. */
export default function ExperienceLayer() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const progress = document.querySelector<HTMLElement>('.reading-progress');
    const cursor = document.querySelector<HTMLElement>('.cursor-orb');
    let raf = 0;

    const updateProgress = () => {
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? (window.scrollY / max) * 100 : 0;
      progress.style.transform = `scaleX(${value / 100})`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    if (finePointer && !reduceMotion && cursor) {
      let x = -100, y = -100;
      const moveCursor = (event: PointerEvent) => {
        x = event.clientX; y = event.clientY;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          if (cursor) cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });
      };
      const onOver = (event: PointerEvent) => {
        const target = event.target as HTMLElement | null;
        cursor.classList.toggle('is-hovering', !!target?.closest('a,button,[role="button"],input,select'));
      };
      window.addEventListener('pointermove', moveCursor, { passive: true });
      window.addEventListener('pointerover', onOver, { passive: true });

      const magnets = Array.from(document.querySelectorAll<HTMLElement>('.light-cta,.dark-cta,.text-link,.quick-add'));
      const cleanups = magnets.map((el) => {
        const move = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          el.style.transform = `translate3d(${dx * 0.08}px, ${dy * 0.12}px, 0)`;
        };
        const leave = () => { el.style.transform = ''; };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
      });

      return () => {
        window.removeEventListener('scroll', updateProgress);
        window.removeEventListener('pointermove', moveCursor);
        window.removeEventListener('pointerover', onOver);
        cancelAnimationFrame(raf);
        cleanups.forEach((cleanup) => cleanup());
      };
    }
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return <><div className="reading-progress" aria-hidden="true"/><div className="cursor-orb" aria-hidden="true"/></>;
}
