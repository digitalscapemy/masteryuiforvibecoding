import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** ombak ukiyo membawa 2028: ombak menggulung, buih cakar. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(1180, 340, 165, 270, 84, 2.2, 0.45);
const crest = 'M0 0C-60 -120 -20 -270 130 -330C280 -386 420 -330 450 -220C400 -262 350 -262 316 -236C340 -226 350 -210 348 -190C318 -204 286 -200 266 -180C288 -170 296 -152 292 -132C262 -142 236 -134 222 -112C244 -100 248 -84 242 -62C214 -66 190 -52 182 -26C176 -6 180 4 190 20Z';

export const N0920WoodblockWave: React.FC = () => {
  const t = useT();
const sw = (y: number, h: number, n: number, sp: number, p: number) => `M-20 1100V${y}` + rep(66, (i) => { const x = i * 30 - 20, a = TAU * ((x / W) * n - t * sp + p); return `L${x} ${(y + h * (Math.sin(a) + 0.28 * Math.sin(2 * a + 0.9))).toFixed(1)}`; }).join('') + 'V1100Z';
  return (
    <AbsoluteFill style={{background: '#efe2c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#d9c79c #efe2c4 #f3e9d2" /><LG id="w" s="#1d4468 #10304f" /><LG id="v" s="#3f7396 #1d4468" /></defs>
<rect {...R(W, H)} fill="url(#s)" />{rep(26, (i) => <path key={i} d={`M0 ${20 + i * 24}H1920`} stroke="#c9b585" strokeWidth={1.2} opacity={0.3} />)}
<circle cx={1690} cy={200} r={120} fill="#c8402c" opacity={0.92} /><path d="M1360 690L1530 540L1580 570L1620 548L1820 690Z" fill="#54748a" /><path d="M1530 540L1580 570L1620 548L1658 582L1620 576L1592 604L1560 574L1510 560Z" fill="#f7f0df" />
{[0, 1, 2].map((i) => <path key={i} d={`M${md(i * 760 + t * 2300, 2300) - 340} ${150 + i * 90}h210q36 0 36 -18t-36 -18h-60q-4 -34 -44 -30t-46 32q-60 -2 -60 34Z`} fill="#f7f0df" stroke="#a8945f" strokeWidth={2.5} />)}
<path d={sw(700, 30, 3, 1, 0.2)} fill="url(#v)" stroke="#f7f0df" strokeWidth={5} /><path d={sw(716, 30, 3, 1, 0.2)} fill="none" stroke="#9fc0cf" strokeWidth={3} />
<g transform={`translate(0 ${16 * wave(t, 1)}) rotate(${1.6 * wave(t, 1, 0.25)} 1010 600)`}>{Y.map((g, i) => <g key={i} transform={`translate(0 ${18 * wave(t, 1, 0.1 - i * 0.14)}) `} fill="none" strokeLinejoin="round"><path d={dp(g)} stroke="#142a3d" strokeWidth={66} strokeLinecap="round" /><path d={dp(g)} stroke="#c8402c" strokeWidth={54} strokeLinecap="round" /><path d={dp(g)} stroke="#e98b6b" strokeWidth={5} transform="translate(-12 -13)" strokeLinecap="round" /></g>)}</g>
<path d={sw(800, 36, 3, 1, 0.55)} fill="url(#w)" stroke="#f7f0df" strokeWidth={6} /><path d={sw(824, 36, 3, 1, 0.55)} fill="none" stroke="#7fa9bd" strokeWidth={3.5} /><path d={sw(848, 34, 3, 1, 0.55)} fill="none" stroke="#7fa9bd" strokeWidth={3} />
<g transform={`translate(${120 + 26 * wave(t, 1)} ${900 + 18 * wave(t, 1, 0.3)}) scale(1.05)`}><path d={crest} fill="url(#w)" stroke="#f7f0df" strokeWidth={5} />{[0.84, 0.68, 0.52].map((k) => <path key={k} d="M0 0C-60 -120 -20 -270 130 -330C240 -372 340 -350 400 -300" transform={`translate(${(1 - k) * 90} ${(1 - k) * 10}) scale(${k})`} stroke="#7fa9bd" strokeWidth={5} fill="none" />)}
<g fill="#f7f0df" stroke="#142a3d" strokeWidth={2.5}>{[[450, -220, 24], [426, -250, 17], [408, -222, 20], [372, -236, 16], [350, -192, 24], [318, -200, 15], [294, -134, 24], [306, -160, 15], [268, -138, 15], [244, -64, 22], [256, -92, 14], [218, -62, 14], [192, 14, 20], [186, -22, 14], [210, -10, 12]].map(([x, y, r], i) => <circle key={`f${i}`} cx={x + 3 * wave(t, 2, i * 0.13)} cy={y + 3 * wave(t, 2, i * 0.21)} r={r} />)}{rep(16, (i) => { const k = md(t * 2 + i * 0.37); return <circle key={`d${i}`} cx={250 + (i * 53) % 260 + k * 70} cy={-250 + ((i * 31) % 170) + k * k * 190} r={(3 + (i % 4) * 2) * Math.sin(Math.PI * k)} />; })}</g></g>
<path d={sw(920, 38, 2, 1, 0.1)} fill="#10304f" stroke="#f7f0df" strokeWidth={6} /><path d={sw(950, 36, 2, 1, 0.1)} fill="none" stroke="#54869f" strokeWidth={4} /><path d={sw(984, 34, 2, 1, 0.1)} fill="none" stroke="#54869f" strokeWidth={3} /><path d={sw(1020, 26, 4, 1, 0.5)} fill="#0b2440" />
      </svg>
    </AbsoluteFill>
  );
};
