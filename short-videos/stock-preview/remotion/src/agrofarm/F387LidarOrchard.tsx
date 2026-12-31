import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Awan titik LiDAR atas latar putih: dusun berputar 180 darjah (susunan simetri), pengimbas di tengah menyapu sinar laser, warna ikut ketinggian. */
type Q = [number, number, number, number, number]; // x, y, z, saiz, rawak
const RAMP = [[46, 58, 150], [22, 132, 204], [22, 184, 158], [120, 200, 60], [250, 190, 40], [240, 90, 60], [206, 40, 110]];
const col = (u: number) => { const q = Math.max(0, Math.min(5.999, u * 6)), i = Math.floor(q), f = q - i; return RAMP[i].map((a, k) => a + (RAMP[i + 1][k] - a) * f); };
const PTS: Q[] = (() => {
  const r = mulberry32(387), o: Q[] = [], add = (x: number, y: number, z: number, s: number) => { const q = r(); o.push([x, y, z, s, q], [-x, y, -z, s, q]); };
  const TREES = [[-560, -250], [-280, -250], [0, -250], [280, -250], [560, -250], [-560, 0], [-280, 0]];
  for (const [tx, tz] of TREES) {
    const Ht = 250 + r() * 90, R = 104 + r() * 26, lobes = Array.from({length: 6}, () => { const a = r() * TAU, d = R * (0.25 + r() * 0.4); return [Math.cos(a) * d, Ht * (0.56 + r() * 0.36), Math.sin(a) * d, R * (0.42 + r() * 0.26)]; });
    for (let i = 0; i < 150; i++) { const a = r() * TAU, y = r() * Ht * 0.5; add(tx + Math.cos(a) * (13 - y * 0.03), y, tz + Math.sin(a) * (13 - y * 0.03), 3.6); }
    for (let i = 0; i < 1350; i++) { const l = lobes[Math.floor(r() * 6)], u = Math.acos(1 - 2 * r()), v = r() * TAU, k = l[3] * (0.82 + r() * 0.2); add(tx + l[0] + Math.sin(u) * Math.cos(v) * k, l[1] + Math.cos(u) * k * 0.82, tz + l[2] + Math.sin(u) * Math.sin(v) * k, 3 + r() * 2); }
    for (let i = 0; i < 12; i++) { const l = lobes[Math.floor(r() * 6)], u = Math.acos(1 - 2 * r()), v = r() * TAU, k = l[3]; add(tx + l[0] + Math.sin(u) * Math.cos(v) * k, l[1] + Math.cos(u) * k * 0.82, tz + l[2] + Math.sin(u) * Math.sin(v) * k, 6.4); }
  }
  // lantai: gelang imbasan sepusat seperti pengimbas sebenar
  for (let k = 0; k < 17; k++) { const R = 70 + k * 27 + k * k * 1.7, n = Math.round(R * 0.36); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI + r() * 0.01, y = 5 * Math.sin(Math.cos(a) * R / 90) * Math.sin(Math.sin(a) * R / 90); add(Math.cos(a) * R, y, Math.sin(a) * R, 2.8); } }
  return o;
})();

export const F387LidarOrchard: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!; c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round';
    const bg = c.createRadialGradient(W / 2, 560, 60, W / 2, 560, 1150); bg.addColorStop(0, '#ffffff'); bg.addColorStop(0.6, '#f3f6fb'); bg.addColorStop(1, '#d6dfec'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const rot = t * Math.PI, tilt = 0.4, ct = Math.cos(tilt), st = Math.sin(tilt), cr = Math.cos(rot), sr = Math.sin(rot);
    const pr = (x: number, y: number, z: number): [number, number, number, number] => { const X = x * cr + z * sr, Z = -x * sr + z * cr, Y = y * ct + Z * st, D = Z * ct - y * st, k = 1700 / (1700 + D); return [W / 2 + X * k * 1.14, 740 - Y * k * 1.14, D, k]; };
    const sweep = t * Math.PI * 3; // sudut laser dalam ruang dusun (1.5 pusingan dalam dusun = satu pusingan pada skrin)
    // sinar laser: satah menegak nipis dari pengimbas
    const all = PTS.map((q) => [...pr(q[0], q[1], q[2]), q] as const).sort((a, b) => b[2] - a[2]);
    const lx = Math.cos(sweep), lz = Math.sin(sweep), far = pr(lx * 860, 0, lz * 860), farT = pr(lx * 860, 420, lz * 860), o0 = pr(0, 150, 0);
    let drawn = false; const beam = () => { drawn = true; const g = c.createLinearGradient(o0[0], o0[1], (far[0] + farT[0]) / 2, (far[1] + farT[1]) / 2); g.addColorStop(0, 'rgba(255,40,80,0.4)'); g.addColorStop(1, 'rgba(255,40,80,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(o0[0], o0[1]); c.lineTo(far[0], far[1]); c.lineTo(farT[0], farT[1]); c.fill();
      // tripod
      for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU - rot * 0 + 0.5, f = pr(Math.cos(a - 0) * 46, 0, Math.sin(a) * 46), h = pr(0, 112, 0); void f; const X = W / 2 + Math.cos(a) * 52, Y = 740 + Math.sin(a) * 20; c.strokeStyle = '#2b3447'; c.lineWidth = 8; c.beginPath(); c.moveTo(h[0], h[1]); c.lineTo(X, Y); c.stroke(); } const h = pr(0, 126, 0); c.fillStyle = '#2b3447'; c.beginPath(); c.roundRect(h[0] - 30, h[1] - 46, 60, 62, 12); c.fill(); c.fillStyle = '#ffb02e'; c.fillRect(h[0] - 30, h[1] - 8, 60, 9); c.fillStyle = '#ff2850'; c.beginPath(); c.arc(h[0] + Math.cos(sweep - rot * 1) * 14, h[1] - 26, 8, 0, TAU); c.fill(); };
    for (const [x, y, d, k, q] of all) {
      if (!drawn && d < 0) beam();
      const a = Math.atan2(q[2], q[0]); let df = (sweep - a) % TAU; if (df < 0) df += TAU; const near = Math.exp(-df * 2.2), R = Math.hypot(q[0], q[2]);
      const u = q[1] / 400, C = col(q[3] > 6 ? 0.99 : u), fog = Math.min(0.72, Math.max(0, (d + 500) / 2200)), hit = near * (R > 60 ? 1 : 0), s = q[3] * k * (0.86 + hit * 0.75);
      const m = (v: number, i: number) => Math.round((v + ([255, 60, 96][i] - v) * Math.max(0, hit - 0.55) * 1.2) * (1 - fog) + 238 * fog);
      c.fillStyle = `rgb(${m(C[0], 0)},${m(C[1], 1)},${m(C[2], 2)})`; if (q[3] > 6) { c.beginPath(); c.arc(x, y, s * 0.8, 0, TAU); c.fill(); } else c.fillRect(x - s / 2, y - s / 2, s, s);
    }
    c.strokeStyle = 'rgba(43,52,71,0.16)'; c.lineWidth = 3; for (let i = 0; i < 2; i++) { const u = (t * 3 + i / 2) % 1; c.globalAlpha = Math.sin(Math.PI * u); c.beginPath(); c.ellipse(W / 2, 740, 80 + u * 720, (80 + u * 720) * st, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1; void wave;
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
