import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Merak batik tulis: ekor bermata berayun, garis canting krim, warna soga atas indigo dengan retak lilin. */
const IND = '#16264f', IN2 = '#243f7c', SO = '#a4622a', SO2 = '#d08d3e', CR = '#f3e3c1', TL = '#2f7f83';
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const r = mulberry32(68);
const CRACK = Array.from({length: 90}, () => { let x = r() * W, y = r() * H, a = r() * TAU, d = `M${x.toFixed(0)} ${y.toFixed(0)}`; const n = 4 + Math.floor(r() * 9); for (let i = 0; i < n; i++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * (24 + r() * 60); y += Math.sin(a) * (24 + r() * 60); d += `L${x.toFixed(0)} ${y.toFixed(0)}`; } return {d, w: 0.8 + r() * 2.2, o: 0.12 + r() * 0.3}; });
const BLOT = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, s: 40 + r() * 190, o: 0.05 + r() * 0.12, d: r() > 0.5}));
const DOT = Array.from({length: 300}, () => ({x: r() * W, y: r() * 940, s: 2 + r() * 3}));
type Pl = {a: number; l: number; b: number; ph: number; k: number};
const PL: Pl[] = [0, 1, 2].flatMap((k) => Array.from({length: 11 - k}, (_, i) => ({a: 146 + (i + k * 0.5) * 9.2, l: 720 - k * 170 - Math.abs(i - 4) * 9, b: 60 + i * 9, ph: i / 11 + k * 0.1, k})));

