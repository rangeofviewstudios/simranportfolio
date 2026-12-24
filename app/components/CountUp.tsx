'use client';

import { useEffect, useRef, useState } from 'react';
import c from './countup.module.css';

// Counts a stat up from 0 the first time it scrolls into view: "15", "400", "34+", "91%".
// Anything that isn't a plain number ("First", a year like "2020") is shown as it is.
// The page is rendered with the final value, so it's correct without JavaScript and for search engines.
// An invisible copy of the final value holds the width, so the line doesn't jitter while counting.
const NUMBER = /^(\d+)(\D*)$/;
const DURATION = 1400;

export default function CountUp({ value, animate = true }: { value: string; animate?: boolean }) {
  const isYear = /^(19|20)\d\d$/.test(value);
  const match = animate && !isYear ? value.match(NUMBER) : null;
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<string>(value);

  useEffect(() => {
    const el = ref.current;
    if (!match || !el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setShown(`0${suffix}`);
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          const eased = 1 - Math.pow(1 - t, 3); // ease-out: fast start, gentle landing
          setShown(`${Math.round(target * eased)}${suffix}`);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
    // value is fixed per stat; match/target/suffix derive from it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!match) return <>{value}</>;
  return (
    <span ref={ref} className={c.wrap}>
      <span className={c.ghost} aria-hidden="true">
        {value}
      </span>
      <span className={c.live} aria-hidden="true">
        {shown}
      </span>
      <span className={c.sr}>{value}</span>
    </span>
  );
}
