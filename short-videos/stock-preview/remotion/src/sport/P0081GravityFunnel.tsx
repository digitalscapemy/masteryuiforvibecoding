import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Permukaan corong jejaring berputar; bola mengorbit dengan kelajuan meningkat lalu jatuh ke cawan. Unjuran kamera. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const hz = (r: number) => -3.4 / (0.42 + r * r * 0.42) + 0.15;

export const P0081GravityFunnel: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#160b36'}}>
      <Cv d={(c) => {
        const C = cam(0, 6.2, -10.5, 0, 0.58, 1300, 1060, 500), g = c.createRadialGradient(1060, 560, 60, 1000, 540, 1250); g.addColorStop(0, '#4a2a9c'); g.addColorStop(0.5, '#22124f'); g.addColorStop(1, '#0d0624'); c.fillStyle = g; c.fillRect(0, 0, W, H);
        const r = mulberry32(3); for (let i = 0; i < 160; i++) { c.globalAlpha = 0.3 + 0.35 * Math.sin(TAU * ((1 + (i % 3)) * t + r())); if (c.globalAlpha < 0.02) { r(); r(); continue; } c.fillStyle = '#e6dcff'; c.fillRect(r() * W, r() * H, 2, 2); } c.globalAlpha = 1;
        const RS = A(25, (i) => 0.34 + Math.pow(i / 24, 1.5) * 7.2), NA = 48, rot = TAU * t / NA * 4, P = (q: number, a: number) => C(Math.cos(a) * q, hz(q), Math.sin(a) * q), tot: {z: number; f: () => void}[] = [];
        for (let i = 24; i > 0; i--) for (let k = 0; k < NA; k++) { const a = (k / NA) * TAU + rot, b = ((k + 1) / NA) * TAU + rot, p = [P(RS[i], a), P(RS[i], b), P(RS[i - 1], b), P(RS[i - 1], a)], d = i / 24, w = pulse(t * 2, fr(d), 0.09); tot.push({z: p[0][2], f: () => { c.beginPath(); p.forEach((v, j) => (j ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fillStyle = `rgba(${Math.round(60 + 60 * (1 - d))},${Math.round(24 + 20 * d)},${Math.round(120 + 60 * (1 - d))},0.62)`; c.fill(); c.strokeStyle = `rgba(${Math.round(150 + 105 * (1 - d))},${Math.round(190 - 60 * (1 - d))},255,${0.28 + 0.6 * w})`; c.lineWidth = 1.5 + 1.8 * w; c.stroke(); }}); }
        tot.sort((a, b) => b.z - a.z).forEach((q) => q.f()); const cu = A(40, (i) => P(0.34, (i / 40) * TAU)); c.beginPath(); cu.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fillStyle = '#05020f'; c.fill(); c.strokeStyle = '#ffe27a'; c.lineWidth = 6; c.stroke();
        for (let n = 0; n < 2; n++) { const u = fr(t + n / 2 + 0.2), rr = (v: number) => 0.3 + 6.6 * Math.pow(1 - v, 0.62), an = (v: number) => -TAU * (0.35 + 0.9 * v + 2.9 * v ** 3) + n * 2.4, o = Math.min(1, u * 9) * (1 - ss(0.96, 1, u)); for (let j = 40; j > 0; j--) { const v = u - j * 0.0042; if (v < 0) continue; const p = P(rr(v), an(v)); c.fillStyle = `rgba(255,226,122,${0.5 * (1 - j / 40) * o})`; c.beginPath(); c.arc(p[0], p[1] - 14, 11 * (1 - j / 46), 0, TAU); c.fill(); } const q = P(rr(u), an(u)), R = 420 / q[2]; c.globalAlpha = o; const l = c.createRadialGradient(q[0] - R * 0.35, q[1] - R * 1.3, 1, q[0], q[1] - R * 0.9, R * 1.05); l.addColorStop(0, '#fff'); l.addColorStop(0.6, '#eee6ff'); l.addColorStop(1, '#8a74c9'); c.fillStyle = l; c.beginPath(); c.arc(q[0], q[1] - R * 0.9, R, 0, TAU); c.fill(); c.save(); c.translate(q[0], q[1] - R * 0.9); c.fillStyle = 'rgba(70,46,140,0.3)'; c.fill(new Path2D(dimples(R, u * 40, an(u) + Math.PI, 110))); c.restore(); c.globalAlpha = 1; }
      }} />
    </AbsoluteFill>
  );
};
