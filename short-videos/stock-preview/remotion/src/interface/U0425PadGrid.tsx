// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, pulse, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** pengawal muzik dengan pad cahaya | pad menyala ikut corak irama | studio muzik | condong | neon | merah jambu, sian | atas */
export const U0425PadGrid: React.FC = () => {
  const t = useT();
  const P = (u, v) => { const k = 1 / (1 + 0.55 * (1 - v)); return [960 + (u - 0.5) * 1560 * k, 330 + 660 * (v * k * 1 + 0) * 1.0 + 40 * v]; };
  const qd = (u, v, w, h) => pts([P(u, v), P(u + w, v), P(u + w, v + h), P(u, v + h)]);
  const st = fr(t * 8) , beat = Math.floor(t * 16 + 1e-6);
  const lit = (x, y) => { const a = pulse(fr(t * 4 - x / 12), 0.5, 0.1), b = pulse(fr(t * 2 - Math.hypot(x - 5.5, y - 2) / 7), 0.5, 0.12), r = mulberry32(x * 13 + y * 7 + 1)(); return cl(Math.max(b, y === Math.floor(r * 5) ? a : 0, 0.5 * pulse(fr(t * 4 + r), 0.5, 0.08))); };
  return (
    <AbsoluteFill style={{background: '#07060f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#1a0f33,#0a0716,#050409" /><LG id="bd" c="#2a2540,#15122a" /><RG id="gl" c="#ff3fa488,#ff3fa400" /><RG id="g2" c="#2fe3ff88,#2fe3ff00" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={500} cy={420} rx={760} ry={300} fill="url(#gl)" opacity={0.4 + 0.2 * wave(t, 4)} /><ellipse cx={1420} cy={420} rx={760} ry={300} fill="url(#g2)" opacity={0.4 - 0.2 * wave(t, 4)} />
        <path d={qd(0.02, 0, 0.96, 1)} fill="#0b0918" transform="translate(0 34)" /><path d={qd(0.02, 0, 0.96, 1)} fill="url(#bd)" stroke="#5c4f8f" strokeWidth={4} />
        {A(60, (i) => { const x = i % 12, y = Math.floor(i / 12), k = lit(x, y), c = (x + y) % 3 === 0 ? '#2fe3ff' : (x + y) % 3 === 1 ? '#ff3fa4' : '#a65cff', d = qd(0.055 + x * 0.0745, 0.25 + y * 0.142, 0.064, 0.115); return <g key={i}><path d={d} fill="none" stroke={c} strokeWidth={22} strokeLinejoin="round" opacity={0.28 * k} /><path d={d} fill={col('#1d1936', c, 0.12 + 0.88 * k)} stroke={c} strokeWidth={4} strokeLinejoin="round" strokeOpacity={0.45 + 0.55 * k} /></g>; })}
        {A(8, (i) => { const [x, y] = P(0.105 + i * 0.113, 0.12), a = 130 * wave(t, 1 + (i % 2), i * 0.2), c = i % 2 ? '#2fe3ff' : '#ff3fa4'; return <g key={i} transform={`translate(${x} ${y}) scale(1 .62)`}><circle r={44} fill="#0b0918" /><circle r={44} fill="none" stroke={c} strokeWidth={7} strokeDasharray={`${(a + 135) / 360 * 276} 400`} transform="rotate(135)" /><circle cy={-10} r={32} fill="#37304f" /><path d="M0 -14V-38" stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`translate(0 -10) rotate(${a}) translate(0 12)`} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
