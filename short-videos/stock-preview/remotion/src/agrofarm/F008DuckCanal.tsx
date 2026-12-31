import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Potongan kertas berlapis: ibu itik dan anak-anak berenang dalam parit; tebing menatal satu jubin setiap loop. */
const Sh: React.FC<{d: string; f: string; dy?: number; o?: number}> = ({d, f, dy = 9, o = 0.26}) => <g><path d={d} fill="#173a2c" opacity={o * 0.5} transform={`translate(${dy * 0.7} ${dy * 1.6})`} /><path d={d} fill="#173a2c" opacity={o} transform={`translate(${dy * 0.3} ${dy * 0.7})`} /><path d={d} fill={f} /><path d={d} fill="none" stroke="#fff" strokeWidth={2} opacity={0.35} transform="translate(-0.8 -1.6)" /></g>;
/** Garis berkala: P = jubin. */
const strip = (P: number, y: number, amps: [number, number, number][], n = 2) => { const o: string[] = []; for (let x = 0; x <= P * n; x += 12) o.push(`${x} ${(y + amps.reduce((s, [a, k, p]) => s + a * Math.sin(TAU * (k * x / P + p)), 0)).toFixed(1)}`); return `M0 1200L${o.join('L')}L${P * n} 1200Z`; };
const HILL1 = strip(1920, 520, [[46, 2, 0.1], [22, 3, 0.4]]), HILL2 = strip(1920, 600, [[36, 1, 0.6], [26, 4, 0.2]]), BANK = strip(1920, 700, [[12, 3, 0.2], [6, 7, 0.5]]);
const WV = (y: number, k: number) => { const P = 1920 / k; let d = `M-${P} 1200V${y}`; for (let i = -1; i <= k; i++) d += `q${P / 4} -26 ${P / 2} 0t${P / 2} 0`; return d + 'V1200Z'; };
const CORN = (() => { const r = mulberry32(3); return Array.from({length: 11}, (_, i) => ({x: i * 174 + r() * 50, s: 0.8 + r() * 0.5, k: i % 4})); })();
const REED = (() => { const r = mulberry32(17); return Array.from({length: 26}, (_, i) => ({x: i * 98 + r() * 60, h: 90 + r() * 130, l: (r() - 0.5) * 50, c: ['#1f5a41', '#2c7350', '#174a37'][i % 3], cat: r() > 0.6})); })();

const Banana: React.FC<{s: number; t: number; ph: number}> = ({s, t, ph}) => (
  <g transform={`scale(${s})`}><Sh d="M-13 20C-10 -60 -12 -120 -7 -180H9C12 -110 12 -50 15 20Z" f="#b9a660" dy={6} />
    {[-78, -40, -8, 30, 70, 104].map((a, i) => <g key={i} transform={`translate(0 -176) rotate(${a + 3 * wave(t, 2, ph + i * 0.13)})`}><Sh d="M0 6C-34 -40 -36 -120 0 -196C36 -120 34 -40 0 6Z" f={['#3d8a55', '#57a565', '#2f7649'][i % 3]} dy={6} /><path d="M0 0V-180" stroke="#cfe3a0" strokeWidth={3.500} /></g>)}</g>
);
const Hut: React.FC = () => <g><Sh d="M-90 10V-90H90V10Z" f="#e7c58d" dy={6} /><Sh d="M-26 10V-60H26V10Z" f="#8c5a3c" dy={3} /><Sh d="M-130 -80L0 -190L130 -80Z" f="#c8603f" dy={8} /><path d="M-66 -100L0 -156L66 -100" stroke="#e9936c" strokeWidth={6} fill="none" /><path d="M-60 10V60M60 10V60" stroke="#8c5a3c" strokeWidth={12} /></g>;

const Duck: React.FC<{b: boolean; t: number; ph: number}> = ({b, t, ph}) => {
  const c = b ? ['#fffdf4', '#efe6d0', '#f29a2e'] : ['#ffd94f', '#f2bb2c', '#ef8a2b'], nod = 5 * wave(t, 4, ph), pad = 26 * wave(t, 6, ph);
  return (
    <g>
      <g transform={`translate(-10 44) rotate(${pad})`}><Sh d="M-8 0L-34 46L-6 38L10 44L6 0Z" f={c[2]} dy={3} /></g>
      <Sh d="M-150 -46C-120 -40 -96 -52 -60 -56C-10 -62 20 -50 50 -58C100 -66 130 -30 116 10C100 60 -40 76 -100 40C-130 20 -146 -10 -150 -46Z" f={c[0]} />
      <g transform={`rotate(${3 * wave(t, 4, ph + 0.2)} -20 0)`}><Sh d="M-100 -26C-60 -50 30 -48 60 -14C40 30 -50 40 -74 14L-96 10L-86 -6Z" f={c[1]} dy={5} /><path d="M-60 -10C-30 4 10 4 40 -8M-50 8C-26 18 0 18 22 10" stroke={c[2]} strokeWidth={3} fill="none" opacity={0.5} /></g>
      <g transform={`rotate(${nod} 70 -40)`}><Sh d={b ? 'M44 -30C60 -80 50 -110 58 -140C72 -184 140 -180 146 -134C150 -100 118 -90 116 -60C114 -30 130 -6 104 10C70 20 40 0 44 -30Z' : 'M36 -40C36 -70 34 -84 44 -112C62 -152 136 -148 140 -100C142 -66 112 -54 108 -30C90 0 40 -10 36 -40Z'} f={c[0]} dy={5} />
        <g transform={b ? '' : 'translate(-6 34)'}><Sh d={`M140 -146C164 -146 186 -136 194 -124C176 -114 154 -114 138 -118Z`} f={c[2]} dy={4} /><circle cx={112} cy={-142} r={8} fill="#22332c" /><circle cx={114.500} cy={-145} r={2.800} fill="#fff" /></g></g>
    </g>);
};

