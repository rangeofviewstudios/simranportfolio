import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/data/content';
import { conceptWorkLive, deckHref, madeTogether as mt, type DeckRef } from '@/data/conceptWork';
import { CopyText, DeckSlide } from '../slides';
import Masthead from '../../components/Masthead';
import CountUp from '../../components/CountUp';
import s from '../../page.module.css';
import c from '../concept.module.css';

const title = `${mt.title} | ${site.name}`;

export const metadata: Metadata = {
  title,
  description: mt.subtitle,
  alternates: { canonical: mt.href },
  openGraph: { title, description: mt.subtitle, url: mt.href, siteName: site.name, type: 'article' },
  twitter: { card: 'summary', title, description: mt.subtitle },
};

// Live slides from the deck, one under the other.
function Slides({ list }: { list: DeckRef[] }) {
  return (
    <div className={c.liveList}>
      {list.map((sl) => (
        <DeckSlide key={sl.n} slide={sl} />
      ))}
    </div>
  );
}

export default function MadeTogetherPage() {
  if (!conceptWorkLive) notFound();

  return (
    <>
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <Masthead />
    <main id="main" className={s.wrap}>
      <article className={c.case}>
        <Link className={s.back} href="/#spec-work">
          <span aria-hidden="true">←</span> Concept Work
        </Link>

        {/* 1. Header */}
        <header>
          <p className={s.kicker}>Concept Work</p>
          <h1 className={c.caseTitle}>{mt.title}</h1>
          <p className={c.subtitle}>{mt.subtitle}</p>
          <div className={c.headerEnd}>
            <CopyText copy={mt.disclaimer} className={c.disclaimer} />
            <p className={c.deckLink}>
              <a href={deckHref} target="_blank" rel="noopener">
                Open the full deck <span aria-hidden="true">↗</span>
              </a>
            </p>
          </div>
        </header>

        {/* 2. The brand */}
        <section className={c.block} aria-labelledby="brand-title">
          <h2 id="brand-title" className={c.h2}>
            The brand
          </h2>
          <CopyText copy={mt.brand} className={c.text} />
          <Slides list={mt.brandSlides} />
        </section>

        {/* 3. What I found */}
        <section className={c.block} aria-labelledby="found-title">
          <h2 id="found-title" className={c.h2}>
            What I found
          </h2>
          <CopyText copy={mt.found.intro} className={c.text} />
          <p id="stats-label" className={c.statsLabel}>
            {mt.found.statsLabel}
          </p>
          <dl className={`${s.grid} ${s.stats} ${c.stats}`} aria-labelledby="stats-label">
            {mt.found.stats.map((stat) => (
              <div key={stat.value}>
                <dt><CountUp value={stat.value} /></dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
          <p className={c.sources}>{mt.found.sources}</p>
          <Slides list={mt.found.slides} />
        </section>

        {/* 4. The gap */}
        <section className={c.block} aria-labelledby="gap-title">
          <h2 id="gap-title" className={c.h2}>
            {mt.gap.heading}
          </h2>
          <CopyText copy={mt.gap.body} className={c.text} />
          <Slides list={mt.gap.slides} />
        </section>

        {/* 5. The idea */}
        <section className={c.block} aria-labelledby="idea-title">
          <p className={c.label}>The idea</p>
          <h2 id="idea-title" className={c.h2}>
            {mt.idea.heading}
          </h2>
          <CopyText copy={mt.idea.body} className={c.text} />
          <Slides list={mt.idea.slides} />
        </section>

        {/* 6. Rollout by channel */}
        <section className={c.block} aria-labelledby="rollout-title">
          <h2 id="rollout-title" className={c.h2}>
            Rollout by channel
          </h2>
          <div className={c.channels}>
            {mt.rollout.map((ch) => (
              <article key={ch.channel}>
                <h3 className={c.h3}>{ch.channel}</h3>
                <CopyText copy={ch.body} className={c.text} />
                <DeckSlide slide={ch.slide} />
              </article>
            ))}
          </div>
        </section>

        {/* 7. Measuring it */}
        <section className={c.block} aria-labelledby="measure-title">
          <h2 id="measure-title" className={c.h2}>
            Measuring it
          </h2>
          <CopyText copy={mt.measuring.body} className={c.text} />
          <Slides list={[mt.measuring.slide]} />
        </section>

        {/* 8. Full deck, live: arrow keys or clicks move through it. */}
        <section className={c.block} aria-labelledby="deck-title">
          <h2 id="deck-title" className={c.h2}>
            Full deck
          </h2>
          <p className={c.text}>
            Click the right side of a slide or use the arrow keys to move through all 21 slides, or{' '}
            <a href={deckHref} target="_blank" rel="noopener">
              open it full screen
            </a>
            .
          </p>
          <div className={`${c.live} ${c.liveDeck}`}>
            <iframe
              src={`${deckHref}/index.html#1`}
              title="Made Together deck, all 21 slides"
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture; clipboard-write; web-share"
              allowFullScreen
            />
          </div>
        </section>

        {/* 9. Back to the homepage */}
        <div className={s.articleEnd}>
          <Link className={s.back} href="/#spec-work">
            <span aria-hidden="true">←</span> Back to Concept Work
          </Link>
        </div>
      </article>
    </main>
    </>
  );
}
