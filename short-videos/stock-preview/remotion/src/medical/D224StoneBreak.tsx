import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Batu karang ambar berputar 3D; gelombang kejutan tiba, kristal berpecah jadi serpihan, kemudian bercantum semula. */
type V = [number, number, number];
const r = mulberry32(66);
const GOLD = Math.PI * (3 - Math.sqrt(5));
// setiap serpihan = kristal berduri (bipiramid) dari titik Fibonacci
const SH = Array.from({length: 58}, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / 58, q = Math.sqrt(1 - y * y), a = GOLD * i, n: V = [Math.cos(a) * q, y, Math.sin(a) * q];
  return {n, l: 215 + r() * 105, w: 54 + r() * 34, m: 5 + Math.floor(r() * 2), d: 260 + r() * 460, s: [(r() - 0.5) * 7, (r() - 0.5) * 7], h: r(), del: r() * 0.05};
});
const DUST = Array.from({length: 130}, () => ({a: r() * TAU, b: (r() - 0.5) * 2, d: 200 + r() * 700, s: 1.5 + r() * 5, p: r()}));
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nor = (a: V): V => {const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l];};
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const LIGHT = nor([-0.5, -0.75, -0.55]);

export const D224StoneBreak: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0);
    const bg = g.createRadialGradient(1230, 520, 80, 1230, 520, 1250); bg.addColorStop(0, '#8a4fa8'); bg.addColorStop(0.45, '#4a2673'); bg.addColorStop(1, '#1d0d3a'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const c = (t + 0.78) % 1, CX = 1230, CY = 540;
    // gelombang kejutan dari kiri
    for (let i = 0; i < 5; i++) {
      const u = (c - 0.1 - i * 0.03) / 0.26; if (u < 0 || u > 1) continue;
      const x = 160 + u * 880, R = 300 - u * 190; g.strokeStyle = `rgba(160,235,255,${0.8 * Math.sin(u * Math.PI)})`; g.lineWidth = 9 - i; g.beginPath(); g.ellipse(x, CY, 60 + R * 0.25, R, 0, -Math.PI / 2, Math.PI / 2); g.stroke();
    }
    const ex = (1 - (1 - sm(0.33, 0.52, c)) ** 2) * (1 - sm(0.66, 0.93, c)), hit = Math.exp(-(((c - 0.35) / 0.03) ** 2));
    if (hit > 0.01) {const f = g.createRadialGradient(CX - 150, CY, 0, CX - 150, CY, 620); f.addColorStop(0, `rgba(220,250,255,${0.9 * hit})`); f.addColorStop(1, 'rgba(220,250,255,0)'); g.fillStyle = f; g.fillRect(0, 0, W, H);}
    const ay = t * TAU, ax = 0.35 + 0.12 * Math.sin(TAU * t);
    const rot = (p: V): V => {const x = p[0] * Math.cos(ay) + p[2] * Math.sin(ay), z = -p[0] * Math.sin(ay) + p[2] * Math.cos(ay); return [x, p[1] * Math.cos(ax) - z * Math.sin(ax), p[1] * Math.sin(ax) + z * Math.cos(ax)];};
    const F: {z: number; p: [number, number][]; c: string}[] = [];
    const jit = hit * 9 * Math.sin(t * 900);
    for (const s of SH) {
      const e = ex, u: V = nor(cross(s.n, Math.abs(s.n[1]) > 0.8 ? [1, 0, 0] : [0, 1, 0])), v = cross(s.n, u), sp = e * s.s[0], tl = e * s.s[1];
      const loc = (a: number, b: number, h: number): V => {
        // putar serpihan pada pusatnya semasa terbang
        const h2 = h - s.l * 0.55; const b2 = b * Math.cos(tl) - h2 * Math.sin(tl), h3 = b * Math.sin(tl) + h2 * Math.cos(tl); const a2 = a * Math.cos(sp) - b2 * Math.sin(sp), b3 = a * Math.sin(sp) + b2 * Math.cos(sp); const q = h3 + s.l * 0.55 + e * s.d;
        return [s.n[0] * q + u[0] * a2 + v[0] * b3, s.n[1] * q + u[1] * a2 + v[1] * b3 + e * e * 30, s.n[2] * q + u[2] * a2 + v[2] * b3];
      };
      const mid = Array.from({length: s.m}, (_, i) => {const a = (i / s.m) * TAU; return loc(Math.cos(a) * s.w, Math.sin(a) * s.w, s.l * 0.66);}), tip = loc(0, 0, s.l), bot = loc(0, 0, 10);
      for (let i = 0; i < s.m; i++) for (const q of [tip, bot]) {
        const tr = [q, mid[i], mid[(i + 1) % s.m]].map(rot) as V[];
        let n = nor(cross([tr[1][0] - tr[0][0], tr[1][1] - tr[0][1], tr[1][2] - tr[0][2]], [tr[2][0] - tr[0][0], tr[2][1] - tr[0][1], tr[2][2] - tr[0][2]]));
        const ce: V = [(tr[0][0] + tr[1][0] + tr[2][0]) / 3, (tr[0][1] + tr[1][1] + tr[2][1]) / 3, (tr[0][2] + tr[1][2] + tr[2][2]) / 3];
        const o = rot(loc(0, 0, s.l * 0.6)); if (n[0] * (ce[0] - o[0]) + n[1] * (ce[1] - o[1]) + n[2] * (ce[2] - o[2]) < 0) n = [-n[0], -n[1], -n[2]];
        if (n[2] > 0.05) continue;
        const di = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]), rim = (1 + n[2]) ** 2 * 0.5, k = 0.3 + di * 0.85, sp2 = di ** 14 * 150, hu = s.h * 30;
        const col = [Math.min(255, 235 * k + 40 * rim + sp2), Math.min(255, (138 + hu) * k + 30 * rim + sp2), Math.min(255, 44 * k + 110 * rim + sp2 * 0.8)].map(Math.round);
        F.push({z: ce[2], p: tr.map((p) => {const f = 1500 / (1500 + p[2]); return [CX + p[0] * f + jit, CY + p[1] * f];}), c: `rgb(${col.join(',')})`});
      }
    }
    F.sort((a, b) => b.z - a.z);
    g.lineJoin = 'round';
    for (const f of F) {g.fillStyle = f.c; g.strokeStyle = f.c; g.lineWidth = 1; g.beginPath(); f.p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke();}
    for (const d of DUST) {const x = CX + Math.cos(d.a + t * TAU) * d.d * (0.35 + ex * 1.1), y = CY + d.b * d.d * (0.4 + ex * 0.6), o = 0.15 + ex * 0.75; g.fillStyle = `rgba(255,214,130,${o * (0.6 + 0.4 * Math.sin(TAU * (2 * t + d.p)))})`; g.beginPath(); g.arc(x, y, d.s * (0.6 + ex), 0, TAU); g.fill();}
  });
  return <AbsoluteFill style={{background: '#1d0d3a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
