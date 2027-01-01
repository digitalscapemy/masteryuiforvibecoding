// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 700, Y = 540, NL = 41;
/** tombol logam dengan gelang LED: tombol berputar, LED mengikut. */
export const Z0938LedKnob: React.FC = () => {
  const t = useT();
  const k = 0.5 + 0.46 * wave(t, 1) + 0.03 * wave(t, 3), a = -140 + 280 * k;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#eceff1'], [0.5, '#cdd3d7'], [1, '#a5adb3']]} /><LG id="sk" u={[X - 330, Y - 330, X + 330, Y + 330]} s={[[0, '#ffffff'], [0.5, '#a9b2b8'], [1, '#5b646a']]} /><RG id="sh" u={[X + 60, Y + 80, 480]} s={[[0.55, '#2b3236', 0.55], [1, '#2b3236', 0]]} /><RG id="gl" s={[[0, '#7dffae', 0.95], [0.35, '#2fe07a', 0.5], [1, '#2fe07a', 0]]} /><RG id="tp" u={[X - 90, Y - 110, 420]} s={[[0, '#ffffff', 0.5], [1, '#ffffff', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(180, (i) => <path key={i} d={`M0 ${i * 6 + 3 * hs(i, 1)}H${W}`} stroke={i % 2 ? '#fff' : '#7d868c'} strokeWidth={1.2} opacity={0.1 + 0.22 * hs(i, 2)} />)}
        <circle cx={X} cy={Y} r={462} fill="#8f989e" opacity={0.35} /><circle cx={X} cy={Y} r={452} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7} /><circle cx={X} cy={Y} r={480} fill="url(#sh)" />
        {rg(NL, (i) => { const u = i / (NL - 1), q = (-140 + 280 * u - 90) / 57.3, p = pol(X, Y, 408, q), on = cl((k - u) * (NL - 1) + 1), red = u > 0.86; return <g key={i}><circle cx={p[0]} cy={p[1]} r={15} fill="#4b5459" /><circle cx={p[0]} cy={p[1]} r={12} fill={mix(red ? '#4a1a14' : '#15382a', red ? '#ff6a4a' : '#4fff95', on)} />{on > 0.1 && !red && <circle cx={p[0]} cy={p[1]} r={46} fill="url(#gl)" opacity={on * 0.75} />}<circle cx={p[0] - 3} cy={p[1] - 4} r={4} fill="#fff" opacity={0.3 + 0.6 * on} /></g>; })}
        <circle cx={X} cy={Y} r={336} fill="#3b4348" /><g transform={`rotate(${a} ${X} ${Y})`}>{rg(90, (i) => <rect key={i} x={X - 7} y={Y - 334} width={14} height={40} rx={4} fill={i % 2 ? '#7d878d' : '#4b5459'} transform={`rotate(${i * 4} ${X} ${Y})`} />)}</g><circle cx={X} cy={Y} r={336} fill="none" stroke="url(#sk)" strokeWidth={9} opacity={0.75} /><circle cx={X} cy={Y} r={294} fill="url(#sk)" />
        {rg(72, (i) => { const b = i * 5, l = Math.pow(Math.abs(Math.cos((b - 38) / 57.3 * 2)), 3), p = pol(X, Y, 282, b / 57.3), q = pol(X, Y, 282, (b + 5.3) / 57.3); return <path key={i} d={`M${X} ${Y}L${p[0]} ${p[1]}A282 282 0 0 1 ${q[0]} ${q[1]}Z`} fill={mix('#98a2a8', '#ffffff', l)} />; })}{rg(13, (i) => <circle key={i} cx={X} cy={Y} r={24 + i * 20} fill="none" stroke={i % 2 ? '#fff' : '#6b757b'} strokeWidth={1.4} opacity={0.35} />)}<circle cx={X} cy={Y} r={282} fill="url(#tp)" />
        <g transform={`rotate(${a} ${X} ${Y})`}><rect x={X - 11} y={Y - 262} width={22} height={96} rx={11} fill="#2b3236" /><rect x={X - 6} y={Y - 256} width={12} height={84} rx={6} fill="#4fff95" /></g>
        {[[1400, 300], [1560, 300], [1720, 300]].map(([x, y], i) => <g key={i}><circle cx={x + 5} cy={y + 8} r={46} fill="#2b3236" opacity={0.3} /><circle cx={x} cy={y} r={44} fill="url(#sk)" /><circle cx={x} cy={y} r={34} fill="#dfe4e7" /><circle cx={x} cy={y} r={9} fill={i === Math.floor(fr(t * 1) * 3) ? '#2fe07a' : '#8f989e'} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
