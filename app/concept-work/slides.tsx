import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import { slideDir, slides, type Copy, type Slide } from '@/data/conceptWork';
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

// Every slide for the full deck: the ones listed in data, plus any extra slide-NN.png dropped in the folder.
export function allSlides(): Slide[] {
  const listed = new Map(slides.map((sl) => [sl.file, sl]));
  let found: string[] = [];
  try {
    found = fs.readdirSync(path.join(process.cwd(), 'public', slideDir)).filter((f) => /^slide-\d+\.png$/.test(f));
  } catch {
    // folder not there yet
  }
  for (const file of found) {
    if (!listed.has(file)) {
      const n = Number(file.match(/\d+/)![0]);
      listed.set(file, { file, alt: `Made Together deck, slide ${n}` });
    }
  }
  return [...listed.values()].sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
}

export function slideAlt(file: string): string {
  return allSlides().find((sl) => sl.file === file)?.alt ?? `Made Together deck, ${file}`;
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
