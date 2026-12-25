import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { brandConfig } from '../src/config/brand.js';

const outputPath = new URL('../dist/index.html', import.meta.url);
const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom'
});

const root = '<div id="root"></div>';

function escapeAttribute(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceTag(html, marker, replacement) {
  const start = html.indexOf(marker);
  if (start === -1) throw new Error('Could not find HTML element: ' + marker);
  const end = html.indexOf('>', start);
  if (end === -1) throw new Error('Malformed HTML element: ' + marker);
  return html.slice(0, start) + replacement + html.slice(end + 1);
}

function withMetadata(template, markup, metadata) {
  if (!template.includes(root)) {
    throw new Error('Could not find the #root element in dist/index.html');
  }

  let html = template.replace(root, '<div id="root">' + markup + '</div>');
  const titleStart = html.indexOf('<title>');
  const titleEnd = html.indexOf('</title>', titleStart);
  if (titleStart === -1 || titleEnd === -1) {
    throw new Error('Could not find the document title element');
  }

  html = html.slice(0, titleStart)
    + '<title>' + escapeAttribute(metadata.title) + '</title>'
    + html.slice(titleEnd + '</title>'.length);

  html = replaceTag(
    html,
    '<meta name="description"',
    '<meta name="description" content="' + escapeAttribute(metadata.description) + '">'
  );
  html = replaceTag(
    html,
    '<meta property="og:title"',
    '<meta property="og:title" content="' + escapeAttribute(metadata.title) + '">'
  );
  html = replaceTag(
    html,
    '<meta property="og:description"',
    '<meta property="og:description" content="' + escapeAttribute(metadata.description) + '">'
  );
  html = replaceTag(
    html,
    '<meta property="og:url"',
    '<meta property="og:url" content="' + escapeAttribute(metadata.url) + '">'
  );

  const canonicalTag = '<link rel="canonical" href="' + escapeAttribute(metadata.url) + '">';
  if (html.includes('<link rel="canonical"')) {
    html = replaceTag(html, '<link rel="canonical"', canonicalTag);
  } else {
    html = replaceTag(
      html,
      '<link rel="icon"',
      canonicalTag + '\n  <link rel="icon" type="image/svg+xml" href="/favicon.svg">'
    );
  }

  return html;
}

try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  const { knowledgeArticles } = await server.ssrLoadModule('/src/data/knowledgeData.js');
  const template = await readFile(outputPath, 'utf8');

  const homeMarkup = render('#/');
  const homeHtml = withMetadata(template, homeMarkup, {
    title: brandConfig.name + ' – ' + brandConfig.subtitle + ' | ' + brandConfig.founderName,
    description: 'Egyéni önismereti kísérés Budapesten és online. Döntések, visszatérő kapcsolati helyzetek és személyes minták közös átgondolása Darázs Áronnal.',
    url: brandConfig.siteUrl
  });
  await writeFile(outputPath, homeHtml);

  for (const article of knowledgeArticles) {
    const initialHash = '#/tudastar?cikk=' + encodeURIComponent(article.slug);
    const markup = render(initialHash);
    const title = article.title + ' – Tudástár | ' + brandConfig.name;
    const url = new URL('tudastar/' + article.slug + '/', brandConfig.siteUrl).href;
    const html = withMetadata(template, markup, {
      title,
      description: article.summary,
      url
    });

    const articleDirectory = new URL('../dist/tudastar/' + article.slug + '/', import.meta.url);
    await mkdir(articleDirectory, { recursive: true });
    await writeFile(new URL('index.html', articleDirectory), html);
  }
} finally {
  await server.close();
}
