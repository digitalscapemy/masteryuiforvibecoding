import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro gelap: titis kemenyan melebur di atas arang membara, retakan bernafas, percikan naik. */
const R = mulberry32(666);
type Pt = [number, number];
const chunk = (cx: number, cy: number, rx: number, ry: number, n: number): Pt[] => Array.from({length: n}, (_, i) => { const a = (i * TAU) / n + R() * 0.22, k = 0.82 + R() * 0.26; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; });
const pd = (p: Pt[]) => 'M' + p.map((q) => `${q[0].toFixed(0)} ${q[1].toFixed(0)}`).join('L') + 'Z';
const CH = [[330, 900, 420, 230], [1560, 900, 440, 240], [960, 850, 440, 230], [610, 1040, 380, 170], [1330, 1050, 400, 180], [60, 1060, 260, 150], [1880, 1060, 260, 150]].map(([x, y, rx, ry], k) => {
  const p = chunk(x, y, rx, ry, 13), c: Pt = [x + (R() - 0.5) * 60, y - ry * 0.18];
  const faces = p.map((q, i) => { const m = p[(i + 1) % p.length], up = -(q[1] + m[1] - 2 * y) / (2 * ry); return {d: pd([c, q, m]), l: Math.round(9 + 15 * Math.max(0, up) + R() * 5), e: Math.max(0, -up) + R() * 0.3, p: R()}; });
  const all: Pt[][] = [];
  const cr = p.map((q, i) => { const s: Pt[] = [c]; for (let j = 1; j < 5; j++) s.push([c[0] + ((q[0] - c[0]) * j) / 5 + (R() - 0.5) * 34, c[1] + ((q[1] - c[1]) * j) / 5 + (R() - 0.5) * 24]); s.push(q); all.push(s); return {d: 'M' + s.slice(1 + Math.floor(R() * 3)).map((v) => v.map((n) => n.toFixed(0)).join(' ')).join('L'), p: R(), w: 3 + R() * 7, i}; });
  all.forEach((s, i) => { const m = all[(i + 1) % all.length], j = 2 + (i % 2), k2 = 2 + ((i + 1) % 2), e: Pt = [(s[j][0] + m[k2][0]) / 2 + (R() - 0.5) * 30, (s[j][1] + m[k2][1]) / 2 + (R() - 0.5) * 24]; if (R() > 0.2) cr.push({d: 'M' + [s[j], e, m[k2]].map((v) => v.map((n) => n.toFixed(0)).join(' ')).join('L'), p: R(), w: 3 + R() * 5, i}); });
  const ash = Array.from({length: 70}, () => { const a = R() * TAU, r = Math.sqrt(R()) * 0.86; return {x: x + Math.cos(a) * rx * r, y: y - ry * 0.12 + Math.sin(a) * ry * r * 0.8, r: 2 + R() * 9, o: 0.12 + R() * 0.4}; });
  return {p, faces, cr, ash, k, y};
});
const TEAR = [[770, 690, 78, 60, 0], [902, 646, 98, 78, 0.35], [1050, 672, 84, 66, 0.6], [1165, 716, 60, 46, 0.15], [960, 742, 66, 44, 0.8], [330, 716, 66, 50, 0.5], [1590, 700, 76, 58, 0.25]];
const SPARK = Array.from({length: 46}, () => ({x: 200 + R() * 1520, p: R(), k: 1 + Math.floor(R() * 2), a: 20 + R() * 90, h: 380 + R() * 560, r: 1.6 + R() * 4, w: 1 + Math.floor(R() * 2)}));
export const M420FrankincenseEmber: React.FC = () => {
  const t = useT(), br = (p: number) => 0.62 + 0.38 * wave(t, 2, p) ;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080405" /><stop offset="0.6" stopColor="#1b0a08" /><stop offset="1" stopColor="#3a1008" /></linearGradient>
          <radialGradient id="heat"><stop offset="0" stopColor="#ff6a1a" stopOpacity={0.6} /><stop offset="0.5" stopColor="#c9300a" stopOpacity={0.22} /><stop offset="1" stopColor="#c9300a" stopOpacity={0} /></radialGradient>
          <radialGradient id="tr" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff6cf" /><stop offset="0.35" stopColor="#ffd071" /><stop offset="0.7" stopColor="#e88a25" /><stop offset="1" stopColor="#7d2d08" /></radialGradient>
          <radialGradient id="ug" cx="0.55" cy="0.95" r="0.6"><stop offset="0" stopColor="#ff7a1f" stopOpacity={0.95} /><stop offset="1" stopColor="#ff7a1f" stopOpacity={0} /></radialGradient>
          <linearGradient id="sm" gradientUnits="userSpaceOnUse" x1={0} y1={640} x2={0} y2={0}><stop offset="0" stopColor="#ffb98a" stopOpacity={0} /><stop offset="0.25" stopColor="#e9b9a0" stopOpacity={0.3} /><stop offset="1" stopColor="#b9a3b0" stopOpacity={0} /></linearGradient>
          <filter id="bl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={9} /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={960} cy={860} rx={1150} ry={620} fill="url(#heat)" opacity={0.75 + 0.2 * wave(t, 2)} />
        {/* asap nipis */}
        {[0, 1, 2, 3, 4].map((i) => { const x0 = [820, 905, 1000, 1070, 1580][i], f = (y: number, o: number) => x0 + (640 - y) * [-0.2, -0.05, 0.06, 0.24, 0.1][i] + ((640 - y) / 640) * (70 * Math.sin(TAU * (y / 420 + t + i * 0.23) + o) + 26 * Math.sin(TAU * (y / 210 + 2 * t + i * 0.4))); const l: string[] = [], r: string[] = []; for (let y = 640; y >= -20; y -= 22) { const w = 4 + ((640 - y) / 640) * 74 * (0.6 + 0.4 * Math.sin(y / 90 + i)); l.push(`${(f(y, 0) - w).toFixed(0)} ${y}`); r.unshift(`${(f(y, 0.5) + w).toFixed(0)} ${y}`); } return <path key={i} d={`M${l.join('L')}L${r.join('L')}Z`} fill="url(#sm)" />; })}
        {[0, 1, 5, 6, 2, 3, 4].map((ci) => {
          const c = CH[ci], g = br(c.k * 0.19);
          return (
            <g key={ci}>
              <path d={pd(c.p)} fill="#0b0606" stroke="#050202" strokeWidth={8} strokeLinejoin="round" />
              {c.faces.map((f, i) => <g key={i}><path d={f.d} fill={`rgb(${f.l + 8} ${f.l + 2} ${f.l})`} /><path d={f.d} fill="#ff4a0c" opacity={Math.min(0.85, f.e * 0.55 * br(f.p * 0.3 + c.k * 0.19))} /></g>)}
              {c.ash.map((a, i) => <ellipse key={i} cx={a.x} cy={a.y} rx={a.r} ry={a.r * 0.55} fill="#a89a92" opacity={a.o * 0.55} />)}
              <g fill="none" strokeLinejoin="round" strokeLinecap="round">
                <path d={c.cr.map((q) => q.d).join('')} stroke="#ff4d0a" strokeWidth={17} opacity={0.34 * g} />
                {c.cr.map((q, i) => { const b = br(q.p * 0.4 + c.k * 0.19); return <g key={i}><path d={q.d} stroke="#ff6a14" strokeWidth={q.w + 3} opacity={0.35 + 0.65 * b} /><path d={q.d} stroke="#ffe08a" strokeWidth={q.w * 0.42} opacity={b * b} /></g>; })}
              </g>
            </g>
          );
        })}
        {/* kemenyan */}
        <g filter="url(#bl)" opacity={0.75}>{TEAR.map(([x, y, rx, ry, p], i) => <ellipse key={i} cx={x} cy={y + ry * 0.86} rx={rx * 1.15} ry={ry * 0.4} fill="#ff8a2a" opacity={br(p)} />)}</g>
        {TEAR.map(([x, y, rx, ry, p], i) => {
          const m = wave(t, 1, p) * 0.07, a = rx * (1 + m), b = ry * (1 - m), sl = 10 * wave(t, 1, p + 0.2);
          return (
            <g key={i} transform={`translate(${x} ${y + ry * m})`}>
              <path d={`M${-a} ${b * 0.55}C${-a * 1.14} ${-b * 0.3} ${-a * 0.6} ${-b * 1.06} ${a * 0.06} ${-b}C${a * 0.72} ${-b * 0.92} ${a * 1.16} ${-b * 0.16} ${a} ${b * 0.5}C${a * 0.9} ${b * 1.02 + sl} ${a * 0.42} ${b * 0.86} ${a * 0.2} ${b * 1.04}C${-a * 0.1} ${b * 1.34 - sl} ${-a * 0.42} ${b * 0.92} ${-a * 0.6} ${b}C${-a * 0.82} ${b * 1.05} ${-a * 0.96} ${b * 0.9} ${-a} ${b * 0.55}Z`} fill="url(#tr)" />
              <ellipse cy={b * 0.2} rx={a * 0.98} ry={b * 0.8} fill="url(#ug)" opacity={0.55 + 0.4 * wave(t, 2, p)} />
              {[0, 1, 2, 3].map((k) => { const q = (t * (3 + (k % 2)) + k * 0.29 + p) % 1; return <circle key={k} cx={(-0.5 + k * 0.32) * a} cy={b * (0.55 - q * 0.9)} r={(4 + k * 2) * Math.sin(Math.PI * q)} fill="#fff3c2" opacity={0.5} />; })}
              <path d={`M${-a * 0.62} ${-b * 0.24}C${-a * 0.5} ${-b * 0.66} ${-a * 0.2} ${-b * 0.8} ${a * 0.08} ${-b * 0.8}`} stroke="#fffbe8" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.92} /><ellipse cx={a * 0.42} cy={-b * 0.5} rx={8} ry={5} fill="#fffbe8" opacity={0.8} />
            </g>
          );
        })}
        {SPARK.map((s, i) => { const p = (t * s.k + s.p) % 1, x = s.x + Math.sin(TAU * (s.w * p + s.p)) * s.a * p, y = 860 - p * s.h, o = Math.min(1, p * 8) * (1 - p) ** 0.7; return <g key={i} opacity={o}><circle cx={x} cy={y} r={s.r * 3.4} fill="#ff6a14" opacity={0.25} /><circle cx={x} cy={y} r={s.r * (1 - p * 0.5)} fill={p < 0.4 ? '#ffe6a0' : '#ff9a3c'} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
