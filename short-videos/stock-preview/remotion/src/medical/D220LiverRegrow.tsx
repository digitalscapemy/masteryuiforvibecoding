import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: sebahagian hati hilang jadi serpihan, kemudian faset baru tumbuh semula sehingga penuh. */
type Q = [number, number];
const RAW: Q[] = [[-430, -60], [-400, -190], [-300, -272], [-150, -296], [20, -286], [170, -280], [320, -256], [440, -200], [470, -140], [400, -80], [290, -40], [180, -10], [90, 50], [10, 130], [-90, 216], [-220, 262], [-330, 240], [-404, 160], [-434, 50]];
const ins = (x: number, y: number) => {let c = false; for (let i = 0, j = RAW.length - 1; i < RAW.length; j = i++) if (RAW[i][1] > y !== RAW[j][1] > y && x < ((RAW[j][0] - RAW[i][0]) * (y - RAW[i][1])) / (RAW[j][1] - RAW[i][1]) + RAW[i][0]) c = !c; return c;};
const r = mulberry32(27);
// Delaunay ringkas
const PT: Q[] = [...RAW];
for (let n = 0; n < 6000 && PT.length < 125; n++) {const p: Q = [-430 + r() * 900, -296 + r() * 560]; if (ins(...p) && PT.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 49)) PT.push(p);}
const TRI = (() => {
  let T: number[][] = []; const P: Q[] = [...PT, [-5000, -5000], [5000, -5000], [0, 6000]], n = PT.length; T.push([n, n + 1, n + 2]);
  const inC = (t: number[], p: Q) => {const [a, b, c] = t.map((i) => P[i]), D = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])), s = (q: Q) => q[0] ** 2 + q[1] ** 2, ux = (s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / D, uy = (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / D; return Math.hypot(p[0] - ux, p[1] - uy) < Math.hypot(a[0] - ux, a[1] - uy);};
  for (let i = 0; i < n; i++) {const bad = T.filter((t) => inC(t, P[i])), e: number[][] = []; bad.forEach((t) => [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]].forEach((q) => {const k = e.findIndex((z) => (z[0] === q[1] && z[1] === q[0]) || (z[0] === q[0] && z[1] === q[1])); if (k >= 0) e.splice(k, 1); else e.push(q);})); T = T.filter((t) => !bad.includes(t)); e.forEach((q) => T.push([q[0], q[1], i]));}
  return T.filter((t) => t.every((i) => i < n)).map((t) => t.map((i) => P[i])).filter((t) => ins((t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3));
})().map((t) => {const x = (t[0][0] + t[1][0] + t[2][0]) / 3, y = (t[0][1] + t[1][1] + t[2][1]) / 3, h = 1.06 - (y + 296) / 900 - (x + 100) / 2600 + (r() - 0.5) * 0.26; return {t, x, y, h, a: r() * TAU, s: r(), lost: x > 60 + (r() - 0.5) * 60};});
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const BG = Array.from({length: 26}, () => ({x: r() * W, y: r() * H, s: 20 + r() * 90, a: r() * 360, p: r()}));

export const D220LiverRegrow: React.FC = () => {
  const t = useT(), c = (t + 0.86) % 1;
  return (
    <AbsoluteFill style={{background: '#ffe3cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0e0" /><stop offset="1" stopColor="#ffc3a3" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#a84a35" stopOpacity="0.42" /><stop offset="1" stopColor="#a84a35" stopOpacity="0" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={1210} cy={500} rx={760} ry={560} fill="url(#gl)" />
        {BG.map((b, i) => <polygon key={i} points="0,-1 0.9,0.6 -0.9,0.6" transform={`translate(${b.x} ${b.y + wave(t, 1, b.p) * 24}) rotate(${b.a + wave(t, 1, b.p) * 16}) scale(${b.s})`} fill={i % 2 ? '#ffb38f' : '#fff'} opacity={0.28} />)}
        <ellipse cx={1230} cy={900} rx={480} ry={38} fill="url(#sh)" />
        <g transform={`translate(1250 ${550 + wave(t, 1) * 10}) scale(1.2)`}>
          <polygon points={RAW.map((p) => p.join(',')).join(' ')} fill="none" stroke="#e07a5f" strokeWidth={3} strokeDasharray="10 12" strokeDashoffset={t * 220} opacity={0.75} />
          {TRI.map((f, i) => {
            const d = (f.x - 60) / 410; // 0 dekat potongan, 1 hujung
            const go = f.lost ? sm(0.04 + (1 - d) * 0.14, 0.26 + (1 - d) * 0.14, c) : 0, gr = f.lost ? sm(0.46 + d * 0.3, 0.56 + d * 0.3, c) : 1;
            const bright = f.lost ? gr * (1 - sm(0.56 + d * 0.3, 0.78 + d * 0.2, c)) : 0;
            const shine = Math.max(0, Math.cos(TAU * (2 * t - (f.x - f.y * 0.6) / 1300))) ** 14 * 0.22;
            const col = (k: number, br: number) => {const q = (a: number, b: number) => Math.min(255, Math.round((a * k) + (b - a * k) * br)); return `rgb(${q(205, 255)},${q(62, 170)},${q(56, 84)})`;};
            const pts = f.t.map((p) => `${(p[0] - f.x).toFixed(1)},${(p[1] - f.y).toFixed(1)}`).join(' ');
            const vis = c < 0.44 ? 1 - go : gr;
            const away = c < 0.44 ? go : 0;
            return vis > 0.01 ? <polygon key={i} points={pts} transform={`translate(${f.x + away * (120 + f.s * 240)} ${f.y - away * (60 + f.s * 200) + away * away * 90}) rotate(${away * (f.a * 60)}) scale(${vis})`} fill={col(f.h + shine, bright)} stroke={col(f.h + shine, bright)} strokeWidth={1.6} strokeLinejoin="round" /> : null;
          })}
          <path d="M52 -286C30 -180 60 -90 20 118" stroke="#8c2430" strokeWidth={5} fill="none" opacity={0.55} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
