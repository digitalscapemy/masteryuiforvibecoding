import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Halia dilukis dengan satu garisan: kontur dikira dari gabungan kapsul licin, kemudian digaris dan dipadam. */
const CAP = [[-330, 60, 330, 20, 92], [-300, 60, -430, -150, 70], [-90, 40, -140, -210, 74], [-120, -120, 40, -260, 52], [130, 30, 190, -210, 78], [190, -120, 370, -230, 54], [320, 20, 490, 130, 72], [-180, 70, -230, 260, 62], [90, 50, 140, 250, 68], [130, 190, 290, 290, 46], [-420, -100, -540, -110, 48]];
const sdf = (x: number, y: number) => {
  let s = 0;
  for (const [a, b, c, d, r] of CAP) { const ux = c - a, uy = d - b, h = Math.max(0, Math.min(1, ((x - a) * ux + (y - b) * uy) / (ux * ux + uy * uy))); s += Math.exp(-(Math.hypot(x - a - ux * h, y - b - uy * h) - r * (0.9 + 0.12 * Math.sin(h * 7))) / 13); }
  return -13 * Math.log(s);
};
/** Jejak kontur sdf = k mulakan dari kiri: langkah tangen + pembetulan Newton. */
const trace = (k: number, x0: number, y0: number, dx: number) => {
  const g = (x: number, y: number) => [(sdf(x + 1, y) - sdf(x - 1, y)) / 2, (sdf(x, y + 1) - sdf(x, y - 1)) / 2];
  let x = x0, y = y0; for (let i = 0; i < 400 && sdf(x, y) < k; i++) x += dx;
  for (let j = 0; j < 6; j++) { const [gx, gy] = g(x, y), l = gx * gx + gy * gy || 1, e = sdf(x, y) - k; x -= (e * gx) / l; y -= (e * gy) / l; }
  const P: number[][] = [], sx = x, sy = y;
  for (let i = 0; i < 1400; i++) {
    P.push([x, y]); let [gx, gy] = g(x, y), l = Math.hypot(gx, gy) || 1; x += (-gy / l) * 6; y += (gx / l) * 6;
    for (let j = 0; j < 2; j++) { [gx, gy] = g(x, y); l = gx * gx + gy * gy || 1; const e = sdf(x, y) - k; x -= (e * gx) / l; y -= (e * gy) / l; }
    if (i > 20 && Math.hypot(x - sx, y - sy) < 5) break;
  }
  return `M${P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;
};
const OUT = trace(0, -330, 60, -4), IN = trace(-20, -330, 60, -4);
const RINGS = CAP.flatMap(([a, b, c, d, r], i) => { const l = Math.hypot(c - a, d - b), nx = -(d - b) / l, ny = (c - a) / l, n = Math.round(l / 56); return Array.from({length: n}, (_, k) => { const h = (k + 0.9) / (n + 0.3), x = a + (c - a) * h, y = b + (d - b) * h, w = r * 0.72, q = 16; return {d: `M${x + nx * w} ${y + ny * w}Q${x + ((c - a) / l) * q} ${y + ((d - b) / l) * q} ${x - nx * w} ${y - ny * w}`, s: (i * 0.071 + k * 0.05) % 0.8}; }); });
const fibres = (() => { const r = mulberry32(8); return Array.from({length: 90}, () => ({x: r() * W, y: r() * H, a: r() * 180, l: 20 + r() * 50, o: 0.05 + r() * 0.1})); })();
const LEAF = [[-90, 150, 1], [-58, 190, 0.9], [-122, 180, 0.95], [-34, 140, 0.8], [-146, 130, 0.78]];

export const F159GingerLine: React.FC = () => {
  const t = useT();
  const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
  const f = (t + 0.45) % 1; // frame 0 = sudah siap dilukis
  const dr = (s: number, w: number) => { const a = sm((f - s) / w), b = sm((f - 0.62 - s * 0.7) / w); return {strokeDasharray: `${Math.max(0, a - b)} 2`, strokeDashoffset: -b, opacity: a - b > 0.004 ? 1 : 0}; };
  const fill = sm((f - 0.16) / 0.2) * (1 - sm((f - 0.68) / 0.22));
  return (
    <AbsoluteFill style={{background: '#f7efe0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <defs><radialGradient id="pg" cx="0.65" cy="0.5" r="0.8"><stop offset="0" stopColor="#fdf8ee" /><stop offset="1" stopColor="#efe0c6" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#pg)" />
        {fibres.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`} d={`M0 0q${q.l / 2} 6 ${q.l} 0`} stroke="#9a7240" strokeWidth={1.4} opacity={q.o * 2} />)}
        <circle cx={1290} cy={520} r={430 + wave(t, 1) * 14} fill="#e9b98d" opacity={0.42} />
        <path d="M640 1010H1880" stroke="#5e2a18" strokeWidth={5} pathLength={1} style={dr(0, 0.3)} />
        <g transform={`translate(1250 650) rotate(${-6 + wave(t, 1) * 1.6})`}>
          <path d={OUT} fill="#d98a4e" opacity={0.72 * fill} transform="translate(20 18)" />
          <path d={IN} fill="#f3c184" opacity={0.7 * fill} transform="translate(10 8)" />
          <g transform="translate(200 -285)">
            {LEAF.map(([a, l, s], i) => { const g = `rotate(${a + 90 + wave(t, 2, i * 0.13) * 4}) scale(${s})`; const d = `M0 20C-8 ${-l * 0.5} -44 ${-l} 0 ${-l * 1.9}C44 ${-l} 8 ${-l * 0.5} 0 20`; return <g key={i} transform={g}><path d={d} fill="#7e9a5b" opacity={0.6 * fill} transform="translate(9 8)" /><path d={d} pathLength={1} stroke="#3c4a22" strokeWidth={5.5} style={dr(0.22 + i * 0.025, 0.18)} /><path d={`M0 10V${-l * 1.6}`} pathLength={1} stroke="#3c4a22" strokeWidth={3} style={dr(0.28 + i * 0.025, 0.14)} /></g>; })}
          </g>
          <path d={OUT} pathLength={1} stroke="#5e2a18" strokeWidth={8} style={dr(0, 0.32)} />
          {RINGS.map((r, i) => <path key={i} d={r.d} pathLength={1} stroke="#8a4524" strokeWidth={4} style={dr(0.1 + r.s * 0.24, 0.1)} />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
