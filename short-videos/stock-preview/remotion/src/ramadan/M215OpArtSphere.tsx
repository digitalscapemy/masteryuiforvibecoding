import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W} from '../lib';
import {Ctx, Cv, P2, smooth, starPts} from './M201CompassConstruct';

/** Op art: papan dam berbintang dengan bonjolan kanta yang mengelilingi satah. */
const S = 96, RL = 430;
const draw = (g: Ctx, t: number) => {
  g.fillStyle = '#f7f4ee'; g.fillRect(0, 0, W, H);
  const lx = 720 + 300 * Math.cos(t * TAU - 0.6), ly = 540 + 170 * Math.sin(t * TAU - 0.6);
  const warp = ([x, y]: P2): P2 => { const dx = x - lx, dy = y - ly, d = Math.hypot(dx, dy); if (d >= RL || d < 1e-6) return [x, y]; const u = d / RL, k = (Math.sin(u * Math.PI * 0.5) * 0.72 + u * 0.28) / u; return [lx + dx * k, ly + dy * k]; };
  const path = (p: P2[], n: number) => { p.forEach((a, i) => { const b = p[(i + 1) % p.length]; for (let k = 0; k < n; k++) { const q = warp([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); i || k ? g.lineTo(...q) : g.moveTo(...q); } }); g.closePath(); };
  const list: [number, number][] = []; for (let j = -1; j < 13; j++) for (let i = -1; i < 21; i++) list.push([i, j]);
  for (const pass of [0, 1, 2]) {
    g.beginPath();
    for (const [i, j] of list) {
      const x = i * S + S / 2, y = j * S + S / 2 - 12, dk = (i + j) & 1, sz = 1 - smooth((x - 1080 + (y - 540) * 0.22) / 460); if (sz <= 0.01) continue;
      const h = (S / 2) * sz;
      if (pass === 0 && !dk) path([[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]], 5);
      if (pass === 1) { if (dk) path(starPts(8, 35 * sz, 22 * sz, (t * TAU) / 8, x, y), 2); }
      if (pass === 2 && !dk) path(starPts(8, 35 * sz, 22 * sz, (-t * TAU) / 8, x, y), 2);
    }
    g.fillStyle = pass === 2 ? '#f7f4ee' : '#101014'; g.fill();
  }
  // titik merah pada satu dalam empat
  g.beginPath(); for (const [i, j] of list) { if ((i & 1) || (j & 1)) continue; const x = i * S + S / 2, y = j * S + S / 2 - 12, sz = 1 - smooth((x - 1080 + (y - 540) * 0.22) / 460); if (sz > 0.01) path(starPts(4, 13 * sz, 9 * sz, 0, x, y), 2); } g.fillStyle = '#e4202c'; g.fill();
  // isipadu bonjolan
  const a = g.createRadialGradient(lx - 130, ly - 150, 20, lx, ly, RL); a.addColorStop(0, 'rgba(255,255,255,0.42)'); a.addColorStop(0.35, 'rgba(255,255,255,0)'); a.addColorStop(0.78, 'rgba(20,10,40,0.16)'); a.addColorStop(0.96, 'rgba(20,10,40,0.42)'); a.addColorStop(1, 'rgba(20,10,40,0)'); g.fillStyle = a; g.beginPath(); g.arc(lx, ly, RL, 0, TAU); g.fill();
};
export const M215OpArtSphere: React.FC = () => <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
