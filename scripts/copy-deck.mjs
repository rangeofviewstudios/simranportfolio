// Copies the Made Together deck into public/ so the site serves it at /made-together.
// The deck's source stays in made-together-deck/ (it also runs on its own and as a Claude artifact),
// so its relative asset paths are rewritten to absolute ones for the copy.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const src = 'made-together-deck';
const out = 'public/made-together';

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(`${src}/assets`, `${out}/assets`, { recursive: true, filter: (p) => !p.endsWith('README.md') });

const html = readFileSync(`${src}/index.html`, 'utf8').replaceAll('src="assets/', 'src="/made-together/assets/');
writeFileSync(`${out}/index.html`, html);
console.log('Copied the deck to /made-together');
