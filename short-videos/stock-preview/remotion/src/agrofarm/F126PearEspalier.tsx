import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: pokok pir dilatih mendatar pada tembok terakota; bayang beralih, buah bergoyang. Ruang teks tembok atas. */
const blob = (seed: number, x: number, y: number, rx: number, ry: number, j = 0.12, n = 22) => { const r = mulberry32(seed), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * 2 * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }); let d = `M${(p[0][0] + p[n - 1][0]) / 2} ${(p[0][1] + p[n - 1][1]) / 2}`; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; d += `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`; } return d + 'Z'; };
const Wash: React.FC<{d: string; c: string; o?: number; e?: number}> = ({d, c, o = 0.3, e = 0.35}) => <g><path d={d} fill={c} opacity={o} /><path d={d} fill="none" stroke={c} strokeWidth={3.4} opacity={e} /></g>;
const TIERS = [[430, 560], [590, 620], [750, 660]] as const; // y, separuh lebar
const LV = (() => { const r = mulberry32(12), o: {x: number; y: number; a: number; s: number; c: string; p: number; f: boolean}[] = []; TIERS.forEach(([y, w]) => { for (let x = -w; x <= w; x += 31) { if (Math.abs(x) < 34) continue; const up = r() > 0.38; o.push({x: 960 + x + r() * 12, y: y + 8 - Math.abs(x) * 0.02, a: (up ? -90 : 90) + (r() - 0.5) * 110, s: 0.72 + r() * 0.5, c: ['#5f8f4e', '#7ba95a', '#3f7552', '#9bb95e', '#86a04a'][Math.floor(r() * 5)], p: r(), f: r() > 0.5}); } }); for (let i = 0; i < 9; i++) o.push({x: 960 + (r() - 0.5) * 40, y: 372 - i * 7, a: -90 + (r() - 0.5) * 150, s: 0.8 + r() * 0.4, c: '#7ba95a', p: r(), f: true}); return o; })();
const PEARS = [[-470, 0], [-300, 0], [-130, 0], [190, 0], [360, 0], [505, 0], [-560, 1], [-390, 1], [-215, 1], [130, 1], [285, 1], [440, 1], [580, 1], [-500, 2], [-330, 2], [-150, 2], [215, 2], [395, 2], [555, 2]].map(([x, k], i) => ({x: 960 + x, y: TIERS[k][0] + 6, s: 0.8 + ((i * 7) % 5) * 0.06, p: (i * 0.37) % 1, i}));
const LEAF = 'M0 0C16 -18 46 -22 74 -2C48 20 18 18 0 0Z', PEAR = 'M0 0C12 -1 17 14 19 30C22 48 42 58 42 86C42 112 22 126 0 126C-22 126 -42 112 -42 86C-42 58 -22 48 -19 30C-17 14 -12 -1 0 0Z';
const Tree: React.FC<{t: number; shadow?: boolean}> = ({t, shadow}) => (
  <g>
    {[0, 1, 2].map((k) => { const [y, w] = TIERS[k], d = `M960 ${y + 40}C${940} ${y + 6} ${880} ${y + 4} ${960 - w} ${y - 8}M960 ${y + 40}C980 ${y + 6} 1040 ${y + 4} ${960 + w} ${y - 8}`; return shadow ? <path key={k} d={d} stroke="#4d4a78" strokeWidth={15} fill="none" strokeLinecap="round" /> : <g key={k} fill="none" strokeLinecap="round"><path d={d} stroke="#8a6448" strokeWidth={18} opacity={0.75} /><path d={d} stroke="#5a3d33" strokeWidth={5} transform="translate(0 6)" opacity={0.6} /><path d={d} stroke="#c9a27a" strokeWidth={5} transform="translate(0 -4)" opacity={0.7} /></g>; })}
    {shadow ? <path d="M944 980C950 800 948 600 954 340H966C972 600 970 800 982 980Z" fill="#4d4a78" /> : <g><path d="M940 980C948 800 946 600 952 330H968C974 600 972 800 988 980Z" fill="#8a6448" opacity={0.8} /><path d="M966 336C974 600 972 800 988 980H968C966 800 966 600 966 336Z" fill="#4e352f" opacity={0.5} /><path d="M950 940C954 780 954 620 957 400" stroke="#d4b088" strokeWidth={5} fill="none" opacity={0.6} /></g>}
    {LV.map((l, i) => <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a + wave(t, 2, l.p) * 7 + wave(t, 1, l.x / 1500) * 5}) scale(${l.s} ${l.f ? l.s : -l.s})`}>{shadow ? <path d={LEAF} fill="#4d4a78" /> : <g><path d={LEAF} fill={l.c} opacity={0.72} /><path d="M0 0C18 18 48 20 74 -2C50 4 24 5 0 0Z" fill="#2d5a48" opacity={0.36} /><path d={LEAF} fill="none" stroke={l.c} strokeWidth={2.4} opacity={0.9} /><path d="M4 0C26 4 48 3 66 -2" stroke="#f1f3d2" strokeWidth={1.8} fill="none" opacity={0.75} /></g>}</g>)}
    {PEARS.map((p) => <g key={p.i} transform={`translate(${p.x} ${p.y}) rotate(${wave(t, 1, p.p) * 7 + wave(t, 2, p.p) * 2}) scale(${p.s})`}>{shadow ? <path d={PEAR} fill="#4d4a78" transform="translate(0 20)" /> : <g><path d="M0 -4C3 8 -2 14 0 26" stroke="#6b4a35" strokeWidth={6} fill="none" strokeLinecap="round" /><g transform="translate(0 20)"><path d={PEAR} fill="#fbf3d0" /><path d={PEAR} fill="#d9c04c" opacity={0.7} /><path d="M4 0C14 2 17 16 19 30C22 48 42 58 42 86C42 112 22 126 0 126C24 104 24 66 10 46C4 34 6 14 4 0Z" fill="#a9893a" opacity={0.55} /><path d="M-36 66C-44 92 -30 116 -8 122C-22 104 -24 84 -18 62Z" fill="#c9603f" opacity={0.42} /><path d={PEAR} fill="none" stroke="#9a8432" strokeWidth={3} opacity={0.7} /><path d="M-22 74C-27 86 -25 97 -19 104" stroke="#fffdf0" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.85} />{[[4, 60], [14, 82], [-4, 92], [8, 106], [-10, 72]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={1.8} fill="#7a5f22" opacity={0.6} />)}</g></g>}</g>)}
  </g>
);

export const F126PearEspalier: React.FC = () => {
  const t = useT(), r = mulberry32(6);
  return (
    <AbsoluteFill style={{background: '#f8f1e2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#c9724e" stopOpacity="0.28" /></linearGradient></defs>
        <rect width={W} height={H} fill="#fbf5e8" />
        <Wash d={blob(1, 960, 500, 930, 500, 0.03, 40)} c="#e8b08c" o={0.5} e={0.25} /><Wash d={blob(2, 560, 420, 620, 360, 0.09, 30)} c="#dd9a74" o={0.2} e={0.12} /><Wash d={blob(3, 1400, 600, 560, 340, 0.1, 30)} c="#d98a68" o={0.22} e={0.12} /><Wash d={blob(4, 1100, 190, 520, 140, 0.12)} c="#fff3dc" o={0.35} e={0} />
        {/* bata samar */}
        {Array.from({length: 96}, (_, i) => { const row = Math.floor(i / 12), x = 70 + (i % 12) * 152 + (row % 2) * 76, y = 90 + row * 106; return r() > 0.42 ? <path key={i} d={blob(i + 60, x + 60, y + 30, 66, 26, 0.09, 14)} fill={['#cf7d5a', '#b86a4e', '#e09a78'][i % 3]} opacity={0.1 + r() * 0.15} /> : null; })}
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={r() * W} cy={r() * 900} r={1 + r() * 5} fill="#a8583c" opacity={0.18} />)}
        {/* dawai */}
        {TIERS.map(([y]) => <path key={y} d={`M190 ${y - 14}C600 ${y - 6} 1300 ${y - 6} 1730 ${y - 14}`} stroke="#6b5a58" strokeWidth={2.6} fill="none" opacity={0.6} />)}
        <g transform={`translate(${44 + wave(t, 1) * 40} ${40 + wave(t, 1, 0.25) * 11}) skewX(${-3 - wave(t, 1) * 3})`} opacity={0.23}><Tree t={t - 0.02} shadow /></g>
        <Tree t={t} />
        {/* tanah + bunga */}
        <Wash d={blob(9, 960, 1040, 1060, 100, 0.05, 40)} c="#7d9a58" o={0.62} e={0.3} /><Wash d={blob(10, 700, 1060, 700, 70, 0.1)} c="#4f7550" o={0.4} e={0.2} />
        {Array.from({length: 110}, (_, i) => { const x = r() * W, y = 985 + r() * 50, h = 30 + r() * 62, s = wave(t, 2, x / 1300) * 7; return <path key={i} d={`M${x} ${y + 20}Q${x + s * 0.3} ${y - h * 0.5} ${x + s + (i % 7) * 3 - 9} ${y - h}`} stroke={['#5f8f4e', '#3f7552', '#8aa850'][i % 3]} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />; })}
        {Array.from({length: 26}, (_, i) => { const x = 60 + i * 72 + r() * 30, y = 940 + r() * 60, s = wave(t, 2, x / 1300) * 7; return <g key={i}><path d={`M${x} ${y + 60}Q${x + s * 0.3} ${y + 20} ${x + s} ${y}`} stroke="#3f7552" strokeWidth={3} fill="none" opacity={0.7} /><path d={blob(i + 200, x + s, y, 14, 12, 0.22, 10)} fill={['#7d6bb0', '#c9603f', '#e8c04c', '#a986c4'][i % 4]} opacity={0.75} /><circle cx={x + s} cy={y} r={3.4} fill="#fff6d8" opacity={0.9} /></g>; })}
        {/* rama-rama */}
        {[[420, 280, '#5f7fb8', 0], [1480, 250, '#d98a3c', 0.5]].map(([x, y, c, p], i) => { const q = p as number, X = (x as number) + wave(t, 1, q) * 90, Y = (y as number) + wave(t, 2, q) * 36, f = 0.3 + 0.7 * Math.abs(wave(t, 8, q)); return <g key={i} transform={`translate(${X} ${Y}) rotate(${wave(t, 1, q + 0.25) * 22})`}>{[-1, 1].map((k) => <g key={k} transform={`scale(${k * f} 1)`}><path d="M2 0C10 -34 46 -40 44 -14C42 2 18 6 2 2C22 6 34 22 22 30C10 34 4 16 2 4Z" fill={c as string} opacity={0.75} stroke={c as string} strokeWidth={2} /></g>)}<path d="M0 -10V14" stroke="#40304a" strokeWidth={4} strokeLinecap="round" /></g>; })}
        <rect width={W} height={H} fill="url(#fd)" />
      </svg>
    </AbsoluteFill>
  );
};
