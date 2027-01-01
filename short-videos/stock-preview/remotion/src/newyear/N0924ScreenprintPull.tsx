import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** skrin sutera mencetak 2028: squeegee menarik dakwat, skrin angkat. */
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
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const L = yr(960, 360, 200, 330, 84, 2.6, 0.46);

export const N0924ScreenprintPull: React.FC = () => {
  const t = useT();
const u = md(t + 0.55), pull = ss(0.06, 0.34, u), lift = ss(0.42, 0.56, u) * (1 - ss(0.86, 0.99, u)), fresh = ss(0.9, 1, u), xs = 360 + pull * 1200, ang = lift * 10;
const inked = u < 0.06 ? 0 : pull;
  return (
    <AbsoluteFill style={{background: '#e9e4da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><clipPath id="a"><rect x={300} y={200} width={Math.max(0, xs - 300)} height={700} /></clipPath><LG id="w" s="#c89a62 #9f7441" /><pattern id="h" width={7} height={7} patternUnits="userSpaceOnUse"><path d="M0 0H7M0 0V7" stroke="#8a8172" strokeWidth={1} opacity={0.5} /></pattern><LG id="q" s="#1250b8 #2f7bea #1250b8" a={0} /></defs>
<rect {...R(W, H)} fill="#8a6a4a" />{rep(7, (i) => <rect key={i} y={i * 156} width={W} height={150} fill={i % 2 ? '#94734f' : '#8f6e4b'} />)}
<rect x={330} y={215} width={1260} height={650} fill="#3a2a1a" opacity={0.3} transform="translate(10 14)" /><rect x={330} y={215} width={1260} height={650} fill="#fffdf6" />
<g opacity={1 - fresh} clipPath={u < 0.4 ? 'url(#a)' : undefined}>{inked > 0 && <><circle cx={960} cy={540} r={262} fill="#ffd21f" /><g fill="none" stroke="#1250b8" strokeWidth={72} strokeLinejoin="round" strokeLinecap="round">{L.map((g, i) => <path key={i} d={dp(g)} />)}</g></>}</g>
<g transform={`translate(0 ${-lift * 560}) scale(1 ${1 - lift * 0.1})`}><path d={`M${230} ${130}H1690V950H230ZM330 215V865H1590V215Z`} fillRule="evenodd" fill="#2b1c10" opacity={0.25} transform={`translate(${8 + lift * 20} ${12 + lift * 70})`} /><rect x={330} y={215} width={1260} height={650} fill="#e8e0cc" opacity={0.42} /><rect x={330} y={215} width={1260} height={650} fill="url(#h)" /><g fill="none" stroke="#6f8fc4" strokeWidth={72} strokeLinejoin="round" strokeLinecap="round" opacity={0.5}>{L.map((g, i) => <path key={i} d={dp(g)} />)}</g>
<path d={`M230 130H1690V950H230ZM330 215V865H1590V215Z`} fillRule="evenodd" fill="url(#w)" stroke="#7d5930" strokeWidth={4} /><path d="M250 150L330 215M1670 150L1590 215M250 930L330 865M1670 930L1590 865" stroke="#7d5930" strokeWidth={4} />
<g transform={`translate(${xs} 540) rotate(${ang * 0.4})`}><path d="M8 -290H58V290H8Z" fill="url(#q)" opacity={0.95} /><path d={`M30 -290C${56 + 8 * wave(t, 6)} -180 34 -90 54 0S36 190 56 290H8V-290Z`} fill="#1250b8" /><rect x={-34} y={-312} width={44} height={624} rx={6} fill="#c89a62" stroke="#7d5930" strokeWidth={4} /><rect x={-26} y={-312} width={9} height={624} fill="#e0b985" /><rect x={8} y={-300} width={10} height={600} fill="#3a3f46" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
