import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0233EndiveCellar: React.FC = () => {
  const t = useT(), lx = 660 + 380 * Math.sin(TAU * t), ly = 300 + 24 * Math.cos(TAU * t * 2), fl = 0.94 + 0.06 * wave(t, 9) * wave(t, 7, 0.2);
  const items = useMemo(() => { const q = mulberry32(8), o: {x: number; y: number; s: number; a: number; k: number}[] = []; for (let r0 = 0; r0 < 3; r0++) R(9 - r0).forEach((i) => o.push({x: 150 + r0 * 44 + i * (122 + r0 * 12) + (q() - 0.5) * 20, y: 650 + r0 * 88, s: 0.72 + r0 * 0.15 + q() * 0.1, a: (q() - 0.5) * 12, k: q()})); return o; }, []);
  const lit = (x: number, y: number) => Math.min(1, Math.max(0.05, 1.25 - Math.hypot(x - lx, (y - ly) * 0.8) / 640)) * fl;
  const Ch = ({x, y, s, a, k}: {x: number; y: number; s: number; a: number; k: number}) => { const L = lit(x, y - 80), d = Math.max(-1, Math.min(1, (lx - x) / 300)), m = (c: string, e: string) => mix(e, c, L), gr = k * 0.25 + 0.9 + 0.05 * wave(t, 1, k); return <g transform={`translate(${x} ${y}) rotate(${a + d * 2}) scale(${s} ${s * gr})`}>
    {[[-46, -16], [46, 16]].map(([X, A], i) => <path key={i} d="M0 20C-52 0 -60 -110 0 -214C60 -110 52 0 0 20Z" transform={`translate(${X * 0.5} 0) rotate(${A * 0.55})`} fill={m((i ? d > 0 : d < 0) ? '#fff2c0' : '#b98f52', '#140d0a')} />)}
    <path d="M0 26C-56 10 -62 -120 0 -240C62 -120 56 10 0 26Z" fill={m('#f3dfa6', '#1a120d')} /><path d="M0 26C-56 10 -62 -120 0 -240C14 -120 10 0 0 26Z" fill={m(d < 0 ? '#fffbe2' : '#c9a262', '#160f0b')} /><path d="M0 18C-10 -40 -8 -140 0 -228C8 -140 10 -40 0 18Z" fill={m('#fffdf0', '#1d140e')} /><path d="M-30 -140C-22 -190 -10 -216 0 -240C10 -216 22 -190 30 -140C20 -176 10 -196 0 -206C-10 -196 -20 -176 -30 -140Z" fill={m('#dfe08a', '#15120a')} /></g>; };
  return (
    <Svg bg="#0b0706">
      <defs><radialGradient id="l" gradientUnits="userSpaceOnUse" cx={lx} cy={ly} r={860}><stop offset="0" stopColor="#ffd68a" stopOpacity={0.72 * fl} /><stop offset="0.35" stopColor="#b8722e" stopOpacity={0.35 * fl} /><stop offset="1" stopColor="#0b0706" stopOpacity={0} /></radialGradient><radialGradient id="w" gradientUnits="userSpaceOnUse" cx={lx} cy={740} r={620}><stop offset="0" stopColor="#c98748" /><stop offset="0.5" stopColor="#6a3c1e" /><stop offset="1" stopColor="#140b07" /></radialGradient></defs>
      {R(7).map((j) => R(13).map((i) => <rect key={`${i}-${j}`} x={i * 156 - (j % 2) * 78} y={j * 92} width={148} height={84} rx={10} fill={mix('#1a100b', '#3c261a', ((i * 7 + j * 5) % 6) / 6)} />))}
      <rect width={W} height={H} fill="url(#l)" />
      <path d="M0 640H1920V1080H0Z" fill="#0e0806" /><path d="M60 610H1340V700H60Z" fill="url(#w)" opacity={0.6} />
      {[0, 1, 2].map((r0) => <g key={r0}>{items.filter((q) => Math.round((q.y - 650) / 88) === r0).map((q, i) => <Ch key={i} {...q} />)}<path d={`M${40 - r0 * 10} ${672 + r0 * 88}C400 ${660 + r0 * 88} 900 ${684 + r0 * 88} ${1360 + r0 * 10} ${670 + r0 * 88}V${740 + r0 * 88}H${40 - r0 * 10}Z`} fill={mix('#120a07', '#4a2c18', 0.5)} />{R(26).map((i) => <ellipse key={i} cx={60 + i * 50} cy={682 + r0 * 88 + (i % 3) * 6} rx={26} ry={13} fill={mix('#120a07', '#7a4a28', lit(60 + i * 50, 680 + r0 * 88))} />)}</g>)}
      <path d="M0 880H1420V1080H0Z" fill="url(#w)" /><path d="M0 880H1420V894H0Z" fill="#e6a860" opacity={0.5} /><path d="M0 980H1420M240 880V1080M780 880V1080M1230 880V1080" stroke="#1c0f08" strokeWidth={9} />{R(18).map((i) => <path key={i} d={`M${i * 80} ${910 + (i * 37) % 150}q60 ${i % 2 ? 8 : -8} 130 0`} stroke="#1c0f08" strokeOpacity={0.45} strokeWidth={3} fill="none" />)}
      <path d={`M${960 - (960 - lx) * 0.3} 0L${lx} ${ly - 128}`} stroke="#5a3a20" strokeWidth={5} /><g transform={`translate(${lx} ${ly}) rotate(${-wave(t, 1, 0.25) * 9})`}><path d="M-34 -76C-34 -140 34 -140 34 -76" stroke="#8a6436" strokeWidth={8} fill="none" /><path d="M-44 -76H44L34 -58H-34ZM-44 74H44V58H-44Z" fill="#8a6436" /><rect x={-34} y={-58} width={68} height={116} rx={12} fill="#ffdf96" opacity={0.55} /><path d={`M0 42C-18 30 -14 6 0 ${-28 - 8 * fl * wave(t, 9)}C14 6 18 30 0 42Z`} fill="#fffbe0" /><path d="M-34 -58V58M34 -58V58M0 -58V-40" stroke="#5a3a20" strokeWidth={5} /></g>
    </Svg>
  );
};
