import React from 'react';
import {TAU, useT} from '../lib';
import {along, cl, Cv, ez, fr, lerp, P2, row} from './N0401Kit';

/** Empat helai reben 2-nada; setiap helai = satu digit 2028, tetapi dalam kira undur kesemuanya bertindan membentuk satu digit gergasi 3, 2, 1; titik laluan diinterpolasi dengan gelombang. */
const N = 150, BG = ['3', '2', '1'].map((s) => along(row('R', s, 960, 210, 400, 640, 0)[0].d, N)), SM = row('R', '2028', 960, 330, 250, 400, 140).map((g) => along(g.d, N));
const PAL = [['#ff3d8b', '#c4145f'], ['#ff8a2a', '#d9600c'], ['#ff5a5f', '#c42a36'], ['#ffb52e', '#e08a0c']];
export const N0499RibbonReroute: React.FC = () => {
  const t = fr(useT() + 0.7), KS = [0, 0.16, 0.32, 0.48, 1];
  const shape = (s: number, k: number, i: number): P2 => s === 3 ? SM[k][i] : [BG[s][i][0] + (k - 1.5) * 15, BG[s][i][1] + (k - 1.5) * 10];
  return <Cv draw={(c) => {
    const g = c.createLinearGradient(0, 0, 1920, 1080); g.addColorStop(0, '#fff8f2'); g.addColorStop(0.6, '#ffeede'); g.addColorStop(1, '#fbd9c4'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); for (let i = 0; i < 260; i++) { c.fillStyle = 'rgba(200,120,90,.07)'; c.fillRect((i * 571) % 1920, (i * 337) % 1080, 26, 1.6); }
    let s = 3; for (let k = 0; k < 4; k++) if (t >= KS[k] && t < KS[k + 1]) s = k; const dur = s === 3 ? 0.14 : 0.085;
    for (let k = 0; k < 4; k++) { const st = KS[s + 1] - dur, pt: P2[] = [], wd: number[] = []; for (let i = 0; i < N; i++) { const f = i / N, u = ez(t, st + f * dur * 0.35, st + dur * 0.62 + f * dur * 0.35), m = Math.sin(Math.PI * u), a = shape(s, k, i), b = shape((s + 1) % 4, k, i), w = TAU * (f * 1.5 + 2 * t + k * 0.25); pt.push([lerp(a[0], b[0], u) + m * 130 * Math.sin(w) + 3 * Math.sin(TAU * (2 * t + f * 2)), lerp(a[1], b[1], u) + m * 110 * Math.cos(w * 1.0 + k) + 4 * Math.cos(TAU * (2 * t + f * 2 + k * 0.2))]); const z = s === 3 ? 1 - u : s === 2 ? u : 0; wd.push(lerp(34, 46, z) * (1 - 0.55 * m * (0.5 + 0.5 * Math.sin(TAU * (f * 5 + t * 4))))); }
      const edge = (i: number, d: number): P2 => { const a = pt[Math.max(0, i - 1)], b = pt[Math.min(N - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [pt[i][0] - ((b[1] - a[1]) / l) * d, pt[i][1] + ((b[0] - a[0]) / l) * d]; };
      for (const ps of [0, 1]) for (let i = 0; i < N - 1; i++) { const w0 = wd[i] / 2, w1 = wd[i + 1] / 2, q = [edge(i, w0), edge(i + 1, w1), edge(i + 1, -w1), edge(i, -w0)]; if (Math.hypot(pt[i + 1][0] - pt[i][0], pt[i + 1][1] - pt[i][1]) > 190) continue; if (!ps) { c.fillStyle = 'rgba(150,60,40,.13)'; c.beginPath(); q.forEach((p) => c.lineTo(p[0] + 12, p[1] + 17)); c.fill(); } else { const an = Math.atan2(pt[i + 1][1] - pt[i][1], pt[i + 1][0] - pt[i][0]), sh = 0.5 + 0.5 * Math.sin(an * 2 + 0.8), fl = Math.max(0, 1 - Math.abs(fr(i / N - t * 2 + k * 0.25) - 0.5) * 9); const hx = (h: string) => [1, 3, 5].map((z) => parseInt(h.slice(z, z + 2), 16)), A = hx(PAL[k][0]), B = hx(PAL[k][1]); c.fillStyle = `rgb(${A.map((v, z) => Math.round(Math.min(255, lerp(B[z], v, sh) + 90 * fl))).join(',')})`; c.strokeStyle = c.fillStyle; c.lineWidth = 1.2; c.beginPath(); q.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.fill(); c.stroke(); } }
      for (const e of [0, N - 1]) { const closed = (s === 3 && (k === 1 || k === 3)); c.globalAlpha = closed ? cl(Math.sin(Math.PI * ez(t, st, st + dur))) : 1; c.fillStyle = PAL[k][1]; c.beginPath(); c.arc(pt[e][0], pt[e][1], wd[e] / 2, 0, TAU); c.fill(); c.globalAlpha = 1; } }
    for (let i = 0; i < 22; i++) { const u = fr(i * 0.618 + t), x = 80 + i * 84; c.save(); c.translate(x + 40 * Math.sin(TAU * (u + i * 0.1)), -30 + 1140 * u); c.rotate(TAU * (u * 2 + i * 0.1)); c.scale(1, Math.cos(TAU * (3 * u + i * 0.2))); c.globalAlpha = 0.7 * Math.sin(Math.PI * u); c.fillStyle = PAL[i % 4][0]; c.fillRect(-12, -6, 24, 12); c.restore(); c.globalAlpha = 1; }
  }} />;
};
