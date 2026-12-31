// node render.mjs still <id> [frame,frame...]  -> out/<id>-f<N>.png (komposisi 60fps, 600 frame)
// node render.mjs video <id>                   -> export-4k/Agrofarm-<id>-4K60.mp4
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [mode, id, frames = '0,300'] = process.argv.slice(2);
const linux = '/opt/pw-browsers/chromium';
const browser = fs.existsSync(linux) ? {browserExecutable: linux, chromeMode: 'chrome-for-testing'} : {};
const serveUrl = await bundle({entryPoint: path.resolve('src/index.tsx')});
const composition = await selectComposition({serveUrl, id: `${id}-60`, ...browser});
if (mode === 'still') {
  for (const f of frames.split(',')) {
    await renderStill({serveUrl, composition, frame: +f, output: `out/${id}-f${f}.png`, scale: +(process.env.SCALE ?? 1), ...browser});
  }
} else {
  let last = -1;
  await renderMedia({
    serveUrl, composition, codec: 'h264', crf: 16, scale: 2, muted: true, imageFormat: 'jpeg', jpegQuality: 95,
    pixelFormat: 'yuv420p', colorSpace: 'bt709', concurrency: +(process.env.CONC ?? 4),
    outputLocation: `export-4k/Agrofarm-${id}-4K60.mp4`, ...browser,
    onProgress: ({progress}) => { const p = Math.floor(progress * 20); if (p !== last) { last = p; console.log(`${p * 5}%`); } },
  });
}
process.exit(0);
