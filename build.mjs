// npm run build  -> production site in dist/
// npm run dev    -> local server with rebuild on save (refresh the browser to see changes)
import * as esbuild from 'esbuild';
import { cp, mkdir, readFile, rm, writeFile, watch } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const dev = process.argv.includes('--dev');

// Files dropped into public/ are picked up automatically.
const found = (...names) => JSON.stringify(names.find((n) => existsSync(`public/${n}`)) || '');
const settings = () => ({
  bundle: true,
  jsx: 'automatic',
  define: {
    'process.env.NODE_ENV': JSON.stringify(dev ? 'development' : 'production'),
    'process.env.RESUME': found('resume.pdf'),
    'process.env.PHOTO': found('profile.jpg', 'profile.jpeg', 'profile.png', 'profile.webp'),
  },
  logLevel: 'warning',
});

async function build() {
  await rm('dist', { recursive: true, force: true });
  await mkdir('dist/assets', { recursive: true });
  await cp('public', 'dist', { recursive: true });

  await esbuild.build({ ...settings(), entryPoints: ['src/main.jsx'], outfile: 'dist/assets/main.js', minify: !dev, format: 'iife' });
  await esbuild.build({ ...settings(), entryPoints: ['src/styles/index.css'], outfile: 'dist/assets/main.css', minify: !dev });

  // Pre-render to static HTML so the content is readable by search engines and shows immediately.
  const server = path.resolve('.cache/prerender.mjs');
  await esbuild.build({
    ...settings(), entryPoints: ['src/prerender.jsx'], outfile: server, platform: 'node', format: 'esm',
    banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
  });
  const { html } = await import(`${pathToFileURL(server).href}?t=${Date.now()}`);
  const template = await readFile('index.html', 'utf8');
  await writeFile('dist/index.html', template.replace('<!--app-->', () => html));
  console.log('Built dist/');
}

await build();

if (dev) {
  const ctx = await esbuild.context({});
  const { port } = await ctx.serve({ servedir: 'dist', port: 5173 });
  console.log(`Open http://localhost:${port}`);
  let timer;
  const rebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((e) => console.error(e.message)), 150);
  };
  const follow = async (target) => { for await (const _ of watch(target, { recursive: true })) rebuild(); };
  follow('src'); follow('public'); follow('index.html');
}
