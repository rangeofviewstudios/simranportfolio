import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/data/content';
import { conceptWorkLive, madeTogether as mt } from '@/data/conceptWork';
import { allSlides, CopyText, SlideImage, slideAlt } from '../slides';
import Masthead from '../../components/Masthead';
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

export default function MadeTogetherPage() {
  if (!conceptWorkLive) notFound();

  const deck = allSlides();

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
          </div>
        </header>

        {/* 2. The brand */}
        <section className={c.block} aria-labelledby="brand-title">
          <h2 id="brand-title" className={c.h2}>
            The brand
          </h2>
          <CopyText copy={mt.brand} className={c.text} />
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
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
          <p className={c.sources}>{mt.found.sources}</p>
        </section>

        {/* 4. How Klassy compares */}
        <section className={c.block} aria-labelledby="compare-title">
          <h2 id="compare-title" className={c.h2}>
            How Klassy compares
          </h2>
          <div className={c.compare}>
            {mt.compare.map((brand) => (
              <article key={brand.name}>
                <h3 className={c.h3}>
                  {brand.name}
                </h3>
                <CopyText copy={brand.body} className={c.text} />
              </article>
            ))}
          </div>
        </section>

        {/* 5. The idea */}
        <section className={c.block} aria-labelledby="idea-title">
          <p className={c.label}>The idea</p>
          <h2 id="idea-title" className={c.h2}>
            {mt.idea.heading}
          </h2>
          <CopyText copy={mt.idea.body} className={c.text} />
        </section>

        {/* 6. Rollout by channel */}
        <section className={c.block} aria-labelledby="rollout-title">
          <h2 id="rollout-title" className={c.h2}>
            Rollout by channel
          </h2>
          <div className={c.channels}>
            {mt.rollout.map((ch) => (
              <article key={ch.channel}>
                <SlideImage
                  file={ch.slide}
                  alt={slideAlt(ch.slide)}
                  className={c.slide}
                  sizes="(max-width: 860px) 90vw, 30vw"
                />
                <h3 className={c.h3}>{ch.channel}</h3>
                <CopyText copy={ch.body} className={c.text} />
              </article>
            ))}
          </div>
        </section>

        {/* 7. Measuring it */}
        <section className={c.block} aria-labelledby="measure-title">
          <h2 id="measure-title" className={c.h2}>
            Measuring it
          </h2>
          <div className={c.measure}>
            <SlideImage
              file={mt.measuring.slide}
              alt={slideAlt(mt.measuring.slide)}
              className={c.slide}
              sizes="(max-width: 860px) 90vw, 55vw"
            />
            <CopyText copy={mt.measuring.body} className={c.text} />
          </div>
        </section>

        {/* 8. Full deck: each thumbnail opens a larger view in a native popover. */}
        <section className={c.block} aria-labelledby="deck-title">
          <h2 id="deck-title" className={c.h2}>
            Full deck
          </h2>
          <ul className={c.gallery}>
            {deck.map((sl, i) => {
              const id = `view-${sl.file.replace('.png', '')}`;
              return (
                <li key={sl.file}>
                  <button type="button" className={c.thumb} popoverTarget={id}>
                    <span className={c.srOnly}>Open larger: </span>
                    <SlideImage file={sl.file} alt={sl.alt} className={c.slide} sizes="(max-width: 600px) 90vw, 25vw" />
                    <span className={c.thumbNum} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </button>
                  <div id={id} popover="auto" className={c.lightbox} role="dialog" aria-label={sl.alt}>
                    <SlideImage file={sl.file} alt={sl.alt} className={c.slide} sizes="92vw" />
                    <button type="button" className={c.close} popoverTarget={id} popoverTargetAction="hide">
                      Close
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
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
