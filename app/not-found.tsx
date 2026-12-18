import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{ minHeight: '100svh', display: 'grid', placeContent: 'center', textAlign: 'center', padding: '2rem' }}>
      <p style={{ font: '400 clamp(4rem, 18vw, 12rem)/0.9 var(--font-display)', margin: 0 }}>404</p>
      <p style={{ fontStyle: 'italic', fontSize: '1.25rem' }}>This page didn’t make the print run.</p>
      <Link href="/" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        Back to the front page
      </Link>
    </main>
  );
}
