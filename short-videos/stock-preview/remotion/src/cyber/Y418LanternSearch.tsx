import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran kayu: robot kecil membawa tanglung menyusur hutan pokok litar. Pokok bergerak satu period setiap loop. */
const INK = '#16110f', CR = '#f1e4c8', VM = '#d8412a';
type Tr = {x: number; w: number; br: string[]; nd: [number, number][]; cut: string};
const mk = (seed: number, n: number, period: number, base: number): Tr[] => {
  const r = mulberry32(seed);
  return Array.from({length: n}, (_, i) => {
    const x = ((i + 0.2 + r() * 0.6) / n) * period, w = 30 + r() * 26, br: string[] = [], nd: [number, number][] = [];
    for (let k = 0; k < 7; k++) { const y = -240 - k * 88 - r() * 40, s = k % 2 ? 1 : -1, a = 40 + r() * 60, b = 40 + r() * 70; br.push(`M0 ${y + a}L${s * a} ${y}H${s * (a + b)}${r() > 0.5 ? `L${s * (a + b + 36)} ${y - 36}` : ''}`); nd.push([s * (a + b), y]); }
    let cut = ''; for (let y = 0; y > -base; y -= 17) { const q = r(); cut += `M${-w * 0.35} ${y}l${w * (0.3 + q * 0.3)} ${-9 - q * 6}`; }
    return {x, w, br, nd, cut};
  });
};
const FAR = mk(3, 9, 1920, 900), NEAR = mk(11, 2, 1920, 1000).map((q) => ({...q, br: [], nd: [], w: q.w * 0.8}));
const GRASS = (() => { const r = mulberry32(9); return Array.from({length: 150}, (_, i) => ({x: (i / 150) * 1920, h: 16 + r() * 46, l: (r() - 0.5) * 26})); })();
const RAY = (() => { const r = mulberry32(5); return Array.from({length: 120}, () => ({a: r() * TAU, d: 0.32 + r() * 0.62, l: 26 + r() * 60, w: 3 + r() * 5, p: r()})); })();
export const Y418LanternSearch: React.FC = () => {
  const t = useT(), RX = 1040, LX = RX + 176 + 12 * wave(t, 2), LY = 560 + 6 * wave(t, 4), sw = 9 * wave(t, 2, 0.1), fl = 1 + 0.03 * wave(t, 7) + 0.03 * wave(t, 11), RR = 470 * fl;
  const tree = (T: Tr, off: number, s: number, y: number, k: string, fg: string, bg: string) => [0, 1, -1].map((w) => { const x = T.x + off + w * 1920; return x > -260 && x < W + 260 && (
    <g key={`${k}${w}`} transform={`translate(${x} ${y}) scale(${s})`}>
      {T.br.map((d, i) => <path key={i} d={d} stroke={fg} strokeWidth={15 - i} fill="none" strokeLinejoin="miter" />)}
      <path d={`M${-T.w} 10L${-T.w * 0.55} -1000H${T.w * 0.55}L${T.w} 10Z`} fill={fg} /><path d={T.cut} stroke={bg} strokeWidth={4.5} fill="none" />
      {T.nd.map(([a, b], i) => { const d = Math.hypot(x + a * s - LX, y + b * s - LY), hot = d < RR; return <g key={i}><circle cx={a} cy={b} r={17} fill={hot ? VM : fg} stroke={hot ? CR : bg} strokeWidth={5} />{hot && <circle cx={a} cy={b} r={5} fill={CR} />}</g>; })}
    </g>); });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: INK}}>
      <defs><clipPath id="lit"><circle cx={LX} cy={LY} r={RR} /></clipPath></defs>
      <rect width={W} height={H} fill={INK} />
      {/* langit garis ukir */}
      {Array.from({length: 24}, (_, i) => <path key={i} d={`M${-40 + (i % 3) * 60} ${26 + i * 27}q240 ${-10 + 6 * wave(t, 1, i * 0.13)} 480 0t480 0t480 0t560 0`} stroke={CR} strokeWidth={3.2} strokeDasharray={`${120 + (i * 53) % 160} ${60 + (i * 31) % 90}`} fill="none" opacity={0.28} />)}
      {FAR.map((T, i) => tree(T, -1920 * t, 0.72, 880, `f${i}`, '#3a2f28', INK))}
      {/* bulatan cahaya */}
      <g clipPath="url(#lit)">
        <circle cx={LX} cy={LY} r={RR} fill={CR} /><circle cx={LX} cy={LY} r={RR * 0.62} fill="#f7c98a" />
        {RAY.map((q, i) => { const d = q.d * RR, a = q.a, c = Math.cos(a), s = Math.sin(a), l = q.l * (1 + 0.25 * wave(t, 5, q.p)); return <path key={i} d={`M${LX + c * d - s * q.w} ${LY + s * d + c * q.w}L${LX + c * (d + l)} ${LY + s * (d + l)}L${LX + c * d + s * q.w} ${LY + s * d - c * q.w}Z`} fill={q.d > 0.6 ? INK : VM} />; })}
        {FAR.map((T, i) => tree(T, -1920 * t, 0.72, 880, `g${i}`, INK, CR))}
      </g>
      <g>{Array.from({length: 56}, (_, i) => { const a = (i / 56) * TAU, l = i % 2 ? 40 : 74; return <path key={i} d={`M${LX + Math.cos(a - 0.03) * (RR + 8)} ${LY + Math.sin(a - 0.03) * (RR + 8)}L${LX + Math.cos(a) * (RR + 8 + l * (1 + 0.2 * wave(t, 6, i * 0.31)))} ${LY + Math.sin(a) * (RR + 8 + l)}L${LX + Math.cos(a + 0.03) * (RR + 8)} ${LY + Math.sin(a + 0.03) * (RR + 8)}Z`} fill={CR} opacity={0.85} />; })}</g>
      {/* tanah */}
      <path d="M-10 884C300 868 700 896 1000 880S1700 872 1930 888V1090H-10Z" fill={INK} /><path d="M-10 884C300 868 700 896 1000 880S1700 872 1930 888" stroke={CR} strokeWidth={6} fill="none" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M-${1920} ${912 + i * 20}H3840`} stroke={i < 3 ? '#f7c98a' : CR} strokeWidth={5 - i * 0.35} strokeDasharray={`${60 + i * 26} ${36 + i * 8} ${30 + i * 9} ${(1920 / (8 - Math.min(5, i))) - (126 + i * 43)}`} strokeDashoffset={1920 * t} opacity={0.75 - i * 0.05} />)}
      {/* robot */}
      <g transform={`translate(${RX} ${806 + 4 * wave(t, 6)})`}>
        <path d="M60 -90L96 -262L172 -300" stroke={CR} strokeWidth={24} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d="M60 -90L96 -262L172 -300" stroke={INK} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M-120 -118H92L112 28H-132Z" fill={INK} stroke={CR} strokeWidth={8} strokeLinejoin="round" /><path d="M-106 -100L-112 14M-88 -100L-92 14M-70 -100L-73 14M-52 -100L-54 14" stroke={CR} strokeWidth={6} /><rect x={-26} y={-88} width={106} height={56} fill={CR} />{[4, 50].map((x) => <circle key={x} cx={x} cy={-60} r={15} fill={VM} stroke={INK} strokeWidth={5} />)}<path d="M-20 -10H86" stroke={VM} strokeWidth={11} /><path d="M-90 -118L-100 -170" stroke={CR} strokeWidth={7} /><circle cx={-101} cy={-176} r={11} fill={VM} />
        <path d="M-122 22H104A38 38 0 0 1 104 98H-122A38 38 0 0 1 -122 22Z" fill={INK} stroke={CR} strokeWidth={8} /><path d="M-122 32H104A28 28 0 0 1 104 88H-122A28 28 0 0 1 -122 32Z" fill="none" stroke={CR} strokeWidth={7} strokeDasharray="15 13.7" strokeDashoffset={-28.7 * 18 * t} />
        {[-112, -9, 94].map((x) => <g key={x} transform={`translate(${x} 60) rotate(${360 * 6 * t})`}><circle r={19} fill={CR} /><path d="M-14 0H14M0 -14V14" stroke={INK} strokeWidth={6} /></g>)}
      </g>
      {/* tanglung tergantung dari lengan */}
      <g transform={`translate(${RX + 172} ${506 + 4 * wave(t, 6)}) rotate(${sw})`}>
        <path d="M0 0V22" stroke={INK} strokeWidth={9} /><circle cy={30} r={13} fill="none" stroke={INK} strokeWidth={7} /><path d="M-38 62L-20 40H20L38 62Z" fill={INK} /><path d="M-34 62H34L44 142H-44Z" fill="#fff6df" stroke={INK} strokeWidth={8} /><path d={`M0 ${80 - 6 * wave(t, 9)}C22 104 16 132 0 134C-16 132 -22 104 0 ${80 - 6 * wave(t, 9)}Z`} fill={VM} /><path d="M-13 62L-16 142M13 62L16 142" stroke={INK} strokeWidth={5} /><rect x={-50} y={140} width={100} height={18} fill={INK} />
      </g>
      {NEAR.map((T, i) => tree(T, -3840 * t % 1920, 1.25, 1090, `n${i}`, '#080605', '#4a3b30'))}
      <g>{GRASS.map((g, i) => { const x = (((g.x - 3840 * t) % 1920) + 1920) % 1920; return <path key={i} d={`M${x - 6} 1084L${x + g.l + 6 * wave(t, 3, i * 0.1)} ${1070 - g.h}L${x + 6} 1084Z`} fill={CR} opacity={0.6} />; })}</g>
    </svg>
  );
};
