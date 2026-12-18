import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/data/content';
import { writing } from '@/data/writing';
import Masthead from '../../components/Masthead';
import s from '../../page.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return writing.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const piece = writing.find((p) => p.slug === slug);
  if (!piece) return {};
  const title = `${piece.title} | ${site.name}`;
  const path = `/writing/${piece.slug}`;
  return {
    title,
    description: piece.context,
    alternates: { canonical: path },
    openGraph: { title, description: piece.context, url: path, siteName: site.name, type: 'article' },
    twitter: { card: 'summary', title, description: piece.context },
  };
}

export default async function WritingPage({ params }: Props) {
  const { slug } = await params;
  const piece = writing.find((p) => p.slug === slug);
  if (!piece) notFound();

  return (
    <>
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      {/* Same masthead as the front page: the nameplate links home, the index jumps to its sections. */}
      <Masthead />
    <main id="main" className={s.wrap}>
      <article className={s.article}>
        <Link className={s.back} href="/#writing">
          <span aria-hidden="true">←</span> Writing
        </Link>
        <p className={s.kicker}>{piece.label}</p>
        <h1 className={s.articleTitle}>{piece.title}</h1>
        <div className={s.articleMeta}>
          <p>By {site.name} · {piece.date}</p>
          <p>{piece.credit}</p>
        </div>

        {piece.photo && (
          <figure className={`${s.clipping} ${s.articleFigure}`}>
            <Image
              src={piece.photo.src}
              width={piece.photo.width}
              height={piece.photo.height}
              alt={piece.photo.alt}
              sizes="(max-width: 760px) 90vw, 62ch"
              priority
            />
            {/* The caption is the photo's existing alt text. Hidden from screen readers, which already hear the alt. */}
            {piece.photo.alt ? (
              <figcaption className={s.caption} aria-hidden="true">
                {piece.photo.alt}
              </figcaption>
            ) : (
              <figcaption className={s.captionMissing}>[CAPTION NEEDED]</figcaption>
            )}
          </figure>
        )}
        {piece.note && <p className={s.note}>{piece.note}</p>}

        <div className={`${s.prose} ${s.articleBody}`}>
          {piece.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {piece.worksCited && (
          <section className={`${s.prose} ${s.cited}`} aria-labelledby="cited-title">
            <h2 id="cited-title">Works Cited</h2>
            {piece.worksCited.map((c, i) => (
              <p key={i}>{c}</p>
            ))}
          </section>
        )}

        {piece.original && (
          <p className={s.source}>
            Originally published in the{' '}
            <a href={piece.original} target="_blank" rel="noopener noreferrer">
              FCS IA Beacon<span aria-hidden="true"> ↗</span>
            </a>
          </p>
        )}

        <div className={s.articleEnd}>
          <Link className={s.back} href="/#writing">
            <span aria-hidden="true">←</span> Back to portfolio
          </Link>
        </div>
      </article>
    </main>
    </>
  );
}
