import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** bateri bertanda 2028 terisi daun hidup: paras hijau naik, daun melambai. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -36, 46, 74, 18, 2.2);

export const N0821GreenBattery: React.FC = () => {
  const t = useT();
const lv = 0.5 - 0.5 * Math.cos(TAU * t), h = 120 + 560 * lv, top = 850 - h;
const wv = (y: number, a: number, p: number) => 'M630 900V' + y + rep(26, (i) => `L${630 + i * 26.5} ${(y + a * Math.sin(TAU * (i / 13 + t * 3 + p))).toFixed(1)}`).join('') + 'V900Z';
const leaf = (x: number, y: number, r: number, s: number, c: string, p: number) => <g key={p} transform={`translate(${x} ${y}) rotate(${r + 9 * wave(t, 2, p)}) scale(${s})`}><path d="M0 0C30 -54 96 -66 140 -30C104 18 46 32 0 0Z" fill={c} /><path d="M0 0C46 -18 92 -28 136 -30M44 -18l16 -20M44 -18l24 14M84 -27l14 -14M84 -27l20 10" stroke={lit(c, 0.35)} strokeWidth={4} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: '#1f2a33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#2f4450 #1c272f:0.7 #12191f" cx={960} cy={500} r={1100} u /><LG id="g" s="#c8f25a #6fcf3a:0.5 #2f9a3f" /><LG id="k" s="#ffffff@0.55 #ffffff@0.05:0.22 #ffffff@0:0.7 #ffffff@0.22" a={0} /><LG id="m" s="#5b6b76 #e6eef2:0.35 #8fa0aa:0.7 #4a5862" a={0} /><clipPath id="u"><rect x={652} y={214} width={616} height={646} rx={64} /></clipPath></defs>
<rect {...R(W, H)} fill="url(#b)" />{rep(7, (i) => <circle key={i} cx={960} cy={530} r={430 + i * 110} fill="none" stroke="#8fe05a" strokeWidth={3} opacity={0.14 * (1 - i / 7) * (0.6 + 0.4 * wave(t, 2, -i * 0.13))} />)}<Gw x={960} y={620} r={720} c="#8fe05a" o={0.16 + 0.26 * lv} /><Sh x={960} y={936} rx={480} ry={44} o={0.8} />
<rect x={860} y={104} width={200} height={90} rx={22} fill="url(#m)" /><rect x={620} y={178} width={680} height={716} rx={92} fill="#0f171c" /><rect x={620} y={178} width={680} height={716} rx={92} fill="none" stroke="url(#m)" strokeWidth={22} /><rect x={652} y={214} width={616} height={646} rx={64} fill="#1a2a2c" />
<g clipPath="url(#u)"><path d={wv(top - 12, 15, 0.4)} fill="#3f8a3a" opacity={0.7} /><path d={wv(top, 13, 0)} fill="url(#g)" />{rep(16, (i) => { const k = md(t * (1 + (i % 2)) + i * 0.137); return <circle key={i} cx={680 + (i * 97) % 560} cy={860 - k * h} r={5 + (i % 4) * 4} fill="#f2ffd0" opacity={0.5 * Math.sin(Math.PI * k)} />; })}
{rep(9, (i) => { const x = 690 + i * 67, hh = (h - 20) * (0.55 + ((i * 37) % 40) / 100); return <g key={i}><path d={`M${x} 870C${x - 20 + 12 * wave(t, 2, i * 0.1)} ${870 - hh * 0.5} ${x + 20} ${870 - hh * 0.7} ${x + 10 * wave(t, 2, i * 0.13)} ${870 - hh}`} stroke="#1f7a34" strokeWidth={9} fill="none" strokeLinecap="round" />{[0.35, 0.6, 0.85].map((q, n) => leaf(x, 870 - hh * q, n % 2 ? 200 : -20, 0.42 + 0.22 * lv, n % 2 ? '#2f9a3f' : '#3fae48', i * 0.11 + n * 0.3))}</g>; })}{[1, 2, 3].map((i) => <rect key={i} x={652} y={214 + i * 161.5 - 5} width={616} height={10} fill="#0f171c" opacity={0.55} />)}</g>
<g transform="translate(960 530)"><path d="M-160 -76H160A76 76 0 0 1 160 76H-160A76 76 0 0 1 -160 -76Z" fill="#0f171c" opacity={0.72} /><path d={dp(Y.flat())} transform="scale(1.24)" fill="none" stroke="#ffffff" strokeWidth={19} strokeLinejoin="round" strokeLinecap="round" /></g>
<rect x={652} y={214} width={616} height={646} rx={64} fill="url(#k)" /><path d="M700 300C700 258 724 244 764 244" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.75} />
<g opacity={ss(0.35, 1, lv)}>{leaf(1290, 860, -36, 1.3 * ss(0.35, 1, lv) + 0.01, '#3fae48', 0.2)}{leaf(1290, 870, 8, 1.1 * ss(0.35, 1, lv) + 0.01, '#6fcf3a', 0.5)}{leaf(630, 860, 216, 1.3 * ss(0.35, 1, lv) + 0.01, '#3fae48', 0.7)}{leaf(630, 872, 172, 1.05 * ss(0.35, 1, lv) + 0.01, '#6fcf3a', 0.9)}{leaf(960, 108, -60, 0.9 * ss(0.5, 1, lv) + 0.01, '#6fcf3a', 0.4)}{leaf(960, 108, -130, 0.9 * ss(0.5, 1, lv) + 0.01, '#3fae48', 0.6)}</g>
{rep(18, (i) => { const k = md(t * 2 + i / 18), x = 120 + (i * 211) % 1700; return <circle key={i} cx={x + 24 * wave(t, 1, i * 0.2)} cy={1000 - k * 900} r={3 + (i % 3) * 2} fill="#c8f25a" opacity={0.6 * Math.sin(Math.PI * k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
