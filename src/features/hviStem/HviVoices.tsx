import { useEffect, useId, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import type { HviQuote } from '../../../shared/hviStem';
import { hviAccent, hviBorder } from './HviLayout';

const reduceMotion = '(prefers-reduced-motion: reduce)';
const sentenceSegmenter = new Intl.Segmenter('en', { granularity: 'sentence' });
const attribution = (quote: HviQuote) => quote.permission === 'anonymous' ? 'Anonymous participant' : quote.attribution;
const cardShape = `rounded-[1.75rem] border ${hviBorder}`;
const quoteText = 'break-words text-[1.0625rem] leading-relaxed text-brandSlate italic sm:text-lg';
const quoteAttribution = 'mt-3 text-sm font-semibold text-brandSlate sm:text-base';
const slideshowControl = `grid size-11 place-items-center rounded-full hover:bg-brandPink/10 focus-visible:outline-2 focus-visible:outline-brandPink ${hviAccent}`;

function shortExcerpt({ text, excerpt }: HviQuote) {
  if (excerpt && text.includes(excerpt) && excerpt.length <= 165) return excerpt;
  return Array.from(sentenceSegmenter.segment(text), ({ segment }) => segment.trim())
    .find(sentence => sentence.length >= 30 && sentence.length <= 165)
    ?? (text.length <= 165 ? text : undefined);
}

function Slideshow({ slides }: { slides: { quote: HviQuote; excerpt: string }[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => typeof window !== 'undefined' && !matchMedia(reduceMotion).matches);
  const [hovered, setHovered] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const count = slides.length;
  const current = index % count;
  const rotating = playing && !hovered && pageVisible && count > 1;

  useEffect(() => {
    const visibility = () => setPageVisible(!document.hidden);
    const motion = matchMedia(reduceMotion);
    const motionChanged = () => { if (motion.matches) setPlaying(false); };
    visibility();
    document.addEventListener('visibilitychange', visibility);
    motion.addEventListener('change', motionChanged);
    return () => {
      document.removeEventListener('visibilitychange', visibility);
      motion.removeEventListener('change', motionChanged);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setIndex((current + 1) % count), 10000);
    return () => window.clearTimeout(timer);
  }, [current, count, rotating]);

  function move(step: number) {
    setPlaying(false);
    setIndex(value => (value + step + count) % count);
  }

  return <div role="region" aria-label="Featured participant voices" aria-roledescription="slideshow"
    className={`relative bg-[#82246d]/[0.06] px-5 pt-6 pb-4 sm:px-12 sm:pt-7 dark:bg-[#382339] ${cardShape}`}>
    {count > 1 && <div className="absolute inset-x-0 bottom-3 z-10 mx-auto flex w-fit items-center gap-2"
      onFocus={event => { if (event.target.matches(':focus-visible')) setPlaying(false); }}>
      <button type="button" onClick={() => setPlaying(value => !value)} className={`order-2 ${slideshowControl}`}
        aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} title={playing ? 'Pause slideshow' : 'Play slideshow'}>
        {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
      </button>
      <button type="button" onClick={() => move(-1)} className={`order-1 ${slideshowControl}`} aria-label="Previous quote" title="Previous quote">
        <ChevronLeft size={21} aria-hidden="true" />
      </button>
      <button type="button" onClick={() => move(1)} className={`order-3 ${slideshowControl}`} aria-label="Next quote" title="Next quote">
        <ChevronRight size={21} aria-hidden="true" />
      </button>
    </div>}
    <Quote size={24} className={`mx-auto ${hviAccent}`} aria-hidden="true" />
    <div aria-live={playing ? 'off' : 'polite'} aria-atomic="true"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setHovered(false); }}
      className={`mx-auto grid min-h-40 max-w-[45ch] text-center ${count > 1 ? 'pb-12' : 'pb-3'}`}>
      {slides.map(({ quote, excerpt }, i) => <figure key={i} aria-hidden={i !== current}
        className={`col-start-1 row-start-1 self-center break-words transition-opacity duration-500 motion-reduce:transition-none ${i === current ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <blockquote className={quoteText}>“{excerpt}”</blockquote>
        <figcaption className={quoteAttribution}>{attribution(quote)}</figcaption>
      </figure>)}
    </div>
  </div>;
}

export default function HviVoices({ quotes }: { quotes: HviQuote[] }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  if (!quotes.length) return null;

  const slides = quotes.flatMap(quote => {
    const excerpt = shortExcerpt(quote);
    return excerpt ? [{ quote, excerpt }] : [];
  });

  return <div className="mt-7">
    {slides.length > 0 && <div className="mx-auto max-w-3xl"><Slideshow slides={slides} /></div>}
    <button type="button" aria-controls={listId} aria-expanded={expanded} onClick={() => setExpanded(value => !value)}
      className="mx-auto mt-4 flex min-h-11 items-center gap-2 rounded-md px-3 font-bold text-brandPink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brandPink dark:text-pink-300">
      {expanded ? 'Hide voices' : 'See all voices'} <ChevronDown size={17} aria-hidden="true" className={expanded ? 'rotate-180' : ''} />
    </button>
    <div id={listId} hidden={!expanded}>
      <ul className="mt-5 grid items-start gap-4 md:grid-cols-2 md:gap-6">
        {quotes.map((quote, i) => <li key={i} className={`min-w-0 bg-slate-100 p-5 dark:bg-slate-800 sm:p-7 ${cardShape}`}>
          <figure className="text-left">
            <Quote size={24} className={`mb-3 ${hviAccent}`} aria-hidden="true" />
            <blockquote className={`whitespace-pre-wrap ${quoteText}`}>{quote.text}</blockquote>
            <figcaption className={quoteAttribution}>{attribution(quote)}</figcaption>
          </figure>
        </li>)}
      </ul>
    </div>
  </div>;
}
