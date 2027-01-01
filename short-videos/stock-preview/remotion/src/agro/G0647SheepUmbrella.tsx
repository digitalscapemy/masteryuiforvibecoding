import React from 'react';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Kartun rata: tiga biri-biri di bawah satu payung, titis melantun, telinga dan ekor bergoyang. */
const K = '#232b3e';
export const G0647SheepUmbrella: React.FC = () => {
  const t = useT();
  const Wool = (x: number, y: number, a: number, b: number, n: number, c: string) => <path d={R(n, (i) => { const u = (i / n) * TAU, v = ((i + 1) / n) * TAU, m = (u + v) / 2, q = 1.24; return `${i ? '' : `M${x + Math.cos(u) * a} ${y + Math.sin(u) * b}`}Q${x + Math.cos(m) * a * q} ${y + Math.sin(m) * b * q} ${x + Math.cos(v) * a} ${y + Math.sin(v) * b}`; }).join('') + 'Z'} fill={c} stroke={K} strokeWidth={9} strokeLinejoin="round" />;
  const Sheep = (x: number, y: number, s: number, f: number, k: number) => { const b = 5 * wave(t, 2, k), bl = pulse(fr(t * 2 + k), 0.5, 0.025); return <g key={k} transform={`translate(${x} ${y}) scale(${s * f} ${s})`}>
    {[-90, -44, 44, 90].map((l, i) => <path key={i} d={`M${l} 40V150`} stroke={K} strokeWidth={26} strokeLinecap="round" />)}
    <g transform={`translate(0 ${b})`}><g transform={`rotate(${14 * wave(t, 6, k)} -150 -40)`}>{Wool(-164, -36, 30, 26, 7, '#ffffff')}</g>{Wool(0, -20, 146, 100, 14, '#ffffff')}<path d="M-90 10Q-70 34 -46 16M-30 -60Q-8 -40 14 -60M30 30Q52 50 76 28" stroke="#c9d3df" strokeWidth={9} fill="none" strokeLinecap="round" />
      <g transform={`translate(136 -70) rotate(${5 * wave(t, 1, k + 0.2)})`}><path d="M-44 -20Q-96 -30 -100 6Q-76 22 -40 8Z" fill={K} transform={`rotate(${10 * wave(t, 4, k)} -44 -8)`} /><path d="M44 -20Q96 -30 100 6Q76 22 40 8Z" fill={K} transform={`rotate(${-10 * wave(t, 4, k + 0.1)} 44 -8)`} /><path d="M-50 -30Q-56 70 0 88Q56 70 50 -30Q0 -60 -50 -30Z" fill="#3a445e" stroke={K} strokeWidth={8} />{Wool(0, -44, 50, 26, 8, '#ffffff')}
        {[-22, 22].map((e) => <g key={e} transform={`translate(${e} 8) scale(1 ${1 - bl * 0.9})`}><circle r={15} fill="#fff" /><circle cx={3} cy={-2} r={8} fill={K} /></g>)}<path d="M-10 54Q0 62 10 54M0 46V56" stroke="#f2a7b5" strokeWidth={6} fill="none" strokeLinecap="round" /></g></g></g>; };
  const UX = 1230, UY = 330 + 7 * wave(t, 1), um = (a: number) => [UX + Math.cos(a) * 520, UY + 90 - Math.sin(a) * 270];
  return (
    <Sv bg="#8fa6bd">
      <rect width={W} height={H} fill="#93aabf" />{[[300, 150, 1.1], [820, 90, 0.9], [1700, 110, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`}><path d="M-190 60Q-230 10 -150 -10Q-130 -90 -40 -66Q20 -120 90 -66Q170 -70 176 0Q220 30 180 60Z" fill="#7188a0" /></g>)}
      <path d={wl(-10, W + 10, 40, (x) => 800 - 30 * Math.sin(x / 290 + 1)) + 'V1090H-10Z'} fill="#5f9a6a" /><path d={wl(-10, W + 10, 40, (x) => 880 - 14 * Math.sin(x / 230)) + 'V1090H-10Z'} fill="#74b56e" />
      {/* hujan luar payung */}
      {R(80, (i) => { const u = fr(t * (5 + (i % 3)) + i * 0.381), x = (i * 149) % W, d = Math.abs(x - UX) < 515 ? UY + 90 - 270 * Math.sqrt(1 - ((x - UX) / 520) ** 2) : 980; const y = -60 + (d + 50) * u; return <path key={i} d={`M${x} ${y}v36`} stroke="#e3eef8" strokeWidth={8} strokeLinecap="round" />; })}
      {R(12, (i) => { const a = 0.35 + (i / 11) * 2.44, p = um(a), u = fr(t * 6 + i * 0.27), s = Math.cos(a) * 60; return [-1, 1].map((d) => <circle key={`${i}${d}`} cx={p[0] + s * u + d * 26 * u} cy={p[1] - 8 - 120 * u * (1 - u)} r={8 * (1 - u)} fill="#e3eef8" />); })}
      {[[1230, 1010, 420], [420, 990, 200]].map(([x, y, w], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#5b87a8" />{R(3, (k) => { const u = fr(t * 4 + k / 3); return <ellipse key={k} cx={x - w * 0.5 + k * w * 0.5} cy={y} rx={8 + w * 0.3 * u} ry={2 + w * 0.045 * u} fill="none" stroke="#dcebf6" strokeWidth={6} opacity={1 - u} />; })}</g>)}
      {/* kait payung */}
      <path d={`M${UX} ${UY + 60}V800Q${UX} 850 ${UX + 44} 850Q${UX + 84} 850 ${UX + 84} 812`} stroke={K} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${UX} ${UY + 60}V800Q${UX} 850 ${UX + 44} 850Q${UX + 84} 850 ${UX + 84} 812`} stroke="#e2703a" strokeWidth={12} fill="none" strokeLinecap="round" />
      {Sheep(1010, 790, 1.06, 1, 0)}{Sheep(1480, 800, 0.98, -1, 0.4)}{Sheep(1250, 900, 0.62, 1, 0.7)}
      {/* kanopi */}
      <path d={`M${UX - 520} ${UY + 90}A520 270 0 0 1 ${UX + 520} ${UY + 90}Q${UX + 433} ${UY + 40} ${UX + 346} ${UY + 90}Q${UX + 260} ${UY + 40} ${UX + 173} ${UY + 90}Q${UX + 87} ${UY + 40} ${UX} ${UY + 90}Q${UX - 87} ${UY + 40} ${UX - 173} ${UY + 90}Q${UX - 260} ${UY + 40} ${UX - 346} ${UY + 90}Q${UX - 433} ${UY + 40} ${UX - 520} ${UY + 90}Z`} fill="#ffce3a" stroke={K} strokeWidth={11} strokeLinejoin="round" />
      {[[-346, -173], [0, 173]].map(([a, b], i) => <path key={i} d={`M${UX} ${UY - 180}Q${UX + a * 1.02} ${UY - 110} ${UX + a} ${UY + 90}Q${UX + (a + b) / 2} ${UY + 40} ${UX + b} ${UY + 90}Q${UX + b * 1.02} ${UY - 110} ${UX} ${UY - 180}Z`} fill="#ffb01f" stroke={K} strokeWidth={6} />)}<path d={`M${UX - 420} ${UY + 20}Q${UX - 360} ${UY - 90} ${UX - 240} ${UY - 130}`} stroke="#fff3c2" strokeWidth={17} strokeLinecap="round" fill="none" /><path d={`M${UX} ${UY - 180}V${UY - 220}`} stroke={K} strokeWidth={18} strokeLinecap="round" />
      {R(7, (i) => { const x = UX - 520 + i * 173.3, u = fr(t * 4 + i * 0.3); return <path key={i} d={`M${x} ${UY + 96 + 470 * u * u}q-9 15 0 21q9 -6 0 -21z`} fill="#e3eef8" opacity={u > 0.94 ? 0 : 1} />; })}
      {R(12, (i) => <path key={i} d={`M${60 + i * 165} ${1040 + (i % 3) * 14}q-8 -34 -24 -46q24 6 28 40q2 -44 16 -58q4 34 -6 62z`} fill="#3f7d4c" transform={`rotate(${5 * wave(t, 2, i * 0.13)} ${60 + i * 165} 1050)`} />)}
    </Sv>
  );
};
