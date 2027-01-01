import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, lerp, seq, sm, Sv} from './P0601StartCorral';

const K = '#4b2f2a', O = '#f2a04c', L = '#ffd7a0';
/** Tiga corgi estafet: baton dilempar dari yang belakang ke depan. */
export const P0720CorgiRelay: React.FC = () => {
  const t = useT(), SP = 14, XS = [420, 940, 1460];
  const Corgi = ({x, p, band, hold: hb}: {x: number; p: number; band: string; hold: boolean}) => { const a = TAU * (SP * t + p), y = -16 * Math.abs(Math.sin(a)), lg = (X: number, q: number, c: string, k: number) => { const s = Math.sin(a + q), u = Math.max(0, Math.cos(a + q)); return <path key={k} d={`M${X - 17} -56L${X + s * 34 - 15} ${-10 - 18 * u}Q${X + s * 34} ${4 - 18 * u} ${X + s * 34 + 18} ${-10 - 18 * u}L${X + 17} -56Z`} fill={c} stroke={K} strokeWidth={6} strokeLinejoin="round" />; }; return (
    <g transform={`translate(${x} 850)`}>
      <ellipse cx={6} cy={10} rx={150 + y} ry={11} fill="#3d7a63" opacity={0.35} />
      <g transform={`translate(0 ${y}) rotate(${3 * Math.sin(a)})`}>
        {lg(-84, 0.4, '#d98436', 0)}{lg(86, Math.PI + 0.4, '#ffe9cf', 1)}
        <g transform={`rotate(${24 * Math.sin(a * 1 + 1)} -128 -104)`}><circle cx={-136} cy={-112} r={27} fill={O} stroke={K} strokeWidth={6} /><circle cx={-146} cy={-116} r={11} fill={L} /></g>
        <path d="M-132 -96C-134 -146 -70 -152 0 -146C70 -142 130 -150 134 -92C134 -42 90 -34 0 -36C-90 -34 -130 -44 -132 -96Z" fill={O} stroke={K} strokeWidth={6} /><path d="M-96 -44C-40 -66 60 -66 112 -52C90 -36 40 -37 0 -37C-50 -36 -80 -37 -96 -44Z" fill="#fff6ea" /><path d="M-34 -149C-36 -110 -34 -70 -36 -36L10 -36C8 -70 10 -110 8 -147Z" fill={band} stroke={K} strokeWidth={6} /><circle cx={-13} cy={-94} r={15} fill="#fff" />
        {lg(-62, Math.PI, O, 2)}{lg(104, 0, '#fff6ea', 3)}
        {/* kepala */}
        <g transform={`translate(146 -150) rotate(${-5 * Math.sin(a + 0.6)})`}>
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 32} -46) rotate(${d * 14 + 11 * Math.sin(a + 0.9) * d})`}><path d="M-24 14L-2 -62Q4 -70 10 -60L26 14Z" fill={O} stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d="M-10 8L2 -40L14 8Z" fill="#ffb9a6" /></g>)}
          <path d="M-62 -10C-64 -60 -30 -74 4 -74C44 -74 66 -52 66 -10C66 30 36 48 4 48C-34 48 -62 28 -62 -10Z" fill={O} stroke={K} strokeWidth={6} /><path d="M4 -72C18 -40 22 -18 46 -4C70 8 62 34 40 42C18 50 -6 48 -22 40C-44 30 -34 2 -18 -6C0 -18 -6 -44 4 -72Z" fill="#fff6ea" />
          <ellipse cx={-16} cy={-16} rx={7.5} ry={10} fill={K} /><ellipse cx={38} cy={-16} rx={7.5} ry={10} fill={K} /><circle cx={-13} cy={-20} r={3} fill="#fff" /><circle cx={41} cy={-20} r={3} fill="#fff" /><ellipse cx={20} cy={4} rx={13} ry={9} fill={K} /><path d="M-4 18Q8 28 20 16Q32 28 44 18" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />
          <circle cx={-36} cy={8} r={11} fill="#ff9d8a" opacity={0.7} /><circle cx={56} cy={8} r={9} fill="#ff9d8a" opacity={0.7} />
          {!hb && <path d={`M12 24Q20 ${46 + 6 * Math.sin(a)} 28 24Z`} fill="#ff7a86" stroke={K} strokeWidth={4} />}
        </g>
      </g>
    </g>); };
  // baton: 0..1 di A, lempar ke B, ke C, kemudian C melempar jauh ke belakang (A) di atas
  const ph = fr(t * 2) * 3, leg = Math.floor(ph), f = ph - leg, hd = f < 0.45, u = clamp((f - 0.45) / 0.55), from = XS[leg], to = XS[(leg + 1) % 3], mouth = (x: number) => x + 176, hgt = leg === 2 ? 520 : 250, bx = hd ? mouth(from) : lerp(mouth(from), mouth(to), u), by0 = 850 - 132 - 16 * Math.abs(Math.sin(TAU * (SP * t + leg * 0.3))), by = hd ? by0 : lerp(718, 718, u) - hgt * 4 * u * (1 - u) * 0.9, ba = hd ? 0 : (leg === 2 ? -1 : 1) * 720 * ease(u);
  const par = (k: number, el: React.ReactNode, lp: number) => <g transform={`translate(${-fr(k * t) * lp} 0)`}>{seq(Math.ceil(W / lp) + 2, (i) => <g key={i} transform={`translate(${i * lp} 0)`}>{el}</g>)}</g>;
  return (
    <Sv bg="#bfeaff">
      <circle cx={300} cy={190} r={82} fill="#fff3b8" /><circle cx={300} cy={190} r={120 + 6 * wave(t, 2)} fill="#fff3b8" opacity={0.4} />
      {par(1, <><path d="M180 200q-34 -4 -26 -34q8 -26 42 -18q12 -44 60 -34q40 -26 70 10q44 -4 40 34q28 12 6 42Z" fill="#fff" /><path d="M820 130q-26 -4 -20 -26q8 -20 32 -14q10 -32 46 -24q32 -18 54 10q32 -2 30 26q20 8 4 28Z" fill="#fff" /></>, 1200)}
      {par(2, <path d={sm([[0, 620], [240, 520], [480, 610], [760, 500], [980, 590], [1200, 620]]) + 'V900H0Z'} fill="#9fe0b4" />, 1200)}
      {par(4, <>{[130, 460, 800].map((x, i) => <g key={i} transform={`translate(${x} 730)`}><rect x={-9} y={-70} width={18} height={76} rx={6} fill="#a8745a" /><circle cy={-128} r={76} fill={['#6fcf97', '#ff9fb8', '#58bf88'][i]} /><circle cx={-22} cy={-150} r={26} fill="#fff" opacity={0.3} /></g>)}<path d="M0 716H1000V760H0Z" fill="#7fd6a0" /></>, 1000)}
      <rect y={752} width={W} height={330} fill="#ff9f8a" /><rect y={752} width={W} height={12} fill="#fff" />
      {par(9, <>{[0, 1, 2].map((i) => <path key={i} d={`M${i * 300} ${820}h120M${i * 300 + 90} 930h120M${i * 300 + 30} 1030h120`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.75} />)}</>, 900)}
      {XS.map((x, i) => <Corgi key={i} x={x} p={i * 0.3} band={['#4fa8ff', '#ff6f91', '#6fcf6f'][i]} hold={hd && leg === i} />)}
      {/* jejak lemparan */}
      {!hd && seq(7, (i) => { const v = u - i * 0.03; return v > 0 ? <circle key={i} cx={lerp(mouth(from), mouth(to), v)} cy={718 - hgt * 4 * v * (1 - v) * 0.9} r={9 - i} fill="#fff" opacity={0.8 - i * 0.1} /> : null; })}
      <g transform={`translate(${bx} ${by}) rotate(${ba})`}><rect x={-54} y={-14} width={108} height={28} rx={14} fill="#4fa8ff" stroke={K} strokeWidth={6} /><path d="M-22 -14V14M22 -14V14" stroke="#fff" strokeWidth={9} /><path d="M-22 -14V14M22 -14V14" stroke={K} strokeWidth={0} /></g>
      {XS.map((x, i) => seq(3, (k) => { const v = fr(t * 7 + k / 3 + i * 0.3); return <circle key={`${i}${k}`} cx={x - 150 - 90 * v} cy={846 - 26 * v} r={9 + 15 * v} fill="#fff" opacity={(1 - v) * 0.7} />; }))}
      <path d={`M0 ${H}`} opacity={0} />
    </Sv>
  );
};
