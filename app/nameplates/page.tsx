import type { Metadata } from 'next';
import { nameplate, nameplates, type NameplateId } from '@/data/masthead';
import Masthead from '../components/Masthead';
import s from '../page.module.css';

// Temporary: compares the nameplate options at full size. Delete this folder once one is chosen in data/masthead.ts.
export const metadata: Metadata = {
  title: 'Nameplate options',
  robots: { index: false, follow: false },
};

export default function NameplatesPage() {
  return (
    <main id="main">
      <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)' }}>
        Nameplate options
      </h1>
      {(Object.keys(nameplates) as NameplateId[]).map((id) => (
        <section key={id} aria-label={`Option ${id}`} style={{ paddingBlock: '2.5rem 3.5rem', borderBottom: '6px solid #1e1b17' }}>
          <div className={s.wrap}>
            <p className={s.kicker}>
              Option {id}: {nameplates[id].note}
              {id === nameplate ? ' (in use)' : ''}
            </p>
          </div>
          <Masthead option={id} preview />
        </section>
      ))}
    </main>
  );
}
