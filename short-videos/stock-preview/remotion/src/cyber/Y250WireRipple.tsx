import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Wireframe: folder jatuh berulang ke laut grid gelap, riak bulat merebak dan titik cahaya terpercik. */
const NX = 74, NZ = 46, K = 3; // 3 titisan setiap loop
const F: [number, number, number][] = [[-1, -0.62, 0.07], [-0.3, -0.62, 0.07], [-0.12, -0.44, 0.07], [1, -0.44, 0.07], [1, 0.62, 0.07], [-1, 0.62, 0.07]];

export const Y250WireRipple: React.FC = () => {
  const t = (useT() + 0.1) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0);
    let b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#04100e'); b.addColorStop(0.42, '#0f3f38'); b.addColorStop(0.5, '#12503f'); b.addColorStop(1, '#030b0b'); g.fillStyle = b; g.fillRect(0, 0, W, H);
    const c = (t * K) % 1, cx = 0.0, cz = 15;
    const pr = (x: number, y: number, z: number): [number, number, number] => { const cy = 5.2, a = 0.27, Y = y - cy, zz = z * Math.cos(a) - Y * Math.sin(a), yy = Y * Math.cos(a) + z * Math.sin(a); return [W / 2 + (x * 1080) / zz, 470 - (yy * 1080) / zz, zz]; };
    // hentaman pada c=0.42; riak dari setiap hentaman dalam 2 kitaran lepas
    const hgt = (x: number, z: number) => { const d = Math.hypot(x - cx, z - cz); let h = 0.1 * Math.sin(TAU * (x * 0.07 + 2 * t)) + 0.08 * Math.sin(TAU * (z * 0.09 - 3 * t + x * 0.03)); for (let n = 0; n < 3; n++) { const a = c - 0.42 + n; if (a < 0) continue; const R = a * 13, w = (d - R) / 1.5; h += 1.25 * Math.exp(-w * w) * Math.cos((d - R) * 2.1) * Math.exp(-a * 1.7) * Math.min(1, a * 9) * (1 / (1 + d * 0.06)); if (n === 0 && a < 0.4) h += -1.5 * Math.exp(-((d / 1.4) ** 2)) * Math.sin(Math.PI * Math.min(1, a / 0.4)) * (1 - a / 0.4); } return h; };
    const P: [number, number, number, number][][] = [];
    for (let j = 0; j < NZ; j++) { const z = 5.4 + (j / (NZ - 1)) ** 1.35 * 40, r: [number, number, number, number][] = []; for (let i = 0; i < NX; i++) { const x = ((i / (NX - 1)) * 2 - 1) * (z * 0.98 + 2), h = hgt(x, z); r.push([...pr(x, h, z), h]); } P.push(r); }
    // cahaya bawah titik jatuh
    const [sx, sy] = pr(cx, 0, cz); b = g.createRadialGradient(sx, sy, 0, sx, sy, 520); const im = Math.exp(-(((c - 0.46) / 0.1) ** 2)); b.addColorStop(0, `rgba(80,255,190,${0.24 + 0.4 * im})`); b.addColorStop(1, 'rgba(80,255,190,0)'); g.save(); g.translate(0, sy * 0.62); g.scale(1, 0.38); g.fillStyle = b; g.fillRect(sx - 600, sy - 600, 1200, 1200); g.restore();
    for (let j = NZ - 1; j >= 0; j--) {
      const f = 1 - j / NZ, al = 0.26 + 0.62 * f;
      for (let i = 0; i < NX - 1; i += 1) { const a = P[j][i], q = P[j][i + 1], e = Math.min(1, Math.max(0, (a[3] + q[3]) * 0.6)); g.strokeStyle = `rgba(${60 + 180 * e | 0},${200 + 55 * e | 0},${160 + 60 * e | 0},${Math.min(1, al + e * 0.7)})`; g.lineWidth = 1.1 + 1.9 * f + e * 1.6; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(q[0], q[1]); if (j > 0) { const d = P[j - 1][i]; g.moveTo(a[0], a[1]); g.lineTo(d[0], d[1]); } g.stroke(); }
    }
    g.fillStyle = '#d6fff0'; for (let j = 0; j < NZ; j += 1) for (let i = j % 2; i < NX; i += 2) { const p = P[j][i]; if (p[3] > 0.42) { g.globalAlpha = Math.min(1, (p[3] - 0.42) * 1.6); g.beginPath(); g.arc(p[0], p[1], 1.4 + 34 / p[2], 0, TAU); g.fill(); } } g.globalAlpha = 1;
    // folder wireframe berputar jatuh
    const q = c / 0.42, vis = c < 0.47 ? Math.min(1, q * 6) : 0;
    if (vis > 0) {
      const y = 7.6 - 7.4 * q * q - (c > 0.42 ? (c - 0.42) * 30 : 0), a = -0.5 + 1.2 * q, tl = 0.2 + 0.5 * q, s = 1.25, T = (p: [number, number, number], dz: number) => { const X = p[0] * s, Y = -p[1] * s, Z = dz * s, x1 = X * Math.cos(a) + Z * Math.sin(a), z1 = -X * Math.sin(a) + Z * Math.cos(a), y2 = Y * Math.cos(tl) - z1 * Math.sin(tl), z2 = Y * Math.sin(tl) + z1 * Math.cos(tl); return pr(cx + x1, y + y2, cz + z2); };
      const fr = F.map((p) => T(p, 0.16)), bk = F.map((p) => T(p, -0.16)); const poly = (r: number[][]) => { g.beginPath(); r.forEach((v, i) => (i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1]))); g.closePath(); };
      const [gx, gy] = pr(cx, y, cz); b = g.createRadialGradient(gx, gy, 0, gx, gy, 230); b.addColorStop(0, `rgba(120,255,210,${0.3 * vis})`); b.addColorStop(1, 'rgba(120,255,210,0)'); g.fillStyle = b; g.fillRect(gx - 240, gy - 240, 480, 480);
      g.globalAlpha = vis; g.fillStyle = 'rgba(30,150,120,0.35)'; g.strokeStyle = '#8fffd8'; g.lineWidth = 4; g.lineJoin = 'round'; poly(bk); g.fill(); g.stroke(); fr.forEach((v, i) => { g.beginPath(); g.moveTo(v[0], v[1]); g.lineTo(bk[i][0], bk[i][1]); g.stroke(); }); g.fillStyle = 'rgba(60,220,170,0.4)'; poly(fr); g.fill(); g.stroke(); const l1 = T([-1, -0.2, 0], 0.17), l2 = T([1, -0.2, 0], 0.17), m1 = T([-0.72, 0.16, 0], 0.17), m2 = T([0.2, 0.16, 0], 0.17); g.beginPath(); g.moveTo(l1[0], l1[1]); g.lineTo(l2[0], l2[1]); g.moveTo(m1[0], m1[1]); g.lineTo(m2[0], m2[1]); g.stroke(); g.globalAlpha = 1;
      for (let i = 1; i < 8; i++) { const v = pr(cx + ((i * 37) % 9) / 6 - 0.7, y + 0.8 + i * 0.5, cz); g.fillStyle = `rgba(143,255,216,${(0.5 - i * 0.06) * vis})`; g.fillRect(v[0] - 2, v[1], 4, 26); }
    }
    // percikan
    if (c > 0.42) { const a = (c - 0.42) / 0.5; if (a < 1) for (let i = 0; i < 46; i++) { const an = i * 2.4, sp = 1.4 + (i % 7) * 0.42, v = 5 + (i % 5) * 1.5, y = v * a * 1.6 - 10.5 * a * a * 1.1; if (y < -0.2) continue; const p = pr(cx + Math.cos(an) * sp * a * 2, y, cz + Math.sin(an) * sp * a * 2), s = (150 / p[2]) * (1 - a) * (i % 3 ? 0.7 : 1.2); g.fillStyle = i % 4 ? 'rgba(143,255,216,0.95)' : '#ffffff'; g.save(); g.translate(p[0], p[1]); g.rotate(i + a * 5); g.fillRect(-s / 2, -s / 2, s, s); g.restore(); } }
    for (let i = 0; i < 90; i++) { const x = (i * 577) % W, y = (i * 191) % 400; g.fillStyle = `rgba(160,255,225,${0.16 + 0.16 * Math.sin(TAU * (2 * t + i * 0.13))})`; g.fillRect(x, y, 2 + (i % 2), 2 + (i % 2)); }
    b = g.createRadialGradient(W / 2, 560, 500, W / 2, 560, 1180); b.addColorStop(0, 'rgba(2,8,8,0)'); b.addColorStop(1, 'rgba(2,8,8,0.85)'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  }, [t]);
  return <AbsoluteFill style={{background: '#04100e'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
