import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** gelang manik dengan 2028: manik meluncur pada tali. */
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
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -36, 40, 72, 0, 2.2), CB = ['#e85a6a', '#f2b04a', '#4fa8a0', '#5f78c9', '#a86ac0'];
const PTH = (u: number, w: number): [number, number, number] => { const a = Math.PI * (1.12 - 1.24 * u) , x = 960 + Math.cos(a) * 800, y = 190 + Math.sin(a) * 520 + 12 * Math.sin(TAU * w + u * 8), b = -Math.atan2(Math.cos(a) * 520, Math.sin(a) * 800); return [x, y, b]; };

export const N0849FriendBraceletYear: React.FC = () => {
  const t = useT();
const sp = (i: number) => Math.max(0, wave(t, 1, -i * 0.035)) ** 6;
  return (
    <AbsoluteFill style={{background: '#d9ccb4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="h" s="#ffffff@0.85 #ffffff@0:0.5 #000000@0.35" cx={0.34} cy={0.3} r={0.75} /><pattern id="l" width={14} height={14} patternUnits="userSpaceOnUse"><rect width={14} height={14} fill="#dccfb6" /><path d="M0 3.5H14M0 10.5H14" stroke="#cbbd9f" strokeWidth={3} /><path d="M3.5 0V14M10.5 0V14" stroke="#e9dfca" strokeWidth={2.4} /></pattern></defs><rect {...R(W, H)} fill="url(#l)" />{rep(24, (i) => <path key={i} d={i % 2 ? `M${(i * 167) % 1900} 0V1080` : `M0 ${(i * 91) % 1080}H1920`} stroke={i % 3 ? '#c4b595' : '#efe6d4'} strokeWidth={5} opacity={0.4} />)}<path d="M-20 900C500 840 1100 1010 1940 880" stroke="#b9a988" strokeWidth={60} fill="none" opacity={0.16} />
{[[0, 1], [1, -1]].map(([u, s], i) => { const p = PTH(u, t); return <g key={i} transform={`translate(${p[0]} ${p[1]})`}>{[-1, 0, 1].map((q) => <path key={q} d={`M0 0C${s * -30 + q * 20} -70 ${q * 46 + 9 * wave(t, 1, q * 0.2)} -130 ${q * 60 + s * -20 + 15 * wave(t, 1, q * 0.2)} -230`} stroke={CB[(q + 2 + i) % 5]} strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="17 4" />)}<circle r={25} fill="#8a6a45" /></g>; })}
<path d={'M' + rep(61, (i) => { const p = PTH(i / 60, t); return `${(p[0] + 9).toFixed(1)} ${(p[1] + 17).toFixed(1)}`; }).join('L')} stroke="#6b5a3c" strokeWidth={82} fill="none" opacity={0.28} strokeLinecap="round" />{[-22, 0, 22].map((d, j) => <path key={j} d={'M' + rep(121, (i) => { const p = PTH(i / 120, t), o = d + 7 * Math.sin(i * 0.9 + j * 2); return `${(p[0] + Math.sin(-p[2]) * o).toFixed(1)} ${(p[1] + Math.cos(p[2]) * o).toFixed(1)}`; }).join('L')} stroke={CB[j + 1]} strokeWidth={16} fill="none" strokeLinecap="round" />)}
{rep(28, (i) => { const u = 0.02 + i * 0.0356, p = PTH(u, t), m = i - 13.5; const di = [12, 13, 14, 15].indexOf(i), nearD = Math.abs(m) < 3; if (nearD && di < 0) return null; const r = 36, pu = di >= 0 ? PTH(0.5 + (di - 1.5) * 0.058, t) : p; return <g key={i} transform={`translate(${pu[0]} ${pu[1] - 3 * sp(i)}) rotate(${pu[2] * 180 / Math.PI})`}>{di >= 0 ? <><rect x={-76} y={-72} width={152} height={150} rx={34} fill="#8a7a5c" opacity={0.5} transform="translate(5 9)" /><rect x={-76} y={-76} width={152} height={152} rx={34} fill="#fffaf0" /><rect x={-76} y={-76} width={152} height={152} rx={34} fill="url(#h)" opacity={0.3} /><path d={dp(Y[di])} transform={`translate(${-(di - 1.5) * 40} 0) scale(1.3)`} fill="none" stroke="#2b2f4a" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /><path d="M-52 -58H30" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.9} /></> : <><circle r={r} fill={CB[i % 5]} cy={0} /><circle r={r} fill="url(#h)" opacity={0.75} /><circle cx={-12} cy={-13} r={7 + 8 * sp(i)} fill="#fff" opacity={0.6 + 0.4 * sp(i)} /></>}</g>; })}
{[[300, 250, 0], [1620, 270, 1], [820, 230, 2], [1100, 190, 3], [700, 420, 4], [1230, 400, 0], [960, 360, 2]].map(([x, y, c], i) => <g key={i} transform={`translate(${x + 9 * wave(t, 1, i * 0.21)} ${y + 5 * wave(t, 1, i * 0.3)})`}><ellipse cx={7} cy={13} rx={28} ry={26} fill="#6b5a3c" opacity={0.3} /><circle r={27} fill={CB[c]} /><circle r={27} fill="url(#h)" opacity={0.75} /><g transform={`rotate(${40 * wave(t, 1, i * 0.21)})`}><ellipse rx={8} ry={6} fill="#3a2f22" opacity={0.6} /></g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
