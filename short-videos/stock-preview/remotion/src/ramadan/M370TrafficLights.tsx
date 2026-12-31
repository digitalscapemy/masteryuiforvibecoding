import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lampu isyarat bersimbol bulan sabit, bintang dan tanglung bertukar merah-hijau-kuning; bokeh trafik malam mengalir di belakang. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(3701);
const BK = N(70, (i) => ({x: r(), y: i < 26 ? 760 + r() * 240 : 100 + r() * 620, s: 24 + r() * 62, k: i < 26 ? (i % 2 ? 1 : -1) : 0, c: ['255,170,70', '255,70,60', '120,200,255', '255,226,170', '90,220,160'][Math.floor(r() * 5)], p: r(), o: 0.2 + r() * 0.35}));
const ST = [['255,60,48', '#ff4a3c'], ['255,190,60', '#ffbf3c'], ['60,240,150', '#3cf09a']];
// merah 0-.42, hijau .42-.84, kuning .84-1
const on = (k: number, t: number) => { const e = (a: number, b: number) => { const d = ((t - a) % 1 + 1) % 1, L = b - a; return d < L ? Math.min(1, d / 0.012) : Math.max(0, 1 - (d - L) / 0.016); }; return k === 0 ? e(0, 0.42) : k === 2 ? e(0.42, 0.84) : e(0.84, 1); };
const SYM = ['M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z', 'M0 -96L28 -34L96 -28L44 16L60 82L0 46L-60 82L-44 16L-96 -28L-28 -34Z', 'M-34 -70H34L66 0L34 70H-34L-66 0ZM0 -70V-100M0 70V100'];
const Lite: React.FC<{x: number; y: number; s: number; t: number; ph: number; id: string}> = ({x, y, s, t, ph, id}) => {
  const tt = (t + ph) % 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${wave(t, 2, ph) * 1.8}) scale(${s})`}><path d="M-12 -120H12V10H-12Z" fill="#10131f" /><rect x={-150} y={0} width={300} height={800} rx={54} fill={`url(#bd${id})`} stroke="#0a0c15" strokeWidth={8} /><rect x={-132} y={18} width={264} height={764} rx={40} fill="none" stroke="#5b6480" strokeWidth={4} opacity={0.6} />
      {N(3, (k) => { const o = on(k, tt), cy = 140 + k * 260; return <g key={k} transform={`translate(0 ${cy})`}><circle r={330} fill={`url(#h${k})`} opacity={o} /><circle r={112} fill="#07080f" /><circle r={100} fill="#161a28" /><circle r={100} fill={`rgb(${ST[k][0]})`} opacity={0.1 + 0.32 * o} />{N(9, (i) => N(9, (j) => { const px = (i - 4) * 21, py = (j - 4) * 21; return Math.hypot(px, py) < 94 ? <circle key={i + '-' + j} cx={px} cy={py} r={7} fill={ST[k][1]} opacity={0.08 + 0.22 * o} /> : null; }))}<g transform={`scale(${k === 0 ? 0.62 : 0.6}) rotate(${k === 0 ? -20 : 0})`}><path d={SYM[k]} fill={k === 2 ? 'none' : ST[k][1]} stroke={ST[k][1]} strokeWidth={k === 2 ? 20 : 6} strokeLinejoin="round" strokeLinecap="round" opacity={0.16 + 0.84 * o} /><path d={SYM[k]} fill={k === 2 ? 'none' : '#fff'} stroke="#fff" strokeWidth={k === 2 ? 7 : 0} opacity={0.72 * o} transform={k === 2 ? undefined : 'scale(0.9)'} />{k === 2 && <circle r={18} fill="#fff" opacity={0.9 * o} />}</g>
        <path d="M-124 6C-130 -96 -76 -132 0 -132C76 -132 130 -96 124 6C108 -70 66 -104 0 -104C-66 -104 -108 -70 -124 6Z" fill="#1c2133" /><path d="M-118 -20C-116 -92 -70 -124 0 -124" stroke={`rgb(${ST[k][0]})`} strokeWidth={5} fill="none" opacity={0.15 + 0.5 * o} /><path d="M-66 -52A84 84 0 0 1 -14 -82" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.3} /></g>; })}</g>
  );
};
export const M370TrafficLights: React.FC = () => {
  const t = useT(), tint = [0, 1, 2].map((k) => on(k, t));
  return (
    <AbsoluteFill style={{background: '#0c1026'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1030" /><stop offset="0.6" stopColor="#2a2350" /><stop offset="1" stopColor="#4a2a40" /></linearGradient>{ST.map((s, k) => <radialGradient key={k} id={`h${k}`}><stop offset="0" stopColor={`rgb(${s[0]})`} stopOpacity="0.55" /><stop offset="1" stopColor={`rgb(${s[0]})`} stopOpacity="0" /></radialGradient>)}{['a', 'b'].map((i) => <linearGradient key={i} id={`bd${i}`} x1="0" x2="1"><stop offset="0" stopColor="#3a4260" /><stop offset="0.3" stopColor="#262c42" /><stop offset="1" stopColor="#10131f" /></linearGradient>)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* siluet kota kabur */}
        <g fill="#171a3c" opacity={0.9}><path d="M0 760V480H120V420H230V560H320V500H420V760Z" /><path d="M520 760V600H560C540 520 620 500 660 420C700 500 780 520 760 600H800V760ZM470 760V430L486 350L502 430V760ZM820 760V430L836 350L852 430V760Z" /><path d="M900 760V460H1040V380H1140V760ZM1180 760V540H1320V760Z" /></g>{N(34, (i) => <rect key={i} x={[20, 60, 140, 180, 250, 340, 380, 920, 960, 1000, 1060, 1100, 1200, 1240, 1280, 90, 160][i % 17]} y={440 + ((i * 67) % 260)} width={18} height={26} rx={4} fill="#ffc878" opacity={0.28 + 0.2 * wave(t, 1, i * 0.17)} />)}
        {BK.map((b, i) => { const x = b.k ? ((b.x + b.k * t + 1) % 1) * (W + 240) - 120 : b.x * W, c = b.k ? (b.k > 0 ? '255,70,60' : '255,236,200') : b.c; return <g key={i}><circle cx={x} cy={b.y} r={b.s * (b.k ? 0.8 : 1)} fill={`rgba(${c},${b.o * (0.8 + 0.2 * wave(t, 2, b.p))})`} /><circle cx={x} cy={b.y} r={b.s * (b.k ? 0.8 : 1)} fill="none" stroke={`rgba(${c},${b.o * 0.9})`} strokeWidth={3} /></g>; })}
        {/* untaian lampu kabur atas */}
        {N(12, (i) => { const u = i / 11, y = 90 + Math.sin(u * Math.PI) * (110 + wave(t, 1) * 8); return <g key={i}><circle cx={u * 1300 - 20} cy={y} r={30} fill="#ffd98a" opacity={0.18 + 0.12 * wave(t, 2, i * 0.2)} /><circle cx={u * 1300 - 20} cy={y} r={13} fill="#fff0c4" opacity={0.75} /></g>; })}
        <rect width={W} height={H} fill="#ff4a3c" opacity={0.05 * tint[0]} /><rect width={W} height={H} fill="#3cf09a" opacity={0.045 * tint[2]} />
        <path d="M1040 66H1940V100H1040Z" fill="#161a2a" /><path d="M1040 66H1940V74H1040Z" fill="#4f5878" /><circle cx={1040} cy={83} r={24} fill="#161a2a" />
        <Lite x={1150} y={176} s={0.62} t={t} ph={0.0} id="b" /><Lite x={1560} y={130} s={1.06} t={t} ph={0} id="a" />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