export const F008DuckCanal: React.FC = () => {
  const t = useT(), sc = (P: number, n = 1) => -((n * P * t) % P);
  const ducks = [{x: 1330, s: 1.15, b: true}, {x: 1040, s: 0.6, b: false}, {x: 850, s: 0.57, b: false}, {x: 668, s: 0.6, b: false}, {x: 482, s: 0.55, b: false}, {x: 300, s: 0.58, b: false}];
  const W1 = WV(812, 6), W2 = WV(880, 5), W3 = WV(960, 4);
  return (
    <AbsoluteFill style={{background: '#f6ecd2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="f8p" width={120} height={120} patternUnits="userSpaceOnUse">{Array.from({length: 50}, (_, i) => <path key={i} d={`M${(i * 37) % 120} ${(i * 71) % 120}l${(i % 7) - 3} ${(i % 5) - 2}`} stroke={i % 2 ? '#fff' : '#6b5a36'} strokeWidth={1.200} opacity={0.18} />)}</pattern></defs>
        <rect width={W} height={H} fill="#f8eccb" />
        <Sh d={`M0 0H${W}V330C1500 280 1200 350 800 310C500 282 240 340 0 300Z`} f="#cfe8dc" dy={10} />
        <g transform="translate(400 330)"><circle r={132} cx={6} cy={14} fill="#173a2c" opacity={0.16} /><circle r={130} fill="#f7b844" /><circle r={96} fill="#fbd077" /></g>
        {[[0, 150, 1], [720, 250, 0.75], [1250, 120, 1.15]].map(([x, y, s], i) => <g key={i} transform={`translate(${((x + 1920 * 2 - 0) % 2320) - 200 + 26 * wave(t, 1, i / 3)} ${y}) scale(${s})`}><Sh d="M-130 20C-150 -20 -100 -40 -78 -24C-60 -70 20 -70 34 -30C70 -52 130 -30 120 20Z" f="#fffaf0" dy={8} /></g>)}
        <g transform={`translate(${sc(1920)} 0)`}><Sh d={HILL1} f="#a9d3a6" /></g>
        <g transform={`translate(${sc(1920)} 0)`}><Sh d={HILL2} f="#7cbb84" />{[0, 1920].map((o) => [...Array(26)].map((_, i) => <path key={o + '-' + i} d={`M${o + i * 74} ${700}q6 -42 18 -60M${o + i * 74} 700q-4 -36 -18 -52`} stroke="#5a9c67" strokeWidth={6} fill="none" strokeLinecap="round" />))}</g>
        <g transform={`translate(${sc(1920)} 0)`}>{[0, 1920].map((o) => CORN.map((c, i) => <g key={o + '-' + i} transform={`translate(${o + c.x} 712)`}>{c.k === 1 && i % 8 === 1 ? <Hut /> : <Banana s={c.s} t={t} ph={i * 0.21} />}</g>))}<Sh d={BANK} f="#4f9a5f" /><Sh d={strip(1920, 744, [[9, 5, 0.1], [5, 9, 0.3]])} f="#c79a5e" /></g>
        <g transform={`translate(${-320 * t} ${4 * wave(t, 2)})`}><Sh d={W1} f="#8fd0cf" /></g>
        {ducks.map((d, i) => <g key={i} transform={`translate(${d.x + 10 * wave(t, 1, i * 0.2)} ${(d.b ? 800 : 846) + 8 * wave(t, 3, -i * 0.16)}) scale(${d.s}) rotate(${2.500 * wave(t, 3, -i * 0.16 + 0.2)})`}><Duck b={d.b} t={t} ph={i * 0.23} /></g>)}
        {ducks.map((d, i) => [0, 0.5].map((p) => { const u = (3 * t + p + i * 0.17) % 1, r = (60 + 150 * u) * d.s; return <path key={i + '-' + p} d={`M${d.x - 30 - r} 868q${r * 0.5} ${20 * d.s} ${r} 0`} stroke="#fff" strokeWidth={7 * (1 - u)} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; }))}
        <g transform={`translate(${-768 * t} ${5 * wave(t, 2, 0.3)})`}><Sh d={W2} f="#5fb3bb" /></g>
        <g transform={`translate(${-960 * t} ${6 * wave(t, 2, 0.6)})`}><Sh d={W3} f="#3d95a5" /></g>
        <g transform={`translate(${sc(2548, 1)} 0)`}>{[0, 2548].map((o) => REED.map((r, i) => { const s = r.l + 14 * wave(t, 2, i * 0.19); return <g key={o + '-' + i} transform={`translate(${o + r.x} 1090)`}><Sh d={`M-13 10Q${s * 0.2} ${-r.h * 0.6} ${s} ${-r.h}Q${s * 0.4 + 12} ${-r.h * 0.5} 13 10Z`} f={r.c} dy={6} />{r.cat ? <><path d={`M4 0Q6 ${-r.h * 0.7} ${s * 0.6 + 14} ${-r.h - 40}`} stroke="#7b8c3f" strokeWidth={5} fill="none" /><rect x={s * 0.6 + 4} y={-r.h - 86} width={20} height={62} rx={10} fill="#8a4c2a" /></> : null}</g>; }))}</g>
        <rect width={W} height={H} fill="url(#f8p)" />
      </svg>
    </AbsoluteFill>
  );
};
