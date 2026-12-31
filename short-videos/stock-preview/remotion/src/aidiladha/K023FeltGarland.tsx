import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Biri-biri felt berkalung bunga dari depan: gentian halus di tepi, kalung berayun, kelopak gugur. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const fuzz = (cx: number, cy: number, rx: number, ry: number, n: number, seed: number, l = 9) => { const r = mulberry32(seed); return Array.from({length: n}, () => { const a = r() * TAU, k = 0.94 + r() * 0.08, b = a + (r() - 0.5) * 1.6; return `M${f1(cx + Math.cos(a) * rx * k)} ${f1(cy + Math.sin(a) * ry * k)}q${f1(Math.cos(b) * l * 0.6)} ${f1(Math.sin(b) * l * 0.4)} ${f1(Math.cos(b) * l * (0.6 + r()))} ${f1(Math.sin(b) * l * (0.6 + r()))}`; }).join(''); };
const Ball: React.FC<{x: number; y: number; r: number; g: string; c: string; s: number; ry?: number}> = ({x, y, r, g, c, s, ry = r}) => <g><ellipse cx={x + 6} cy={y + 12} rx={r} ry={ry} fill="#7a3d4a" opacity={0.18} /><ellipse cx={x} cy={y} rx={r} ry={ry} fill={`url(#${g})`} /><path d={fuzz(x, y, r, ry, Math.round(r * 1.1), s)} stroke={c} strokeWidth={1.8} fill="none" opacity={0.8} strokeLinecap="round" /></g>;
const Flower: React.FC<{x: number; y: number; s: number; c: string; d: string; a: number; k: number}> = ({x, y, s, c, d, a, k}) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})`}><circle r={34} cx={4} cy={8} fill="#7a3d4a" opacity={0.22} />{Array.from({length: k}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / k})`}><ellipse cy={-21} rx={15} ry={20} fill={d} /><ellipse cx={-1.5} cy={-22} rx={12} ry={17} fill={c} /><path d="M0 -8V-30" stroke={d} strokeWidth={2.4} strokeDasharray="4 4" /></g>)}<circle r={12} fill="#f5b53d" /><circle r={7} cx={-2} cy={-2} fill="#ffd77a" /></g>;
const WOOL = (() => { const r = mulberry32(6), o: {x: number; y: number; r: number}[] = []; for (let i = 0; i < 54; i++) { const a = i * 2.39996, q = Math.sqrt((i + 0.5) / 54); o.push({x: Math.cos(a) * 262 * q, y: Math.sin(a) * 216 * q, r: 62 + r() * 16}); } return o.sort((a, b) => a.y - b.y); })();
export const K023FeltGarland: React.FC = () => {
  const t = useT(), X = 1250, br = wave(t, 2) * 5, tilt = wave(t, 1) * 3.4, bl = 1 - 0.92 * Math.max(pulse(t, 0.2, 0.011), pulse(t, 0.62, 0.011), pulse(t, 0.665, 0.011));
  const GAR = Array.from({length: 13}, (_, i) => { const u = i / 12 - 0.5, sw = wave(t, 2, -Math.abs(u) * 0.2) * 9; return {x: u * 470 + sw * (1 - Math.abs(u) * 1.6), y: 150 + (1 - (u * 2) ** 2) * 150 - 90, a: wave(t, 2, i * 0.08) * 12 + i * 31, i}; });
  const FC = [['#ff8fa3', '#d95f7c'], ['#fff3e6', '#e3c9b4'], ['#c94f6d', '#93304c'], ['#ffc2a1', '#e08d66'], ['#a7c98a', '#6f9a58']];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {[['wl', '#fffdf7', '#f7ead6', '#d3b59a'], ['fc', '#6a4a44', '#4d342f', '#33211e'], ['mz', '#f3c3b0', '#e09f8c', '#b8705f'], ['tb', '#ffd3cf', '#f7aeb0', '#e88f98'], ['hr', '#f3d5a2', '#cf9d5e', '#8d6233']].map(([id, a, b, c]) => <radialGradient key={id} id={id} cx=".36" cy=".3" r=".85"><stop offset="0" stopColor={a} /><stop offset=".55" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>)}
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd9d2" /><stop offset="1" stopColor="#f3a9ae" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#8c3b4b" stopOpacity=".6" /><stop offset="1" stopColor="#8c3b4b" stopOpacity="0" /></radialGradient>
          <pattern id="fx" width="200" height="200" patternUnits="userSpaceOnUse">{Array.from({length: 130}, (_, i) => <path key={i} d={`M${(i * 67) % 200} ${(i * 113) % 200}q${(i % 9) - 4} ${(i % 7) - 3} ${((i * 5) % 15) - 7} ${((i * 3) % 13) - 6}`} stroke={i % 2 ? '#fff' : '#a8505f'} strokeWidth={1.4} fill="none" opacity={i % 2 ? 0.35 : 0.14} />)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={820} width={W} height={260} fill="#ee929b" /><path d="M0 820H1920" stroke="#f9c4c4" strokeWidth={5} /><path d="M0 846H1920" stroke="#fff" strokeWidth={4} strokeDasharray="26 18" opacity={0.6} />
        <rect width={W} height={H} fill="url(#fx)" />
        {/* bunting felt belakang */}
        <path d="M-20 70Q480 190 960 90T1940 110" stroke="#c94f6d" strokeWidth={6} fill="none" />{Array.from({length: 17}, (_, i) => { const x = 40 + i * 116, y = 74 + 52 * Math.sin((x / 960) * Math.PI) * (x < 960 ? 1 : -0.25) + (x > 960 ? 26 : 0); return <g key={i} transform={`translate(${x} ${y + 6}) rotate(${wave(t, 2, i * 0.09) * 6})`}><path d="M-38 0H38L0 74Z" fill={FC[i % 5][0]} /><path d="M-29 7H29L0 60Z" fill="none" stroke={FC[i % 5][1]} strokeWidth={3} strokeDasharray="7 6" /></g>; })}
        <ellipse cx={X + 10} cy={940} rx={430} ry={62} fill="url(#sh)" />
        {[[-150, 760], [150, 760], [-86, 790], [86, 790]].map(([x, y], i) => <g key={i}><rect x={X + x - 36} y={y - 60} width={72} height={i > 1 ? 210 : 176} rx={34} fill="url(#fc)" /><rect x={X + x - 38} y={y + (i > 1 ? 104 : 70)} width={76} height={46} rx={20} fill="#241614" /></g>)}
        <g transform={`translate(${X} ${600 + br * 0.5}) scale(${1 + br * 0.0012} ${1 - br * 0.0012})`}>{WOOL.map((w, i) => <Ball key={i} x={w.x} y={w.y} r={w.r} g="wl" c="#fffaf0" s={i + 3} />)}</g>
        <g transform={`translate(${X} ${430 + br}) rotate(${tilt} 0 120)`}>
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}>
            <g transform={`rotate(${wave(t, 3, s * 0.1) * 6 + 12} 104 -10)`}><Ball x={176} y={0} r={86} ry={38} g="fc" c="#7d5a52" s={71} /><ellipse cx={184} cy={6} rx={56} ry={20} fill="#f0a9a0" /></g>
            {Array.from({length: 11}, (_, i) => { const a = -2.2 + i * 0.52, q = 98 - i * 6.6; return <Ball key={i} x={150 + Math.cos(a) * q} y={-104 + Math.sin(a) * q} r={39 - i * 2.6} g="hr" c="#f7e3bd" s={i + 90} />; })}</g>)}
          <Ball x={0} y={30} r={128} ry={164} g="fc" c="#7d5a52" s={33} />
          {[[-66, -112, 50], [0, -140, 60], [66, -112, 50], [-30, -96, 44], [34, -92, 44]].map(([x, y, r], i) => <Ball key={i} x={x} y={y} r={r} g="wl" c="#fffaf0" s={i + 50} />)}
          <Ball x={0} y={128} r={74} ry={54} g="mz" c="#f7d3c4" s={44} /><path d="M-26 112q12 -12 22 4M26 112q-12 -12 -22 4M0 126V146M-22 150Q0 168 22 150" stroke="#7a3d33" strokeWidth={6.5} fill="none" strokeLinecap="round" />
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 62} 14) scale(1 ${bl})`}><circle r={23} fill="#120b0a" /><circle cx={-7} cy={-8} r={7.5} fill="#fff" /><circle cx={8} cy={8} r={3.4} fill="#fff" opacity={0.7} /></g>)}
          {[-1, 1].map((s) => <ellipse key={s} cx={s * 92} cy={70} rx={24} ry={15} fill="#ff8f9a" opacity={0.5} />)}
        </g>
        <g transform={`translate(${X} ${570 + br * 0.7})`}><path d={curve(GAR.map((g): Pt => [g.x, g.y]), false)} stroke="#6f9a58" strokeWidth={13} fill="none" />{GAR.map((g) => <g key={g.i}><path transform={`translate(${g.x} ${g.y}) rotate(${g.a + 60})`} d="M0 0C24 -26 58 -22 70 0C56 18 24 20 0 0Z" fill="#8dbb70" stroke="#6f9a58" strokeWidth={3} /></g>)}{GAR.map((g) => <Flower key={g.i} x={g.x} y={g.y} s={g.i % 2 ? 1.1 : 1.42} c={FC[g.i % 4][0]} d={FC[g.i % 4][1]} a={g.a} k={g.i % 2 ? 5 : 7} />)}</g>
        {Array.from({length: 18}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1, x = ((i * 211) % 1860) + Math.sin(u * TAU + i) * 60, y = -40 + u * 1060; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(u * 420 + i * 50)}) scale(${0.8 + (i % 3) * 0.3})`} opacity={Math.min(1, (1 - u) * 9)}><path d="M0 -20C18 -16 18 12 0 20C-18 12 -18 -16 0 -20Z" fill={FC[i % 4][1]} /><path d="M-1 -17C13 -13 13 9 -1 16C-14 9 -14 -13 -1 -17Z" fill={FC[i % 4][0]} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
