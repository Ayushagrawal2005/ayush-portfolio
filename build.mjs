import { mkdir, cp, writeFile } from 'node:fs/promises';
import { crc32, deflateSync } from 'node:zlib';
import { projects } from './data.mjs';
import { art } from './art.mjs';
import { home, page, listing, projectPage, notePage } from './components.mjs';

// A small reproducible monochrome texture tile. No runtime canvas or network calls.
function grain(size) {
  const int = (n) => {
    const b = Buffer.alloc(4);
    b.writeUInt32BE(n);
    return b;
  };
  const chunk = (name, data) => {
    const body = Buffer.concat([Buffer.from(name), data]);
    return Buffer.concat([int(data.length), body, int(crc32(body))]);
  };
  let seed = 103;
  const pixels = Buffer.alloc((size + 1) * size);
  for (let i = 0; i < pixels.length; i++) {
    seed = (seed * 16807) % 2147483647;
    if (i % (size + 1)) pixels[i] = seed % 256;
  }
  const header = Buffer.concat([int(size), int(size), Buffer.from([8, 0, 0, 0, 0])]);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(pixels)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

await mkdir('dist/assets', { recursive: true });
await cp('assets', 'dist/assets', { recursive: true });
for (const [name, data] of Object.entries(art)) await writeFile('dist/assets/' + name + '.svg', data);
await writeFile('dist/assets/grain.png', grain(192));
async function render(path, title, description, content) {
  const root = '../'.repeat(path.split('/').filter(Boolean).length) || './';
  const folder = 'dist/' + path;
  await mkdir(folder, { recursive: true });
  await writeFile(folder + 'index.html', page(root, title, description, content, path === ''));
}
await render(
  '',
  'Software Engineering & Machine Learning',
  'Ayush Agrawal, computer science student at IILM University. Explore my work in telemedicine, fraud detection, computer vision and certificate verification.',
  home(),
);
await render(
  'work/',
  'Projects',
  'AI and software projects by Ayush Agrawal, with technical case studies and repositories.',
  listing(false),
);
await render(
  'blog/',
  'Technical Notes',
  'Technical notes on machine learning, language processing, computer vision and deployment by Ayush Agrawal.',
  listing(true),
);
for (const p of projects) {
  await render('work/' + p.slug + '/', p.name, p.intro, projectPage(p));
  await render('blog/' + p.note.slug + '/', p.note.title, p.note.teaser, notePage(p));
}
console.log('Built ' + (3 + 2 * projects.length) + ' pages in dist/');
