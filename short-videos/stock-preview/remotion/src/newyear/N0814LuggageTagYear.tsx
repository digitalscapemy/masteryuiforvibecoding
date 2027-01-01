import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** tag kertas bertali bertanda 2028 pada beg kanvas: tag berayun pada tali. */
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
const Y = yr(0, -52, 62, 104, 26, 2.2);

export const N0814LuggageTagYear: React.FC = () => {
  const t = useT();
const a = 7 * wave(t, 1) + 2.5 * wave(t, 2, 0.2), b = -9 * wave(t, 1, 0.15);
  return (
    <AbsoluteFill style={{background: '#cbb6e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="k" s="#b9a0d6 #a48ac6" a={60} /><pattern id="w" width={12} height={12} patternUnits="userSpaceOnUse"><rect width={12} height={12} fill="#b29acf" /><path d="M0 0H6V6H0ZM6 6H12V12H6Z" fill="#a68dc6" /></pattern><LG id="t" s="#f6e6c2 #e6cd9a" /><LG id="l" s="#8a4f2c #6b3a1e" a={0} /></defs><rect {...R(W, H)} fill="#e6dbf0" />{rep(11, (i) => <rect key={i} x={i * 180} width={90} height={H} fill="#ded0ec" />)}
<path d="M150 1080V330A110 110 0 0 1 260 220H1660A110 110 0 0 1 1770 330V1080Z" fill="#5b4378" opacity={0.35} transform="translate(18 14)" /><path d="M150 1080V330A110 110 0 0 1 260 220H1660A110 110 0 0 1 1770 330V1080Z" fill="url(#w)" /><path d="M180 1080V340A90 90 0 0 1 270 250H1650A90 90 0 0 1 1740 340V1080" stroke="#f2e6c8" strokeWidth={6} strokeDasharray="24 13" fill="none" />
<path d="M640 230C640 40 760 -60 960 -60S1280 40 1280 230" stroke="url(#l)" strokeWidth={44} fill="none" /><path d="M640 230C640 40 760 -60 960 -60S1280 40 1280 230" stroke="#f2e6c8" strokeWidth={4} strokeDasharray="17 11" fill="none" />{[640, 1280].map((x) => <g key={x}><path d={`M${x - 46} 190H${x + 46}V300L${x} 340L${x - 46} 300Z`} fill="url(#l)" /><path d={`M${x - 34} 202H${x + 34}V294L${x} 324L${x - 34} 294Z`} fill="none" stroke="#f2e6c8" strokeWidth={3.5} strokeDasharray="11 8" /><circle cx={x} cy={236} r={13} fill="#d9b35a" /></g>)}
<path d="M1080 620H1640V1080H1080Z" fill="url(#k)" /><path d="M1080 620H1640V676H1080Z" fill="url(#l)" /><path d="M1096 690V1080M1624 690V1080M1096 634H1624M1096 662H1624" stroke="#f2e6c8" strokeWidth={5} strokeDasharray="19 11" fill="none" />
<g transform={`translate(1240 596) rotate(${-7 + 2 * wave(t, 1, 0.3)})`}>{[[0, '#f2c14e'], [38, '#fff6e2'], [76, '#e8735f']].map(([x, c], i) => <g key={i}><path d={`M${(x as number) - 13} 40V${-150 - i * 26}l13 -34l13 34V40z`} fill={c as string} /><path d={`M${(x as number) - 5} ${-166 - i * 26}l5 -18l5 18z`} fill="#3a2a22" /></g>)}</g><path d="M1080 620H1640V676H1080Z" fill="url(#l)" /><path d="M1096 634H1624M1096 662H1624" stroke="#f2e6c8" strokeWidth={5} strokeDasharray="19 11" fill="none" />
<g transform="translate(640 300)"><g transform={`rotate(${b})`}><path d="M0 0C10 90 30 150 20 230" stroke="#8a6a3c" strokeWidth={7} fill="none" /><g transform="translate(20 230) rotate(8)"><path d="M0 -26L52 26V250H-52V26Z" fill="#3a2a52" opacity={0.3} transform="translate(12 15)" /><path d="M0 -26L52 26V250H-52V26Z" fill="#f2c14e" /><circle cy={22} r={11} fill="#a8741a" /><path d="M0 90C-26 66 -52 96 0 140C52 96 26 66 0 90Z" fill="#fff6e2" /><path d="M-30 180H30M-22 204H22" stroke="#fff6e2" strokeWidth={8} strokeLinecap="round" /></g></g>
<g transform={`rotate(${a})`}><path d="M-6 0C-40 90 -60 160 -56 236M6 0C-10 90 -40 170 -40 236" stroke="#c9a46a" strokeWidth={6} fill="none" /><g transform="translate(-48 240) rotate(-5)"><path d="M-110 -6L-60 -56H60L110 -6V460A18 18 0 0 1 92 478H-92A18 18 0 0 1 -110 460Z" fill="#3a2a52" opacity={0.35} transform="translate(16 20) scale(1.6 1)" /><g transform="scale(1.6 1)"><path d="M-110 -6L-60 -56H60L110 -6V460A18 18 0 0 1 92 478H-92A18 18 0 0 1 -110 460Z" fill="url(#t)" /></g><path d="M-160 4L-88 -40H88L160 4V454H-160Z" fill="none" stroke="#c9a46a" strokeWidth={5} /><circle cy={-14} r={21} fill="#8a5a2c" /><circle cy={-14} r={11} fill="#3a2a22" /><path d={dp(Y.flat())} transform="translate(0 196) scale(0.82 1.2)" fill="none" stroke="#4a3270" strokeWidth={21} strokeLinejoin="round" strokeLinecap="round" /><path d="M-120 84H120M-120 312H120" stroke="#a48ac6" strokeWidth={6} /><g transform="translate(0 384)">{[-70, 0, 70].map((x, i) => <g key={i} transform={`translate(${x} 0) scale(${i === 1 ? 1.3 : 1})`}>{rep(6, (q) => <path key={q} d="M0 0C-11 -10 -10 -28 0 -32C10 -28 11 -10 0 0Z" transform={`rotate(${q * 60})`} fill={i === 1 ? '#8a68b8' : '#f2c14e'} />)}<circle r={7} fill={i === 1 ? '#f2c14e' : '#8a68b8'} /></g>)}</g></g></g><circle r={15} fill="#8a5a2c" /></g>
      </svg>
    </AbsoluteFill>
  );
};
