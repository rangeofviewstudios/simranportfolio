'use client';

import { useSyncExternalStore } from 'react';

// Today's date for the dateline, in the reader's own time zone.
// The page is static, so the server renders nothing here and the browser fills it in; it re-checks every minute,
// so a page left open past midnight rolls over to the new day.
const format = () =>
  new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
};

// Local calendar date as YYYY-MM-DD for the machine-readable attribute (toISOString would be UTC).
const isoLocal = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export default function TodayDate({ className }: { className?: string }) {
  const today = useSyncExternalStore(subscribe, format, () => '');
  return (
    <time className={className} dateTime={today ? isoLocal() : undefined}>
      {today}
    </time>
  );
}
