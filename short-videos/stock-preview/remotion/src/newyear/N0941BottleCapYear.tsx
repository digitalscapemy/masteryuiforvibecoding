import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** penutup botol bertanda 2028: penutup berpusing seperti syiling. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, -62, 76, 128, 30, 2.3, 0.46);
const CAP = 'M' + rep(84, (i) => { const a = (i / 84) * TAU, r = 300 + 15 * Math.cos(a * 21); return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z';
const SM = [[1260, 250, 0.36, '#2f8fd0', 1, 0.2], [1640, 390, 0.5, '#f4b62c', -1, 0.5], [1320, 850, 0.46, '#2aa876', -1, 0.8], [1700, 840, 0.34, '#f0efe8', 1, 0.1]] as const;

export const N0941BottleCapYear: React.FC = () => {
  const t = useT();
const q = TAU * t, k = Math.cos(q), sx = Math.max(0.06, Math.abs(k));
  return (
    <AbsoluteFill style={{background: '#e33b2e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#f0523f #c92a22" r={0.8} /><RG id="c" s="#fff8ea #f6e6c8 #d9bd8f" cx={0.38} cy={0.32} r={0.75} /><RG id="h" s="#fff@0.7 #fff@0" /><LG id="m" s="#eef1f4 #8b929b #f4f6f8 #767d87" a={30} /></defs>
<rect {...R(W, H)} fill="url(#b)" />{rep(12, (i) => <rect key={i} x={i * 160} y={0} width={80} height={H} fill="#fff" opacity={0.05} />)}
{SM.map(([x, y, s, c, d, p], i) => <g key={i}><Sh x={x + 16} y={y + 22} rx={340 * s} ry={330 * s} o={0.5} c="#5a0d08" /><g transform={`translate(${x} ${y}) rotate(${360 * md(t * d + p)}) scale(${s})`}><path d={CAP} fill={lit(c, -0.3)} /><path d={CAP} fill={c} transform="scale(0.97)" /><circle r={246} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={10} /><path d="M0 -150L44 -46L156 -46L66 24L98 132L0 66L-98 132L-66 24L-156 -46L-44 -46Z" fill={c === '#f0efe8' ? '#e33b2e' : '#fff8ea'} /></g></g>)}
<Sh x={600} y={890} rx={330 * sx + 60} ry={40} o={0.55} c="#5a0d08" /><g transform={`translate(600 ${530 - 24 * Math.abs(Math.sin(q))}) scale(${sx} 1)`}>
<path d={CAP} fill={k > 0 ? '#8e1d18' : '#6b727b'} transform={`translate(${14 * Math.sin(q) / Math.max(0.2, sx)} 8)`} />
{k > 0 ? <><path d={CAP} fill="#d8b25a" /><circle r={276} fill="url(#c)" /><circle r={252} fill="none" stroke="#c9302a" strokeWidth={12} /><circle r={232} fill="none" stroke="#c9302a" strokeWidth={3} />{rep(24, (i) => <path key={i} d="M0 -226L9 -196L0 -204L-9 -196Z" transform={`rotate(${i * 15})`} fill="#1d6a8c" />)}<rect x={-236} y={-96} width={472} height={196} fill="#c9302a" /><path d="M-236 -84H236M-236 88H236" stroke="#fff8ea" strokeWidth={4} /><path d={dp(Y.flat())} fill="none" stroke="#fff8ea" strokeWidth={27} strokeLinejoin="round" strokeLinecap="round" /><ellipse cx={-90} cy={-170} rx={120} ry={50} fill="url(#h)" transform="rotate(-28 -90 -170)" /></>
: <><path d={CAP} fill="url(#m)" /><circle r={266} fill="#c9ced4" /><circle r={240} fill="#e9e2cc" /><circle r={214} fill="none" stroke="#cfc5a6" strokeWidth={12} /><circle r={120} fill="none" stroke="#cfc5a6" strokeWidth={6} /></>}</g>
      </svg>
    </AbsoluteFill>
  );
};
