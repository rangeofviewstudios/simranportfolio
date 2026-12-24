import Image from 'next/image';
import Link from 'next/link';
import { writing } from '@/data/writing';
import {
  bio,
  ctd,
  candid,
  education,
  growth,
  hero,
  other,
  otherIntro,
  rov,
  site,
  skills,
  tools,
} from '@/data/content';
import { conceptWorkLive, madeTogether, slides } from '@/data/conceptWork';
import Masthead from './components/Masthead';
import CountUp from './components/CountUp';
import { CopyText, SlideImage } from './concept-work/slides';
import c from './concept-work/concept.module.css';
import s from './page.module.css';

// The deck as a pile on the card: slide-01 on top, then 02 to 04 underneath.
const stackSlides = slides.slice(0, 4).reverse();

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className={s.kicker}>{children}</p>;
}

// A real span, not ::first-letter, which would also enlarge the apostrophe in "I’m".
// The rest of the first word ("’m", "t") follows in small capitals so it stays tied to the big letter.
function DropCap({ text }: { text: string }) {
  return (
    <>
      <span className={s.dropcap}>{text[0]}</span>
      <span className={s.leadIn}>{text.slice(1).match(/^\S*/)![0]}</span>
      {text.slice(1).replace(/^\S*/, '')}
    </>
  );
}

function Logo({ logo, name }: { logo: { src: string; width: number; height: number }; name: string }) {
  return <Image className={s.logo} src={logo.src} width={logo.width} height={logo.height} alt={`${name} logo`} />;
}

// Shown first and full width in the Writing grid.
const featuredPiece = 'arcade-wise-student-spotlight';

const contactLinks = [
  { value: site.email, href: `mailto:${site.email}` },
  { value: 'LinkedIn', href: site.linkedin, external: true },
  { value: 'Resume', href: site.resume, external: true },
];

