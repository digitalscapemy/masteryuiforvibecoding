import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** bidai tingkap berputar menampakkan 2028: bilah berpusing serentak. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(960, 300, 260, 430, 90, 3, 0.46).flat(), NS = 15, SH = H / NS;

export const N0848BlindsYear: React.FC = () => {
  const t = useT();
const k = md(t + 0.5), op = (i: number) => ss(0.06 + i * 0.008, 0.26 + i * 0.008, k) * (1 - ss(0.74 + i * 0.007, 0.9 + i * 0.007, k)), D = dp(Y), day = 0.5 + 0.5 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#dbe8f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#8fc0ea #cfe2f2:0.45 #ffd9c0:0.8 #ffc3a0" /><LG id="a" s="#ffffff #dfe9f3:0.6 #b9cbdc" a={90} /><LG id="b" s="#9fb4c8 #dbe6f0" a={90} /></defs><rect {...R(W, H)} fill="url(#s)" /><circle cx={1500} cy={260} r={130} fill="#fff6e6" opacity={0.9} />{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${md(i / 4 + t) * 2700 - 380} ${150 + i * 110}) scale(${1.2 + (i % 2) * 0.5})`} d="M-130 30C-170 -10 -120 -46 -80 -30C-66 -80 20 -84 40 -34C90 -56 150 -16 120 30Z" fill="#fff" opacity={0.7} />)}<path d="M0 860C300 800 600 840 960 810S1600 790 1920 850V1080H0Z" fill="#9fc0c9" /><path d="M0 940C400 890 900 950 1920 900V1080H0Z" fill="#7fa6b4" />
<g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={D} stroke="#c2684a" strokeWidth={84} opacity={0.35} transform="translate(9 14)" /><path d={D} stroke="#fff" strokeWidth={86} /><path d={D} stroke="#ff8f66" strokeWidth={68} /><path d={D} stroke="#ffc2a3" strokeWidth={12} transform="translate(-13 -15)" /></g>
{rep(NS, (i) => { const o = op(i), a = o * 84 * Math.PI / 180, h = (SH + 8) * Math.cos(a) + 7, y = (i + 0.5) * SH; return <g key={i}><rect x={-10} y={y - h / 2 + 7 + 9 * o} width={W + 20} height={h} fill="#35506b" opacity={0.17} /><rect x={-10} y={y - h / 2} width={W + 20} height={h} fill={o > 0.5 ? 'url(#b)' : 'url(#a)'} /><rect x={-10} y={y - h / 2} width={W + 20} height={Math.min(5, h * 0.4)} fill="#fff" opacity={0.95} /><rect x={-10} y={y - h / 2} width={W + 20} height={h} fill="#ffc3a0" opacity={0.16 * day * (1 - o)} /></g>; })}
{[260, 960, 1660].map((x, i) => <g key={i}><path d={`M${x - 13} 0V1080M${x + 13} 0V1080`} stroke="#8fa6ba" strokeWidth={4} /><path d={`M${x} 0V1080`} stroke="#fff" strokeWidth={9} opacity={0.7} /></g>)}<g transform={`translate(1810 0) rotate(${1.5 * wave(t, 2)})`}><path d={`M0 0V${520 + 120 * op(7)}`} stroke="#8fa6ba" strokeWidth={6} /><path d={`M-13 ${520 + 120 * op(7)}H13L20 ${600 + 120 * op(7)}H-20Z`} fill="#ff8f66" /></g><rect y={-4} width={W} height={34} fill="#c3d3e2" /><rect y={26} width={W} height={7} fill="#8fa6ba" />
      </svg>
    </AbsoluteFill>
  );
};
