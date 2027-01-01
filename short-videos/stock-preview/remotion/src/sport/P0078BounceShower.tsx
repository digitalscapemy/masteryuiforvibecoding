import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bola golf melantun berkala dengan ketinggian berlainan dalam perspektif; kanvas, bayang dan lekuk sebenar. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kamera perspektif: kedudukan (x,y,z), yaw, pitch (ke bawah +), fokus; pulang [sx, sy, kedalaman]. */
const cam = (cx: number, cy: number, cz: number, yaw: number, pit: number, f = 1100, ox = W / 2, oy = H / 2) => { const a = Math.cos(yaw), b = Math.sin(yaw), e = Math.cos(pit), g = Math.sin(pit); return (x: number, y: number, z: number): [number, number, number] => { const X = x - cx, Y = y - cy, Z = z - cz, u = X * a - Z * b, v = X * b + Z * a, q = v * e - Y * g, w = Y * e + v * g, D = Math.max(0.05, q); return [ox + (u / D) * f, oy - (w / D) * f, q]; }; };
const BL = (() => { const r = mulberry32(64), o: {x: number; z: number; h: number; p: number; n: number; a: number; d: number}[] = []; let g = 0; while (o.length < 44 && g++ < 2000) { const x = (r() - 0.5) * 21, z = r() * 13; if (o.some((q) => Math.hypot(q.x - x, q.z - z) < 1.45)) continue; o.push({x, z, h: 1.4 + r() * 4.4, p: r(), n: 3 + Math.floor(r() * 3), a: r() * TAU, d: (r() - 0.5) * 2}); } return o.sort((a, b) => b.z - a.z); })();

export const P0078BounceShower: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#eef4f0'}}>
      <Cv d={(c) => {
        const C = cam(0, 4.6, -12, 0, 0.16, 1350, W / 2, 500), g = c.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#dfeee6'); c.fillStyle = g; c.fillRect(0, 0, W, H); const f = c.createLinearGradient(0, 480, 0, H); f.addColorStop(0, '#dfeee6'); f.addColorStop(0.2, '#9fdcb4'); f.addColorStop(1, '#3fa86c'); c.fillStyle = f; c.fillRect(0, 480, W, 600); const s = c.createRadialGradient(960, 760, 50, 960, 760, 1000); s.addColorStop(0, 'rgba(255,255,255,0.45)'); s.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = s; c.fillRect(0, 480, W, 600);
        const Y = BL.map((b) => { const k = fr(b.n * t + b.p); return 4 * b.h * k * (1 - k); }), R = 0.62;
        BL.forEach((b, i) => { const q = C(b.x, 0, b.z), m = 1350 / q[2], y = Y[i], e = 1 + y * 0.16; c.fillStyle = `rgba(16,74,44,${0.5 / (1 + y * 0.75)})`; c.beginPath(); c.ellipse(q[0] + y * 0.12 * m, q[1], R * m * 0.9 * e, R * m * 0.24 * e, 0, 0, TAU); c.fill(); const k = 1 - y * 2.2; if (k > 0) { c.strokeStyle = `rgba(255,255,255,${k * 0.8})`; c.lineWidth = 3 * k; c.beginPath(); c.ellipse(q[0], q[1], R * m * (1 + (1 - k) * 0.9), R * m * 0.27 * (1 + (1 - k) * 0.9), 0, 0, TAU); c.stroke(); } });
        BL.forEach((b, i) => { const y = Y[i], q = C(b.x, y + R, b.z), m = 1350 / q[2], r = R * m, sq = Math.max(0, 1 - y * 6) * 0.14; c.save(); c.translate(q[0], q[1] + r * sq); c.scale(1 + sq * 0.7, 1 - sq); const l = c.createRadialGradient(-r * 0.3, -r * 0.4, r * 0.05, 0, 0, r * 1.05); l.addColorStop(0, '#ffffff'); l.addColorStop(0.5, '#f2f6f4'); l.addColorStop(0.82, '#d3e2da'); l.addColorStop(1, '#8fb5a2'); c.fillStyle = l; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); const d = new Path2D(dimples(r, b.a + TAU * t * (i % 2 ? 1 : -1), b.d, 150)); c.fillStyle = 'rgba(255,255,255,0.6)'; c.save(); c.translate(r * 0.018, r * 0.022); c.fill(d); c.restore(); c.fillStyle = 'rgba(70,110,92,0.2)'; c.fill(d); c.restore(); });
      }} />
    </AbsoluteFill>
  );
};
