// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Lengkung licin melalui titik (Catmull-Rom). */
const sm = (P: number[][], z = false) => { const n = P.length, g = (i: number) => (z ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]); let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const X = 1260, r = mulberry32(14), ST = rg(150, () => [X + (r() - 0.5) * 900, r() * 1080, 1 + r() * 3.6, r()]), CLD = [[250, 250, 1.2], [700, 130, 0.8], [520, 560, 1], [1720, 220, 1.1], [180, 830, 1.3], [1690, 700, 1.25], [880, 860, 0.9]];
const Cloud = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-130 30a40 40 0 0 1 14-76a62 62 0 0 1 112-30a54 54 0 0 1 92 28a40 40 0 0 1 30 78Z" fill="#fff" /><path d="M-130 30a40 40 0 0 1-22-50q60 34 130 20t140-10a40 40 0 0 1 0 40Z" fill="#bfdcf2" opacity={0.8} /></g>;
/** zip membuka langit siang mendedahkan bintang: zip turun dan naik. */
export const Z0832SkyZipper: React.FC = () => {
  const t = useT();
  const o = 0.5 - 0.5 * Math.cos(TAU * t), ys = lp(150, 960, o), wd = (y) => y > ys ? 0 : 330 * Math.pow(1 - y / ys, 0.75) * Math.min(1, ys / 760) * (1 + 0.03 * wave(t, 2, y / 900)), E = rg(41, (i) => ys * i / 40), L = E.map((y) => [X - wd(y) - 10, y]), R = E.map((y) => [X + wd(y) + 10, y]);
  const Teeth = ({s}) => { const N = 48; return <g>{rg(N, (i) => { const y = i * 23 + 6, w = wd(y), x = X + s * (w + 7), d = (wd(y + 4) - wd(y - 4)) / 8, a = -Math.atan(d) * 57.3 * s; return <rect key={i} x={s > 0 ? -17 : -7} y={(s > 0 ? 0 : 11.5) - 4} width={24} height={9} rx={3} fill={i % 2 ? '#f5d98a' : '#dcae4c'} stroke="#8a6420" strokeWidth={1.5} transform={`translate(${x} ${y}) rotate(${a})`} />; })}</g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="d" s={[[0, '#3f9be6'], [0.6, '#8fd0f7'], [1, '#d8f1fc']]} /><RG id="n" u={[X, 380, 700]} s={[[0, '#6a3fb5'], [0.4, '#2b1c6e'], [1, '#070620']]} /><RG id="ga" s={[[0, '#fff'], [0.2, '#ffc8ec', 0.8], [0.6, '#9d6bff', 0.3], [1, '#9d6bff', 0]]} /><LG id="g" h s={[[0, '#fff0b8'], [0.5, '#d9a441'], [1, '#8d6420']]} /></defs>
        <rect width={W} height={H} fill="url(#n)" />
        {ST.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill={i % 5 ? '#fff' : '#ffd99a'} opacity={0.55 + 0.45 * wave(t, 1 + (i % 4), s[3])} />)}
        <g transform={`translate(${X} 270) rotate(-24)`}><ellipse rx={290} ry={100} fill="url(#ga)" />{rg(2, (k) => <path key={k} d={sm(rg(14, (i) => { const a = i * 0.42 + k * Math.PI + t * TAU, q = 20 + i * 18; return [q * Math.cos(a), q * 0.34 * Math.sin(a)]; }))} fill="none" stroke="#ffe3f6" strokeWidth={12} strokeLinecap="round" opacity={0.5} />)}<ellipse rx={36} ry={22} fill="#fff" /></g><circle cx={X + 90} cy={560} r={46} fill="#ff9d6b" /><path d={`M${X + 52} 540q40 16 82 4M${X + 46} 566q46 18 90 2`} stroke="#d9683e" strokeWidth={8} fill="none" />
        {[0, 1].map((k) => { const P = k ? R : L, d = k ? `${pl(P, 0)}L${X} ${H}H${W}V-10Z` : `${pl(P, 0)}L${X} ${H}H0V-10Z`; return <g key={k}><path d={d} fill="#04103a" opacity={0.35} transform={`translate(${k ? -16 : 16} 10)`} /><clipPath id={`c${k}`}><path d={d} /></clipPath><g clipPath={`url(#c${k})`}><rect width={W} height={H} fill="url(#d)" />{CLD.map(([x, y, s], i) => <Cloud key={i} x={x + 40 * wave(t, 1, i * 0.17)} y={y} s={s} />)}<path d={pl(P.concat([[X, H]]), 0)} fill="none" stroke="#1f6fb8" strokeWidth={70} opacity={0.25} /><path d={pl(P.concat([[X, H]]), 0)} fill="none" stroke="#2f80c8" strokeWidth={34} /><path d={pl(P.concat([[X, H]]), 0)} fill="none" stroke="#fff" strokeWidth={46} strokeDasharray="0" opacity={0.12} /></g></g>; })}
        <Teeth s={-1} /><Teeth s={1} />
        <g transform={`translate(${X} ${ys})`}><path d="M-34-46Q0-62 34-46L26 34Q0 46-26 34Z" fill="url(#g)" stroke="#7a5418" strokeWidth={4} /><rect x={-11} y={-34} width={22} height={44} rx={9} fill="#8d6420" /><g transform={`rotate(${7 * wave(t, 3)})`}><path d="M-13-10h26v36h-26Z" fill="#dcae4c" stroke="#7a5418" strokeWidth={3} /><path d="M-24 24h48l8 118q-32 26-64 0Z" fill="url(#g)" stroke="#7a5418" strokeWidth={4} /><path d="M-13 52h26l4 70q-17 12-34 0Z" fill="#2f80c8" stroke="#7a5418" strokeWidth={3} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
