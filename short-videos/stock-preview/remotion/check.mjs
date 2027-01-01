// node check.mjs <id> [id...]  -> out/<id>.jpg (frame 0 atas, frame 300 bawah) + out/sheet.jpg, semak seam, gerakan, kelajuan, kesamaan.
import {renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {BASE, browser, compOf, root, serve, THEME} from './common.mjs';

const ids = process.argv.slice(2), out = path.join(root, 'out');
fs.mkdirSync(out, {recursive: true});
const raw = (f) => execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-vf', 'scale=480:270:flags=area,format=rgb24', '-f', 'rawvideo', '-'], {maxBuffer: 1e7});
const diff = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length; };
const thumb = (f) => execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-vf', 'scale=12:8:flags=area,format=rgb24', '-f', 'rawvideo', '-']);
const known = spawnSync('python3', ['-I', path.join(root, '../upload.py'), '--list', BASE[ids[0][0]] ? `${BASE[ids[0][0]] + 1}-${BASE[ids[0][0]] + (/^[PCXNZGU]/.test(ids[0]) ? 10 : 5)}` : '1-10'], {encoding: 'utf8', maxBuffer: 1e8});
const lib = known.status === 0 ? JSON.parse(known.stdout).filter((v) => v.th) : (console.log('AMARAN: senarai R2 tak dapat dibaca:', known.stderr.slice(-200)), []);
const serveUrl = await serve(ids), th = {};
for (const id of ids) {
  const msg = [];
  try {
    const composition = await selectComposition({serveUrl, id, logLevel: 'error', ...browser}), px = {};
    let ms = 0;
    for (const f of [0, 1, 300, 599]) {
      const o = path.join(out, `${id}-${f}.png`), t = Date.now();
      await renderStill({serveUrl, composition, frame: f, output: o, logLevel: 'error', ...browser});
      ms = Date.now() - t; px[f] = raw(o);
    }
    const step = diff(px[0], px[1]), seam = diff(px[599], px[0]), move = diff(px[0], px[300]);
    if (seam > step * 1.6 + 0.05) msg.push(`SEAM PUTUS (${seam.toFixed(3)} lawan ${step.toFixed(3)})`);
    if (step < 0.01 && move < 0.15) msg.push('HAMPIR TIADA GERAKAN');
    const big = Date.now();
    await renderStill({serveUrl, composition, frame: 150, scale: 2, output: path.join(out, `${id}-4k.png`), logLevel: 'error', ...browser});
    const m4 = Date.now() - big; fs.rmSync(path.join(out, `${id}-4k.png`), {force: true});
    if (m4 > 3500) msg.push(`BERAT: ${m4}ms satu frame 4K, akan gagal/lambat bila dirender`);
    const code = fs.readFileSync(path.join(root, 'src', THEME[id[0]][0], compOf(id) + '.tsx'), 'utf8');
    for (const [re, w] of [[/mixBlendMode|mix-blend-mode/, 'mix-blend-mode'], [/perspective\(|perspective:|translateZ|preserve-3d|rotateX\(|rotateY\(/, 'CSS 3D']]) if (re.test(code)) msg.push(`ELAK ${w} (lambat/frame rosak pada 4K)`);
    if (ms > 4500) msg.push(`LAMBAT ${ms}ms satu frame, kurangkan filter/objek`);
    const a = th[id] = thumb(path.join(out, `${id}-0.png`));
    for (const v of [...lib.map((v) => [v.name, Buffer.from(v.th, 'hex')]), ...ids.filter((x) => x !== id && th[x]).map((x) => [x, th[x]])])
      if (!v[0].includes(id) && diff(a, v[1]) < 9) msg.push(`MUNGKIN SERUPA dengan ${v[0]} (${diff(a, v[1]).toFixed(1)}), lihat dan bandingkan`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(out, `${id}-0.png`), '-i', path.join(out, `${id}-300.png`), '-filter_complex', '[0]scale=1200:-1[a];[1]scale=1200:-1[b];[a][b]vstack', '-update', '1', path.join(out, `${id}.jpg`)]);
    console.log(id, msg.length ? msg.join(' | ') : 'OK', `seam ${seam.toFixed(3)} step ${step.toFixed(3)} ${ms}ms`);
  } catch (e) { console.log(id, 'RALAT', String(e.message).slice(0, 500)); }
  for (const f of [1, 599]) fs.rmSync(path.join(out, `${id}-${f}.png`), {force: true});
}
const ok = ids.filter((i) => th[i]);
if (ok.length > 1) {
  const c = Math.min(3, ok.length), pad = ok.length % c ? Array(c - (ok.length % c)).fill(ok[0]) : [], all = [...ok, ...pad];
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...all.flatMap((i) => ['-i', path.join(out, `${i}-0.png`)]), '-filter_complex',
    all.map((_, i) => `[${i}]scale=720:405[s${i}]`).join(';') + ';' + all.map((_, i) => `[s${i}]`).join('') + `xstack=inputs=${all.length}:layout=${all.map((_, i) => `${(i % c) * 720}_${Math.floor(i / c) * 405}`).join('|')}`, '-frames:v', '1', '-update', '1', path.join(out, 'sheet.jpg')]);
  console.log('sheet:', path.join(out, 'sheet.jpg'), 'susunan:', ok.join(', '));
}
process.exit(0);