export default function Home() {
  return (
    <>
      <a className={s.skip} href="#main">
        Skip to content
      </a>

      <Masthead front />

      <main id="main">
        {/* Hero */}
        <section className={`${s.wrap} ${s.grid} ${s.hero}`} aria-label="Introduction">
          <div className={s.heroText}>
            <p className={s.headline}>{hero.headline}</p>
            <ul className={s.byline}>
              {hero.byline.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <a className={s.cta} href="#contact">
              Let’s talk <span aria-hidden="true">→</span>
            </a>
          </div>

          <figure className={s.photoFigure}>
          <div className={s.photo}>
            {site.headshot ? (
              <Image src={site.headshot} alt={`Portrait of ${site.name}`} fill sizes="(max-width: 860px) 90vw, 30vw" priority />
            ) : (
              <div className={s.photoEmpty} role="img" aria-label="Headshot coming soon">
                <span>SA</span>
              </div>
            )}
          </div>
          </figure>
        </section>

        {/* Bio */}
        <section id="profile" className={`${s.wrap} ${s.section}`} aria-labelledby="bio-title">
          <div className={s.grid}>
            <div className={s.side}>
              <h2 id="bio-title" className={s.title}>
                Hi, I’m Simran.
              </h2>
              <dl className={s.facts}>
                <div>
                  <dt>Education</dt>
                  <dd className={s.factMain}>{education.school}</dd>
                  <dd>{education.degree}</dd>
                  <dd>{education.expected}</dd>
                </div>
              </dl>
            </div>
            <div className={`${s.main} ${s.columns}`}>
              {bio.map((p, i) => (
                <p key={i}>{i === 0 ? <DropCap text={p} /> : p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Experience: Range of View and Closing the Divide */}
        <section id="experience" className={`${s.wrap} ${s.section}`} aria-label="Experience and Skills">
          <Kicker>Experience &amp; Skills</Kicker>
          <article id="rov" className={s.story} aria-labelledby="rov-title">
            <p className={s.orgLabel}>{rov.org}</p>
            <div className={s.grid}>
              <header className={s.side}>
                <Logo logo={rov.logo} name={rov.org} />
                <h2 id="rov-title" className={s.storyTitle}>
                  {rov.role}
                </h2>
                <p className={s.dateline}>{rov.dates}</p>
              </header>
              <div className={`${s.main} ${s.prose}`}>
                {rov.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <blockquote className={s.pull}>
                  <p>{rov.quote}</p>
                </blockquote>
              </div>
            </div>
            <div className={s.works}>
              {rov.works.map((w) => (
                <div key={w.href} className={s.phone}>
                  <div className={s.screen}>
                    {/* Hidden from keyboard and screen readers: the link below is the one way in. */}
                    <iframe
                      className={s.instaEmbed}
                      src={w.embed}
                      title={`${w.label} on Instagram`}
                      loading="lazy"
                      scrolling="no"
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                  </div>
                  {/* Iframes swallow clicks, so a transparent link covers the whole phone. */}
                  <a
                    className={s.phoneLink}
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${w.label} post on Instagram (opens in a new tab)`}
                  />
                </div>
              ))}
            </div>
          </article>

          {/* Closing the Divide */}
          <article id="ctd" className={`${s.story} ${s.storyNext}`} aria-labelledby="ctd-title">
            <p className={s.orgLabel}>
              {ctd.org} · {ctd.sub}
            </p>
            <div className={s.grid}>
              <header className={s.side}>
                <h2 id="ctd-title" className={s.storyTitle}>
                  {ctd.role}
                </h2>
                <p className={s.dateline}>{ctd.dates}</p>
                <p className={s.earlier}>{ctd.earlier}</p>
              </header>
              <div className={`${s.main} ${s.columns}`}>
                {ctd.body.map((p, i) => (
                  <p key={i}>{i === 0 ? <DropCap text={p} /> : p}</p>
                ))}
              </div>
            </div>
            <dl className={`${s.grid} ${s.stats}`}>
              {ctd.stats.map((stat) => (
                <div key={stat.value}>
                  <dt><CountUp value={stat.value} /></dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </article>
        </section>

        {/* Concept work: each card opens its case study at /concept-work/<slug> */}
        {conceptWorkLive && (
        <section id="spec-work" className={`${s.wrap} ${s.section}`} aria-labelledby="spec-work-title">
          <Kicker>Concept Work</Kicker>
          {/* One link for the whole card, so clicking anywhere on the stack opens the case study. */}
          <Link
            className={`${s.grid} ${c.card}`}
            href={madeTogether.href}
            aria-labelledby="spec-work-title spec-work-label"
          >
            <div className={`${s.side} ${c.cardText}`}>
              <p id="spec-work-label" className={c.cardLabel}>
                {madeTogether.label}
              </p>
              <h2 id="spec-work-title" className={`${s.title} ${c.cardTitle}`}>
                {madeTogether.title}
              </h2>
              <ul className={c.tags} aria-label="Tags">
                {madeTogether.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <CopyText copy={madeTogether.summary} />
              <span className={c.cardCta}>
                Read the case study <span className={c.cardArrow} aria-hidden="true">→</span>
              </span>
            </div>
            <div className={`${s.main} ${c.stack}`}>
              {/* Bottom of the pile first, slide-01 last so it sits on top. */}
              {stackSlides.map((sl, i) => (
                <div key={sl.file} className={`${c.sheet} ${c[`s${stackSlides.length - i}`]}`}>
                  <SlideImage file={sl.file} alt={sl.alt} sizes="(max-width: 860px) 90vw, 45vw" />
                </div>
              ))}
            </div>
          </Link>
        </section>
        )}

        {/* Skills and tools */}
        <section id="skills" className={`${s.wrap} ${s.section}`} aria-labelledby="skills-title">
          {/* The photo is the banner's background; the heading and paragraph sit on a paper plate over it. */}
          <div className={s.skillsFeature}>
            <div className={s.skillsBg}>
              <Image src={candid.src} alt={candid.alt} fill sizes="(max-width: 860px) 100vw, 1220px" />
            </div>
            <div className={s.skillsPlate}>
              <h2 id="skills-title" className={s.title}>
                My Areas of Expertise
              </h2>
              <p className={s.growth}>{growth}</p>
            </div>
          </div>
          <ol className={s.skills}>
            {skills.map((skill, i) => (
              <li key={skill}>
                <span className={s.skillNum}>{String(i + 1).padStart(2, '0')}</span>
                <span className={s.skillText}>{skill}</span>
              </li>
            ))}
          </ol>
          <div className={s.tools}>
            <h3 className={s.toolsLabel}>Tools</h3>
            <ul className={s.toolGrid}>
              {tools.map((tool) => (
                <li key={tool.name}>
                  {tool.logo ? <img src={tool.logo} alt={tool.name} /> : <span className={s.toolName}>{tool.name}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Other experience */}
        <section id="other" className={`${s.wrap} ${s.section}`} aria-labelledby="other-title">
          <h2 id="other-title" className={`${s.title} ${s.titleWide}`}>
            {otherIntro}
          </h2>
          <div className={`${s.grid} ${s.other}`}>
            {other.map((job) => (
              <article key={job.org} className={s.job}>
                <header className={s.jobMeta}>
                  <h3 className={s.otherOrg}>{job.org}</h3>
                  <p className={s.otherRole}>
                    {job.role}
                    <br />
                    {job.dates}
                  </p>
                </header>
                <div className={s.jobStory}>
                  {job.body.map((p, i) =>
                    typeof p === 'string' ? (
                      <p key={i}>{p}</p>
                    ) : (
                      <p key={i} className={s.lesson}>
                        {p.lead}
                      </p>
                    ),
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Writing samples: each card opens its own page at /writing/<slug> */}
        <section id="writing" className={`${s.wrap} ${s.section}`} aria-labelledby="writing-title">
          <Kicker>Writing</Kicker>
          <h2 id="writing-title" className={`${s.title} ${s.titleWide}`}>
            Reporting and features
          </h2>
          <ul className={s.writing}>
            {[...writing]
              .sort((a, b) => Number(b.slug === featuredPiece) - Number(a.slug === featuredPiece))
              .map((piece) => (
              <li key={piece.slug} className={piece.slug === featuredPiece ? s.featured : undefined}>
                <Link className={s.piece} href={`/writing/${piece.slug}`}>
                  <span className={s.pieceLabel}>{piece.label}</span>
                  <span className={s.pieceTitle}>{piece.title}</span>
                  {piece.photo && (
                    <span className={`${s.clipping} ${s.pieceClipping}`}>
                      <Image
                        className={s.pieceImg}
                        src={piece.photo.src}
                        width={piece.photo.width}
                        height={piece.photo.height}
                        alt={piece.photo.alt}
                        sizes="(max-width: 860px) 90vw, 50vw"
                      />
                    </span>
                  )}
                  <span className={s.pieceDate}>
                    {piece.date}
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* Contact */}
      <footer>
        <section id="contact" className={s.contact} aria-labelledby="contact-title">
          <div className={`${s.wrap} ${s.contactGrid}`}>
            <div className={s.contactBody}>
            <h2 id="contact-title" className={s.contactTitle}>Hiring a marketing intern? Let’s talk.</h2>
            <ul className={s.contactLinks}>
              {contactLinks.map((link) => (
                <li key={link.value}>
                  <a
                    className={s.grid}
                    href={link.href}
                    {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    <span className={s.contactValue}>{link.value}</span>
                    <span className={s.contactArrow} aria-hidden="true">
                      {link.external ? '↗' : '→'}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            </div>
            {/* A friendly face where people decide to reach out, framed like the hero photo. */}
            <figure className={s.contactPhoto}>
              <div className={s.contactPhotoImg}>
                <Image src="/camera.jpg" alt={`${site.name} smiling and holding a small camera outdoors`} fill sizes="(max-width: 860px) 80vw, 28vw" />
              </div>
            </figure>
          </div>
        </section>

        {/* Closing note: its own band, separate from contact. */}
        <section className={s.closing} aria-label="Closing quote">
          <div className={s.wrap}>
            <figure>
              <blockquote>
                <p>
                  <span aria-hidden="true">“</span>The greatest danger in times of turbulence is not the turbulence itself,
                  but to act with yesterday’s logic.<span aria-hidden="true">”</span>
                </p>
              </blockquote>
              <figcaption>Peter Drucker</figcaption>
            </figure>
            <p className={s.credit}>
              Website by Simran Ahuja, Developed by Ayush Basu.
              <a className={s.creditLink} href="https://www.ayushbasu.com/" target="_blank" rel="noopener" aria-label="Ayush Basu’s website (opens in a new tab)">
                <span className={s.creditMark} aria-hidden="true" />
              </a>
            </p>
          </div>
        </section>
      </footer>
    </>
  );
}
