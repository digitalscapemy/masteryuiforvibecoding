import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** 2028 dipotong mendatar, separuh bergeser: separuh atas bergeser ulang-alik. */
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
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const R = (a: number, b = a) => ({width: a, height: b});
const L = yr(960, 320, 270, 440, 150, 2.2).flat();

export const N0955SliceOffsetYear: React.FC = () => {
  const t = useT();
const k = ss(0.05, 0.25, t) - ss(0.55, 0.75, t), x = 62 * (k * 2 - 1), d = dp(L);
  return (
    <AbsoluteFill style={{background: '#ffe6dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="g" s="#ff5c8a #ff8a3d #8b3dff" a={0} u={[250, 300, 1670, 800]} /><LG id="b" s="#fff1e6 #ffd9e4" /><clipPath id="a"><rect x={-400} y={0} width={2800} height={538} /></clipPath><clipPath id="c"><rect x={-400} y={542} width={2800} height={600} /></clipPath></defs>
<rect {...R(W, H)} fill="url(#b)" />
<circle cx={1560 - x} cy={230} r={170} fill="#ffc2a6" opacity={0.6} /><circle cx={330 + x} cy={870} r={230} fill="#e5c9ff" opacity={0.55} />
<g fill="none" strokeWidth={112} strokeLinejoin="round">
<g transform={`translate(${x} 0)`}><g clipPath="url(#a)"><path d={d} stroke="#7a2a63" opacity={0.14} transform="translate(12 16)" /><path d={d} stroke="url(#g)" /></g></g>
<g transform={`translate(${-x} 0)`}><g clipPath="url(#c)"><path d={d} stroke="#7a2a63" opacity={0.14} transform="translate(12 16)" /><path d={d} stroke="url(#g)" /></g></g></g>
<rect x={960 - 880 * Math.abs(k * 2 - 1)} y={538.5} width={1760 * Math.abs(k * 2 - 1)} height={3} fill="#fff" />
      </svg>
    </AbsoluteFill>
  );
};
