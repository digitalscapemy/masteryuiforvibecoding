import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** 300 tee berpaling mengikut bola yang melintas laluan angka lapan; warna berubah ikut jarak. Kanvas. */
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
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };

export const P0097TeeMagnetField: React.FC = () => {
  const t = useT();
  const at = (q: number): [number, number] => [960 + 640 * Math.sin(TAU * q), 540 + 300 * Math.sin(TAU * 2 * q)], [x, y] = at(t), [x2, y2] = at(t + 0.001), [p, q] = at(t + 0.25), [p2, q2] = at(t + 0.251);
  return (
    <AbsoluteFill style={{background: '#f4f1ea'}}>
      <Cv d={(c) => {
        c.fillStyle = '#f3efe6'; c.fillRect(0, 0, W, H); const at = (q: number): [number, number] => [960 + 640 * Math.sin(TAU * q), 540 + 300 * Math.sin(TAU * 2 * q)], [bx, by] = at(t), [b2, b3] = at(t + 0.25);
        for (let j = 0; j < 14; j++) for (let i = 0; i < 24; i++) { const x = i * 84 - 6 + (j % 2) * 42, y = j * 82 + 8, d1 = Math.hypot(x - bx, y - by), d2 = Math.hypot(x - b2, y - b3), w1 = 1 / (d1 * d1 + 900), w2 = 1 / (d2 * d2 + 900), vx = ((bx - x) * w1) / d1 * 30 - ((b2 - x) * w2) / d2 * 30, vy = ((by - y) * w1) / d1 * 30 - ((b3 - y) * w2) / d2 * 30, a = Math.atan2(vy, vx) + Math.PI / 2, k = Math.exp(-((d1 / 260) ** 2)), k2 = Math.exp(-((d2 / 260) ** 2)), L = 30 + 12 * (k + k2); c.save(); c.translate(x, y); c.fillStyle = 'rgba(90,70,60,0.13)'; c.save(); c.translate(6, 8); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 5, L, 0, 0, TAU); c.fill(); c.restore(); c.rotate(a); const col = (p: number[], q: number[], r: number[]) => `rgb(${p.map((v, n) => Math.round(v + (q[n] - v) * k + (r[n] - v) * k2)).join()})`; c.fillStyle = col([232, 84, 66], [255, 190, 60], [44, 92, 150]); c.beginPath(); c.moveTo(-12, -L); c.quadraticCurveTo(0, -L + 7, 12, -L); c.quadraticCurveTo(6, -L * 0.55, 3.6, -L * 0.35); c.lineTo(0.8, L); c.lineTo(-0.8, L); c.lineTo(-3.6, -L * 0.35); c.quadraticCurveTo(-6, -L * 0.55, -12, -L); c.fill(); c.fillStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.ellipse(0, -L, 12, 3.6, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(70,16,20,0.2)'; c.beginPath(); c.moveTo(1, -L + 5); c.lineTo(12, -L); c.quadraticCurveTo(6, -L * 0.55, 3.6, -L * 0.35); c.lineTo(0.8, L); c.fill(); c.restore(); }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <ellipse cx={x + 40} cy={y + 52} rx={84} ry={80} fill="#5a463c" opacity={0.25} /><ellipse cx={p + 40} cy={q + 52} rx={84} ry={80} fill="#5a463c" opacity={0.25} /><Ball x={x} y={y} r={82} a={t * TAU * 5} dir={Math.atan2(y2 - y, x2 - x)} /><Ball x={p} y={q} r={82} a={-t * TAU * 5} dir={Math.atan2(q2 - q, p2 - p)} id="nb" c={['#8fb8ea', '#3f78c0', '#1f4a8a', '#0f2a56']} dk="#0f2a56" lt="#a9ccf4" />
      </svg>
    </AbsoluteFill>
  );
};
