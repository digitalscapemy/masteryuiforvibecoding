import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ubur-ubur neon bercorak kubah: loceng mengembang menguncup, sesungut mengalir seperti jumbai tanglung. */
const Jelly: React.FC<{x: number; y: number; s: number; t: number; ph: number; k: number; c: [string, string, string]; id: string}> = ({x, y, s, t, ph, k, c, id}) => {
  const q = wave(t, k, ph), R = 150 * (1 - 0.13 * q), Hh = 176 * (1 + 0.1 * q), py = y + wave(t, k, ph - 0.2) * 22 * s, px = x + wave(t, 1, ph) * 28 * s, ln = (d: string, col: string, w: number, o = 1) => <><path d={d} stroke={col} strokeWidth={w * 4.4} fill="none" opacity={0.14 * o} strokeLinecap="round" /><path d={d} stroke={col} strokeWidth={w * 2} fill="none" opacity={0.32 * o} strokeLinecap="round" /><path d={d} stroke="#fff" strokeWidth={w * 0.62} fill="none" opacity={0.92 * o} strokeLinecap="round" /></>;
  const bell = `M${-R} 20C${-R * 1.06} ${-Hh * 0.62} ${-R * 0.5} ${-Hh} 0 ${-Hh}C${R * 0.5} ${-Hh} ${R * 1.06} ${-Hh * 0.62} ${R} 20`;
  const scal = Array.from({length: 8}, (_, i) => `Q${R - (i + 0.5) * (R / 4)} ${50 + 7 * wave(t, k, ph + i * 0.1)} ${R - (i + 1) * (R / 4)} 20`).join('');
  const ten = (x0: number, l: number, p: number, a: number) => 'M' + Array.from({length: 19}, (_, i) => { const u = i / 18; return `${(x0 * (1 - 0.13 * q) * (1 - u * 0.2) + a * u * Math.sin(TAU * (k * t - u * 1.25 + p + ph))).toFixed(1)} ${(26 + l * u * (1 + 0.05 * q)).toFixed(1)}`; }).join('L');
  return (
    <g transform={`translate(${px} ${py}) rotate(${wave(t, 1, ph + 0.2) * 6}) scale(${s})`}>
      <circle cy={-50} r={330} fill={`url(#h${id})`} opacity={0.75 + 0.25 * q} />
      {[-122, -82, -42, 0, 42, 82, 122].map((x0, i) => <g key={i}>{ln(ten(x0, 420 + ((i * 71) % 170), i * 0.09, 34), i % 2 ? c[1] : c[0], 3.4, 0.8)}</g>)}
      {[-50, -16, 18, 52].map((x0, i) => { const p = ten(x0, 300 + i * 26, i * 0.13 + 0.3, 40); return <g key={i}><path d={p} stroke={c[2]} strokeWidth={26} fill="none" opacity={0.24} strokeLinecap="round" /><path d={p} stroke={c[2]} strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" strokeDasharray="6 14" /></g>; })}
      <path d={`${bell}${scal}Z`} fill={`url(#b${id})`} />
      {/* corak kubah: rusuk + bintang */}
      {[-0.7, -0.36, 0, 0.36, 0.7].map((u, i) => <g key={i}>{ln(`M${u * R} 24C${u * R * 1.12} ${-Hh * 0.55} ${u * R * 0.55} ${-Hh * 0.9} 0 ${-Hh}`, c[1], 2, 0.62)}</g>)}
      {[0.34, 0.62].map((v, i) => { const w = R * (i ? 0.84 : 1.0), yy = 20 - Hh * v * 0.86; return <g key={i}>{ln(`M${-w} ${yy}Q${-w * 0.75} ${yy + 34} ${-w * 0.5} ${yy + 6}Q${-w * 0.25} ${yy + 40} 0 ${yy + 10}Q${w * 0.25} ${yy + 40} ${w * 0.5} ${yy + 6}Q${w * 0.75} ${yy + 34} ${w} ${yy}`, c[0], 2, 0.62)}</g>; })}
      <g transform={`translate(0 ${-Hh * 0.62}) scale(${1 - 0.1 * q})`}>{ln(Array.from({length: 17}, (_, i) => { const a = (i / 16) * TAU, r = i % 2 ? 15 : 31; return `${i ? 'L' : 'M'}${r * Math.sin(a)} ${-r * Math.cos(a)}`; }).join(''), c[2], 2.6)}</g>
      {ln(`${bell}${scal}`, c[0], 4.6)}
      <path d={`M${-R * 0.74} ${-Hh * 0.36}C${-R * 0.66} ${-Hh * 0.66} ${-R * 0.42} ${-Hh * 0.84} ${-R * 0.16} ${-Hh * 0.9}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
  );
};
export const M339JellyfishLanterns: React.FC = () => {
  const t = useT(), r = mulberry32(17);
  const C: Record<string, [string, string, string]> = {a: ['#ff4fd8', '#8a5cff', '#ffc25a'], b: ['#35e0ff', '#4f7bff', '#ff7ae0'], c: ['#ffb14a', '#ff5f8a', '#7af0ff'], d: ['#8a6bff', '#35e0ff', '#ff7ae0']};
  return (
    <AbsoluteFill style={{background: '#070320'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.66" cy="0.35" r="0.9"><stop offset="0" stopColor="#2a1470" /><stop offset="0.5" stopColor="#120a44" /><stop offset="1" stopColor="#04021a" /></radialGradient>
          {Object.entries(C).map(([k, c]) => <React.Fragment key={k}><radialGradient id={`h${k}`}><stop offset="0" stopColor={c[0]} stopOpacity="0.42" /><stop offset="0.5" stopColor={c[1]} stopOpacity="0.13" /><stop offset="1" stopColor={c[1]} stopOpacity="0" /></radialGradient><linearGradient id={`b${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} stopOpacity="0.6" /><stop offset="0.6" stopColor={c[1]} stopOpacity="0.32" /><stop offset="1" stopColor={c[2]} stopOpacity="0.4" /></linearGradient></React.Fragment>)}
          <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f7aff" stopOpacity="0.3" /><stop offset="1" stopColor="#8f7aff" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 7}, (_, i) => { const x = 420 + i * 220 + wave(t, 1, i * 0.21) * 50; return <path key={i} d={`M${x} -10h${80 + (i % 3) * 50}L${x - 180 + (i % 3) * 60} 1000h-240Z`} fill="url(#ray)" opacity={0.5 + 0.25 * wave(t, 2, i * 0.3)} />; })}
        {Array.from({length: 110}, (_, i) => { const u = (r() + t * (1 + (i % 2))) % 1, x = r() * W + wave(u, 1, r()) * 34, y = H + 20 - u * (H + 60), s = 1.4 + r() * 4; return <circle key={i} cx={x} cy={y} r={s} fill={['#ff9ae8', '#7af0ff', '#c9b8ff', '#ffd98a'][i % 4]} opacity={(0.35 + 0.4 * r()) * Math.min(1, Math.sin(u * Math.PI) * 4)} />; })}
        <g opacity={0.5}><Jelly x={760} y={250} s={0.36} t={t} ph={0.2} k={4} c={C.d} id="d" /><Jelly x={1760} y={700} s={0.42} t={t} ph={0.6} k={4} c={C.a} id="a" /><Jelly x={560} y={720} s={0.3} t={t} ph={0.8} k={5} c={C.b} id="b" /></g>
        <Jelly x={960} y={560} s={0.72} t={t} ph={0.45} k={4} c={C.b} id="b" /><Jelly x={1660} y={300} s={0.66} t={t} ph={0.1} k={3} c={C.c} id="c" /><Jelly x={1330} y={400} s={1.3} t={t} ph={0} k={3} c={C.a} id="a" />
        {/* karang neon bawah */}
        <path d="M0 1010Q240 940 500 1000T1000 1010T1500 990T1920 1000V1080H0Z" fill="#05031c" />
        {[[120, 1040, 1, '#ff4fd8'], [330, 1060, 0.7, '#35e0ff'], [1800, 1040, 1.05, '#35e0ff'], [1580, 1060, 0.7, '#8a5cff'], [760, 1066, 0.6, '#ffb14a']].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">{[-34, -14, 6, 26].map((a, k) => { const d = `M0 0C${a * 0.6} -60 ${a * 1.6 + wave(t, 2, k * 0.1 + i * 0.2) * 10} -110 ${a * 2.4 + wave(t, 2, k * 0.1 + i * 0.2) * 20} ${-170 + Math.abs(a)}M${a * 0.9} -76q${a > 0 ? 34 : -34} -14 ${a > 0 ? 38 : -38} -52`; return <g key={k}><path d={d} stroke={c as string} strokeWidth={17} opacity={0.2} /><path d={d} stroke={c as string} strokeWidth={8} opacity={0.6} /><path d={d} stroke="#fff" strokeWidth={2.4} opacity={0.9} /></g>; })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
