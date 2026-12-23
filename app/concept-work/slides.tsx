import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import { deckHref, slideDir, type Copy, type DeckRef } from '@/data/conceptWork';
import c from './concept.module.css';

type SlideFile = { src: string; width: number; height: number };

// Reads the PNG header for the real size, so slides keep their own shape. Returns null until the file exists.
// Runs at build time (and on each request in dev), so a new image shows after the next build.
function findSlide(file: string): SlideFile | null {
  const full = path.join(process.cwd(), 'public', slideDir, file);
  let fd: number | undefined;
  try {
    fd = fs.openSync(full, 'r');
    const head = Buffer.alloc(24);
    fs.readSync(fd, head, 0, 24, 0);
    const isPng = head.readUInt32BE(0) === 0x89504e47 && head.toString('ascii', 12, 16) === 'IHDR';
    if (!isPng) return null;
    return { src: `${slideDir}/${file}`, width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
  } catch {
    return null;
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}

export function SlideImage({
  file,
  alt,
  className,
  sizes,
  priority,
}: {
  file: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const found = findSlide(file);
  if (!found) {
    return (
      <div className={`${c.slideEmpty} ${className ?? ''}`} role="img" aria-label={`${alt} (image coming soon)`}>
        <span>{file}</span>
      </div>
    );
  }
  return (
    <Image
      className={className}
      src={found.src}
      width={found.width}
      height={found.height}
      alt={alt}
      sizes={sizes}
      priority={priority}
    />
  );
}

// Your copy, or a clearly marked placeholder block until it's written.
export function CopyText({ copy, className }: { copy: Copy; className?: string }) {
  if (typeof copy === 'string') return <p className={className}>{copy}</p>;
  return (
    <div className={`${c.myCopy} ${className ?? ''}`}>
      <span className={c.myCopyTag}>To write</span>
      <span>[MY COPY: {copy.myCopy}]</span>
    </div>
  );
}

// One slide of the live deck. ?only keeps it on that slide and loads only that slide's embeds.
export function DeckSlide({ slide, className }: { slide: DeckRef; className?: string }) {
  return (
    <div className={`${c.live} ${className ?? ''}`}>
      <iframe
        src={`${deckHref}/index.html?only#${slide.n}`}
        title={`Made Together deck, slide ${slide.n}: ${slide.title}`}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; clipboard-write; web-share"
        allowFullScreen
      />
    </div>
  );
}
