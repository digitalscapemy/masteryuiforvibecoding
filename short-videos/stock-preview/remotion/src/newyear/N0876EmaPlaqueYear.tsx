import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** plak kayu harapan kuil dengan 2028: plak berayun pada tali merah. */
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
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -44, 50, 92, 22, 2.1);
const PL = [[250, 250, 0, 0.1, 0.86], [1670, 240, 1, 0.5, 0.86], [300, 700, 2, 0.8, 0.9], [1630, 700, 3, 0.3, 0.9], [960, 380, 4, 0, 1.72]] as const;
const grain = (k: number) => rep(8, (i) => <path key={i} d={`M-150 ${-70 + i * 26}C-60 ${-84 + i * 26 + k * 3} 60 ${-52 + i * 26 - k * 2} 150 ${-70 + i * 26}`} stroke="#c9965a" strokeWidth={2.6} fill="none" opacity={0.55} />);

export const N0876EmaPlaqueYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#7c2c22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#8f3528 #5e1c16" /><LG id="p" s="#f4d7a6 #e0b67a" /><clipPath id="u"><path d="M-170 -84L-120 -130H120L170 -84V116H-170Z" /></clipPath></defs><rect {...R(W, H)} fill="url(#w)" />{rep(9, (i) => <path key={i} d={`M${i * 240} 0V1080`} stroke="#4a1510" strokeWidth={7} />)}
<g fill="#b9402f"><rect y={90} width={W} height={44} /><rect y={520} width={W} height={44} /><rect y={960} width={W} height={44} /></g><g fill="#7a2018"><rect y={126} width={W} height={10} /><rect y={556} width={W} height={10} /><rect y={996} width={W} height={10} /></g>{rep(17, (i) => [112, 542, 982].map((y) => <circle key={`${i}${y}`} cx={50 + i * 114} cy={y} r={9} fill="#d9a441" />))}
{PL.map(([x, y, k, p, s], i) => { const a = 6 * wave(t, 1, p) + 2 * wave(t, 2, p); return <g key={i} transform={`translate(${x} ${y - 190 * s}) rotate(${a}) scale(${s})`}>
<path d="M0 -60C-10 -20 -26 20 -12 66M0 -60C10 -20 26 20 12 66" stroke="#d2382c" strokeWidth={9} fill="none" /><path d="M0 -60C-10 -20 -26 20 -12 66M0 -60C10 -20 26 20 12 66" stroke="#ff8a6a" strokeWidth={3} fill="none" strokeDasharray="7 7" />
<g transform="translate(0 190)"><path d="M-170 -84L-120 -130H120L170 -84V116H-170Z" fill="#2a0b08" opacity={0.45} transform="translate(12 16)" /><path d="M-170 -84L-120 -130H120L170 -84V116H-170Z" fill="url(#p)" stroke="#b98a4e" strokeWidth={4} /><g clipPath="url(#u)">{grain(i)}</g><path d="M-170 -84L-120 -130H120L170 -84L150 -80L112 -112H-112L-150 -80Z" fill="#d2382c" opacity={0.9} /><circle cy={-106} r={9} fill="#4a1510" />
{k === 4 ? <><circle cx={98} cy={-46} r={22} fill="#d2382c" /><path d={dp(Y.flat())} transform="translate(0 30)" fill="none" stroke="#2a1510" strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" /><path d="M-120 96C-60 82 -20 104 40 92S110 84 124 92" stroke="#d2382c" strokeWidth={6} fill="none" /></> : k === 0 ? <g>{[[0, -16], [-50, 32], [50, 32]].map(([a1, b], q) => <g key={q} transform={`translate(${a1} ${b})`}>{rep(5, (r) => <circle key={r} cx={Math.cos(r * 1.257) * 17} cy={Math.sin(r * 1.257) * 17} r={15} fill="#e8657c" />)}<circle r={8} fill="#f6cf5a" /></g>)}</g> : k === 1 ? <g><path d="M-90 70L-10 -40L20 -4L46 -26L104 70Z" fill="#3d5f8a" /><path d="M-10 -40L20 -4L2 4L-12 -8L-30 2L-34 -6Z" fill="#fff" /><circle cx={80} cy={-40} r={17} fill="#d2382c" /></g> : k === 2 ? <g stroke="#2a1510" strokeWidth={6} fill="none">{rep(4, (q) => <path key={q} d={`M-112 ${-50 + q * 34}H${[90, 60, 104, 20][q]}`} strokeDasharray="17 9 30 8 10 9" strokeLinecap="round" />)}</g> : <g><path d="M0 74V-10" stroke="#4f7a3a" strokeWidth={9} /><path d="M0 20C-60 10 -84 -30 -70 -60C-30 -54 -4 -24 0 20ZM0 30C60 20 84 -20 70 -50C30 -44 4 -14 0 30Z" fill="#5f9a4a" /></g>}</g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
