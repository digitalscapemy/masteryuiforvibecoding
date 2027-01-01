import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** 2028 mobil kinetik berimbang: lengan berputar perlahan. */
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
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const R = (a: number, b = a) => ({width: a, height: b});
const Y = ['2', '0', '2', '8'].map((d) => dig(d, 150, 240, 2, 0.45).map((l) => l.map(([x, y]) => [x - 75, y] as Pt)));

export const N0931WireMobileYear: React.FC = () => {
  const t = useT();
const a0 = 7 * wave(t, 1), a1 = 10 * wave(t, 1, 0.3), a2 = 10 * wave(t, 1, 0.55);
const pt = (x: number, y: number, l: number, a: number) => [x + l * Math.cos((a * Math.PI) / 180), y + l * Math.sin((a * Math.PI) / 180)];
const P = [960, 150], A = pt(P[0], P[1], -430, a0), B = pt(P[0], P[1], 430, a0), A1 = [A[0], A[1] + 130], B1 = [B[0], B[1] + 90];
const H4 = [pt(A1[0], A1[1], -215, a1), pt(A1[0], A1[1], 215, a1), pt(B1[0], B1[1], -215, a2), pt(B1[0], B1[1], 215, a2)], LN = [150, 90, 140, 80];
const arm = (c: number[], l: number, a: number) => { const p = pt(c[0], c[1], -l, a), q = pt(c[0], c[1], l, a); return <path d={`M${p[0]} ${p[1]}Q${c[0]} ${c[1] - 34} ${q[0]} ${q[1]}`} fill="none" stroke="#1c1c20" strokeWidth={8} strokeLinecap="round" />; };
const C = ['#d93a2b', '#1c1c20', '#f0b323', '#2b62b0'];
  return (
    <AbsoluteFill style={{background: '#eceae4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#f6f4ef #dcd8ce" /><LG id="f" s="#c9c3b6 #e6e2d8" /></defs><rect {...R(W, H)} fill="url(#w)" /><rect y={930} width={W} height={150} fill="url(#f)" /><path d="M0 930H1920" stroke="#b5ae9f" strokeWidth={3} />
<g opacity={0.14} transform="translate(90 46)">{H4.map((h, i) => <g key={i} transform={`translate(${h[0]} ${h[1] + LN[i]}) scale(${Math.cos(TAU * (t * (i % 2 ? -1 : 1) + i * 0.25)) * 0.35 + 0.65} 1)`}><path d={dp(Y[i])} fill="none" stroke="#3a3226" strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" /></g>)}</g>
<path d={`M960 0V150M${A[0]} ${A[1]}V${A1[1] - 14}M${B[0]} ${B[1]}V${B1[1] - 14}`} stroke="#1c1c20" strokeWidth={4} />
{arm(P, 430, a0)}{arm(A1, 215, a1)}{arm(B1, 215, a2)}<circle cx={960} cy={136} r={16} fill="#d93a2b" />
<ellipse cx={A1[0]} cy={A1[1] - 22} rx={34} ry={14} fill="#f0b323" transform={`rotate(${a1} ${A1[0]} ${A1[1]})`} /><ellipse cx={B1[0]} cy={B1[1] - 22} rx={34} ry={14} fill="#d93a2b" transform={`rotate(${a2} ${B1[0]} ${B1[1]})`} />
{H4.map((h, i) => { const k = Math.cos(TAU * (t * (i % 2 ? -1 : 1) + i * 0.25)) * 0.35 + 0.65; return <g key={i}><path d={`M${h[0]} ${h[1]}V${h[1] + LN[i] - 26}`} stroke="#1c1c20" strokeWidth={4} /><g transform={`translate(${h[0]} ${h[1] + LN[i]}) scale(${k} 1)`}><path d={dp(Y[i])} fill="none" stroke={lit(C[i], -0.3)} strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" transform="translate(7 3)" /><path d={dp(Y[i])} fill="none" stroke={C[i]} strokeWidth={54} strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
