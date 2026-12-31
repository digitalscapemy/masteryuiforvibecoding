import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Origami: helaian toska dilipat langkah demi langkah menjadi perisai, kemudian dibuka semula. */
type V = [number, number, number];
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * x * (x * (6 * x - 15) + 10); };
// putar titik p mengelilingi garis a-b sebanyak sudut th (radian)
const rot = (p: V, a: V, b: V, th: number): V => { const k = b.map((v, i) => v - a[i]), l = Math.hypot(...k), u = k.map((v) => v / l), q = p.map((v, i) => v - a[i]), c = Math.cos(th), s = Math.sin(th), d = u[0] * q[0] + u[1] * q[1] + u[2] * q[2], x = [u[1] * q[2] - u[2] * q[1], u[2] * q[0] - u[0] * q[2], u[0] * q[1] - u[1] * q[0]]; return [0, 1, 2].map((i) => a[i] + q[i] * c + x[i] * s + u[i] * d * (1 - c)) as V; };
const S = 300;
// panel tengah perisai dan 6 kelepak lipat (lipatan ke hadapan)
const C: V[] = [[-190, -250, 0], [190, -250, 0], [230, -90, 0], [170, 130, 0], [0, 300, 0], [-170, 130, 0], [-230, -90, 0]];
const FL: {h: [number, number]; p: V[]; a: number; d: number}[] = [
  {h: [3, 4], p: [[170, 330, 0], [300, 300, 0]], a: 0.06, d: 0.1}, {h: [4, 5], p: [[-300, 300, 0], [-170, 330, 0]], a: 0.12, d: 0.1},
  {h: [2, 3], p: [[330, 60, 0]], a: 0.2, d: 0.09}, {h: [5, 6], p: [[-330, 60, 0]], a: 0.25, d: 0.09},
  {h: [1, 2], p: [[320, -240, 0]], a: 0.32, d: 0.08}, {h: [6, 0], p: [[-320, -240, 0]], a: 0.36, d: 0.08},
  {h: [0, 1], p: [[150, -370, 0], [-150, -370, 0]], a: 0.42, d: 0.09},
];

