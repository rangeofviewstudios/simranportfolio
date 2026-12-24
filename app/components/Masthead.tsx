import Link from 'next/link';
import { site } from '@/data/content';
import { conceptWorkLive } from '@/data/conceptWork';
import TodayDate from './TodayDate';
import m from './masthead.module.css';

const sections = [
  { label: 'Experience & Skills', id: 'experience' }, // covers ROV, CTD, skills and people-first, which sit together below
  ...(conceptWorkLive ? [{ label: 'Concept Work', id: 'spec-work' }] : []),
  { label: 'Writing', id: 'writing' },
  { label: 'Let’s talk', id: 'contact' },
];

/**
 * Broadsheet masthead: dateline strip, nameplate between double rules, section index.
 * `front` is the homepage: the nameplate is the page's h1. Inner pages get a smaller nameplate
 * that links back to the front page, and index links that jump to its sections.
 */
export default function Masthead({ front = false }: { front?: boolean }) {
  const base = front ? '' : '/';

  return (
    <header className={`${m.masthead} ${front ? m.front : m.inner}`}>
      <div className={m.dateline}>
        <a
          className={`${m.ear} ${m.earLink}`}
          href={site.resume}
          target="_blank"
          rel="noopener"
          aria-label="Resume (PDF, opens in a new tab)"
        >
          Resume <span aria-hidden="true">↗</span>
        </a>
        <TodayDate className={m.date} />
        <span className={m.ear}>Content Designer</span>
      </div>

      {front ? (
        <h1 className={m.nameplate}>{site.name}</h1>
      ) : (
        <p className={m.nameplate}>
          <Link href="/">{site.name}</Link>
        </p>
      )}

      <nav className={m.index} aria-label="Sections">
        <ul>
          {sections.map((item) => (
            <li key={item.id}>
              <a href={`${base}#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
