import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const outputPath = new URL('../dist/index.html', import.meta.url);
const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom'
});

try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  const template = await readFile(outputPath, 'utf8');
  const markup = render();
  const root = '<div id="root"></div>';

  if (!template.includes(root)) {
    throw new Error('Could not find the #root element in dist/index.html');
  }

  await writeFile(outputPath, template.replace(root, '<div id="root">' + markup + '</div>'));
} finally {
  await server.close();
}
