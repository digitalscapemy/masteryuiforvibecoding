import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** pita kaset membentuk 2028: pita mengalir keluar, gelendong berputar. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = ['2', '0', '2', '8'].map((d, i) => dig(d, 190, 300, 2, 0.45).map((l) => l.map(([x, y]) => [x + 250 + i * 375, y + 120] as Pt)));

export const N0940RibbonCassette: React.FC = () => {
  const t = useT();
const fl = 90 * md(t * 4);
const reel = (x: number, p: number) => <g transform={`translate(${x} 0) rotate(${360 * md(t * 2) + p})`}><circle r={64} fill="#fff8ea" /><circle r={46} fill="#2b2436" />{rep(6, (i) => <path key={i} d="M-7 -46H7L5 -28H-5Z" transform={`rotate(${i * 60})`} fill="#fff8ea" />)}</g>;
  return (
    <AbsoluteFill style={{background: '#ffd9a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#ffe3b3 #ffc98a" /><clipPath id="w"><rect x={-130} y={-44} width={260} height={88} rx={14} /></clipPath></defs><rect {...R(W, H)} fill="url(#b)" /><circle cx={960} cy={1120} r={760} fill="#ffb56f" opacity={0.6} /><circle cx={960} cy={1120} r={560} fill="#ff9a63" opacity={0.5} />
<g fill="none" strokeLinecap="round" strokeLinejoin="round">{[['#a85a2c', 34, 8, 12], ['#5b2b1c', 30, 0, 0], ['#8c4a2e', 20, -3, -4]].map(([c, w, dx, dy], i) => <g key={i} stroke={c as string} strokeWidth={w as number} transform={`translate(${dx} ${dy})`} opacity={i ? 1 : 0.25}>{Y.map((g, j) => <path key={j} d={dp(g)} />)}<path d={`M${Y[0][0][0][0]} ${Y[0][0][0][1]}C180 300 120 560 320 700S640 720 700 790`} /><path d={`M440 420C500 420 560 470 640 470S690 420 720 420`} /><path d={`M1190 420C1260 420 1300 470 1380 460S1450 420 1470 420`} /><path d={`M720 420C840 520 960 500 1000 211`} /><path d={`M1470 420C1640 440 1780 520 1700 660S1300 700 1220 790`} /></g>)}
<g stroke="#f3c9a0" strokeWidth={3.5} strokeDasharray="30 60" strokeDashoffset={-fl}>{Y.map((g, j) => <path key={j} d={dp(g)} />)}<path d={`M${Y[0][0][0][0]} ${Y[0][0][0][1]}C180 300 120 560 320 700S640 720 700 790`} /><path d="M1470 420C1640 440 1780 520 1700 660S1300 700 1220 790" /></g></g>
<g transform={`translate(960 830) rotate(${1.5 * wave(t, 1)})`}><rect x={-300} y={-160} width={600} height={370} rx={28} fill="#7a2f4a" opacity={0.35} transform="translate(12 16)" /><rect x={-300} y={-160} width={600} height={370} rx={28} fill="#ef4f6e" /><rect x={-262} y={-126} width={524} height={222} rx={18} fill="#fff8ea" /><path d="M-262 -60H262V-40H-262ZM-262 40H262V58H-262Z" fill="#35b8b2" /><path d="M-262 -40H262V-26H-262Z" fill="#ffc93c" />
<rect x={-150} y={-60} width={300} height={120} rx={22} fill="#2b2436" /><g>{reel(-88, 0)}{reel(88, 30)}</g><path d="M-196 210L-170 120H170L196 210Z" fill="#c93a57" />{[-110, 0, 110].map((x) => <circle key={x} cx={x} cy={170} r={13} fill="#fff8ea" />)}{[[-278, -140], [278, -140], [-278, 190], [278, 190]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#ffd1da" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
