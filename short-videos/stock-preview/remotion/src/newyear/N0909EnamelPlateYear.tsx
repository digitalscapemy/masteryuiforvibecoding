import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** plat enamel jalan Eropah bertanda 2028: bayang daun, tanaman menjalar bergoyang. */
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
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const L = yr(760, 410, 160, 260, 62, 2.3, 0.45);
const LV = rnd(23, 34, 6), SP = rnd(24, 60, 4);

export const N0909EnamelPlateYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#e8d9bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#f0e3c9 #dcc8a3" a={60} /><LG id="e" s="#2b62b8 #173f86 #0f2c63" a={70} /><RG id="h" s="#fff@0.55 #fff@0" /></defs>
<rect {...R(W, H)} fill="url(#w)" />{SP.map((s, i) => <path key={i} d={`M${s[0] * W} ${s[1] * H}q${20 + s[2] * 60} ${-10 + s[3] * 30} ${60 + s[2] * 90} ${s[3] * 20}`} stroke="#b79f74" strokeOpacity={0.28} strokeWidth={2 + s[3] * 3} fill="none" />)}
<path d="M0 940L220 930L300 960L520 944L700 975L960 950L1920 965V1080H0Z" fill="#b5714d" /><path d="M0 1000H1920M0 1045H1920M150 950V1000M420 950V1000M690 960V1000M960 950V1000M1230 960V1000M1500 960V1000M1770 965V1000M280 1000V1045M560 1000V1045M840 1000V1045M1120 1000V1045M1400 1000V1045M1680 1000V1045" stroke="#8f5336" strokeWidth={4} />
<rect x={276} y={316} width={996} height={468} rx={34} fill="#6a5433" opacity={0.3} transform="translate(0 6)" /><rect x={262} y={302} width={996} height={468} rx={34} fill="url(#e)" /><rect x={282} y={322} width={956} height={428} rx={22} fill="none" stroke="#fbfaf2" strokeWidth={10} />
<g fill="none" stroke="#fbfaf2" strokeWidth={46} strokeLinejoin="round">{L.map((g, i) => <path key={i} d={dp(g)} />)}</g>
{[[304, 344], [1216, 344], [304, 728], [1216, 728]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-20 6C-10 -22 16 -20 22 2C26 24 -8 30 -20 6Z" fill="#9a4f24" opacity={0.8} /><circle r={11} fill="#8b8a86" /><path d="M-7 -4L7 4" stroke="#3c3a37" strokeWidth={3} /></g>)}
<path d="M700 752C720 738 752 742 760 760L742 770H708ZM1236 520C1226 500 1242 484 1258 490V540Z" fill="#9a4f24" /><path d="M714 768L716 850M1246 540L1250 640" stroke="#9a4f24" strokeWidth={5} opacity={0.3} />
<ellipse cx={560 + 420 * wave(t, 1)} cy={350} rx={330} ry={34} fill="url(#h)" opacity={0.5} />
<path d="M1640 1080C1600 860 1740 700 1660 480C1610 340 1720 160 1690 -20M1660 480C1560 420 1480 430 1400 350M1700 720C1780 660 1830 560 1900 540" stroke="#5f6b37" strokeWidth={13} fill="none" strokeLinecap="round" />
{LV.map((s, i) => { const u = i / 34, b = i % 5 === 4, x = b ? 1660 - (s[0]) * 270 : 1665 + Math.sin(u * 7) * 45 + (s[0] - 0.5) * 210, y = b ? 470 - s[0] * 125 + s[1] * 40 : 1040 - u * 1060 + s[1] * 40, r = s[2] * 360 + 14 * wave(t, 1, s[3]) + 7 * wave(t, 2, s[4]), c = ['#6f8f3c', '#8aa64a', '#557530', '#c65a33'][Math.floor(s[5] * 3.5)]; return <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 0C22 -46 50 -34 54 -58C78 -38 100 -40 112 -18C104 2 118 22 96 40C70 36 56 56 34 44C34 22 8 24 0 0Z" fill="#6a5433" opacity={0.18} transform="translate(8 14)" /><path d="M0 0C22 -46 50 -34 54 -58C78 -38 100 -40 112 -18C104 2 118 22 96 40C70 36 56 56 34 44C34 22 8 24 0 0Z" fill={c} /><path d="M0 0L92 -6M40 -3L56 -38M44 -2L60 32" stroke={lit(c, 0.3)} strokeWidth={2.6} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
