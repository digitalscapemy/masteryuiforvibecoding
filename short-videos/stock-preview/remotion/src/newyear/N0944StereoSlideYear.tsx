import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** cakera slaid stereoskop dengan 2028: cakera berputar satu bingkai. */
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
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const PIC: ((i: number) => React.ReactNode)[] = [
  () => <><rect x={-60} y={-46} width={120} height={92} fill="#ffb199" /><circle cx={14} cy={-6} r={20} fill="#fff3c2" /><path d="M-60 46L-24 -4L4 24L26 4L60 46Z" fill="#7a3b6b" /></>,
  () => <><rect x={-60} y={-46} width={120} height={92} fill="#9fdcf2" /><path d="M-60 20H60V46H-60Z" fill="#f2d28a" /><path d="M-60 6H60V22H-60Z" fill="#2f9fc0" /><path d="M20 30C18 6 22 -8 30 -22M30 -22c-20 -8 -30 0 -32 10M30 -22c16 -10 26 -2 28 8M30 -22c-6 -16 -18 -14 -24 -8" stroke="#2c6b3a" strokeWidth={6} fill="none" /></>,
  () => <><rect x={-60} y={-46} width={120} height={92} fill="#1b2350" /><path d="M-60 46V10H-40V-10H-22V18H-8V-22H10V6H26V-14H44V20H60V46Z" fill="#4a57a8" /><path d="M-32 0v6M-32 14v6M0 -12v6M0 2v6M34 -4v6M34 10v6" stroke="#ffe08a" strokeWidth={6} /></>,
  () => <><rect x={-60} y={-46} width={120} height={92} fill="#c9ecd2" /><path d="M-60 46C-30 10 20 10 60 30V46Z" fill="#5fae6a" /><path d="M0 24V-2" stroke="#7a4b2a" strokeWidth={8} /><circle cy={-14} r={24} fill="#ef6f8a" /></>];
const Y = yr(0, -52, 62, 104, 24, 2.2);

export const N0944StereoSlideYear: React.FC = () => {
  const t = useT();
const u = t * 7, n = Math.floor(u), rot = -((n + ss(0.62, 0.95, u - n)) * 360) / 7;
  return (
    <AbsoluteFill style={{background: '#2a7fc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#3b95dc #1a5fa0" r={0.8} /><RG id="d" s="#ffffff #ecebe4" /><LG id="l" s="#fff@0.5 #fff@0" a={50} /></defs><rect {...R(W, H)} fill="url(#b)" />{rep(6, (i) => <circle key={i} cx={1480} cy={300} r={130 + i * 110 + 12 * wave(t, 1, i * 0.1)} fill="none" stroke="#fff" strokeOpacity={0.09} strokeWidth={22} />)}
<path d="M1330 790H1740V950H1330Z" fill="#0f3f70" opacity={0.35} transform="translate(14 18)" /><path d="M1330 790H1740A20 20 0 0 1 1760 810V930A20 20 0 0 1 1740 950H1330A20 20 0 0 1 1310 930V810A20 20 0 0 1 1330 790Z" fill="#e8403a" /><circle cx={1420} cy={870} r={56} fill="#7c1512" /><circle cx={1420} cy={870} r={42} fill="#16110f" /><circle cx={1650} cy={870} r={56} fill="#7c1512" /><circle cx={1650} cy={870} r={42} fill="#16110f" />{[1420, 1650].map((x) => <circle key={x} cx={x - 14} cy={856} r={11} fill="#9fd6ff" opacity={0.7} />)}<path d="M1500 950L1535 905L1570 950Z" fill="#7c1512" /><rect x={1752} y={820} width={60} height={22} rx={11} fill="#f6d24a" transform={`rotate(${20 * ss(0.5, 0.75, u - n) * (1 - ss(0.82, 0.98, u - n))} 1752 830)`} />
<Sh x={706} y={586} rx={560} ry={560} o={0.55} c="#06284a" />
<g transform={`translate(680 540) rotate(${rot})`}><circle r={470} fill="#d6d4ca" cx={0} cy={0} /><circle r={466} fill="url(#d)" /><circle r={452} fill="none" stroke="#2a7fc4" strokeWidth={4} />
{rep(14, (i) => { const P = PIC[i % 4]; return <g key={i} transform={`rotate(${(i * 360) / 14}) translate(0 -362)`}><rect x={-68} y={-54} width={136} height={108} rx={8} fill="#1b1b22" />{P(i)}<path d="M-60 -46H60L-60 46Z" fill="url(#l)" opacity={0.5} /></g>; })}
{rep(14, (i) => <path key={i} d="M-9 -262H9V-240H-9Z" transform={`rotate(${((i + 0.5) * 360) / 14})`} fill="#9aa4ae" />)}</g>
<g transform="translate(680 540)"><circle r={222} fill="#ffffff" stroke="#e8403a" strokeWidth={8} /><circle r={204} fill="none" stroke="#2a7fc4" strokeWidth={3} /><path d={dp(Y.flat())} fill="none" stroke="#1a3f78" strokeWidth={24} strokeLinejoin="round" strokeLinecap="round" /><path d="M-90 -116H90M-60 -138H60M-90 116H90M-60 138H60" stroke="#e8403a" strokeWidth={8} strokeLinecap="round" /><path d="M0 -196L10 -172H-10Z" fill="#e8403a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
