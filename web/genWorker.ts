/**
 * Background generator for endless levels: the shortcut search can take a moment, so it runs
 * here, off the main thread, while the player is busy with the current level. Same seed and
 * plan as the main thread would use (GEN_Endless), so the result is identical either way.
 */
import { endlessLevel } from '../scripts/GEN_Endless';

self.onmessage = (e: MessageEvent<number>) => {
    const n = e.data;
    const { level } = endlessLevel(n);
    (self as unknown as Worker).postMessage({ n, level });
};
