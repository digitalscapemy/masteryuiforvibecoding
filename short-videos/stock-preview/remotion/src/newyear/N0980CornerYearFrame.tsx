import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W} from '../lib';

/** bingkai garis emas dengan 2028 kecil di bawah: kilau berlari di garis. */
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
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const L = yr(960, 905, 46, 74, 24, 2);
const F = 'M150 250V150H250M170 270V170H270M150 830V930H250M170 810V910H270M1770 250V150H1670M1750 270V170H1650M1770 830V930H1670M1750 810V910H1650';
const fan = (s: string) => <g transform={s}>{rep(7, (i) => <path key={i} d={`M0 0L${Math.cos((i * Math.PI) / 12) * 150} ${Math.sin((i * Math.PI) / 12) * 150}`} stroke="url(#g)" strokeWidth={2.5} />)}{[60, 96, 132, 150].map((r) => <path key={r} d={`M${r} 0A${r} ${r} 0 0 1 0 ${r}`} fill="none" stroke="url(#g)" strokeWidth={r === 150 ? 5 : 2.5} />)}<circle r={20} fill="url(#g)" /></g>;

export const N0980CornerYearFrame: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#063b33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="g" s="#fff0b8 #b98a33" /><linearGradient id="h" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={960} y2={0} spreadMethod="repeat" gradientTransform={`rotate(20) translate(${t * 960} 0)`}>{['#a67824', '#fff0b8', '#c9973a', '#a67824'].map((k, i) => <stop key={i} offset={i / 3} stopColor={k} />)}</linearGradient><RG id="b" s="#0c5648 #063b33 #03241f" r={0.72} /></defs>
<rect {...R(W, H)} fill="url(#b)" />
<g stroke="url(#h)" fill="none"><rect x={90} y={80} width={1740} height={920} strokeWidth={6} /><rect x={108} y={98} width={1704} height={884} strokeWidth={2} /><path d={F} strokeWidth={3} /></g>
<g>{['translate(108 98)', 'translate(1812 98) scale(-1 1)', 'translate(108 982) scale(1 -1)', 'translate(1812 982) scale(-1 -1)'].map((s, i) => <React.Fragment key={i}>{fan(s)}</React.Fragment>)}</g>
<g stroke="url(#h)" fill="none" strokeWidth={8} strokeLinejoin="round"><rect x={740} y={884} width={440} height={130} fill="#063b33" stroke="none" />{L.map((l, i) => <path key={i} d={dp(l)} />)}<path d="M420 942H720M1200 942H1500" strokeWidth={3} /></g>
{[-1, 1].map((s) => <path key={s} d="M-14 0L0 -14L14 0L0 14Z" transform={`translate(${960 + s * 250} 942) rotate(${t * 180})`} fill="url(#h)" />)}
{rnd(4, 26).map((s, i) => <path key={i} d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" transform={`translate(${130 + s[0] * 1660} ${s[1] > 0.5 ? 120 + s[2] * 60 : 880 + s[2] * 60}) scale(${1.5 * pulse(t, s[3], 0.06)})`} fill="#fff3c4" />)}
      </svg>
    </AbsoluteFill>
  );
};
