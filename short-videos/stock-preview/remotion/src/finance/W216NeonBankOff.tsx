import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Papan neon ikon bank di dinding bata: tiub menyala satu demi satu, berkelip lalu mati. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const BR = many(2, 15 * 22, (r, i) => ({x: (i % 15) * 140 - 70 + (Math.floor(i / 15) % 2) * 70, y: Math.floor(i / 15) * 50, k: r(), o: r()}));
type TB = {d: string; c: string; on: number; off: number; fl: number};
const T: TB[] = [
  {d: 'M330 420L640 230L950 420Z', c: '#ff4fa3', on: 0.02, off: 0.74, fl: 0.68}, {d: 'M310 470H970', c: '#ff4fa3', on: 0.05, off: 0.7, fl: 0.6},
  ...[400, 560, 720, 880].map((x, i) => ({d: `M${x - 26} 520H${x + 26}M${x - 14} 520V760M${x + 14} 520V760M${x - 26} 760H${x + 26}`, c: '#4fe3ff', on: 0.09 + i * 0.035, off: [0.56, 0.44, 0.62, 0.5][i], fl: [0.5, 0.36, 0.57, 0.45][i]})),
  {d: 'M330 810H950M290 850H990', c: '#a56bff', on: 0.23, off: 0.78, fl: 0.74}, {d: 'M640 310a34 34 0 1 1 -.1 0', c: '#ffd24a', on: 0.27, off: 0.86, fl: 0.8},
];

export const W216NeonBankOff: React.FC = () => {
  const t = (useT() + 0.38) % 1;
  const lev = (b: TB, i: number) => { let v = ss(b.on, b.on + 0.008, t) - ss(b.off, b.off + 0.01, t); if (t > b.on && t < b.on + 0.05) v *= Math.sin(t * 900 + i) > -0.2 ? 1 : 0.25; if (t > b.fl && t < b.off) v *= Math.sin(t * 620 + i * 2) > 0.1 ? 0.95 : 0.2; return v; };
  const lv = T.map(lev), all = lv.reduce((a, b) => a + b, 0) / T.length;
  return (
    <AbsoluteFill style={{background: '#160d22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('v', '#0b0613 0 0', '#0b0613 1 .85')}{G('gp', '#ff4fa3 0 .5', '#ff4fa3 1 0')}{G('gc', '#4fe3ff 0 .42', '#4fe3ff 1 0')}{G('gv', '#a56bff 0 .5', '#a56bff 1 0')}{L('fl', 1, '#1a1026', '#07040d')}
        </defs>
        <rect width={W} height={H} fill="#1c1129" />
        {BR.map((b, i) => <g key={i}><rect x={b.x + 3} y={b.y + 3} width={134} height={44} rx={3} fill={mix('#3a2342', '#57304c', b.k)} /><path d={`M${b.x + 5} ${b.y + 5}h130`} stroke="#8a5a80" strokeWidth={2} opacity={0.3 * b.o} />{b.o > 0.8 && <rect x={b.x + 3} y={b.y + 3} width={134} height={44} fill="#0b0613" opacity={0.35} />}</g>)}
        <ellipse cx={640} cy={400} rx={760} ry={480} fill="url(#gp)" opacity={(lv[0] + lv[1]) / 2} /><ellipse cx={640} cy={640} rx={640} ry={420} fill="url(#gc)" opacity={(lv[2] + lv[3] + lv[4] + lv[5]) / 4} /><ellipse cx={640} cy={850} rx={700} ry={260} fill="url(#gv)" opacity={lv[6]} />
        <rect y={984} width={W} height={100} fill="url(#fl)" /><ellipse cx={640} cy={1000} rx={560} ry={50} fill="url(#gv)" opacity={all * 0.9} />
        {[[400, 520], [880, 520], [640, 230], [330, 810], [950, 810]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q${(i - 2) * 26} -120 ${i > 2 ? 240 - i * 30 : 60} ${-y + 10}`} stroke="#0b0613" strokeWidth={7} fill="none" opacity={0.8} />)}
        {T.map((b, i) => { const v = lv[i]; return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={b.d} stroke="#07040d" strokeWidth={17} opacity={0.55} transform="translate(12 16)" /><path d={b.d} stroke={mix('#4a3a55', b.c, v)} strokeWidth={36} opacity={v * 0.16} /><path d={b.d} stroke={b.c} strokeWidth={24} opacity={v * 0.3} />
          <path d={b.d} stroke={mix('#54435f', b.c, v)} strokeWidth={13} /><path d={b.d} stroke={mix('#8b7898', '#ffffff', v)} strokeWidth={5} opacity={0.35 + v * 0.65} /></g>; })}
        {seq(14).map((i) => { const b = 0.7 + (i % 7) * 0.012, u = (t - b) / 0.06; return u > 0 && u < 1 ? <path key={i} d={`M${950 + (i * 37) % 60 * u} ${470 + u * u * 300 + (i % 5) * 12}l${4 + i % 4} 12`} stroke="#ffe9a8" strokeWidth={4} opacity={1 - u} strokeLinecap="round" /> : null; })}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
