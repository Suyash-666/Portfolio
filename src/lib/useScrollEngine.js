import { useEffect } from 'react';
import { ScrollTrigger } from './gsap.js';

const clamp = (value) => Math.min(1, Math.max(0, value));

/**
 * The page's single scroll listener. It writes CSS variables that the valley
 * backdrop and hero read, so no component re-renders while scrolling:
 *   --p  valley veil / parallax (0 → 1 over ~1.1 viewports)
 *   --h  hero exit progress (0 → 1 over ~0.75 viewport)
 *   --pg page progress bar
 * plus an `is-scrolled` class on <html> for the floating nav.
 */
export default function useScrollEngine() {
  useEffect(() => {
    const root = document.documentElement;
    const write = (y) => {
      const vh = window.innerHeight;
      const max = Math.max(1, ScrollTrigger.maxScroll(window));
      root.style.setProperty('--p', clamp(y / (vh * 1.1)).toFixed(3));
      root.style.setProperty('--h', clamp(y / (vh * 0.75)).toFixed(3));
      root.style.setProperty('--pg', clamp(y / max).toFixed(3));
      root.classList.toggle('is-scrolled', y > 40);
    };
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => write(self.scroll()),
      onRefresh: (self) => write(self.scroll()),
    });
    write(window.scrollY);

    // Late layout changes (webfonts) shift trigger positions.
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
      trigger.kill();
    };
  }, []);
}
