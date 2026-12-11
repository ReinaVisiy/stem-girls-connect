import { useEffect, useState } from 'react';
import './holidayHero.css';

// Each boundary is local midnight in Cameroon (UTC+01:00).
const schedule = [
  { startsAt: Date.parse('2026-12-11T00:00:00+01:00'), scene: 'decorations' },
  { startsAt: Date.parse('2026-12-25T00:00:00+01:00'), scene: 'christmas' },
  { startsAt: Date.parse('2026-12-26T00:00:00+01:00'), scene: 'decorations' },
  { startsAt: Date.parse('2027-01-01T00:00:00+01:00'), scene: 'new-year' },
  { startsAt: Date.parse('2027-01-02T00:00:00+01:00'), scene: null },
] as const;

const greetings = {
  christmas: 'Merry Christmas!',
  'new-year': 'Happy New Year!',
};

const latestFirst = [...schedule].reverse();

function sceneAt(now: number) {
  return latestFirst.find(({ startsAt }) => now >= startsAt)?.scene ?? null;
}

export default function HolidayHero() {
  const [scene, setScene] = useState(() => sceneAt(Date.now()));

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    function syncScene() {
      clearTimeout(timer);
      if (document.hidden) return;

      const now = Date.now();
      setScene(sceneAt(now));
      const nextChange = schedule.find(({ startsAt }) => startsAt > now);
      if (nextChange) {
        // Recheck daily at most, so the timer always stays within browser limits.
        timer = setTimeout(syncScene, Math.min(nextChange.startsAt - now, 86_400_000));
      }
    }

    syncScene();
    document.addEventListener('visibilitychange', syncScene);
    window.addEventListener('pageshow', syncScene);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', syncScene);
      window.removeEventListener('pageshow', syncScene);
    };
  }, []);

  if (!scene) return null;

  return (
    <div className="holiday-hero" data-holiday-scene={scene}>
      {scene === 'new-year' ? (
        <div className="holiday-hero__fireworks" aria-hidden="true">
          {['upper', 'lower'].map((position) => (
            <div key={position} className={`holiday-hero__firework holiday-hero__firework--${position}`}>
              {Array.from({ length: 16 }, (_, ray) => (
                <span key={ray} style={{ rotate: `${ray * 22.5}deg` }} />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="holiday-hero__ornaments" aria-hidden="true">
            {['left', 'center', 'right'].map((position) => (
              <span key={position} className={`holiday-hero__ornament holiday-hero__ornament--${position}`}>
                <span className="holiday-hero__bauble" />
              </span>
            ))}
          </div>
          <div className="holiday-hero__sparkles" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </>
      )}
      {scene !== 'decorations' && (
        <div className="holiday-hero__greeting container mx-auto px-6">
          <p>
            <span className="holiday-hero__greeting-star" aria-hidden="true" />
            {greetings[scene]}
          </p>
        </div>
      )}
    </div>
  );
}
