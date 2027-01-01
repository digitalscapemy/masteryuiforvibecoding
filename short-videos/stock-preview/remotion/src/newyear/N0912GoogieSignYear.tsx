import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** papan tanda googie 2028 berbintang atom: bintang atom berputar, lampu berkelip. */
type Pt = [number, number];
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const SL: Record<string, Pt[][]> = {2: [[[0, 40], [30, 0], [110, 0], [140, 40], [140, 90], [0, 220], [140, 220]]], 0: [[[30, 0], [110, 0], [140, 40], [140, 180], [110, 220], [30, 220], [0, 180], [0, 40], [30, 0], [110, 0]]], 8: [[[32, 0], [108, 0], [130, 30], [130, 76], [108, 104], [32, 104], [10, 76], [10, 30], [32, 0], [108, 0]], [[28, 104], [112, 104], [140, 136], [140, 186], [112, 220], [28, 220], [0, 186], [0, 136], [28, 104], [112, 104]]]};
const star = (n: number, a: number, b: number) => 'M' + rep(n * 2, (i) => { const r = i % 2 ? b : i % 4 ? a * 0.72 : a, q = (i * Math.PI) / n; return `${(Math.sin(q) * r).toFixed(1)} ${(-Math.cos(q) * r).toFixed(1)}`; }).join('L') + 'Z';

export const N0912GoogieSignYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#3d2a63'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#2b2257 #7b3f78 #e9805f #ffc27a" /><LG id="p" s="#1fb8b0 #0c7f83" /></defs>
<rect {...R(W, H)} fill="url(#s)" />{rnd(2, 40).map((s, i) => <circle key={i} cx={s[0] * W} cy={s[1] * 420} r={1.5 + s[2] * 2} fill="#fff" opacity={0.3 + 0.6 * pulse(t, s[3], 0.1)} />)}
<path d="M0 960L160 900L330 940L520 870L760 950L1010 890L1240 940L1480 880L1700 930L1920 890V1080H0Z" fill="#4b2450" /><path d="M0 1010H1920V1080H0Z" fill="#24132f" />{rep(13, (i) => <rect key={i} x={i * 160 - md(t * 4) * 160} y={1040} width={80} height={8} fill="#ffc27a" />)}
<g fill="#f3ead6"><path d="M700 560L720 1010H744L736 560ZM1180 480L1196 1010H1222L1220 480Z" /></g><path d="M700 560L720 1010H726L712 560ZM1180 480L1196 1010H1203L1194 480Z" fill="#b59f86" />
<path d="M560 720C560 660 900 610 1000 610H1330C1400 610 1410 700 1340 720L1010 800H640C590 800 560 780 560 720Z" fill="#f2b632" transform="translate(0 40)" />
<path d="M420 300L1390 210C1460 204 1500 250 1482 310L1420 560C1408 600 1380 616 1340 618L520 668C460 670 430 640 420 590L366 380C356 334 376 306 420 300Z" fill="#7c2b45" transform="translate(14 20)" /><path d="M420 300L1390 210C1460 204 1500 250 1482 310L1420 560C1408 600 1380 616 1340 618L520 668C460 670 430 640 420 590L366 380C356 334 376 306 420 300Z" fill="url(#p)" stroke="#f3ead6" strokeWidth={10} />
<g transform="translate(540 332) rotate(-4.5)">{['2', '0', '2', '8'].map((d, i) => <g key={i} transform={`translate(${i * 212} ${4 * wave(t, 2, i * 0.2)})`} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={dp(SL[d])} stroke="#0a4a50" strokeWidth={46} transform="translate(8 10)" /><path d={dp(SL[d])} stroke="#fff6e2" strokeWidth={44} /><path d={dp(SL[d])} stroke="#ff6b3d" strokeWidth={10} strokeDasharray="0.1 22" strokeDashoffset={-22 * md(t * 6)} opacity={0.95} /></g>)}</g>
{rep(18, (i) => { const k = md(i / 3 + t * 6) < 0.34; return <circle key={i} cx={690 + i * 38} cy={800 - i * 9.5 - 22} r={10} fill={k ? '#fffbe0' : '#a86a18'} />; })}
<g transform={`translate(1560 230) rotate(${t * 90})`}><path d={star(8, 190, 26)} fill="#ffe08a" /><path d={star(8, 120, 18)} fill="#ff6b3d" transform="rotate(22.5)" /><circle r={24} fill="#fff6e2" /></g><g transform={`translate(330 230) rotate(${-t * 90}) scale(0.6)`}><path d={star(8, 190, 24)} fill="#fff6e2" /><circle r={26} fill="#ff6b3d" /></g><g transform={`translate(1660 520) rotate(${t * 90}) scale(0.4)`}><path d={star(8, 190, 24)} fill="#1fb8b0" /></g>
      </svg>
    </AbsoluteFill>
  );
};
