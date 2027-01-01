import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, G, seq, Sv} from './P0601StartCorral';

const r = mulberry32(511), BB = seq(60, () => ({x: r(), p: r(), s: 3 + r() * 10, k: 1 + Math.floor(r() * 3)}));
const BODY = 'M-150 -190C-150 -232 -124 -252 -96 -262H96C124 -252 150 -232 150 -190V-60C150 -34 126 -22 126 10C126 42 150 54 150 80V330C150 368 128 384 96 384H-96C-128 384 -150 368 -150 330V80C-150 54 -126 42 -126 10C-126 -22 -150 -34 -150 -60Z';
/** Botol air larian dalam imej sinar-x; air berkocak ikut langkah. */
export const P0696BottleXray: React.FC = () => {
  const t = useT(), tilt = 7 * Math.sin(TAU * 4 * t), sl = -Math.tan((tilt * Math.PI) / 180) * 1.5, wy = (x: number) => -70 + x * sl + 9 * Math.sin(TAU * (x / 210 + 4 * t)) + 5 * Math.sin(TAU * (x / 110 - 8 * t)), cx = 700, cy = 560, sc = fr(t) * 1240 - 80;
  return (
    <Sv bg="#020a14">
      <defs><G id="b" r a={[0.37, 0.52, 0.7]} s={[[0, '#0d3a5c'], [1, '#02070f']]} /><G id="ed" a={[0, 0, 1, 0]} s={[[0, '#e9fbff', 0.95], [0.1, '#7fd0f2', 0.35], [0.5, '#4aa8d8', 0.1], [0.9, '#7fd0f2', 0.35], [1, '#e9fbff', 0.95]]} /><G id="wa" a={[0, 0, 1, 0]} s={[[0, '#cdf3ff', 0.75], [0.25, '#58bdea', 0.5], [0.75, '#58bdea', 0.5], [1, '#cdf3ff', 0.75]]} /><clipPath id="c"><path d={BODY} /></clipPath><G id="sc" s={[[0, '#7fe9ff', 0], [0.5, '#c9faff', 0.6], [1, '#7fe9ff', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(28, (i) => <path key={i} d={`M0 ${i * 40}H${W}`} stroke="#5fb8e0" strokeWidth={i % 5 ? 1 : 2} opacity={0.08} />)}{seq(49, (i) => <path key={i} d={`M${i * 40} 0V${H}`} stroke="#5fb8e0" strokeWidth={i % 5 ? 1 : 2} opacity={0.08} />)}
      <g transform={`translate(${cx} ${cy + 12 * Math.abs(Math.sin(TAU * 4 * t))}) rotate(${tilt})`}>
        {/* penutup + muncung */}
        <path d="M-108 -262H108V-330Q108 -350 86 -352H-86Q-108 -350 -108 -330Z" fill="url(#ed)" stroke="#dff7ff" strokeWidth={4} />{seq(5, (i) => <path key={i} d={`M-104 ${-322 + i * 13}Q0 ${-312 + i * 13} 104 ${-322 + i * 13}`} stroke="#bfeeff" strokeWidth={3} fill="none" opacity={0.6} />)}
        <path d="M-44 -352V-392Q-44 -410 -26 -412H26Q44 -410 44 -392V-352Z" fill="url(#ed)" stroke="#dff7ff" strokeWidth={4} /><path d="M-24 -412V-438Q0 -452 24 -438V-412" fill="url(#ed)" stroke="#dff7ff" strokeWidth={4} /><path d="M0 -432V-262" stroke="#e9fbff" strokeWidth={5} opacity={0.6} strokeDasharray="9 7" />
        {/* badan dua dinding */}
        <path d={BODY} fill="url(#ed)" />
        <g clipPath="url(#c)">
          <path d={'M-160 400V' + wy(-160) + seq(21, (i) => `L${-160 + i * 16} ${wy(-160 + i * 16).toFixed(1)}`).join('') + 'V400Z'} fill="url(#wa)" /><path d={'M' + seq(21, (i) => `${-160 + i * 16} ${wy(-160 + i * 16).toFixed(1)}`).join('L')} stroke="#f2fdff" strokeWidth={6} fill="none" /><path d={'M' + seq(21, (i) => `${-160 + i * 16} ${(wy(-160 + i * 16) + 20).toFixed(1)}`).join('L')} stroke="#bfeeff" strokeWidth={2.5} fill="none" opacity={0.6} />
          {BB.map((b, i) => { const u = fr(b.p + t * b.k), x = -125 + b.x * 250 + 14 * Math.sin(TAU * (u * 3 + b.x)) + tilt * 3 * (1 - u), y = 370 - u * (370 - wy(x)); return <g key={i}><circle cx={x} cy={y} r={b.s * (0.5 + u * 0.5)} fill="#dff8ff" fillOpacity={0.16} stroke="#eafcff" strokeWidth={2} opacity={Math.min(1, u * 8)} /></g>; })}
          {/* ais */}
          {[[-50, 0.1, 12], [44, 0.5, -18], [-4, 0.8, 30]].map(([x, p, a], i) => { const X = x + 10 * Math.sin(TAU * (4 * t + p)); return <g key={i} transform={`translate(${X} ${wy(X) + 22}) rotate(${a + 8 * wave(t, 4, p)})`}><rect x={-34} y={-34} width={68} height={68} rx={12} fill="#fff" fillOpacity={0.2} stroke="#f2fdff" strokeWidth={4} /><path d="M-22 -18L10 14M-8 -24L22 4" stroke="#f2fdff" strokeWidth={2.5} opacity={0.7} /></g>; })}
          {seq(7, (i) => <path key={i} d={`M-150 ${120 + i * 34}H${i % 2 ? -116 : -96}`} stroke="#f2fdff" strokeWidth={4} />)}
        </g>
        <path d={BODY} fill="none" stroke="#e9fbff" strokeWidth={6} /><path d={BODY} fill="none" stroke="#bfeeff" strokeWidth={2.5} transform="scale(.93 .965)" opacity={0.6} />
        {[-34, 0, 34].map((y) => <path key={y} d={`M-126 ${10 + y * 0.8}Q0 ${26 + y * 0.8} 126 ${10 + y * 0.8}`} stroke="#bfeeff" strokeWidth={3} fill="none" opacity={0.5} />)}
      </g>
      {/* imbasan */}
      <rect x={cx - 330} y={sc - 70} width={660} height={140} fill="url(#sc)" opacity={0.35} /><path d={`M${cx - 330} ${sc}H${cx + 330}`} stroke="#eafcff" strokeWidth={3} opacity={0.8} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <path key={i} d={`M${cx + a * 360} ${560 + b * 410}v${-b * 70}M${cx + a * 360} ${560 + b * 410}h${-a * 70}`} stroke="#7fe9ff" strokeWidth={6} fill="none" />)}
      {/* bacaan kanan */}
      {[240, 430, 620, 810].map((y, i) => { const k = [0.72, 0.5, 0.86, 0.38][i] + 0.06 * wave(t, 2, i * 0.2); return <g key={i}><path d={`M${cx + 190} ${y + 20}L1180 ${y}H1240`} stroke="#7fe9ff" strokeWidth={2.5} fill="none" opacity={0.6} /><circle cx={cx + 190} cy={y + 20} r={7} fill="#7fe9ff" /><circle cx={1286} cy={y} r={34} fill="none" stroke="#1f5f80" strokeWidth={9} /><circle cx={1286} cy={y} r={34} fill="none" stroke="#7fe9ff" strokeWidth={9} strokeDasharray={`${214 * clamp(k)} 214`} transform={`rotate(-90 1286 ${y})`} /></g>; })}
    </Sv>
  );
};
