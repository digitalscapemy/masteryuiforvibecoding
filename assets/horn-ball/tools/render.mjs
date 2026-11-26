// Render the cute 15 s loop (loop.html) to a square MP4, frame by frame (frame-exact, seamless).
//
//   cd assets/horn-ball
//   npm install                      (first time only: puppeteer-core)
//   node tools/render.mjs            -> export/horn-ball-loop-1080-60fps.mp4
//
// Options: --size 1080  --fps 60  --ss 2 (render 2x bigger, then scale down = smoother edges)
//          --bg 000000 (background hex, default white; black -> ...-black.mp4)
//          --seconds 15 (shorter test)  --out export/name.mp4
// Uses the installed Microsoft Edge (headless) + ffmpeg. three.js loads from the CDN (needs internet).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const SIZE = +arg('size', 1080), FPS = +arg('fps', 60), SS = +arg('ss', 2), SECONDS = +arg('seconds', 15);
const BG = String(arg('bg', '')).replace(/^#/, '').toLowerCase();
const BG_TAG = !BG || BG === 'ffffff' || BG === 'white' ? '' : (BG === '000000' ? '-black' : '-' + BG);
const OUT = path.resolve(ROOT, arg('out', `export/horn-ball-loop-${SIZE}-${FPS}fps${BG_TAG}.mp4`));
const EDGE = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].find(p => fs.existsSync(p));
if (!EDGE) throw new Error('Microsoft Edge not found');

// tiny static server for this folder
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/loop.html?render=1&size=${SIZE}&ss=${SS}${BG ? '&bg=' + BG : ''}`;

const browser = await puppeteer.launch({
  executablePath: EDGE, headless: true,
  args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11', '--hide-scrollbars'],
  defaultViewport: { width: SIZE * SS, height: SIZE * SS, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
page.on('pageerror', e => console.error('page error:', e.message));
await page.goto(url, { waitUntil: 'networkidle0', timeout: 120000 });
await page.waitForFunction('window.__ready === true', { timeout: 120000 });

fs.mkdirSync(path.dirname(OUT), { recursive: true });
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
  '-vf', `scale=${SIZE}:${SIZE}:flags=lanczos`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '16',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], { stdio: ['pipe', 'inherit', 'inherit'] });
const done = new Promise((ok, bad) => ff.on('close', c => (c === 0 ? ok() : bad(new Error('ffmpeg exit ' + c)))));

const N = Math.round(SECONDS * FPS);                 // frames 0..N-1: frame N would be frame 0 again
const t0 = Date.now();
for (let i = 0; i < N; i++) {
  const b64 = await page.evaluate(t => {
    window.renderFrame(t);
    return document.querySelector('canvas').toDataURL('image/png').slice(22);
  }, i / FPS);
  if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  if (i % FPS === 0 || i === N - 1) {
    const s = (Date.now() - t0) / 1000;
    process.stdout.write(`\rframe ${i + 1}/${N}  ${s.toFixed(0)} s elapsed, ~${((s / (i + 1)) * (N - i - 1)).toFixed(0)} s left   `);
  }
}
ff.stdin.end();
await done;
await browser.close();
server.close();
console.log(`\nwrote ${path.relative(ROOT, OUT)}`);
