import { defineConfig } from 'vite';

// Relative asset paths, so the built game works from any folder or sub-path
// (GitHub Pages serves it at https://<user>.github.io/<repo>/).
export default defineConfig({
    base: './',
});
