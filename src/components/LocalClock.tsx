import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface LocalClockProps {
  /** IANA time zone, e.g. "America/Los_Angeles". */
  timeZone: string;
  /** Short label shown after the time, e.g. "PT". */
  shortZone: string;
  className?: string;
}

function format(timeZone: string) {
  return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone }).format(new Date());
}

/** Live local time for a time zone. Updates on each minute boundary; not announced to screen readers. */
export default function LocalClock({ timeZone, shortZone, className }: LocalClockProps) {
  const [time, setTime] = useState(() => format(timeZone));

  useEffect(() => {
    let timer: number | undefined;
    const tick = () => {
      setTime(format(timeZone));
      // Re-arm for the next minute boundary so the display never lags by up to a minute.
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [timeZone]);

  return (
    <span className={className} aria-live="off">
      <Clock aria-hidden className="h-4 w-4 text-primary" />
      <span>
        {time} {shortZone} local time
      </span>
    </span>
  );
}