const Eye: React.FC<{g: number}> = ({g}) => (
  <g><path d="M-74 0C-50 -46 10 -58 62 0C10 58 -50 46 -74 0Z" fill={SO} stroke={CR} strokeWidth={5} /><path d="M-46 0C-30 -30 10 -36 42 0C10 36 -30 30 -46 0Z" fill={SO2} /><ellipse cx={2} rx={27} ry={23} fill={TL} stroke={CR} strokeWidth={3.5} /><path d="M-10 0C-4 -14 16 -14 20 0C16 14 -4 14 -10 0Z" fill={IND} /><ellipse cx={2} rx={27 + g * 26} ry={23 + g * 22} fill="none" stroke={CR} strokeWidth={3} opacity={(1 - g) * 0.9} />
    {[-54, -30, -4, 22, 44].map((x) => [-1, 1].map((s) => <circle key={`${x}${s}`} cx={x} cy={s * (50 - Math.abs(x) * 0.42 + 9)} r={3.6} fill={CR} />))}</g>
);
const Flower: React.FC<{x: number; y: number; s: number; t: number; ph: number; c?: string}> = ({x, y, s, t, ph, c = SO}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, ph) * 12})`}>{Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 -14C-24 -40 -16 -74 0 -86C16 -74 24 -40 0 -14Z" fill={i % 2 ? c : SO2} stroke={CR} strokeWidth={4} /><path d="M0 -26V-66" stroke={CR} strokeWidth={3} strokeDasharray="4 7" strokeLinecap="round" /></g>)}<circle r={18} fill={IND} stroke={CR} strokeWidth={4} /><circle r={7} fill={CR} /></g>;

export const F068PeacockBatik: React.FC = () => {
  const t = useT(), neck = wave(t, 1) * 9;
  return (
    <AbsoluteFill style={{background: IND}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="b1"><stop offset="0" stopColor="#4b74c2" /><stop offset="1" stopColor="#4b74c2" stopOpacity="0" /></radialGradient><radialGradient id="b2"><stop offset="0" stopColor="#060d24" /><stop offset="1" stopColor="#060d24" stopOpacity="0" /></radialGradient>
          <pattern id="wv" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H5M1 0V5" stroke="#fff" strokeOpacity={0.07} strokeWidth={1.3} /><path d="M0 3.5H5M3.5 0V5" stroke="#000" strokeOpacity={0.12} strokeWidth={1.3} /></pattern></defs>
        <rect width={W} height={H} fill={IND} />
        {BLOT.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.s * (1 + wave(t, 1, i * 0.13) * 0.06)} fill={b.d ? 'url(#b1)' : 'url(#b2)'} opacity={b.o * 2.2} />)}
        {DOT.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill={CR} opacity={d.x > 1150 && d.y < 720 ? 0.12 : 0.22} />)}
        {/* sulur di tepi */}
        {[[[1920, 940], [1760, 900], [1700, 800], [1770, 720], [1850, 760], [1830, 820]], [[1500, 960], [1420, 900], [1440, 800], [1530, 780], [1570, 840], [1530, 880]]].map((p, i) => <path key={i} d={sp(p, false)} stroke={CR} strokeWidth={6} fill="none" strokeLinecap="round" transform={`rotate(${wave(t, 1, i * 0.4) * 1.6} ${p[0][0]} ${p[0][1]})`} />)}
        <Flower x={1660} y={860} s={0.86} t={t} ph={0.2} /><Flower x={1836} y={650} s={0.6} t={t} ph={0.5} c={TL} /><Flower x={1310} y={890} s={0.66} t={t} ph={0.8} c={TL} />
        {/* ekor */}
        {PL.map((p, i) => {
          const a = ((p.a + wave(t, 1, p.ph * 0.6) * 3.4 + wave(t, 2, p.ph) * 0.9) * Math.PI) / 180, bx = 800 - p.k * -14, by = 610, c = Math.cos(a), s = Math.sin(a), b = p.b * (1 + wave(t, 1, p.ph + 0.2) * 0.25);
          const m = [bx + c * p.l * 0.55 - s * -b, by + s * p.l * 0.55 - c * b], e = [bx + c * p.l, by + s * p.l], an = (Math.atan2(e[1] - m[1], e[0] - m[0]) * 180) / Math.PI;
          const q = (u: number) => [(1 - u) ** 2 * bx + 2 * u * (1 - u) * m[0] + u * u * e[0], (1 - u) ** 2 * by + 2 * u * (1 - u) * m[1] + u * u * e[1]];
          return (
            <g key={i}><path d={`M${bx} ${by}Q${m} ${e}`} stroke={CR} strokeWidth={5} fill="none" />
              {[0.3, 0.4, 0.5, 0.6, 0.7, 0.8].map((u) => { const z = q(u), z2 = q(u + 0.02), g = Math.atan2(z2[1] - z[1], z2[0] - z[0]); return [-1, 1].map((k) => <path key={`${u}${k}`} d={`M${z}q${Math.cos(g + k * 0.5) * 22} ${Math.sin(g + k * 0.5) * 22} ${Math.cos(g + k * 0.9) * 44} ${Math.sin(g + k * 0.9) * 44}`} stroke={k > 0 ? SO2 : TL} strokeWidth={5} fill="none" strokeLinecap="round" />); })}
              <g transform={`translate(${e}) rotate(${an}) scale(${0.86 - p.k * 0.12})`}><Eye g={(t * 2 + 1 - p.ph + p.k * 0.2) % 1} /></g></g>
          );
        })}
        {/* kaki + badan */}
        <path d="M850 760L838 900M838 900L800 922M838 900L842 930M838 900L880 922M930 750L940 896M940 896L902 918M940 896L944 928M940 896L984 916" stroke={SO2} strokeWidth={13} strokeLinecap="round" fill="none" />
        <path d={sp([[690, 620], [740, 550], [850, 520], [960, 530], [1040, 590], [1040, 680], [970, 760], [860, 780], [760, 720]])} fill={IN2} stroke={CR} strokeWidth={7} />
        {Array.from({length: 6}, (_, y) => Array.from({length: 8}, (_, x) => { const px = 760 + x * 36 + (y % 2) * 18, py = 570 + y * 32; return Math.hypot((px - 880) / 150, (py - 650) / 106) < 0.92 && <path key={`${x}${y}`} d={`M${px - 16} ${py}A16 18 0 0 0 ${px + 16} ${py}`} stroke={CR} strokeWidth={3} fill={y % 2 ? TL : IN2} />; }))}
        <path d={sp([[720, 610], [800, 560], [900, 566], [950, 620], [900, 690], [790, 690], [700, 700], [640, 690]])} fill={SO} stroke={CR} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${910 - i * 50} ${600 + i * 5}Q${880 - i * 50} ${650 + i * 5} ${800 - i * 40} ${670 + i * 4}`} stroke={CR} strokeWidth={4} strokeDasharray={i % 2 ? '3 9' : undefined} fill="none" strokeLinecap="round" />)}
        <path d={sp([[940, 560], [1010, 500], [1030 + neck * 0.5, 410], [1010 + neck, 320], [1030 + neck, 262], [1080 + neck, 246], [1112 + neck, 280], [1096 + neck, 340], [1110 + neck * 0.6, 430], [1100, 540], [1050, 640], [980, 640]])} fill={TL} stroke={CR} strokeWidth={7} />
        {Array.from({length: 9}, (_, i) => { const y = 350 + i * 28, x = 1052 + neck * (1 - i / 9) + (i > 4 ? -(i - 4) * 8 : 0); return <path key={i} d={`M${x - 28 - i} ${y}Q${x} ${y + 20} ${x + 30 + i} ${y}`} stroke={CR} strokeWidth={3.4} fill="none" strokeDasharray={i % 2 ? '2 8' : undefined} strokeLinecap="round" />; })}
        <g transform={`translate(${neck} 0) rotate(${wave(t, 2, 0.1) * 2} 1070 290)`}><path d="M1106 276L1176 300L1102 312Z" fill={SO2} stroke={CR} strokeWidth={5} strokeLinejoin="round" /><circle cx={1072} cy={286} r={15} fill={CR} /><circle cx={1075} cy={287} r={8} fill={IND} /><path d="M1040 300Q1068 326 1100 306" stroke={CR} strokeWidth={4} fill="none" />
          {[-42, -24, -6, 12, 30].map((a, i) => <g key={a} transform={`rotate(${a + wave(t, 2, i * 0.12) * 5} 1068 250)`}><path d="M1068 250V166" stroke={CR} strokeWidth={4} /><path d="M1068 176C1050 156 1054 134 1068 124C1082 134 1086 156 1068 176Z" fill={SO2} stroke={CR} strokeWidth={4} /></g>)}</g>
        {/* tumpal */}
        <rect y={940} width={W} height={150} fill={SO} /><path d={`M0 940H${W}M0 956H${W}`} stroke={CR} strokeWidth={5} />
        {Array.from({length: 17}, (_, i) => <g key={i} transform={`translate(${i * 120} 1080)`}><path d="M-60 0L0 -112L60 0Z" fill={IND} stroke={CR} strokeWidth={5} /><path d="M-34 0L0 -66L34 0Z" fill={TL} stroke={CR} strokeWidth={3.5} /><circle cy={-86} r={5} fill={CR} /><circle cy={-22} r={8 + 3 * wave(t, 2, -i / 17)} fill={CR} /></g>)}
        {CRACK.map((c, i) => <path key={i} d={c.d} stroke={i % 3 ? '#9db4e4' : '#0a1330'} strokeWidth={c.w} opacity={c.o} fill="none" />)}
        <rect width={W} height={H} fill="url(#wv)" />
      </svg>
    </AbsoluteFill>
  );
};
