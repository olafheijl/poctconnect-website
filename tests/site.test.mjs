import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve('dist');
const modern = readFileSync(resolve(root, 'index.html'), 'utf8');
const original = readFileSync(resolve(root, 'vergelijk/origineel/index.html'), 'utf8');
const attributes = (html, name) =>
  [...html.matchAll(new RegExp(`\\b${name}="([^"]*)"`, 'g'))].map((match) => match[1]);

test('all original section links resolve on the redesigned homepage', () => {
  const ids = attributes(modern, 'id');
  assert.equal(ids.length, new Set(ids).size, 'Duplicate HTML ids');
  const navigation = JSON.parse(readFileSync('src/data/navigation.json', 'utf8'));
  for (const { href } of navigation.filter((link) => link.href.startsWith('#'))) {
    assert.ok(ids.includes(href.slice(1)), `Missing original destination: ${href}`);
  }
  for (const href of attributes(modern, 'href').filter((href) => href.startsWith('#'))) {
    assert.ok(ids.includes(href.slice(1)), `Broken anchor: ${href}`);
  }
});

test('login links keep pointing to the existing production application', () => {
  for (const html of [modern, original]) {
    const uiLinks = attributes(html, 'href').filter((href) => /\/ui(?:$|[/?#])/.test(href));
    assert.ok(uiLinks.length >= 1);
    assert.ok(uiLinks.every((href) => href === 'https://www.poctconnect.nl/ui'));
  }
  assert.ok(
    !existsSync(resolve(root, 'ui')),
    'The public project must not build a login application',
  );
});

test('both designs build independently and comparison does not load legacy CSS on the modern page', () => {
  assert.match(modern, /href="\/vergelijk\/origineel\/"/);
  assert.match(original, /class="mdl-layout/);
  assert.doesNotMatch(modern, /class="mdl-/);
  const modernStyles = attributes(modern, 'href').filter((href) => href.endsWith('.css'));
  assert.ok(modernStyles.length > 0);
  for (const css of modernStyles) {
    assert.doesNotMatch(readFileSync(resolve(root, css.slice(1)), 'utf8'), /\.mdl-layout/);
  }
});

test('local assets exist and images have an alt attribute', () => {
  for (const html of [modern, original]) {
    for (const src of attributes(html, 'src').filter((src) => src.startsWith('/'))) {
      assert.ok(existsSync(resolve(root, src.slice(1))), `Missing asset ${src}`);
    }
  }
  for (const image of modern.matchAll(/<img\b[^>]*>/g)) {
    assert.match(image[0], /\balt="[^"]+"/, 'Meaningful images need alt text');
  }
});

test('prototype cannot submit contact messages and keeps accessible email and telephone alternatives', () => {
  const form = modern.match(/<form\b[^>]*>[\s\S]*?<\/form>/)?.[0];
  assert.ok(form);
  assert.match(form, /<button\b[^>]*type="submit"[^>]*disabled/);
  assert.doesNotMatch(form, /action="https?:/);
  assert.match(modern, /href="mailto:info@nextdrive.nl"/);
  assert.match(modern, /href="mailto:servicedesk@nextdrive.nl"/);
  assert.match(modern, /href="tel:\+31850653742"/);
  assert.equal((modern.match(/<h1\b/g) || []).length, 1);
});
