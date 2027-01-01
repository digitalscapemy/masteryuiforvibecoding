// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (h: string) => (h[0] === '#' ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g)!.map(Number));
const mix = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(lp(v, q[i], cl(k)))).join(',')})`; };
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const O = [690, 680], I = (x, y, z) => [O[0] + (x - y) * 0.7, O[1] + (x + y) * 0.4 - z * 0.76], S = 300, Z = 560;
/** kubus kaca dengan cuaca mini berganti: awan, hujan dan matahari dalam kubus. */
export const Z0947WeatherCube: React.FC = () => {
  const t = useT();
  const P = (q) => pl(q.map((v) => I(...v))), rn = ss(0.3, 0.42, t) * (1 - ss(0.66, 0.78, t)), sn = 1 - rn, a = t * TAU, su = I(210 * Math.cos(a * 1 + 2.2) * 0.3 - 120, 120, 430 + 60 * sn), CLD = [[-60, -40, 440, 1.05, 0], [110, 60, 400, 0.85, 0.3], [-120, 120, 380, 0.7, 0.6]];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#d9f5ec'], [1, '#a4ddd0']]} /><LG id="in" u={[0, 100, 0, 900]} s={[[0, mix('#8fd4f7', '#3c4a78', rn)], [1, mix('#e2f6ff', '#7c8fb8', rn)]]} /><RG id="sg" s={[[0, '#fff3b0', 1], [0.35, '#ffd95c', 0.45], [1, '#ffd95c', 0]]} /><LG id="gl" s={[[0, '#fff', 0.3], [1, '#fff', 0.06]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={P([[-430, -430, -90], [430, -430, -90], [430, 430, -90], [-430, 430, -90]])} fill="#3f9485" opacity={0.28} transform="translate(0 46)" />
        <path d={P([[-360, 360, 0], [360, 360, 0], [360, 360, -70], [-360, 360, -70]])} fill="#1f3a68" /><path d={P([[360, -360, 0], [360, 360, 0], [360, 360, -70], [360, -360, -70]])} fill="#142a50" /><path d={P([[-360, -360, 0], [360, -360, 0], [360, 360, 0], [-360, 360, 0]])} fill="#2d5190" />{rg(5, (i) => { const p = I(-240 + i * 120, 361, -36); return <circle key={i} cx={p[0]} cy={p[1]} r={9} fill={['#ffd95c', '#ffd95c', '#6fd0ff', '#6fd0ff', '#ffd95c'][i]} opacity={0.25 + 0.75 * (i === 2 || i === 3 ? rn : sn)} />; })}
        <path d={P([[-S, -S, 0], [S, -S, 0], [S, -S, Z], [-S, -S, Z]])} fill="url(#in)" /><path d={P([[-S, -S, 0], [-S, S, 0], [-S, S, Z], [-S, -S, Z]])} fill="url(#in)" opacity={0.9} /><path d={P([[-S, -S, 2], [S, -S, 2], [S, S, 2], [-S, S, 2]])} fill={mix('#4fb8e0', '#2f6ca0', rn)} />{rg(5, (i) => { const k = fr(t * 2 + i / 5), q = 190 + 110 * k; return <path key={i} d={P(rg(32, (j) => [Math.max(-S, Math.min(S, q * Math.cos(j / 32 * TAU))), Math.max(-S, Math.min(S, q * Math.sin(j / 32 * TAU))), 3]))} fill="none" stroke="#fff" strokeWidth={3} opacity={0.4 * Math.sin(Math.PI * k)} />; })}
        {/* pulau */}<path d={P(rg(28, (i) => { const q = 190 + 16 * Math.sin(i * 1.9); return [q * Math.cos(i / 28 * TAU), q * Math.sin(i / 28 * TAU), 6]; }))} fill="#f3dca0" /><path d={P(rg(28, (i) => { const q = 158 + 14 * Math.sin(i * 1.9); return [q * Math.cos(i / 28 * TAU), q * Math.sin(i / 28 * TAU), 26]; }))} fill="#58c07c" /><path d={`M${I(-70, -60, 26).join(' ')}Q${I(-40, -40, 200).join(' ')} ${I(70, 30, 26).join(' ')}Q${I(20, 20, 10).join(' ')} ${I(-70, -60, 26).join(' ')}`} fill="#46a869" />{[[80, -70, 1], [110, 20, 0.8], [-20, 100, 0.9], [40, 110, 0.7]].map(([x, y, s], i) => { const p = I(x, y, 26); return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s}) rotate(${(2 + 4 * rn) * wave(t, 3, i * 0.2)})`}><rect x={-5} y={-30} width={10} height={32} fill="#7a5230" /><path d="M0 -130L34 -24H-34Z" fill="#2f8f5c" /><path d="M0 -130L34 -24H0Z" fill="#3fae72" /></g>; })}{(() => { const p = I(-90, 50, 26); return <g transform={`translate(${p[0]} ${p[1]})`}><path d="M-34 -4V-46L0 -76L34 -46V-4L0 12Z" fill="#fff" /><path d="M0 12V-36L34 -52V-4Z" fill="#dfe7ee" /><path d="M-42 -44L0 -84L42 -52L6 -30Z" fill="#ef6f55" /><rect x={-22} y={-36} width={14} height={18} fill="#ffd95c" opacity={0.4 + 0.6 * rn} /></g>; })()}
        <circle cx={su[0]} cy={su[1]} r={210} fill="url(#sg)" opacity={sn} /><circle cx={su[0]} cy={su[1]} r={52} fill="#ffd23c" opacity={0.15 + 0.85 * sn} />{rg(10, (i) => <path key={i} d="M0 -68V-90" stroke="#ffd23c" strokeWidth={9} strokeLinecap="round" opacity={sn} transform={`translate(${su[0]} ${su[1]}) rotate(${i * 36 + t * 360})`} />)}
        {rg(54, (i) => { const x = (hs(i, 1) - 0.5) * 420, y = (hs(i, 2) - 0.5) * 420, k = fr(t * 6 + hs(i, 3)), p = I(x, y, lp(380, 20, k)); return <path key={i} d={`M${p[0]} ${p[1]}l-3 -26`} stroke="#dff2ff" strokeWidth={4} strokeLinecap="round" opacity={rn * 0.9} />; })}
        {CLD.map(([x, y, z, s, p], i) => { const c = I(x + 70 * wave(t, 1, p), y, z), C = mix('#ffffff', '#7f8cb0', rn), D = mix('#dbe9f3', '#5c688f', rn); return <g key={i} transform={`translate(${c[0]} ${c[1]}) scale(${s * (0.72 + 0.34 * rn)})`}><path d="M-120 34a40 40 0 0 1 8-78a64 64 0 0 1 118-26a54 54 0 0 1 86 34a36 36 0 0 1 20 70Z" fill={C} /><path d="M-120 34a40 40 0 0 1-32-44q50 30 120 18t140-8a36 36 0 0 1 4 34Z" fill={D} /></g>; })}
        {[0.47, 0.58].map((q, i) => { const k = pulse(t, q, 0.008) + 0.7 * pulse(t, q + 0.02, 0.006), c = I(-20 + i * 120, 20, 350); return k > 0.03 && <g key={i} opacity={Math.min(1, k)}><path d={`M${c[0]} ${c[1]}l-34 78h30l-18 84 66-108h-32l24-54Z`} fill="#fff3a0" /></g>; })}
        <path d={P([[-S, S, 0], [S, S, 0], [S, S, Z], [-S, S, Z]])} fill="url(#gl)" /><path d={P([[S, -S, 0], [S, S, 0], [S, S, Z], [S, -S, Z]])} fill="#1f4a80" opacity={0.1} /><path d={P([[-S, -S, Z], [S, -S, Z], [S, S, Z], [-S, S, Z]])} fill="#fff" opacity={0.22} stroke="#fff" strokeWidth={6} /><path d={pl([I(-S, S, Z), I(-S, S, 0), I(S, S, 0), I(S, -S, 0), I(S, -S, Z)], 0) + pl([I(S, S, 0), I(S, S, Z)], 0)} stroke="#fff" strokeWidth={6} fill="none" strokeLinejoin="round" /><path d={P([[-S + 50, S, Z - 50], [-S + 150, S, Z - 50], [-S + 50, S, Z - 330]])} fill="#fff" opacity={0.3} />
      </svg>
    </AbsoluteFill>
  );
};
