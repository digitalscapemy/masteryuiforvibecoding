// node queue.mjs <unit> [bilangan=50]   unit: medical-01 ... cyber-10 (50 id setiap unit) atau batch-02-agrofarm (lama)
// Render + upload setiap id dalam ../queue/<batch>.txt yang belum ada dalam R2. Boleh dimatikan dan dimulakan semula bila-bila masa.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {BASE, nameOf, root, THEME} from './common.mjs';

const [batch, target = '50'] = process.argv.slice(2);
const q = path.join(root, '../queue', batch + '.txt'), meta = path.join(root, '../meta', batch + '.json'), up = path.join(root, '../upload.py'), ff = path.join(root, 'failed.json');
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));
const fail = fs.existsSync(ff) ? JSON.parse(fs.readFileSync(ff)) : {};
const [t, n] = /^batch-/.test(batch) ? [batch.endsWith('ramadan') ? 'M' : 'F', +batch.slice(6, 8)] : [Object.keys(THEME).find((k) => THEME[k][0] === batch.slice(0, -3)), +batch.slice(-2)];
const range = String(BASE[t] ? BASE[t] + Math.ceil(n / 2) : n); // batch R2 untuk unit ini
/** Buang sisa render > 40 minit (tanpa ini disk penuh selepas ~100 video). */
const kemas = () => { for (const [d, re] of [[os.tmpdir(), /^(react-motion-render|remotion-)/]]) { try { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (re.test(f) && Date.now() - fs.statSync(p).mtimeMs > 40 * 60e3) fs.rmSync(p, {recursive: true, force: true}); } } catch { /* tiada folder / sedang dipadam */ } } };
const df = path.join(root, 'done.json'), ada = path.join(root, '../queue/ADA.txt');
const own = fs.existsSync(df) ? JSON.parse(fs.readFileSync(df)) : [];
const have = new Set([...own, ...(fs.existsSync(ada) ? fs.readFileSync(ada, 'utf8').split(/\s+/).filter(Boolean) : [])].map((i) => `${nameOf(i)}-4K60.mp4`));
let nextList = 0;
for (;;) {
  // Senarai R2 hanya pengesahan. Gagal = guna rekod sendiri (ADA.txt + done.json) dan cuba lagi 15 minit kemudian.
  if (Date.now() > nextList) {
    const l = spawnSync('python3', ['-I', up, '--list', range], {encoding: 'utf8', maxBuffer: 1e8});
    if (l.status) { log('senarai gagal, guna rekod sendiri', l.stderr.slice(-120)); nextList = Date.now() + 15 * 60e3; }
    else JSON.parse(l.stdout).forEach((v) => have.add(v.name));
  }
  kemas();
  const mine = [...have].filter((x) => new RegExp(`-${t}\\d+-`).test(x) && Math.ceil(+x.match(/-[A-Z](\d+)-/)[1] / 50) === n).length;
  const ids = fs.existsSync(q) ? fs.readFileSync(q, 'utf8').split(/\s+/).filter(Boolean) : [];
  if (process.env.ORDER === 'rev') ids.reverse(); // VM pembantu: mula dari hujung senarai
  const id = ids.find((i) => !have.has(`${nameOf(i)}-4K60.mp4`) && (fail[i] ?? 0) < 3);
  if (!id) { if (mine >= +target) { log('SIAP', mine); break; } await sleep(20); continue; }
  const s = Date.now(), mp4 = path.join(root, 'export-4k', `${nameOf(id)}-4K60.mp4`);
  const r = spawnSync('node', ['render.mjs', id], {cwd: root, encoding: 'utf8', timeout: 25 * 60e3, env: {...process.env, ...(fail[id] ? {CONC: '1'} : {})}}) // cubaan semula: CONC=1;
  const u = r.status === 0 ? spawnSync('python3', ['-I', up, mp4, '--meta', meta], {encoding: 'utf8'}) : r;
  if (u.status !== 0) { fail[id] = (fail[id] ?? 0) + 1; fs.writeFileSync(ff, JSON.stringify(fail)); log('GAGAL', id, (u.stderr || u.stdout || String(u.error)).slice(-600)); continue; }
  fs.rmSync(mp4, {force: true}); kemas();
  have.add(path.basename(mp4)); own.push(id); fs.writeFileSync(df, JSON.stringify(own));
  log('OK', id, `${((Date.now() - s) / 60e3).toFixed(1)} min`, `${mine + 1}/${target}`);
}
