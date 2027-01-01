import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** 2028 dikikis pada pinggan seramik hitam: pinggan berputar sedikit, serpih jatuh. */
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
const len = (l: Pt[]) => l.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(0, -82, 88, 156, 36, 2.1, 0.45), L = Y.flat();
const CH = rnd(44, 60, 6);

export const N0950SgraffitoYear: React.FC = () => {
  const t = useT();
const rot = 30 * md(t), k = env(t + 0.5, 0.03, 0.34, 0.86, 0.12), TL = L.map(len);
  return (
    <AbsoluteFill style={{background: '#c96b43'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#d97f55 #a4502f" r={0.8} /><RG id="p" s="#2b2730 #17141b:0.75 #0c0a0f" /><RG id="h" s="#fff@0.22 #fff@0" /><LG id="w" s="#8a4a2c #6b3419" /></defs><rect {...R(W, H)} fill="url(#b)" />{rep(9, (i) => <path key={i} d={`M0 ${60 + i * 124}q480 ${20 - i * 5} 960 0t960 0`} stroke="#8f4226" strokeWidth={5} fill="none" opacity={0.35} />)}
<Sh x={986} y={590} rx={620} ry={590} o={0.7} c="#3a140a" /><circle cx={960} cy={540} r={500} fill="#6b3419" /><circle cx={960} cy={540} r={484} fill="url(#w)" />{[440, 400].map((r) => <circle key={r} cx={960} cy={540} r={r + 60} fill="none" stroke="#54270f" strokeWidth={3} />)}
<g transform={`translate(960 540) rotate(${rot})`}><circle r={452} fill="#3b3542" /><circle r={444} fill="url(#p)" /><circle r={300} fill="none" stroke="#f2e6cf" strokeWidth={6} /><circle r={430} fill="none" stroke="#f2e6cf" strokeWidth={9} />
{rep(24, (i) => <g key={i} transform={`rotate(${i * 15})`}><path d="M0 -308C-34 -340 -30 -392 0 -420C30 -392 34 -340 0 -308Z" fill={i % 2 ? '#d97f55' : 'none'} stroke="#f2e6cf" strokeWidth={5} /><path d="M0 -322V-398M0 -350l-10 -12M0 -350l10 -12M0 -372l-9 -11M0 -372l9 -11" stroke="#f2e6cf" strokeWidth={3.4} strokeLinecap="round" /></g>)}{rep(48, (i) => <circle key={i} cx={Math.cos(i * 0.1309) * 284} cy={Math.sin(i * 0.1309) * 284} r={4.5} fill="#f2e6cf" />)}</g>
<g transform="translate(960 540)" fill="none" strokeLinejoin="round" strokeLinecap="round">{L.map((l, i) => { const a = cl(k * 1.25 - i * 0.06) * TL[i]; return a > 1 && <g key={i} strokeDasharray={`${a} 2000`}><path d={dp([l])} stroke="#f2e6cf" strokeWidth={36} /><path d={dp([l])} stroke="#cdb994" strokeWidth={36} transform="translate(3 4)" opacity={0.4} /><path d={dp([l])} stroke="#1b1720" strokeWidth={4} opacity={0.6} /><path d={dp([l])} stroke="#fffaf0" strokeWidth={5} transform="translate(-12 -10)" opacity={0.7} /></g>; })}</g>
{CH.map((s, i) => { const q = md(t * 2 + s[0]), a = s[1] * TAU, d = 120 + s[2] * 160 + q * 260, o = Math.sin(Math.PI * q) * (k > 0.02 && k < 0.999 ? 1 : 0.35); return <path key={i} d={`M0 0q${6 + s[3] * 10} -12 ${18 + s[4] * 16} -4q-10 8 ${-18 - s[4] * 16} 4Z`} transform={`translate(${960 + Math.cos(a) * d} ${540 + Math.sin(a) * d + q * q * 160}) rotate(${s[5] * 360 + q * 200})`} fill={i % 2 ? '#1b1720' : '#f2e6cf'} opacity={o} />; })}
<ellipse cx={770} cy={330} rx={260} ry={130} fill="url(#h)" transform="rotate(-38 770 330)" /><g transform="translate(1600 800) rotate(-24)"><rect x={-170} y={-16} width={300} height={32} rx={16} fill="#3a140a" opacity={0.3} transform="translate(10 14)" /><rect x={-170} y={-16} width={300} height={32} rx={16} fill="#e0b070" /><path d="M130 -8H178Q214 -30 222 0Q214 30 178 8H130Z" fill="#b9c0c6" /></g>
      </svg>
    </AbsoluteFill>
  );
};
