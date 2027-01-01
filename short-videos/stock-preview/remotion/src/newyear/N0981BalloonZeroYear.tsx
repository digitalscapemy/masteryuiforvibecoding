import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** 2028 pasu lembut pastel dengan bentuk 3D: bentuk mengembang lembut. */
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
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const Y = yr(960, 300, 215, 330, 120, 2.1);
const C = ['#ff9e9e', '#b9a4f0', '#ffc371', '#8ed6c4'];

export const N0981BalloonZeroYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f7d9c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#fbe3d6 #f5cfc0" /><LG id="f" s="#f3c3b2 #f9ddcf" />{C.map((k, i) => <LG key={i} id={`c${i}`} s={`${lit(k, 0.45)} ${k}:0.45 ${lit(k, -0.18)}`} u={[0, 220, 0, 720]} />)}<RG id="s" s="#fff #ffd6c6:0.45 #e79f8c" cx={0.35} cy={0.3} r={0.8} /></defs>
<rect {...R(W, H)} fill="url(#b)" /><ellipse cx={960} cy={1010} rx={1150} ry={290} fill="url(#f)" />
<path d="M820 690V330A140 140 0 0 1 1100 330V690Z" transform="translate(560 -60) scale(1.1)" fill="#f2bfae" opacity={0.55} />
<ellipse cx={960} cy={872} rx={800} ry={92} fill="#e6a994" opacity={0.5} /><ellipse cx={960} cy={838} rx={790} ry={92} fill="#fbe6da" /><path d="M170 838V866A790 92 0 0 0 1750 866V838A790 92 0 0 1 170 838Z" fill="#efc4b3" />
{[[250, 760, 78, 0.1], [1680, 775, 60, 0.6], [1590, 800, 34, 0.3]].map(([x, y, r, p], i) => { const b = Math.abs(Math.sin(Math.PI * (t * 2 + p))); return <g key={i}><Sh x={x} y={y + r - 2} rx={r * (1.25 - b * 0.3)} ry={r * 0.26} o={0.35 - b * 0.15} c="#9c4f3c" /><circle cx={x} cy={y - b * 46} r={r} fill="url(#s)" /></g>; })}
{Y.map((g, i) => { const k = 1 + 0.05 * wave(t, 2, i * 0.2), cx = 960 + (i - 1.5) * 335, w = 92 + 9 * wave(t, 2, i * 0.2 + 0.1); return <g key={i}><Sh x={cx} y={824} rx={165} ry={26} o={0.4} c="#9c4f3c" /><g transform={`translate(${cx} 800) scale(${2 - k} ${k}) translate(${-cx} -800) translate(0 124)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={dp(g)} stroke={lit(C[i], -0.3)} strokeWidth={w} transform="translate(7 9)" /><path d={dp(g)} stroke={`url(#c${i})`} strokeWidth={w} /><path d={dp(g)} stroke="#fff" strokeOpacity={0.32} strokeWidth={w * 0.3} transform={`translate(-13 -15)`} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
