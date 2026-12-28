import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { person, projects } from './data.mjs';

const files = await readdir('dist', { recursive: true });
const pages = files.filter((path) => path.endsWith('.html'));
const root = resolve('dist');
const load = (path) => readFile(resolve(root, path), 'utf8');

test('Every project has a case study and a technical note', async () => {
  assert.equal(pages.length, 3 + 2 * projects.length);
  for (const p of projects) {
    const work = await load('work/' + p.slug + '/index.html');
    assert(work.includes(person.github + '/' + p.repo));
    assert(work.includes('blog/' + p.note.slug + '/'));
    const note = await load('blog/' + p.note.slug + '/index.html');
    assert(note.includes('work/' + p.slug + '/'));
  }
});
test('Internal links, fragment targets, scripts, images and styles resolve', async () => {
  const assets = new Set(files.map((f) => resolve(root, f)));
  for (const path of pages) {
    const html = await load(path);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
    assert(html.includes(person.email) && html.includes(person.resume), path);
    assert(!/\b(undefined|null|lorem ipsum)\b/i.test(html), path);
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(mailto:|https:\/\/|tel:)/.test(ref)) continue;
      const [href, fragment] = ref.split('#');
      let target = resolve(root, dirname(path), href);
      if (!href) target = resolve(root, path);
      else if (href.endsWith('/')) target = resolve(target, 'index.html');
      assert(assets.has(target), path + ' -> ' + ref);
      if (fragment) assert((await load(target)).includes('id="' + fragment + '"'), ref);
    }
  }
  const css = await load('assets/style.css');
  for (const [, name] of css.matchAll(/url\(([^)]+)\)/g)) {
    assert(assets.has(resolve(root, 'assets', name)), name);
  }
});
test('The download is a PDF', async () => {
  const bytes = await readFile(resolve(root, 'assets', person.resume));
  assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
});

test('Featured cards and study pages show the approved visuals', async () => {
  const home = await load('index.html');
  const work = await load('work/index.html');
  assert.equal(home.match(/class="project"/g)?.length, 4);
  assert.equal(work.match(/class="project"/g)?.length, projects.length);
  for (const p of projects.filter((project) => project.screenshot)) {
    const page = await load('work/' + p.slug + '/index.html');
    for (const html of [home, work, page]) assert(html.includes('assets/' + p.screenshot));
    if (p.live) assert(page.includes(p.live));
  }
  for (const html of [home, work, await load('work/bhaavai/index.html')]) {
    const panel = html.split('class="emotion-panel"')[1].split('class="emotion-caption"')[0];
    assert.equal(panel.match(/class="emotion-row"/g)?.length, 7);
    assert(!panel.includes('<img'));
  }
  assert(!home.includes('Does a message look suspicious?'));
  assert(home.includes('A prediction starts long before the API call.'));
});
