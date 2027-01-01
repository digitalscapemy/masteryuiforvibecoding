import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** titisan buret menukar warna kelalang kon | titis, sebar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const ND = 5, FX = 640, sw = R(12, 9, (r) => ({a: r() * TAU, r: 40 + r() * 120, s: 50 + r() * 70, p: r()}));
const S0: React.FC = () => {
  const t = useT();
const k = 0.5 - 0.5 * Math.cos(TAU * t), L1 = cm('#f06a9b', '#4fb58a', k), L2 = cm('#f9b3c9', '#a9dcb9', k), d = mod(t * ND), fall = d < 0.45 ? 430 + (d / 0.45) ** 2 * 330 : -1, rip = d > 0.45 ? (d - 0.45) / 0.55 : 0, lv = 770;
return <>
  <Bg c={['#fffdf7', '#f7f1e6']} />
  {[[300, 260, 420, 220, '#f9cfdc', 3], [1000, 860, 620, 240, '#cfe9d6', 5], [1500, 300, 430, 260, '#fdeccb', 7]].map(([x, y, a, b, c, s], i) => <g key={i}><path d={blob(+x, +y, +a, +b, +s, 0.25, t, 11)} fill={c as string} opacity={0.5} /><path d={blob(+x + 20, +y, +a * 0.82, +b * 0.8, +s + 1, 0.3, t, 11)} fill={c as string} opacity={0.45} /></g>)}
  <path d={blob(640, 985, 430, 36, 9, 0.1)} fill="#8fa3a8" opacity={0.35} />
  <path d="M330 60V960M240 966H560" stroke="#6c7b86" strokeWidth={18} strokeLinecap="round" opacity={0.85} /><path d="M330 190H600M330 190h-30" stroke="#8a98a3" strokeWidth={16} strokeLinecap="round" />
  <rect x={604} y={-20} width={72} height={380} rx={10} fill="#ffffff" opacity={0.6} stroke="#7f9db0" strokeWidth={5} />
  <rect x={610} y={60 + 90 * k} width={60} height={294 - 90 * k} fill="#9cc8ea" opacity={0.75} />
  {N(12).map((i) => <path key={i} d={`M676 ${40 + i * 26}h${i % 3 ? -14 : -28}`} stroke="#5f7f94" strokeWidth={3} />)}
  <rect x={586} y={356} width={108} height={22} rx={11} fill="#d9604c" /><circle cx={640} cy={367} r={20} fill="#b84433" /><path d="M630 378h20l-5 50h-10Z" fill="#cfe3ef" stroke="#7f9db0" strokeWidth={4} />
  {fall > 0 && <path d={`M640 ${fall - 24}C652 ${fall - 6} 656 ${fall + 4} 640 ${fall + 12}C624 ${fall + 4} 628 ${fall - 6} 640 ${fall - 24}Z`} fill="#6db2e6" />}
  {d > 0.5 && <ellipse cx={640} cy={430 + (d - 0.5) * 6} rx={5 * (d - 0.5) * 2} ry={9 * (d - 0.5) * 2} fill="#6db2e6" />}
  <defs><clipPath id="fl"><path d={`M${FX - 168} ${lv}Q${FX} ${lv + 14} ${FX + 168} ${lv}L${FX + 250} 926Q${FX + 256} 950 ${FX + 226} 952H${FX - 226}Q${FX - 256} 950 ${FX - 250} 926Z`} /></clipPath></defs>
  <g clipPath="url(#fl)"><rect x={300} y={740} width={700} height={260} fill={L2} />{sw.map((s, i) => <path key={i} d={blob(FX + Math.cos(s.a + TAU * t) * s.r * 1.3, 860 + Math.sin(s.a + TAU * t) * s.r * 0.5, s.s * 1.3, s.s * 0.6, i + 20, 0.3, t)} fill={i % 3 ? L1 : sh(L1, 0.35)} opacity={0.38} />)}
    {rip > 0 && <path d={blob(FX, lv + 10 + rip * 90, 24 + rip * 90, 16 + rip * 50, 44, 0.35, t)} fill={cm('#2f9c78', '#e24a82', k)} opacity={0.65 * (1 - rip)} />}</g>
  {rip > 0 && <ellipse cx={FX} cy={lv + 5} rx={20 + rip * 130} ry={4 + rip * 9} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - rip} />}
  <path d={`M${FX - 62} 520V640L${FX - 262} 920Q${FX - 270} 960 ${FX - 230} 962H${FX + 230}Q${FX + 270} 960 ${FX + 262} 920L${FX + 62} 640V520`} fill="#ffffff" fillOpacity={0.18} stroke="#6f93a8" strokeWidth={8} strokeLinejoin="round" /><ellipse cx={FX} cy={520} rx={72} ry={13} fill="#ffffff" fillOpacity={0.5} stroke="#6f93a8" strokeWidth={7} />
  <path d={`M${FX - 44} 660L${FX - 200} 890`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.75} />
  {N(4).map((i) => <path key={i} d={`M${FX + 84 + i * 42} ${700 + i * 58}h-34`} stroke="#6f93a8" strokeWidth={5} strokeLinecap="round" />)}
  <Gr c="#7a5a3a" o={0.08} n={700} />
</>;
};

export const Z0608BuretteColour: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
