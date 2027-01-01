import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 690;
export const X0057JingleBellParts: React.FC = () => {
  const t = useT();

  const o = hold(t, 0.08, 0.26, 0.6, 0.78), sh = (t > 0.8 || t < 0.06 ? 1 : 0) * Math.sin(TAU * t * 30) * 9 * (t > 0.8 ? ss(0.8, 0.84, t) * (1 - 0) : 1 - ss(0, 0.06, t)), R = 210, top = -190 * o, bot = 190 * o, rat = o > 0.9 ? 16 * wave(t, 20) : 30 * wave(t, 24) * (1 - o);
  const ell = R * 0.2;
  return (
    <Svg bg="#f4ead6">
      <defs><RG id="b" c={['#fffaf0', '#f3e7cf .6', '#d6c19a']} x={0.37} y={0.42} r={0.85} /><RG id="t" c={['#fff8d6', '#f2c95c .35', '#c48a22 .72', '#7a4e0e']} x={0.36} y={0.22} r={0.95} /><RG id="d" c={['#ffe79a', '#dca63a .4', '#9a6616 .8', '#5c3a08']} x={0.36} y={0.02} r={1} /><RG id="in" c={['#5c3a08', '#8a5c16 .7', '#c48a22']} /><RG id="bl" c={['#ffffff', '#b9c3ca .4', '#5d6870']} x={0.34} y={0.3} r={0.75} /><RG id="s" c={['#7a5a24 0 .45', '#7a5a24 1 0']} /><LG id="rb" c={['#e0443c', '#a8242a']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={CX + 14} cy={980} rx={300 - 60 * o} ry={28} fill="url(#s)" />
      {seq(5).map((i) => <path key={i} d={`M1220 ${360 + i * 90}h${[420, 340, 380, 260, 320][i]}`} stroke="#c9b283" strokeWidth={i === 0 ? 20 : 11} strokeLinecap="round" opacity={0} />)}
      <path d={`M${CX} ${560 - 120 - 190 * o - 130}V${560 + 210 + 190 * o}`} stroke="#b08a4a" strokeWidth={3} strokeDasharray="5 13" strokeLinecap="round" opacity={o} />
      <g transform={`translate(${CX} 560) rotate(${sh})`}>
        <g transform={`translate(0 ${bot})`}><path d={`M${-R} 0A${R} ${R} 0 0 0 ${R} 0Z`} fill="url(#d)" /><path d={`M-16 ${R * 0.98}V${R * 0.42}M-${R * 0.84} ${R * 0.5}Q0 ${R * 0.78} ${R * 0.84} ${R * 0.5}`} stroke="#3a2406" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0} /><path d={`M0 ${R * 0.99}V${R * 0.36}`} stroke="#3a2406" strokeWidth={17} strokeLinecap="round" /><circle cy={R * 0.34} r={27} fill="#3a2406" /><path d={`M${-R * 0.72} ${R * 0.62}Q0 ${R * 0.96} ${R * 0.72} ${R * 0.62}`} stroke="#3a2406" strokeWidth={15} fill="none" strokeLinecap="round" /><ellipse rx={R} ry={ell} fill="url(#in)" opacity={Math.min(1, o * 8)} /><ellipse rx={R - 14} ry={ell - 6} fill="#4a2e06" opacity={Math.min(1, o * 8)} /></g>
        <g transform={`translate(${rat * 0.6} ${Math.abs(rat) * 0.3})`} opacity={Math.min(1, o * 6)}><circle r={56} fill="url(#bl)" /><ellipse cx={-18} cy={-22} rx={14} ry={8} fill="#fff" transform="rotate(-35 -18 -22)" />{o > 0.9 && [-1, 1].map((q) => <path key={q} d={`M${q * 74} -26q${q * 14} 26 0 52M${q * 92} -36q${q * 20} 36 0 72`} stroke="#b08a4a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.4 + 0.4 * wave(t, 20)} />)}</g>
        <g transform={`translate(0 ${top})`}><path d={`M${-R} 0A${R} ${R} 0 0 1 ${R} 0A${R} ${ell} 0 0 1 ${-R} 0Z`} fill="url(#t)" /><path d={`M${-R * 0.72} -96C${-R * 0.5} -160 -60 -186 -20 -192`} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.75} />{[-1, 1].map((q) => <g key={q} transform={`translate(${q * 96} -70)`}><path d={star(0, 0, 27, 11)} fill="#8a5a12" opacity={0.65} /></g>)}<path d={star(0, -66, 40, 17)} fill="#8a5a12" opacity={0.6} />
          <path d={`M${-R - 6} -6A${R + 6} ${ell} 0 0 0 ${R + 6} -6V12A${R + 6} ${ell} 0 0 1 ${-R - 6} 12Z`} fill="url(#t)" stroke="#8a5a12" strokeWidth={2} /></g>
        <g transform={`translate(0 ${-R - 360 * o})`}><path d="M-24 8C-34 -46 34 -46 24 8" stroke="#c48a22" strokeWidth={15} fill="none" /><path d="M-24 4C-32 -42 30 -44 22 0" stroke="#ffe79a" strokeWidth={4} fill="none" /></g>
      </g>
      {[[-R - 60, top - 60 + 560, -150], [-90, 560, -240], [-R - 40, bot + 600, -150]].map(([x, y, l], i) => <g key={i} opacity={ss(0.85, 1, o)}><path d={`M${CX + x} ${y}h${l}`} stroke="#b08a4a" strokeWidth={3} /><circle cx={CX + x} cy={y} r={7} fill="#b08a4a" /><circle cx={CX + x + l - 26} cy={y} r={26} fill="none" stroke="#b08a4a" strokeWidth={4} /><circle cx={CX + x + l - 26} cy={y} r={11} fill={['#f2c95c', '#8d979e', '#c48a22'][i]} /></g>)}
      {rg(5, 20, (r, i) => { const p = mod(r() + t); return <path key={i} d={star(r() * W, p * 1140 - 30, 7 + r() * 9, 3, 4)} fill="#d9ae55" opacity={0.5 * Math.sin(p * Math.PI)} />; })}
    </Svg>
  );
};
