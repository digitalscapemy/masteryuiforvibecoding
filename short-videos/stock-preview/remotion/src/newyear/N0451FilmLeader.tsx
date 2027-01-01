import React from 'react';
import {mulberry32, TAU, useT, W} from '../lib';
import {dig, fr, RG, row, Svg} from './N0401Kit';

/** Kepala filem: 3-2-1 masing-masing 1.5 s dengan sapuan jarum, kemudian 2028 (5.5 s). Calar dan gegar 12 kali sesaat. */
export const N0451FilmLeader: React.FC = () => {
  const t = fr(useT() + 0.66), k = t < 0.45 ? Math.floor(t / 0.15) : 3, f = k < 3 ? (t - k * 0.15) / 0.15 : fr((t - 0.45) / 0.1375), fn = Math.floor(t * 120), r = mulberry32(fn * 31 + 7), jx = (r() - 0.5) * 5, jy = (r() - 0.5) * 6, lum = 0.94 + r() * 0.06, a = f * TAU, CX = 960, CY = 540;
  const wedge = `M${CX} ${CY}L${CX} ${CY - 1300}A1300 1300 0 ${a > Math.PI ? 1 : 0} 1 ${CX + 1300 * Math.sin(a)} ${CY - 1300 * Math.cos(a)}Z`, inv = k % 2 === 1;
  return (
    <Svg bg="#111">
      <defs><RG i="v" s={['#000000/0', '#000000/0.05@0.5', '#000000/0.75']} c={[0.5, 0.5, 0.72]} /><RG i="p" s={['#f3efe4', '#d8d3c6@0.7', '#a9a497']} /></defs>
      <g transform={`translate(${jx} ${jy})`} opacity={lum}>
        <rect x={-20} y={-20} width={1960} height={1120} fill={k === 3 ? '#1a1917' : inv ? '#8d897f' : 'url(#p)'} />
        {k < 3 ? <path d={wedge} fill={inv ? '#dcd7ca' : '#8d897f'} opacity={0.95} /> : <g opacity={0.9}>{Array.from({length: 32}, (_, i) => <path key={i} d={`M${CX} ${CY}L${CX + 1300 * Math.cos((i * TAU) / 32 + TAU * f / 32)} ${CY + 1300 * Math.sin((i * TAU) / 32 + TAU * f / 32)}L${CX + 1300 * Math.cos(((i + 0.5) * TAU) / 32 + TAU * f / 32)} ${CY + 1300 * Math.sin(((i + 0.5) * TAU) / 32 + TAU * f / 32)}Z`} fill="#3a3833" />)}</g>}
        <path d={`M-20 ${CY}H1940M${CX} -20V1100`} stroke={k === 3 ? '#6b675e' : '#1a1917'} strokeWidth={6} />{[430, 390].map((q) => <circle key={q} cx={CX} cy={CY} r={q} fill="none" stroke={k === 3 ? '#e9e4d6' : '#1a1917'} strokeWidth={q > 400 ? 16 : 7} />)}
        {k < 3 && <path d={`M${CX} ${CY}L${CX + 1300 * Math.sin(a)} ${CY - 1300 * Math.cos(a)}`} stroke="#1a1917" strokeWidth={9} />}
        {k < 3 ? <path d={dig('F', '321'[k], CX - 190, CY - 275, 380, 550)} fill="#1a1917" fillRule="evenodd" /> : <g><rect x={330} y={330} width={1260} height={420} fill="#1a1917" /><path d="M330 330H1590V750H330Z" fill="none" stroke="#e9e4d6" strokeWidth={9} /><path d="M350 350H1570V730H350Z" fill="none" stroke="#e9e4d6" strokeWidth={3} />{row('F', '2028', CX, 392, 236, 296, 44).map((g) => <path key={g.i} d={g.d} fill="#f6f2e6" fillRule="evenodd" transform={`rotate(${1.5 * Math.sin(TAU * f) * (g.i % 2 ? 1 : -1) * 0.4} ${g.x + 118} ${CY})`} />)}</g>}
      </g>
      {Array.from({length: 4}, (_, i) => { const x = r() * W, o = r(); return <path key={i} d={`M${x} 0Q${x + (r() - 0.5) * 20} 540 ${x + (r() - 0.5) * 24} 1080`} stroke={o > 0.5 ? '#fff' : '#000'} strokeWidth={1 + r() * 2.4} fill="none" opacity={0.35 * r()} />; })}
      {Array.from({length: 26}, (_, i) => { const x = r() * W, y = r() * 1080, s = 2 + r() * 9; return r() > 0.25 ? <circle key={i} cx={x} cy={y} r={s * 0.5} fill={r() > 0.5 ? '#fff' : '#000'} opacity={0.6} /> : <path key={i} d={`M${x} ${y}q${s * 3} ${-s * 2} ${s * 5} ${s}t${-s} ${s * 3}`} stroke="#000" strokeWidth={2.5} fill="none" opacity={0.6} />; })}
      {r() > 0.9 && <circle cx={1740} cy={120} r={34} fill="#111" />}<rect width={1920} height={1080} fill="url(#v)" />
    </Svg>
  );
};
