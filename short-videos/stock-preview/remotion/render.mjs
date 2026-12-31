// node render.mjs <id> -> export-4k/<Tema>-<id>-4K60.mp4 (3840x2160, 60fps, 600 frame)
import {renderMedia, selectComposition} from '@remotion/renderer';
import {browser, nameOf, root, serve} from './common.mjs';

const id = process.argv[2];
const serveUrl = await serve([id]);
const composition = await selectComposition({serveUrl, id, logLevel: 'error', ...browser});
await renderMedia({
  serveUrl, composition, codec: 'h264', crf: 16, scale: 2, muted: true, imageFormat: 'jpeg', jpegQuality: 95, logLevel: 'error',
  pixelFormat: 'yuv420p', colorSpace: 'bt709', concurrency: +(process.env.CONC ?? 4), outputLocation: `${root}/export-4k/${nameOf(id)}-4K60.mp4`, ...browser,
});
process.exit(0);
