import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** boneka daruma bulat bertanda 2028 bergoyang: bergolek kiri kanan. */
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
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = yr(0, 0, 40, 66, 16, 2.2);

export const N0859DarumaRoll: React.FC = () => {
  const t = useT();
const a = 17 * wave(t, 2), dx = a * 5.2;
  return (
    <AbsoluteFill style={{background: '#a93226'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#8f2a20 #b8402f" /><RG id="d" s="#ff8a6a #e23b2c:0.4 #9c1a14" cx={0.36} cy={0.28} r={0.85} /><RG id="f" s="#fffaf0 #f6e3c8 #d9b98f" cx={0.4} cy={0.35} r={0.75} /><LG id="s" s="#6b3a1e #3f1f0e" /></defs>
<rect {...R(W, H)} fill="#8c2a20" />{rep(6 * 12, (i) => { const x = (i % 12) * 170, y = Math.floor(i / 12) * 150; return <g key={i} opacity={0.3}><path d={`M${x} ${y + 75}a85 75 0 0 1 170 0M${x + 28} ${y + 75}a57 50 0 0 1 114 0M${x + 56} ${y + 75}a29 25 0 0 1 58 0`} stroke="#e9906a" strokeWidth={5} fill="none" /></g>; })}<rect {...R(W, 860)} fill="url(#w)" opacity={0.55} />
<path d="M0 850H1920V1080H0Z" fill="url(#s)" /><path d="M0 850H1920V872H0Z" fill="#a0623a" />
{[[180, 0.34, 0.2, '#f2c14e'], [1240, 0.42, 0.5, '#f6efe2'], [1500, 0.5, 0.05, '#e23b2c'], [1770, 0.36, 0.7, '#3f8f6a']].map(([x, s, p, c], i) => { const r = 13 * wave(t, 2, p as number), S1 = s as number; return <g key={i}><Sh x={x as number} y={862} rx={230 * S1} ry={26} o={0.6} /><g transform={`translate(${(x as number) + r * 260 * S1 * 0.0175} ${862 - 258 * S1}) rotate(${r}) scale(${S1})`}><path d="M0 -300C170 -300 260 -150 260 0C260 160 170 262 0 262S-260 160 -260 0C-260 -150 -170 -300 0 -300Z" fill={c as string} /><ellipse cy={-70} rx={160} ry={128} fill="url(#f)" /><path d="M-130 -130Q-70 -176 -18 -128M130 -130Q70 -176 18 -128" stroke="#1c1412" strokeWidth={24} fill="none" strokeLinecap="round" /><circle cx={-62} cy={-76} r={27} fill="#fff" stroke="#1c1412" strokeWidth={7} /><circle cx={62} cy={-76} r={27} fill="#fff" stroke="#1c1412" strokeWidth={7} /><circle cx={-62} cy={-76} r={12} fill="#1c1412" /><path d="M-30 12Q0 30 30 12" stroke="#1c1412" strokeWidth={10} fill="none" strokeLinecap="round" /></g></g>; })}
<Sh x={720 + dx} y={866} rx={330} ry={44} o={0.7} />
<g transform={`translate(${720 + dx} 560) rotate(${a})`}><path d="M0 -330C190 -330 300 -170 300 0C300 190 190 306 0 306S-300 190 -300 0C-300 -170 -190 -330 0 -330Z" fill="url(#d)" />
<ellipse cy={-90} rx={196} ry={154} fill="url(#f)" stroke="#f6cf5a" strokeWidth={11} /><path d="M-176 -156C-130 -236 -60 -222 -26 -166C-70 -182 -120 -176 -140 -140ZM176 -156C130 -236 60 -222 26 -166C70 -182 120 -176 140 -140Z" fill="#1c1412" /><path d="M-186 -50C-150 -40 -140 0 -100 20C-130 30 -176 10 -186 -50ZM186 -50C150 -40 140 0 100 20C130 30 176 10 186 -50Z" fill="#1c1412" />
<circle cx={-74} cy={-96} r={36} fill="#fff" stroke="#1c1412" strokeWidth={9} /><circle cx={74} cy={-96} r={36} fill="#fff" stroke="#1c1412" strokeWidth={9} /><circle cx={-74} cy={-96} r={20} fill="#1c1412" /><circle cx={-81} cy={-103} r={6} fill="#fff" /><g><circle cx={74} cy={-96} r={20 * env(t + 0.5, 0.1, 0.12, 0.86, 0.1)} fill="#1c1412" /></g>
<path d="M-16 -62Q0 -40 16 -62" stroke="#b98a5f" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-44 -6Q0 20 44 -6" stroke="#b3261e" strokeWidth={13} fill="none" strokeLinecap="round" />
<path d="M-150 112H150A26 26 0 0 1 176 138V210A26 26 0 0 1 150 236H-150A26 26 0 0 1 -176 210V138A26 26 0 0 1 -150 112Z" fill="#f6cf5a" /><path d={dp(Y.flat())} transform="translate(0 141)" stroke="#8c1712" strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" />{[-1, 1].map((s) => <path key={s} d="M196 40C250 60 262 120 240 190M214 100C190 110 186 150 206 170" transform={`scale(${s} 1)`} stroke="#f6cf5a" strokeWidth={10} fill="none" strokeLinecap="round" />)}<ellipse cx={-130} cy={-250} rx={64} ry={26} fill="#fff" opacity={0.35} transform="rotate(-38 -130 -250)" /></g>
      </svg>
    </AbsoluteFill>
  );
};
