import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, blob, C, G, Limb, mod, P2, Penny, rnd, S} from './kit1720';

/** Gravur vintaj: katak bertopi tinggi menunggang basikal roda besar di tepi kolam. */
const IK = '#2e2a1c', GN = '#7d9a4a', GD = '#4f6a2e';
export const P0912FrogPenny: React.FC = () => {
  const t = useT(), A = t * 360 * 3, k = (A * Math.PI) / 180, s = 1.72, GX = 900, GY = 930, ox = GX + 60 * s, oy = GY - 170 * s, ped = (d: number): P2 => [ox + 38 * s * Math.cos(k + d), oy + 38 * s * Math.sin(k + d)], bob = 5 * wave(t, 6), hip: P2 = [ox - 96, oy - 372 + bob], hat = 46 * Math.max(0, Math.sin(TAU * (t * 3))) ** 2, P = 2400;
  return <S bg="#efe3c2">
    <defs><G id="b" r s={[[0, '#f8efd6'], [1, '#dcc795']]} v={[0.5, 0.45, 0.75]} /><pattern id="h" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 4.5H9" stroke={IK} strokeWidth={1.7} opacity={0.55} /></pattern><pattern id="h2" width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 3.5H7" stroke={IK} strokeWidth={1.6} opacity={0.6} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#b)" />{arr(26, (i) => <path key={i} d={`M${60 + (i * 37) % 90} ${60 + i * 17}H${1860 - (i * 53) % 120}`} stroke={IK} strokeWidth={1.3} opacity={0.14} />)}
    <g transform={`translate(${-mod(t) * P} 0)`}>{[0, 1].map((q) => <g key={q} transform={`translate(${q * P} 0)`} stroke={IK} strokeWidth={4}>{rnd(4, 6, (r, i) => { const x = 180 + i * 400 + r() * 60; return <g key={i}><path d={`M${x - 14} 720L${x - 6} 500h12L${x + 14} 720Z`} fill="#c9ad72" /><path d={blob(i + 3, x, 430, 150, 130, 12, 0.2)} fill="#c3cf98" /><path d={blob(i + 3, x, 430, 150, 130, 12, 0.2)} fill="url(#h)" /></g>; })}<path d="M0 700C400 660 800 720 1200 690S2000 680 2400 700V820H0Z" fill="#d3d3a2" /></g>)}</g>
    <path d="M-20 790H1940V880H-20Z" fill="#b9cdb4" stroke={IK} strokeWidth={4} />{rnd(6, 34, (r, i) => <path key={i} d={`M${mod(r() - t * 2) * 2200 - 140} ${806 + (i / 34) * 64}h${40 + r() * 120}`} stroke={IK} strokeWidth={2.4} opacity={0.6} strokeLinecap="round" />)}
    <g transform={`translate(${-mod(t * 2) * P} 0)`}>{[0, 1].map((q) => rnd(9, 14, (r, i) => { const x = q * P + i * 171 + r() * 60; return <g key={q + '-' + i} stroke={IK} strokeWidth={3.5}>{arr(3, (j) => <path key={j} d={`M${x + j * 20} 884q${-6 + j * 6} -80 ${-14 + j * 14} -${140 + j * 30}`} fill="none" />)}<rect x={x - 21} y={718} width={15} height={58} rx={7} fill="#8a5a34" /><rect x={x + 42} y={640} width={15} height={62} rx={7} fill="#8a5a34" /></g>; }))}</g>
    <path d="M-20 872C500 862 1400 882 1940 868V1100H-20Z" fill="#e0cd98" stroke={IK} strokeWidth={4} /><path d="M-20 930H1940" stroke={IK} strokeWidth={3} opacity={0.5} />{arr(46, (i) => <path key={i} d={`M${mod(i * 60 - t * P * 2, 2760) - 300} ${948 + (i * 37) % 110}q20 -8 44 0`} stroke={IK} strokeWidth={3} fill="none" opacity={0.55} />)}
    <g transform="translate(900 936) scale(0.76) translate(-900 -936)">
    <ellipse cx={GX - 20} cy={936} rx={380} ry={16} fill="url(#h2)" /><ellipse cx={GX - 20} cy={936} rx={380} ry={16} fill={IK} opacity={0.3} />
    <Limb h={[hip[0] + 24, hip[1] + 30]} p={ped(Math.PI)} a={188} b={224} w={34} c={GD} s={-1} w2={26} /><path d={`M${ped(Math.PI)[0] - 24} ${ped(Math.PI)[1] - 4}q50 -30 92 6q-50 16 -92 -6z`} fill={GD} stroke={IK} strokeWidth={3} />
    <Penny x={GX} y={GY} s={s} a={A} c={{f: IK, tire: IK, rim: '#8a6a34', sp: '#6b5a34', seat: '#8a4a2a', bar: IK, metal: '#8a6a34'}} />
    {/* badan katak */}
    <g stroke={IK} strokeWidth={5} strokeLinejoin="round">
      <path d={C([[hip[0] - 46, hip[1] + 26], [hip[0] - 62, hip[1] - 60], [hip[0] - 24, hip[1] - 168], [hip[0] + 54, hip[1] - 186], [hip[0] + 84, hip[1] - 110], [hip[0] + 66, hip[1] + 4], [hip[0] + 30, hip[1] + 46]], true)} fill="#8f3b2c" /><path d={C([[hip[0] - 46, hip[1] + 26], [hip[0] - 62, hip[1] - 60], [hip[0] - 24, hip[1] - 168], [hip[0] - 4, hip[1] - 60], [hip[0] - 10, hip[1] + 36]], true)} fill="url(#h)" stroke="none" /><path d={C([[hip[0] + 46, hip[1] - 178], [hip[0] + 84, hip[1] - 110], [hip[0] + 64, hip[1] + 6], [hip[0] + 36, hip[1] + 20], [hip[0] + 30, hip[1] - 90]], true)} fill="#f3e9cd" /><path d={`M${hip[0] - 40} ${hip[1] + 20}q-50 ${30 + 10 * wave(t, 6)} -84 ${6 + 16 * wave(t, 6, 0.2)}q30 -30 70 -50z`} fill="#8f3b2c" />
      <g transform={`translate(${hip[0] + 52} ${hip[1] - 222}) rotate(${4 * wave(t, 3)})`}><path d={C([[-96, 6], [-70, -62], [0, -84], [80, -60], [118, -6], [92, 40], [0, 58], [-80, 44]], true)} fill={GN} /><path d="M-60 40Q20 66 106 20L92 42Q10 74 -76 46Z" fill="#dfe3ae" /><path d="M-30 20Q50 40 112 2" fill="none" strokeWidth={6} strokeLinecap="round" />{[[-34, -78], [56, -74]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={32} fill={GN} /><circle cx={x + 5} cy={y - 2} r={20} fill="#f8efd6" /><circle cx={x + 11} cy={y} r={Math.abs(mod(t * 2) - 0.5) < 0.025 ? 2 : 9} fill={IK} /></g>)}<path d="M-76 -30Q-60 -50 -30 -40" stroke="none" fill="url(#h)" />
        <g transform={`translate(8 ${-104 - hat}) rotate(${hat * 0.5})`}><path d="M-86 0Q0 18 86 0L80 -16Q0 2 -80 -16Z" fill={IK} /><path d="M-52 -12L-58 -126Q0 -142 58 -126L52 -12Q0 2 -52 -12Z" fill="#3d3826" /><path d="M-53 -30Q0 -16 53 -30L54 -54Q0 -40 -54 -54Z" fill="#8f3b2c" /><path d="M-44 -116L-40 -62" stroke="#a89a6a" strokeWidth={7} /></g></g></g>
    <Limb h={[hip[0] + 34, hip[1] - 120]} p={[ox + 60, oy - 322]} a={84} b={92} w={25} c={GN} s={-1} />
    <Limb h={[hip[0] + 24, hip[1] + 30]} p={ped(0)} a={188} b={224} w={38} c={GN} s={-1} w2={29} /><path d={`M${ped(0)[0] - 24} ${ped(0)[1] - 4}q54 -34 100 6q-54 18 -100 -6z`} fill={GN} stroke={IK} strokeWidth={4} />
    </g>
    <path d="M28 28H1892V1052H28Z" fill="none" stroke={IK} strokeWidth={6} /><path d="M46 46H1874V1034H46Z" fill="none" stroke={IK} strokeWidth={2} />
  </S>;
};
