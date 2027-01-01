import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {mod, lerp, mix, rgba, arr, F, pts, shuttleGeo, Cv, glow, vgrad, strokeP} from './bm';

export const P0424LaserShowOpening: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    c.fillStyle = vgrad(c, [[0, '#05020d'], [0.7, '#140629'], [1, '#05020d']]); c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'lighter';
    const cx = 960, cy = 430, sc = 4.6, rot = -1.15 + 0.12 * wave(t, 1), g = shuttleGeo(0.42, t * TAU), M = (p: number[]) => [cx + sc * (p[0] * Math.cos(rot) * 1 - p[1] * Math.sin(rot)), cy - sc * (p[0] * Math.sin(rot) * 1 + p[1] * Math.cos(rot)) + 0];
    const pr = [[200, 1100], [620, 1120], [1300, 1120], [1720, 1100]], cols = ['#3dff8a', '#b44dff', '#b44dff', '#3dff8a'];
    const neon = (d: string, col: string, w: number, a = 1) => { strokeP(c, d, rgba(col, 0.1 * a), w * 7); strokeP(c, d, rgba(col, 0.25 * a), w * 3); strokeP(c, d, rgba(mix(col, '#ffffff', 0.45), 0.95 * a), w); };
    for (let i = 0; i < 26; i++) for (const s of [-1, 1]) { const a = (i / 25 - 0.5) * 1.15 + 0.24 * wave(t, 1, s * 0.25), x0 = 960 + s * 900, L = 1700; const e = [x0 - s * Math.cos(a + 0.55) * L, 1090 - Math.sin(a + 0.55) * L]; strokeP(c, pts([[x0, 1090], e], false), rgba(s > 0 ? '#8a3dff' : '#20d873', 0.1 + 0.07 * wave(t, 3, i / 26)), 2.2); }
    const order = [...g.fe].sort((a, b) => a.i - b.i), K = order.length; const tips = order.map((f) => M(f.tip)), ro = order.map((f) => M([f.sh[0], f.sh[1]]));
    order.forEach((f, i) => { const on = 0.55 + 0.45 * wave(t, 2, i / K); neon(pts([ro[i], tips[i]], false), '#3dff8a', 2.4, on); const n = tips[(i + 1) % K], m = [(tips[i][0] + n[0]) / 2, (tips[i][1] + n[1]) / 2], o = M([-54, 0]); neon(`M${F(tips[i][0])} ${F(tips[i][1])}Q${F(m[0] + (m[0] - o[0]) * 0.22)} ${F(m[1] + (m[1] - o[1]) * 0.22)} ${F(n[0])} ${F(n[1])}`, '#7dffb0', 2.4, on); });
    const el = (a: number, r: number) => pts(arr(40, (i) => { const th = (i / 40) * TAU; return M([a * Math.cos(0.42) + r * Math.sin(th) * Math.sin(0.42), r * Math.cos(th)]); })); neon(el(-22, 18.5), '#b44dff', 2.4); neon(el(-13, 15.4), '#b44dff', 2.4); neon(el(0, 13), '#e04dff', 3);
    neon(pts(arr(24, (i) => { const th = -Math.PI / 2 + (i / 23) * Math.PI; return M([11 + 14 * Math.cos(th), 13 * Math.sin(th)]); }).concat([M([0, 13])]), false) + pts([M([0, -13]), M([11, -13])], false), '#e04dff', 3.4);
    pr.forEach((p, k) => { for (let j = 0; j < 3; j++) { const i = Math.floor(mod(t * 2 + k / 4 + j / 3) * K) % K, e = mod(mod(t * 2 + k / 4 + j / 3) * K), a = tips[i], b = tips[(i + 1) % K], q = [lerp(a[0], b[0], e), lerp(a[1], b[1], e)]; strokeP(c, pts([p, q], false), rgba(cols[k], 0.16), 9); strokeP(c, pts([p, q], false), rgba(cols[k], 0.75), 2); glow(c, q[0], q[1], 46, '#ffffff', 0.8); } glow(c, p[0], 1074, 130, cols[k], 0.9); });
    for (let i = 0; i < 7; i++) { const x = mod(i / 7 + t / 1) * 2700 - 400; glow(c, x, 1010 + 20 * wave(t, 1, i / 7), 430, i % 2 ? '#5a1fa8' : '#0f7a48', 0.3 * Math.sin(Math.PI * mod(i / 7 + t)), 0.34); }
    c.globalCompositeOperation = 'source-over'; c.fillStyle = '#030108'; for (const p of pr) { c.beginPath(); c.roundRect(p[0] - 44, 1052, 88, 40, 8); c.fill(); }
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
