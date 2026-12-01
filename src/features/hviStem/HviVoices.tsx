import { useEffect, useRef, useState } from 'react';
import type { HviQuote } from '../../../shared/hviStem';

const accent = 'text-brandPink dark:text-pink-300';
const control = `min-h-11 rounded-md border border-gray-200 bg-white px-3 text-sm font-bold focus-visible:outline-brandPink ${accent} dark:border-slate-600 dark:bg-slate-800`;
const reduceMotion = '(prefers-reduced-motion: reduce)';

export default function HviVoices({ quotes }: { quotes: HviQuote[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => typeof window !== 'undefined' && !matchMedia(reduceMotion).matches);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const count = quotes.length;
  const current = count ? index % count : 0;
  const quote = quotes[current];
  const rotating = playing && !hovered && inView && pageVisible && count > 1;
  const readingTime = Math.max(9000, Math.ceil((quote?.text.trim().split(/\s+/).length ?? 0) / 3) * 1000 + 2500);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(root.current);
    const visibility = () => setPageVisible(!document.hidden);
    const motion = matchMedia(reduceMotion);
    const motionChanged = () => { if (motion.matches) setPlaying(false); };
    visibility();
    document.addEventListener('visibilitychange',visibility);
    motion.addEventListener('change',motionChanged);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange',visibility);
      motion.removeEventListener('change',motionChanged);
    };
  }, [count]);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setIndex((current + 1) % count), readingTime);
    return () => window.clearTimeout(timer);
  }, [current,count,readingTime,rotating]);

  if (!quote) return null;
  const move = (step:number) => {
    setPlaying(false);
    setIndex((current + step + count) % count);
  };

  return (
    <div ref={root} role="region" aria-label="Participant reflections" aria-roledescription="carousel" className="mt-5 max-w-4xl"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setHovered(false); }}
      onFocusCapture={event => { if (event.target instanceof HTMLElement && event.target.matches(':focus-visible')) setPlaying(false); }}>
      {count > 1 && <div className="mb-3 flex flex-wrap items-center gap-2">
        <button type="button" className={control} onClick={() => setPlaying(value => !value)}>{playing ? 'Pause slideshow' : 'Play slideshow'}</button>
        <button type="button" className={control} onClick={() => move(-1)}>← Previous</button>
        <button type="button" className={control} onClick={() => move(1)}>Next →</button>
        <span className="px-1 text-sm tabular-nums text-brandSlate dark:text-slate-200">{current + 1} of {count}</span>
      </div>}
      <div aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
        <figure role="group" aria-roledescription="slide" aria-label={`${current + 1} of ${count}`}
          className="min-h-36 rounded-r-3xl border-l-4 border-brandPink bg-[#486e7c]/5 dark:bg-white/5 px-5 py-5 md:px-8 md:py-7">
          <blockquote className="max-w-[66ch] break-words whitespace-pre-line text-xl leading-relaxed font-semibold text-slate-900 dark:text-slate-100 md:text-2xl">“{quote.text}”</blockquote>
          <figcaption className={`mt-4 font-bold ${accent}`}>{quote.permission === 'anonymous' ? 'Anonymous participant' : quote.attribution}</figcaption>
        </figure>
      </div>
    </div>
  );
}
