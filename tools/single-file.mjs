// Turns the production build (npm.cmd run build -> dist/) into ONE self-contained page:
// markup, CSS in a <style> and the whole bundle in one inline module <script>.
// Used to publish the prototype as a private claude.ai page that a phone can open anywhere.
//   node tools/single-file.mjs <output.html>
// (Adapted from the Stone Refinery's tool of the same name.)
import fs from 'fs';
import path from 'path';

const out = process.argv[2];
if (!out) {
    console.error('usage: node tools/single-file.mjs <output.html>');
    process.exit(1);
}
const html = fs.readFileSync('dist/index.html', 'utf8');
const css = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/g)].map((m) => fs.readFileSync(path.join('dist', m[1]), 'utf8'));
const js = [...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"[^>]*><\/script>/g)].map((m) => fs.readFileSync(path.join('dist', m[1]), 'utf8'));
if (css.length === 0 || js.length !== 1) throw new Error(`unexpected build output (css ${css.length}, js ${js.length})`);
const body = (html.match(/<body>([\s\S]*)<\/body>/) ?? [])[1];
if (!body) throw new Error('no <body> in dist/index.html');
const markup = body.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<link[^>]*>/g, '').trim();
// "</script" inside the bundle would end the inline script early.
const safeJs = js[0].replace(/<\/script/gi, '<\\/script');

const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>Purrcel Post</title>
<meta name="claude:search" content="Purrcel Post is a cute, level-based puzzle game prototype about a silly cat parcel service. Players drag machines such as slides, a paw launcher, a paint booth, a chonk machine and a copycat onto a grid, press play and watch cats get routed, recoloured, enlarged and duplicated into the right delivery boxes. Cozy workshop look with cartoon cats, cardboard boxes and soft colours; similar to contraption or machine-routing puzzle games.">
<meta name="theme-color" content="#ffe3c4">
<style>
/* The game has one warm look: keep it whatever the viewer's theme. */
:root { color-scheme: light; }
${css.join('\n')}
</style>
</head>
<body>
${markup}
<script type="module">
${safeJs}
</script>
</body>
</html>
`;
fs.writeFileSync(out, page);
console.log(`wrote ${out} (${(page.length / 1024).toFixed(1)} KB)`);
