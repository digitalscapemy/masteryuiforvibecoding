import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Bola bergolek menjauh ke arah matahari dalam perspektif, mengecil dan masuk; bayang panjang, suar kanta. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const C = cam(0, 1.15, 0, 0, 0.05, 1250, W / 2, 560);
const X = (z: number) => -0.95 + 1.95 * ss(0, 22, z) + 0.35 * Math.sin(z * 0.24);

export const P0100LastLightPutt: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#3a2a14'}}>
      <Cv d={(c) => {
        const g = c.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, '#6a4a6a'); g.addColorStop(0.5, '#d9784a'); g.addColorStop(1, '#ffd27a'); c.fillStyle = g; c.fillRect(0, 0, W, 560); const sx = 1130, sy = 418, f = c.createRadialGradient(sx, sy, 10, sx, sy, 620); f.addColorStop(0, 'rgba(255,252,226,1)'); f.addColorStop(0.1, 'rgba(255,240,180,0.9)'); f.addColorStop(0.4, 'rgba(255,190,96,0.4)'); f.addColorStop(1, 'rgba(255,150,70,0)'); c.fillStyle = f; c.fillRect(0, 0, W, 900);
        for (let i = 0; i < 7; i++) { const x = fr(t + i * 0.16) * 2700 - 390, y = 90 + i * 40; c.fillStyle = i % 2 ? 'rgba(255,206,150,0.4)' : 'rgba(110,60,90,0.35)'; for (let j = 0; j < 5; j++) { c.beginPath(); c.ellipse(x + j * 80 - 160, y + 5 * Math.sin(j * 2 + i), 130, 11 + (j % 2) * 5, 0, 0, TAU); c.fill(); } }
        const r = mulberry32(6), hz = C(0, 0, 400)[1]; c.fillStyle = '#5a3a34'; c.beginPath(); c.moveTo(0, hz + 6); for (let x = 0; x <= W; x += 20) c.lineTo(x, hz - 26 - 16 * Math.sin(x / 190) - 9 * Math.sin(x / 70)); c.lineTo(W, hz + 6); c.fill(); for (let i = 0; i < 46; i++) { const x = r() * W; if (Math.abs(x - sx) < 190) continue; const h = 46 + r() * 90, w = 20 + r() * 28; c.fillStyle = r() > 0.5 ? '#33201e' : '#42291f'; c.fillRect(x - 3, hz - h * 0.4, 6, h * 0.4 + 6); for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(x + (r() - 0.5) * w, hz - h * 0.6 - r() * h * 0.35, w * (0.5 + r() * 0.3), 0, TAU); c.fill(); } }
        const gr = c.createLinearGradient(0, hz, 0, H); gr.addColorStop(0, '#c9a24a'); gr.addColorStop(0.25, '#8f8a3a'); gr.addColorStop(1, '#2c4522'); c.fillStyle = gr; c.fillRect(0, hz, W, H); const sh = c.createRadialGradient(sx, hz, 20, sx, hz + 120, 900); sh.addColorStop(0, 'rgba(255,232,150,0.75)'); sh.addColorStop(1, 'rgba(255,200,100,0)'); c.fillStyle = sh; c.fillRect(0, hz, W, H);
        for (let i = 0; i < 4200; i++) { const z = 1.5 + Math.pow(r(), 2.2) * 36, x = (r() - 0.5) * (4 + z * 1.7), v = C(x, 0, z), h = 52 / z; if (v[1] > H + 20) continue; c.strokeStyle = r() > 0.55 ? 'rgba(255,232,140,0.34)' : 'rgba(24,46,20,0.3)'; c.lineWidth = Math.max(0.6, 5 / z); c.beginPath(); c.moveTo(v[0], v[1]); c.lineTo(v[0] + 2, v[1] - h * 0.7); c.stroke(); }
        const shd = (x: number, z: number, L: number, w: number, a: number) => { const p = [C(x - w, 0, z), C(x + w, 0, z), C(x + w * 1.1 - L * 0.16, 0, Math.max(1.2, z - L)), C(x - w * 1.1 - L * 0.16, 0, Math.max(1.2, z - L))]; c.fillStyle = `rgba(18,30,14,${a})`; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.fill(); };
        const Z = 23, hX = X(Z), u = fr(t + 0.2), k = 1 - (1 - cl(u / 0.68)) ** 1.9, bz = lp(2.2, Z, k), bX = X(bz), ho = 1 - ss(0.69, 0.71, u), o = ss(0, 0.05, u) * ho; for (const [x, z] of [[-9, 30], [-14, 34], [13, 32], [18, 36]]) shd(x, z, 18, 0.5, 0.25); shd(hX, Z, 15, 0.035, 0.5);
        { const p = C(hX, 0, Z), m = 1250 / p[2]; c.fillStyle = '#1a2410'; c.beginPath(); c.ellipse(p[0], p[1], 0.17 * m, 0.045 * m, 0, 0, TAU); c.fill(); const q = C(hX, 2.3, Z); c.strokeStyle = '#3a2418'; c.lineWidth = 5; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); c.fillStyle = '#a8321f'; c.beginPath(); for (let i = 0; i <= 10; i++) { const e = i / 10; c.lineTo(q[0] - e * 0.95 * m, q[1] + 0.05 * m * e * Math.sin(TAU * (2 * t - e * 1.1))); } for (let i = 10; i >= 0; i--) { const e = i / 10; c.lineTo(q[0] - e * 0.95 * m, q[1] + 0.52 * m + 0.05 * m * e * Math.sin(TAU * (2 * t - e * 1.1))); } c.fill(); }
        if (k > 0.01) { c.lineCap = 'round'; const n = 50; for (let i = 0; i < n; i++) { const z0 = lp(2.2, bz, i / n), z1 = lp(2.2, bz, (i + 1) / n), a = C(X(z0), 0.01, z0), b = C(X(z1), 0.01, z1); c.strokeStyle = `rgba(255,240,180,${0.34 * (1 - ss(0.75, 0.96, u))})`; c.lineWidth = 80 / a[2]; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); } }
        if (o > 0.01) { c.globalAlpha = o; shd(bX, bz, 1.5 + bz * 0.12, 0.1, 0.45); const R0 = 0.13, p = C(bX, R0, bz), R = (1250 / p[2]) * R0, l = c.createRadialGradient(p[0] + R * 0.35, p[1] - R * 0.55, 1, p[0], p[1], R * 1.1); l.addColorStop(0, '#fffbe0'); l.addColorStop(0.4, '#f0d9a8'); l.addColorStop(0.8, '#a8804a'); l.addColorStop(1, '#5a3f24'); c.fillStyle = l; c.beginPath(); c.arc(p[0], p[1], R, 0, TAU); c.fill(); c.save(); c.translate(p[0], p[1]); c.fillStyle = 'rgba(80,50,24,0.32)'; c.fill(new Path2D(dimples(R, k * 60, -Math.PI / 2, R > 30 ? 180 : 70))); c.restore(); c.globalAlpha = 1; }
        for (const [d, R, q] of [[0.35, 46, '255,210,120'], [0.62, 26, '255,160,90'], [0.9, 74, '255,230,160'], [1.25, 38, '190,255,170']] as [number, number, string][]) { const x = lp(sx, 760, d), y = lp(sy, 760, d); c.fillStyle = `rgba(${q},${0.1 + 0.03 * Math.sin(TAU * t)})`; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); } const fl = pulse(u, 0.73, 0.05); if (fl > 0.02) { const p = C(hX, 0, Z), q = c.createRadialGradient(p[0], p[1], 2, p[0], p[1], 150); q.addColorStop(0, `rgba(255,250,210,${fl})`); q.addColorStop(1, 'rgba(255,240,170,0)'); c.fillStyle = q; c.fillRect(p[0] - 150, p[1] - 150, 300, 300); }
      }} />
    </AbsoluteFill>
  );
};
