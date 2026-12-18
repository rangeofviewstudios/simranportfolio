import Link from 'next/link';
import { site } from '@/data/content';
import { nameplate as chosen, nameplates, type NameplateId } from '@/data/masthead';
import TodayDate from './TodayDate';
import m from './masthead.module.css';

const sections = [
  { label: 'Experience & Skills', id: 'experience' }, // covers ROV, CTD, skills and people-first, which sit together below
  { label: 'Concept Work', id: 'spec-work' },
  { label: 'Writing', id: 'writing' },
  { label: 'Let’s talk', id: 'contact' },
];

/**
 * Broadsheet masthead: nameplate, dateline strip, section index.
 * `front` is the homepage: the nameplate is the page's h1. Inner pages get a smaller nameplate
 * that links back to the front page, and index links that jump to its sections.
 */
export default function Masthead({
  front = false,
  option = chosen,
  preview = false,
}: {
  front?: boolean;
  option?: NameplateId;
  /** Full size but not the page heading: for comparing nameplates on /nameplates. */
  preview?: boolean;
}) {
  const plate = nameplates[option];
  const plateClass = `${m.nameplate} ${m[plate.face]}`;
  const base = front ? '' : '/';

  return (
    <header className={`${m.masthead} ${front || preview ? m.front : m.inner}`}>
      {front ? (
        <h1 className={plateClass}>{plate.text}</h1>
      ) : preview ? (
        <p className={plateClass}>{plate.text}</p>
      ) : (
        <p className={plateClass}>
          <Link href="/">{plate.text}</Link>
        </p>
      )}

      <div className={m.dateline}>
        <span className={m.ear}>{site.role}</span>
        <span className={m.datelineCenter}>
          <span>Vol. 01 · {site.location}</span>
          <TodayDate className={m.date} />
        </span>
        <span className={m.ear}>Content Designer</span>
      </div>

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
