import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, G, lerp, mod, P2, rnd, S, sm} from './kit1720';

/** Stop-motion kertas: basikal dibuka, roda dan rangka masuk ke kotak perjalanan, penutup tertutup. */
const IK = '#1d3350', OR = '#f58634', BL = '#2f74b5';
export const P0895TravelCase: React.FC = () => {
  const t = mod(Math.floor(useT() * 120 + 1e-6) / 120 + 0.12), b = (d: number) => sm(0.08 + d, 0.2 + d, t) * (1 - sm(0.66 + (0.2 - d) * 0.6, 0.78 + (0.2 - d) * 0.6, t)), w1 = b(0), w2 = b(0.07), fr = b(0.16), lid = sm(0.42, 0.52, t) * (1 - sm(0.58, 0.66, t)), hop = Math.abs(Math.sin(t * 6.2832 * 6)) * (t > 0.52 && t < 0.58 ? 14 : 0), cx = 1360, cy = 690;
  const arc = (k: number, h: number) => -h * Math.sin(Math.PI * k), wheel = (x0: number, k: number, dx: number, c: string) => <g transform={`translate(${lerp(x0, cx + dx, k)} ${lerp(720, cy - 20, k) + arc(k, 330)}) rotate(${360 * k}) scale(${lerp(1, 0.94, k)})`}><circle r={150} fill="#000" opacity={0.15} cx={10} cy={12} /><circle r={150} fill={IK} /><circle r={126} fill="#fff7e8" /><circle r={112} fill={c} /><circle r={98} fill="#fff7e8" />{arr(12, (i) => <rect key={i} x={-4} y={-102} width={8} height={88} fill={IK} transform={`rotate(${i * 30})`} />)}<circle r={22} fill={IK} /><circle r={9} fill={OR} /></g>;
  return <S bg="#8cc8ea">
    <defs><G id="b" s={[[0, '#a7daf3'], [1, '#6fb2dc']]} /></defs><rect width={1920} height={1080} fill="url(#b)" />
    {/* tingkap lapangan terbang + kapal terbang */}
    <path d="M0 110H1920V560H0Z" fill="#d5eefa" />{[[300, 210], [1500, 260]].map(([x, y], i) => <path key={i} d={C(arr(10, (k) => [x + 50 * wave(t, 1, i * 0.4) + Math.cos(k * 0.628) * (150 + 30 * Math.sin(k * 3)), y + Math.sin(k * 0.628) * 44] as P2), true)} fill="#fff" />)}
    <g transform={`translate(${mod(t + 0.3) * 2700 - 400} ${330 - 60 * Math.sin(mod(t + 0.3) * 3.14)}) rotate(-4)`}><path d="M-170 6Q-150 -30 -90 -32H110Q176 -28 190 0Q176 26 110 28H-110Q-160 26 -170 6Z" fill="#fff" /><path d="M-160 -14L-196 -86H-150L-104 -26Z" fill={OR} /><path d="M-20 6L-90 96H-44L60 8Z" fill={BL} />{arr(7, (i) => <circle key={i} cx={-70 + i * 26} cy={-8} r={7} fill={BL} />)}</g>
    {arr(5, (i) => <rect key={i} x={i * 470 - 12} y={90} width={26} height={490} fill="#f6f0e2" />)}<rect y={90} width={1920} height={24} fill="#f6f0e2" /><rect y={556} width={1920} height={30} fill="#f6f0e2" />
    <path d="M0 860H1920V1080H0Z" fill="#f3c98c" />{arr(13, (i) => <path key={i} d={`M${i * 160} 860L${(i * 160 - 960) * 1.3 + 960} 1080`} stroke="#dba968" strokeWidth={6} />)}
    {/* kotak: penutup belakang */}
    <g transform={`translate(0 ${-hop})`}>
      <path d={`M${cx - 330} ${cy - 130}L${cx - 330} ${cy - 130 - 400 * (1 - lid)}H${cx + 330}L${cx + 330} ${cy - 130}Z`} fill={lid > 0.5 ? BL : '#3d4d66'} stroke={IK} strokeWidth={7} strokeLinejoin="round" />{lid < 0.5 && <path d={`M${cx - 290} ${cy - 150}V${cy - 130 - 360 * (1 - lid)}H${cx + 290}V${cy - 150}`} fill="none" stroke="#5d7296" strokeWidth={5} strokeDasharray="18 12" />}
      <ellipse cx={cx} cy={882} rx={370} ry={16} fill="#8a5a2c" opacity={0.45} /><path d={`M${cx - 330} ${cy - 130}H${cx + 330}V${cy - 40}H${cx - 330}Z`} fill="#2b3a52" />
      {wheel(345, w1, -110, OR)}{wheel(775, w2, 110, OR)}
      <g transform={`translate(${lerp(560, cx, fr)} ${lerp(870, cy + 130, fr) + arc(fr, 380)}) rotate(${-8 * Math.sin(Math.PI * fr)})`}><Bike x={0} y={0} s={lerp(1.48, 1.2, fr)} noWheel k={30} c={{f: OR, seat: IK, bar: IK, metal: '#6b7d96'}} /></g>
      <path d={`M${cx - 340} ${cy - 60}H${cx + 340}V855Q${cx + 340} 875 ${cx + 320} 875H${cx - 320}Q${cx - 340} 875 ${cx - 340} 855Z`} fill={BL} stroke={IK} strokeWidth={7} /><path d={`M${cx - 340} ${cy - 60}H${cx + 340}V${cy - 20}H${cx - 340}Z`} fill="#5599d6" />{[-220, 220].map((d) => <g key={d}><rect x={cx + d - 26} y={cy - 84} width={52} height={74} rx={8} fill="#ffd35c" stroke={IK} strokeWidth={6} /><rect x={cx + d - 30} y={cy + 20} width={60} height={160} fill="#225c94" /></g>)}<path d={`M${cx - 70} ${cy + 70}q0 -44 44 -44h52q44 0 44 44`} stroke={IK} strokeWidth={15} fill="none" strokeLinecap="round" />
      <circle cx={cx} cy={cy + 128} r={34} fill="#fff7e8" /><path d={`M${cx - 20} ${cy + 130}h30m-12 -14l14 14l-14 14`} stroke={OR} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {lid > 0.5 && <path d={`M${cx - 340} ${cy - 132 + 70 * (lid - 0.5) * 2 - 70}H${cx + 340}V${cy - 56}H${cx - 340}Z`} fill="#3d88cc" stroke={IK} strokeWidth={7} strokeLinejoin="round" />}{[-250, 250].map((d) => <circle key={d} cx={cx + d} cy={882} r={21} fill={IK} />)}
    </g>
    {rnd(3, 220, (r, i) => <path key={i} d={`M${r() * 1920} ${r() * 1080}l${4 + r() * 9} ${-3 + r() * 6}`} stroke={i % 2 ? '#fff' : IK} strokeWidth={1.5} opacity={0.15} />)}
  </S>;
};
