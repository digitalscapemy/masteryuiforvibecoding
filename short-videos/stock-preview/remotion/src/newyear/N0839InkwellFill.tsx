import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** pen dakwat menulis 2028 di sebelah botol dakwat: mata pen melukis garis dakwat. */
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
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const Y = yr(650, 300, 190, 320, 60, 2, 0.5).flat(), P = Y.flatMap((l) => along(l, 8)), N2 = P.length;

export const N0839InkwellFill: React.FC = () => {
  const t = useT();
const k = md(t + 0.5), wr = ss(0.05, 0.55, k), ou = ss(0.86, 0.98, k), n = Math.max(1, Math.floor(N2 * (k < 0.7 ? wr : 1))), tip = P[Math.min(N2 - 1, n - 1)], rest = [1330, 690], m = ss(0.57, 0.68, k) + (1 - ss(0.0, 0.05, k)) * (k < 0.05 ? 1 : 0), px = lerp(tip[0], rest[0], m), py = lerp(tip[1], rest[1], m) - 70 * Math.sin(Math.PI * cl(m)), lvl = 1 - 0.3 * (k < 0.86 ? wr : 1 - ou);
const ds = (() => { let d = '', c = 0; for (const l of Y) { const a = along(l, 8); a.forEach((p, i) => { if (c < n) d += `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; c++; }); } return d; })();
  return (
    <AbsoluteFill style={{background: '#f3ead8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="n" s="#fff3c9 #d6a84a:0.35 #8a6420:0.6 #f2d27a" a={20} /><LG id="g" s="#cfe0ea@0.7 #8fb0c6@0.35:0.4 #e8f4fa@0.8:0.6 #7f9fb8@0.6" a={0} /><RG id="v" s="#fffaf0 #f3ead8:0.6 #dfcfae" cx={700} cy={480} r={1300} u /></defs><rect {...R(W, H)} fill="url(#v)" />{rnd(31, 120).map((s, i) => <path key={i} d={`M${s[0] * W} ${s[1] * H}l${9 + s[2] * 18} ${s[3] * 8 - 4}`} stroke="#c9b48a" strokeWidth={1.6} opacity={0.4} />)}<path d="M70 70H1850V1010H70Z" fill="none" stroke="#c9b48a" strokeWidth={4} opacity={0.6} /><path d="M86 86H1834V994H86Z" fill="none" stroke="#c9b48a" strokeWidth={2} opacity={0.6} />
<g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={1 - ou}><path d={ds} stroke="#27307a" strokeWidth={40} opacity={0.14} transform="translate(3 4)" /><path d={ds} stroke="#1f2a7a" strokeWidth={33} /><path d={ds} stroke="#4a5ad0" strokeWidth={9} transform="translate(-6 -6)" opacity={0.55} /></g>
<path d="M150 760C330 720 480 800 640 756S960 730 1090 764" stroke="#1f2a7a" strokeWidth={7} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${ss(0.5, 0.62, k)} 2`} opacity={k > 0.5 ? 1 - ou : 0} />
<g transform="translate(1540 690)"><Sh x={20} y={222} rx={270} ry={34} o={0.4} /><path d="M-190 -40C-230 40 -230 200 -190 216H190C230 200 230 40 190 -40L120 -96H-120Z" fill="url(#g)" /><clipPath id="c"><path d="M-172 -30C-206 40 -206 190 -172 198H172C206 190 206 40 172 -30L112 -78H-112Z" /></clipPath><g clipPath="url(#c)"><path d={`M-220 ${200 - 190 * lvl}` + rep(23, (i) => `L${-220 + i * 20} ${200 - 190 * lvl + 4 * wave(t, 3, i * 0.13)}`).join('') + 'V230H-220Z'} fill="#1f2a7a" /><path d={`M-220 ${200 - 190 * lvl + 4}H220V${212 - 190 * lvl}H-220Z`} fill="#4a5ad0" opacity={0.8} /></g><path d="M-160 -10C-184 60 -184 130 -164 180" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.75} /><path d="M-96 -132H96V-88H-96Z" fill="url(#g)" /><rect x={-112} y={-150} width={224} height={30} rx={13} fill="url(#n)" /><rect x={-70} y={40} width={140} height={110} rx={8} fill="#f6ecd2" stroke="#c9a24a" strokeWidth={5} /><path d="M0 62L9 84L32 86L14 101L20 124L0 111L-20 124L-14 101L-32 86L-9 84Z" fill="#c9a24a" /></g>
<g transform={`translate(${px} ${py}) rotate(${34 + 3 * wave(t, 4) * (1 - m)})`}><path d="M0 0C-10 -6 -34 -70 -30 -130H30C34 -70 10 -6 0 0Z" fill="url(#n)" /><path d="M0 -6V-86" stroke="#5b4214" strokeWidth={4} /><circle cy={-92} r={8} fill="#5b4214" /><path d="M-32 -128H32L38 -210H-38Z" fill="#14194a" /><path d="M-38 -210H38V-230H-38Z" fill="url(#n)" /><path d="M-40 -230H40L30 -610C26 -640 -26 -640 -30 -610Z" fill="#1f2a7a" /><path d="M-26 -240L-18 -600" stroke="#6f7ee0" strokeWidth={9} strokeLinecap="round" opacity={0.8} /></g>
{[0, 1, 2, 3].map((i) => <circle key={i} cx={[1180, 1216, 240, 1150][i]} cy={[880, 850, 880, 920][i]} r={[17, 8, 11, 7][i] * ss(0.1 + i * 0.1, 0.16 + i * 0.1, k) * (1 - ou)} fill="#1f2a7a" />)}
      </svg>
    </AbsoluteFill>
  );
};