export const Y283OrigamiShield: React.FC = () => {
  const t = (useT() + 0.52) % 1, X = 680, Y = 555, bob = wave(t, 1) * 7;
  const back = ss((t - 0.8) / 0.18), yaw = 0.16 * wave(t, 1), pit = 0.34 + 0.05 * wave(t, 1, 0.3);
  const V3 = (p: V): V => { const c = Math.cos(yaw), s = Math.sin(yaw), x = p[0] * c + p[2] * s, z = -p[0] * s + p[2] * c, cp = Math.cos(pit), sp = Math.sin(pit), y = p[1] * cp - z * sp, zz = p[1] * sp + z * cp, k = 1500 / (1500 - zz); return [X + x * k * 1.12, Y + y * k * 1.12, zz]; };
  const D = (p: V[]) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z';
  const shade = (p: V[], front: number[], rear: number[]) => { const a = p[1].map((v, i) => v - p[0][i]), b = p[2].map((v, i) => v - p[0][i]), n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], m = Math.hypot(...n) || 1, f = n[2] > 0, li = Math.abs((n[0] * -0.35 + n[1] * -0.55 + n[2] * 0.76) / m), c = f ? front : rear; return `rgb(${c.map((v) => Math.round(Math.min(255, v * (0.55 + 0.52 * li)))).join(',')})`; };
  const TL = [42, 176, 172], CR = [255, 246, 222], fin = ss((t - 0.52) / 0.06) * (1 - ss((t - 0.76) / 0.05));
  const cen = C.map(V3);
  const fl = FL.map((f, i) => { const a = C[f.h[0]], b = C[f.h[1]], k = ss((t - f.a) / f.d) * (1 - ss((t - 0.8 - (6 - i) * 0.02) / 0.07)), th = -k * (Math.PI - 0.05 - i * 0.006), pts = [a, ...f.p.slice().reverse(), b].map((p, j, r) => (j === 0 || j === r.length - 1 ? p : rot(p, a, b, th))); const v = pts.map(V3); return {v, z: v.reduce((s, q) => s + q[2], 0) / v.length, k, i, a: V3(a), b: V3(b)}; }).sort((p, q) => (p.k > 0.5 ? 1 : 0) - (q.k > 0.5 ? 1 : 0) || p.i - q.i);
  return (
    <AbsoluteFill style={{background: '#ffcf5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset="0.6" stopColor="#ffc64a" /><stop offset="1" stopColor="#f0a52e" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#8a5208" stopOpacity="0.5" /><stop offset="1" stopColor="#8a5208" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* helaian latar berlipat */}
        <path d="M1240 0L1920 0V620L1560 470Z" fill="#ffd978" opacity={0.75} /><path d="M1560 470L1920 620V1080H1380Z" fill="#f5b338" opacity={0.6} /><path d="M1240 0L1560 470L1380 1080H1180Z" fill="#ffd166" opacity={0.6} /><path d="M0 760L420 1080H0Z" fill="#f5b338" opacity={0.5} />
        {/* pesawat dan bintang origami kecil */}
        {[[1500, 260, 1, 0], [1720, 720, 0.75, 0.4], [1300, 850, 0.6, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y + 12 * wave(t, 1, p)}) scale(${s}) rotate(${45 * wave(t, 1, p) * 0.35})`}><path d="M8 14L22 80L-6 22Z" fill="#a86a10" opacity={0.18} transform="translate(12 14)" />{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 0L0 -84L24 -24Z" fill="#fffaf0" /><path d="M0 0L0 -84L-24 -24Z" fill="#e8d9b8" /></g>)}</g>)}
        <ellipse cx={X + 30} cy={Y + 400 - bob} rx={400} ry={54} fill="url(#sh)" />
        <g transform={`translate(0 ${bob})`}>
          <path d={D(cen)} fill="#8a5208" opacity={0.25} transform="translate(26 40)" />{fl.map((f) => <path key={f.i} d={D(f.v)} fill="#8a5208" opacity={0.2 * (1 - f.k)} transform="translate(26 40)" />)}
          {fl.filter((f) => f.k <= 0.5).map((f) => <g key={f.i}><path d={D(f.v)} fill={shade(f.v, TL, CR)} stroke="#1c8a86" strokeWidth={1.5} strokeLinejoin="round" /><path d={`M${f.a[0]} ${f.a[1]}L${f.b[0]} ${f.b[1]}`} stroke="#0f6f6c" strokeWidth={3} strokeDasharray="12 9" opacity={0.6} /></g>)}
          <path d={D(cen)} fill={shade(cen.slice(0, 3) as V[], TL, CR)} /><path d={D([cen[0], cen[4], cen[5], cen[6]])} fill="#fff" opacity={0.12} /><path d={D([cen[1], cen[4], cen[3], cen[2]])} fill="#06403f" opacity={0.12} />
          {fl.filter((f) => f.k > 0.5).map((f) => <g key={f.i}><path d={D(f.v)} fill="#063c3a" opacity={0.2} transform="translate(4 7)" /><path d={D(f.v)} fill={shade(f.v, TL, CR)} stroke="#cdbb94" strokeWidth={1.4} strokeLinejoin="round" /><path d={D([f.v[0], f.v[f.v.length - 1], f.v[1]])} fill="#fff" opacity={0.25} /></g>)}
          {/* tanda semak kertas */}
          {fin > 0.01 ? <g transform={`translate(${X} ${Y - 10}) scale(${fin * 1.1})`}><path d="M-104 2L-66 -34L-24 8L78 -100L116 -64L-24 84Z" fill="#063c3a" opacity={0.25} transform="translate(6 11)" /><path d="M-104 2L-66 -34L-24 8V84Z" fill="#ff8a4a" /><path d="M-24 8L78 -100L116 -64L-24 84Z" fill="#ffab6b" /></g> : null}
        </g>
        {back > 0 && back < 0 ? <circle r={1} /> : null}
        <circle r={0} cx={S} />
      </svg>
    </AbsoluteFill>
  );
};
