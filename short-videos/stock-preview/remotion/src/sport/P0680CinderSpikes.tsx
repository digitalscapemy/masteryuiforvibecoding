import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, pl, seq, Sv} from './P0601StartCorral';

const r = mulberry32(441), CI = seq(620, () => { const y = 640 + r() ** 0.8 * 440; return [r() * W, y, 1.5 + ((y - 620) / 460) * 6 * (0.4 + r()), r()]; }), DU = seq(40, () => [r(), r(), r(), 1 + Math.floor(r() * 2)]), SC = seq(12, () => [r() * W, r()]);
const Spike = ({x, y, s, a}: {x: number; y: number; s: number; a: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    {seq(6, (i) => { const q = 58 + i * 34, b = 96 - i * 5; return <g key={i}><path d={`M${q - 9} ${b - 4}H${q + 9}L${q} ${b + 40}Z`} fill="url(#st)" /><path d={`M${q - 9} ${b - 4}H${q + 9}L${q + 6} ${b + 5}H${q - 6}Z`} fill="#3a2a1c" /></g>; })}
    <path d="M-262 74C-268 92 -256 102 -232 102C-150 104 -60 106 20 104C110 100 210 88 268 64L262 50C150 78 -120 86 -262 74Z" fill="#3f2817" /><path d="M-262 74C-120 86 150 78 262 50" stroke="#c79a62" strokeWidth={4} strokeDasharray="9 7" fill="none" />
    <path d="M-262 76C-276 24 -272 -40 -250 -92C-236 -112 -212 -106 -198 -86C-160 -54 -102 -62 -74 -98C-60 -114 -38 -110 -26 -92C26 -24 96 2 188 14C242 22 274 34 268 54C150 84 -120 92 -262 76Z" fill="url(#le)" />
    <path d="M-262 76C-272 36 -272 -8 -264 -48C-216 -40 -186 4 -184 86C-212 84 -238 80 -262 76Z" fill="#4b2e18" opacity={0.75} /><path d="M150 8C120 26 112 52 118 78C176 72 226 64 268 54C274 34 242 22 188 14Z" fill="#4b2e18" opacity={0.55} /><path d="M150 8C120 26 112 52 118 78" stroke="#dcb680" strokeWidth={4} strokeDasharray="8 6" fill="none" /><path d="M-250 46C-252 10 -248 -30 -240 -62" stroke="#dcb680" strokeWidth={4} strokeDasharray="8 6" fill="none" />
    <path d="M-52 -78C-20 -26 40 14 118 30C60 44 10 40 -30 20C-60 4 -72 -40 -52 -78Z" fill="#6b4424" />{seq(6, (i) => <g key={i}><circle cx={-62 + i * 27} cy={-44 + i * 15} r={5} fill="#d9c08a" /><path d={`M${-62 + i * 27} ${-44 + i * 15}L${-22 + i * 24} ${-62 + i * 15}`} stroke="#f0e2c0" strokeWidth={9} strokeLinecap="round" /></g>)}
    <path d="M-250 -92C-236 -112 -212 -106 -198 -86C-160 -54 -102 -62 -74 -98" stroke="#2e1c10" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-70 -92C-100 -150 -170 -150 -150 -116C-136 -92 -96 -84 -70 -92C-40 -150 20 -150 0 -112C-12 -92 -44 -84 -70 -92Z" stroke="#f0e2c0" strokeWidth={8} fill="none" />
    <path d="M-226 -40C-180 -10 -60 -6 40 24" stroke="#f3d3a0" strokeWidth={9} opacity={0.35} fill="none" strokeLinecap="round" />
  </g>
);
/** Kasut paku kulit lama di atas balapan abu arang; sepia. */
export const P0680CinderSpikes: React.FC = () => {
  const t = useT(), k = fr(t * 24) < 0.5 ? 1 : 0.985;
  return (
    <Sv bg="#cdb28a">
      <defs><G id="s" s={[[0, '#e7d2aa'], [0.6, '#cfae7c'], [1, '#a98557']]} /><G id="g" s={[[0, '#7d6448'], [1, '#3b2c1f']]} /><G id="le" a={[0, 0, 1, 1]} s={[[0, '#b57d45'], [0.45, '#8d592e'], [1, '#54331b']]} /><G id="st" a={[0, 0, 1, 0]} s={[[0, '#6d665c'], [0.4, '#f5ecd9'], [1, '#5a5248']]} /><G id="v" r a={[0.5, 0.5, 0.72]} s={[[0.42, '#1f1208', 0], [1, '#1f1208', 0.75]]} /><G id="du" r s={[[0, '#d9bf94', 0.5], [1, '#d9bf94', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      <path d="M-20 560L300 430H1620L1940 560V640H-20Z" fill="#8f7048" /><path d="M260 446L420 330H1500L1660 446Z" fill="#6e5234" />{seq(19, (i) => <path key={i} d={`M${330 + i * 70} 446V344`} stroke="#4b3722" strokeWidth={6} />)}{seq(5, (j) => <path key={j} d={`M${280 - j * 52} ${462 + j * 21}H${1640 + j * 52}`} stroke="#5f472d" strokeWidth={9} opacity={0.7} />)}
      {[560, 960, 1360].map((x, i) => <g key={i}><path d={`M${x} 332V190`} stroke="#4b3722" strokeWidth={6} /><path d={pl([...seq(8, (q) => [x + q * 15, 196 + 7 * (q / 7) * Math.sin(TAU * (q / 7 - 2 * t + i * 0.3))]), ...seq(8, (q) => [x + (7 - q) * 15, 250 + 7 * ((7 - q) / 7) * Math.sin(TAU * ((7 - q) / 7 - 2 * t + i * 0.3))])])} fill="#7d5a36" /></g>)}
      <rect y={628} width={W} height={452} fill="url(#g)" />
      {[[-900, 1], [-300, 0], [330, 0], [960, 1]].map(([x], i) => <path key={i} d={pl([[960 + x * 0.42, 630], [960 + x * 0.42 + 8, 630], [960 + x * 1.5 + 44, 1080], [960 + x * 1.5, 1080]])} fill="#efe0bf" opacity={0.6} />)}
      {CI.map(([x, y, s, a], i) => <path key={i} d={`M${x - s} ${y}l${s * 0.7} ${-s * 0.8}l${s} ${s * 0.3}l${-s * 0.3} ${s * 0.7}Z`} fill={a > 0.6 ? '#a68a66' : a > 0.25 ? '#2b1f15' : '#5b4630'} opacity={0.8} />)}
      {seq(5, (i) => { const u = fr(t + i / 5); return <ellipse key={i} cx={-300 + u * 2500} cy={720 + (i % 3) * 90} rx={380} ry={64} fill="url(#du)" opacity={Math.sin(Math.PI * u)} />; })}
      <ellipse cx={1180} cy={842} rx={330} ry={22} fill="#160c05" opacity={0.5} /><Spike x={1170} y={735} s={0.98} a={2} />
      <ellipse cx={780} cy={980} rx={430} ry={26} fill="#160c05" opacity={0.55} /><Spike x={770} y={834} s={1.32} a={-3} />
      {seq(3, (i) => { const u = Math.max(0, wave(t, 2, i * 0.33)) ** 8, p = [[850, 972], [984, 966], [1260, 838]][i], s = 46 * u; return <path key={i} d={`M${p[0]} ${p[1] - s}L${p[0] + s * 0.14} ${p[1] - s * 0.14}L${p[0] + s} ${p[1]}L${p[0] + s * 0.14} ${p[1] + s * 0.14}L${p[0]} ${p[1] + s}L${p[0] - s * 0.14} ${p[1] + s * 0.14}L${p[0] - s} ${p[1]}L${p[0] - s * 0.14} ${p[1] - s * 0.14}Z`} fill="#fff8e6" />; })}
      {DU.map(([x, y, p, q], i) => { const u = fr(p + t * q); return <circle key={i} cx={x * W + 60 * Math.sin(TAU * (u + x))} cy={1050 - u * 760 * (0.4 + y)} r={1.5 + y * 3} fill="#f3dfb8" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
      {SC.map(([x, p], i) => { const on = fr(t * 6 + p) < 0.12; return on ? <path key={i} d={`M${x} 0V${H}`} stroke="#fff4d8" strokeWidth={1.6} opacity={0.3} /> : null; })}
      <rect width={W} height={H} fill="url(#v)" /><rect width={W} height={H} fill="#2b1a0c" opacity={(1 - k) * 2} />
    </Sv>
  );
};
