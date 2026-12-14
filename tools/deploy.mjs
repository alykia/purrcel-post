/**
 * Publish the built game to GitHub Pages (the gh-pages branch of the "origin" remote).
 * Run: npm.cmd run deploy   (builds first, then pushes dist/ as a single commit)
 */
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const run = (cmd, cwd = '.') => execSync(cmd, { cwd, stdio: 'inherit' });
const remote = execSync('git remote get-url origin').toString().trim();

run('npm run build');
writeFileSync('dist/.nojekyll', ''); // serve files as they are
run('git init -q -b gh-pages', 'dist');
run('git add -A', 'dist');
run('git commit -q -m "Deploy Purrcel Post"', 'dist');
run(`git push -f -q ${remote} gh-pages`, 'dist');
console.log('\nPushed to gh-pages. GitHub Pages updates in a minute or two.');
