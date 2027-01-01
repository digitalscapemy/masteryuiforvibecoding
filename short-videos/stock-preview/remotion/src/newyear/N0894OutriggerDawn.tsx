import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** perahu katir berlayar 2028 menyambut subuh pertama Kiribati: perahu melambung, burung camar. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -52, 50, 88, 20, 2.1);
const ROW = (y: number, k: number) => rep(33, (i) => <path key={`${y}${i}`} d={k === 0 ? `M${i * 60} ${y}l30 -34l30 34z` : k === 1 ? `M${i * 60} ${y}l15 -22l15 22l15 -22l15 22` : `M${i * 60 + 30} ${y - 34}l22 17l-22 17l-22 -17z`} fill={k === 1 ? 'none' : '#3a1a12'} stroke="#3a1a12" strokeWidth={k === 1 ? 7 : 0} />);

export const N0894OutriggerDawn: React.FC = () => {
  const t = useT();
const b = [18 * wave(t, 1), 2.6 * wave(t, 1, 0.2)];
const wv = (y: number, h: number, n: number, p: number, sp = 1) => 'M-20 1100V' + y + rep(66, (i) => `L${i * 30 - 20} ${(y + h * Math.sin(TAU * ((i * n) / 64 - t * sp + p))).toFixed(1)}`).join('') + 'V1100Z';
  return (
    <AbsoluteFill style={{background: '#ff9a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#f2b06a" />{rep(70, (i) => <path key={i} d={`M${(i * 211) % 1900} ${(i * 137) % 1060}h${30 + (i % 5) * 20}`} stroke="#d98f4a" strokeWidth={3} opacity={0.35} />)}
<path d="M0 96H1920V700H0Z" fill="#ff9a4a" /><g transform="translate(1290 560)">{rep(24, (i) => <path key={i} d="M-16 -250L0 -560L16 -250Z" transform={`rotate(${i * 15 + t * 30})`} fill={i % 2 ? '#ffd25a' : '#e8562e'} />)}<circle r={230} fill="#e8562e" /><circle r={196} fill="#ffd25a" /><circle r={150} fill="none" stroke="#e8562e" strokeWidth={9} strokeDasharray="30 17" /></g>
<rect width={W} height={96} fill="#f6dcae" />{ROW(86, 0)}<path d="M0 92H1920M0 34H1920" stroke="#3a1a12" strokeWidth={8} />
<path d={wv(640, 12, 3, 0.1)} fill="#2f9f9a" /><path d="M1560 660C1640 628 1800 618 1940 634V680H1560Z" fill="#3a1a12" />{[[1700, 0], [1790, 0.3], [1870, 0.6]].map(([x, p], i) => <g key={i} transform={`translate(${x} 634) rotate(${3 * wave(t, 1, p)})`}><path d="M-7 0C-16 -70 10 -120 4 -190L16 -192C24 -120 4 -70 9 0Z" fill="#3a1a12" />{[-170, -140, -105, -70, -35, -5].map((r, q) => <path key={q} d="M0 0C34 -28 80 -22 108 12C72 2 36 4 0 10Z" transform={`translate(10 -190) rotate(${r + 5 * wave(t, 2, p + q * 0.1)})`} fill="#3a1a12" />)}</g>)}
<path d={wv(690, 16, 4, 0.5)} fill="#1f8a8a" />
<g transform={`translate(700 ${770 + b[0]}) rotate(${b[1]})`}><path d="M-20 -90L30 -620" stroke="#3a1a12" strokeWidth={15} strokeLinecap="round" /><path d="M-170 -60L36 -630C240 -560 330 -330 300 -110C200 -70 0 -60 -170 -60Z" fill="#f6dcae" stroke="#3a1a12" strokeWidth={10} strokeLinejoin="round" /><path d="M-148 -110C0 -106 190 -116 304 -154L300 -110C200 -70 0 -60 -170 -60Z" fill="#3a1a12" />{rep(9, (i) => <path key={i} d="M0 -16L15 0L0 16L-15 0Z" transform={`translate(${-104 + i * 46} ${-88 - i * 3.4})`} fill="#f6dcae" />)}<path d="M36 -600C60 -586 84 -566 104 -546L2 -520Z" fill="#e8562e" /><g fill="none" stroke="#e8562e" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round"><path d={dp(Y.flat())} transform="translate(108 -262) rotate(-6) scale(1.12)" /></g>
<path d="M-400 -46C-300 20 260 26 430 -70C440 -40 400 40 330 52H-260C-340 50 -390 10 -400 -46Z" fill="#3a1a12" /><path d="M-360 -6C-240 30 240 32 390 -22" stroke="#f6dcae" strokeWidth={9} fill="none" strokeDasharray="24 15" /><path d="M-400 -46C-420 -80 -410 -110 -380 -120C-386 -90 -380 -70 -360 -40ZM430 -70C456 -100 450 -140 420 -150C424 -120 420 -96 396 -60Z" fill="#3a1a12" />
<path d="M-190 -30L-230 100M160 -30L200 100" stroke="#3a1a12" strokeWidth={13} /><path d="M-390 96C-300 130 260 130 380 84C370 130 330 146 280 146H-320C-360 142 -384 124 -390 96Z" fill="#6b2f1c" stroke="#3a1a12" strokeWidth={7} /></g>
<path d={wv(842, 20, 4, 0.2)} fill="#14706f" stroke="#f6dcae" strokeWidth={7} /><path d={wv(892, 16, 5, 0.7)} fill="#0e5557" />{rep(6, (r) => <path key={r} d={wv(916 + r * 17, 9, 6, 0.1 * r).replace('V1100Z', '').replace(/^M-20 1100V[\d.]+L/, 'M')} stroke="#2fa39a" strokeWidth={4} fill="none" strokeDasharray="90 60 30 80" />)}
<rect y={1000} width={W} height={80} fill="#f6dcae" />{ROW(1068, 2)}<path d="M0 1004H1920M0 1076H1920" stroke="#3a1a12" strokeWidth={8} />
{[0, 1, 2, 3].map((i) => { const k = md(t + i * 0.27), x = -120 + k * 2160, y = 200 + (i * 71) % 190 + 34 * wave(t, 2, i * 0.3), f = wave(t, 6, i * 0.23); return <path key={i} d={`M0 0C-24 ${-16 - f * 30} -60 ${-20 - f * 34} -92 ${-4 - f * 40}C-60 2 -30 10 0 12C30 10 60 2 92 ${-4 - f * 40}C60 ${-20 - f * 34} 24 ${-16 - f * 30} 0 0Z`} transform={`translate(${x} ${y}) scale(${0.8 + (i % 2) * 0.3})`} fill="#3a1a12" />; })}
      </svg>
    </AbsoluteFill>
  );
};
