import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** semanggi, ladam, kumbang, cendawan tuah Jerman dan 2028: setiap tuah melompat bergilir. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -74, 92, 148, 36, 2.3);
const PIN: React.FC<{k: number}> = ({k}) => { const G = '#e9c56a', O = {stroke: G, strokeWidth: 8, strokeLinejoin: 'round'} as const;
  if (k === 0) return <g {...O}><path d="M4 40C10 90 30 130 60 160" fill="none" strokeWidth={17} stroke={G} />{[0, 90, 180, 270].map((r) => <g key={r} transform={`rotate(${r + 45})`}><path d="M0 0C-70 -30 -76 -112 -30 -124C-12 -128 0 -112 0 -98C0 -112 12 -128 30 -124C76 -112 70 -30 0 0Z" fill="#2fa35e" /><path d="M0 -14V-84" stroke="#8fe0a8" strokeWidth={6} /></g>)}</g>;
  if (k === 1) return <g {...O}><path d="M-120 110C-150 -10 -120 -130 0 -136C120 -130 150 -10 120 110L62 104C86 10 74 -70 0 -74C-74 -70 -86 10 -62 104Z" fill="#8fa3b5" />{[[-96, 40], [-100, -20], [-72, -80], [0, -106], [72, -80], [100, -20], [96, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#3a4652" stroke="none" />)}<path d="M-118 20C-124 -60 -80 -116 -20 -120" stroke="#dfe8ef" strokeWidth={8} fill="none" /></g>;
  if (k === 2) return <g {...O}><path d="M-30 -96C-60 -130 -70 -140 -92 -134M30 -96C60 -130 70 -140 92 -134" fill="none" stroke="#1d1b1e" /><circle cy={-78} r={52} fill="#1d1b1e" /><path d="M0 -84C96 -84 136 -10 130 50C122 110 60 142 0 142S-122 110 -130 50C-136 -10 -96 -84 0 -84Z" fill="#e23b32" /><path d="M0 -84V142" />{[[-66, -10, 23], [66, -10, 23], [-60, 72, 27], [60, 72, 27], [-22, 32, 0]].map(([x, y, r], i) => r > 0 && <circle key={i} cx={x} cy={y} r={r} fill="#1d1b1e" stroke="none" />)}<circle cx={-24} cy={-92} r={9} fill="#fff" stroke="none" /><circle cx={24} cy={-92} r={9} fill="#fff" stroke="none" /></g>;
  if (k === 3) return <g {...O}><path d="M-40 20C-40 70 -56 110 -50 140H50C56 110 40 70 40 20Z" fill="#fff6e2" /><path d="M-136 30C-130 -70 -70 -130 0 -130S130 -70 136 30C90 52 -90 52 -136 30Z" fill="#e23b32" />{[[-70, -20, 21], [0, -78, 25], [70, -24, 20], [6, 4, 17], [-100, 16, 11], [104, 14, 11]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff6e2" stroke="none" />)}</g>;
  return <g {...O}><path d="M0 -130L38 -44L132 -36L60 26L84 118L0 68L-84 118L-60 26L-132 -36L-38 -44Z" fill="#f2a93a" /></g>; };

export const N0869LuckyCharmRow: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#1f6b46'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#2f8a5a #17553a #0e3a28" r={0.75} /><LG id="h" s="#fff@0 #fff@0.5 #fff@0" a={0} /></defs><rect {...R(W, H)} fill="url(#b)" />{rep(20 * 11, (i) => <circle key={i} cx={(i % 20) * 100 + (Math.floor(i / 20) % 2) * 50} cy={Math.floor(i / 20) * 104 + 20} r={6} fill="#4fae7a" opacity={0.35} />)}
<path d="M60 60H1860V1020H60Z" fill="none" stroke="#e9c56a" strokeWidth={4} strokeDasharray="22 14" />
{[0, 1, 2, 3].map((k) => { const x = [330, 750, 1170, 1590][k], u = md(t * 2 - k * 0.12), j = u < 0.34 ? Math.sin((u / 0.34) * Math.PI) : 0, sq = u > 0.34 && u < 0.46 ? Math.sin(((u - 0.34) / 0.12) * Math.PI) : 0; return <g key={k}><Sh x={x + 10} y={510} rx={165 - 50 * j} ry={25} o={0.6 - 0.3 * j} c="#04150d" /><g transform={`translate(${x} ${340 - j * 110}) rotate(${j * 360 * (k % 2 ? 1 : 0) + 6 * wave(t, 2, k * 0.2)}) scale(${1 + sq * 0.1} ${1 - sq * 0.1})`}><PIN k={k} /></g></g>; })}
<Sh x={970} y={900} rx={480} ry={44} o={0.6} c="#04150d" /><g transform="translate(960 770)"><rect x={-400} y={-126} width={800} height={252} rx={126} fill="#b9852a" transform="translate(6 10)" /><rect x={-400} y={-126} width={800} height={252} rx={126} fill="#e9c56a" /><rect x={-384} y={-110} width={768} height={220} rx={110} fill="#b3261e" /><rect x={-368} y={-94} width={736} height={188} rx={94} fill="none" stroke="#e9c56a" strokeWidth={4} /><g fill="none" strokeLinejoin="round" strokeLinecap="round" transform="scale(0.86)"><path d={dp(Y.flat())} stroke="#8a5f18" strokeWidth={40} transform="translate(3 5)" /><path d={dp(Y.flat())} stroke="#e9c56a" strokeWidth={38} /><path d={dp(Y.flat())} stroke="#fffaf0" strokeWidth={22} /></g>{[-312, 312].map((x) => <path key={x} d="M0 -34L9 -10L34 -8L14 8L21 33L0 18L-21 33L-14 8L-34 -8L-9 -10Z" transform={`translate(${x} 0) rotate(${t * 72})`} fill="#e9c56a" />)}</g>
<svg x={560} y={644} width={800} height={252}><rect x={-300 + md(t * 2) * 1500} y={-50} width={130} height={360} fill="url(#h)" transform="skewX(-20)" /></svg>
      </svg>
    </AbsoluteFill>
  );
};
