import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve('dist');
const base = (process.env.PAGES_BASE || '').replace(/\/$/, '');
const pages = readdirSync(root, { recursive: true }).filter((file) => file.endsWith('.html'));
const modern = readFileSync(resolve(root, 'index.html'), 'utf8');
const attributes = (html, name) =>
  [...html.matchAll(new RegExp(`\\b${name}="([^"]*)"`, 'g'))].map((match) => match[1]);

test('all navigation links resolve on the homepage', () => {
  const ids = attributes(modern, 'id');
  assert.equal(ids.length, new Set(ids).size, 'Duplicate HTML ids');
  const content = JSON.parse(readFileSync('src/data/modern-home.json', 'utf8'));
  const navigation = [...content.navigation.primary, ...content.navigation.secondary];
  for (const { href } of navigation.filter((link) => link.href.startsWith('#'))) {
    assert.ok(ids.includes(href.slice(1)), `Missing original destination: ${href}`);
  }
  for (const href of attributes(modern, 'href').filter((href) => href.startsWith('#'))) {
    assert.ok(ids.includes(href.slice(1)), `Broken anchor: ${href}`);
  }
});

test('login links keep pointing to the existing production application', () => {
  for (const file of pages) {
    const html = readFileSync(resolve(root, file), 'utf8');
    const uiLinks = attributes(html, 'href').filter((href) => /\/ui(?:$|[/?#])/.test(href));
    assert.ok(uiLinks.length >= 1);
    assert.ok(uiLinks.every((href) => href === 'https://www.poctconnect.nl/ui'));
  }
  assert.ok(
    !existsSync(resolve(root, 'ui')),
    'The public project must not build a login application',
  );
});

test('the build contains only the modern design and no comparison link', () => {
  assert.ok(!existsSync(resolve(root, 'vergelijk')), 'The old comparison route must not be built');
  assert.doesNotMatch(modern, /href="[^"]*vergelijk/);
  assert.doesNotMatch(modern, /Bekijk het oorspronkelijke ontwerp/);
  assert.doesNotMatch(modern, /class="mdl-/);
  const styles = attributes(modern, 'href').filter((href) => href.endsWith('.css'));
  assert.ok(styles.length > 0);
  for (const css of styles) {
    assert.doesNotMatch(
      readFileSync(resolve(root, css.slice(base.length + 1)), 'utf8'),
      /\\.mdl-layout/,
    );
  }
});

test('all generated pages and styles resolve local links under the deployment path', () => {
  const files = readdirSync(root, { recursive: true });
  for (const file of files.filter((name) => /\.(html|css)$/.test(name))) {
    const source = readFileSync(resolve(root, file), 'utf8');
    const page = new URL(base + '/' + file, 'https://example.test');
    const resources = [...source.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)].map((match) => match[1]);
    if (file.endsWith('.html')) {
      resources.push(...attributes(source, 'src'), ...attributes(source, 'href'));
      for (const image of source.matchAll(/<img\b[^>]*>/g)) {
        assert.match(image[0], /\balt="[^"]+"/, file);
      }
    }
    for (const value of resources) {
      const url = new URL(value, page);
      if (url.origin !== page.origin) continue;
      const message = file + ' → ' + value;
      assert.ok(url.pathname.startsWith(base + '/'), message);
      const path = url.pathname.slice(base.length + 1);
      const target = resolve(root, path + (url.pathname.endsWith('/') ? 'index.html' : ''));
      assert.ok(existsSync(target), message);
      if (url.hash)
        assert.ok(
          attributes(readFileSync(target, 'utf8'), 'id').includes(url.hash.slice(1)),
          message,
        );
    }
  }
});

test('contact separates enquiries and support without forms or old postal details', () => {
  assert.doesNotMatch(modern, /<form\b|<input\b|<textarea\b/i);
  assert.doesNotMatch(modern, /Postbus\s+9|2360\s+AA\s+Warmond|Postadres/i);
  assert.match(modern, /href="mailto:info@nextdrive.nl"/);
  assert.match(modern, /href="mailto:servicedesk@nextdrive.nl"/);
  assert.match(modern, /href="tel:\+31850653742"/);
  assert.match(modern, /href="tel:\+31851301639"/);
  const general = modern.match(
    /<article\b[^>]*aria-labelledby="contact-algemeen-title"[\s\S]*?<\/article>/,
  )?.[0];
  const support = modern.match(
    /<article\b[^>]*aria-labelledby="contact-servicedesk-title"[\s\S]*?<\/article>/,
  )?.[0];
  assert.ok(general, 'General enquiries need a separate contact block');
  assert.ok(support, 'Support needs a separate contact block');
  assert.match(general, /Algemene vragen &amp; demo’s/);
  assert.match(general, /mailto:info@nextdrive.nl/);
  assert.match(support, /Voor bestaande klanten/);
  assert.match(support, /mailto:servicedesk@nextdrive.nl/);
  assert.equal((modern.match(/<h1\b/g) || []).length, 1);
});

test('bridge routes retain their handbook links, anchors and images', () => {
  const routes = {
    bridge: [],
    dragino: ['Bridge', 'lampjes', 'Storingen'],
    'cudy-ac1200': ['Bridge', 'Storingen', 'Wifi'],
    'cudy-wr3000': ['Bridge'],
  };

  assert.ok(attributes(modern, 'href').includes(base + '/bridge/'));
  for (const [route, sections] of Object.entries(routes)) {
    const html = readFileSync(resolve(root, route, 'index.html'), 'utf8');
    const links = attributes(html, 'href');
    const ids = attributes(html, 'id');
    const imageSources = [...html.matchAll(/<img\b[^>]*>/g)].flatMap(([image]) =>
      attributes(image, 'src'),
    );

    assert.equal((html.match(/<h1\b/g) || []).length, 1, route);
    assert.ok(links.includes(base + '/#ondersteuning'), route);
    for (const link of links.filter((href) => href.startsWith('#'))) {
      assert.ok(ids.includes(link.slice(1)), `${route}: missing anchor ${link}`);
    }
    assert.ok(
      imageSources.some((src) => src.startsWith(base + '/media/bridges/')),
      route,
    );
    if (route === 'bridge') {
      for (const model of Object.keys(routes).slice(1)) {
        assert.ok(links.includes(`${base}/${model}/`), `Missing link to ${model}`);
      }
    } else {
      assert.ok(links.includes(base + '/bridge/'), route);
      for (const id of sections) {
        assert.ok(links.includes(`#${id}`) && ids.includes(id), `${route}: missing section ${id}`);
      }
    }
  }
});
