// node queue.mjs batch-02-agrofarm [bilangan=50]
// Render + upload setiap id dalam ../queue/<batch>.txt yang belum ada dalam R2. Boleh dimatikan dan dimulakan semula bila-bila masa.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {nameOf, root} from './common.mjs';

const [batch, target = '50'] = process.argv.slice(2);
const q = path.join(root, '../queue', batch + '.txt'), meta = path.join(root, '../meta', batch + '.json'), up = path.join(root, '../upload.py'), ff = path.join(root, 'failed.json');
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));
const fail = fs.existsSync(ff) ? JSON.parse(fs.readFileSync(ff)) : {};
const [t, n] = [batch.endsWith('ramadan') ? 'M' : 'F', +batch.slice(6, 8)];
for (;;) {
  const l = spawnSync('python3', ['-I', up, '--list'], {encoding: 'utf8', maxBuffer: 1e8});
  if (l.status) { log('senarai gagal', l.stderr.slice(-200)); await sleep(30); continue; }
  const have = new Set(JSON.parse(l.stdout).map((v) => v.name));
  const mine = [...have].filter((x) => new RegExp(`-${t}\\d{3}-`).test(x) && Math.ceil(+x.match(/-[FM](\d{3})-/)[1] / 50) === n).length;
  const ids = fs.existsSync(q) ? fs.readFileSync(q, 'utf8').split(/\s+/).filter(Boolean) : [];
  const id = ids.find((i) => !have.has(`${nameOf(i)}-4K60.mp4`) && (fail[i] ?? 0) < 2);
  if (!id) { if (mine >= +target) { log('SIAP', mine); break; } await sleep(20); continue; }
  const s = Date.now(), mp4 = path.join(root, 'export-4k', `${nameOf(id)}-4K60.mp4`);
  const r = spawnSync('node', ['render.mjs', id], {cwd: root, encoding: 'utf8', timeout: 20 * 60e3});
  const u = r.status === 0 ? spawnSync('python3', ['-I', up, mp4, '--meta', meta], {encoding: 'utf8'}) : r;
  if (u.status !== 0) { fail[id] = (fail[id] ?? 0) + 1; fs.writeFileSync(ff, JSON.stringify(fail)); log('GAGAL', id, (u.stderr || u.stdout || String(u.error)).slice(-600)); continue; }
  fs.rmSync(mp4, {force: true});
  log('OK', id, `${((Date.now() - s) / 60e3).toFixed(1)} min`, `${mine + 1}/${target}`);
}
