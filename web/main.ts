import { Game } from './game';

// Stop the page itself from scrolling / zooming while dragging machines on phones.
document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gesturestart', (e) => e.preventDefault());

const game = new Game();
// Dev builds only: handy for poking at the game from the browser console.
if (import.meta.env.DEV) (window as unknown as { game: Game }).game = game;
