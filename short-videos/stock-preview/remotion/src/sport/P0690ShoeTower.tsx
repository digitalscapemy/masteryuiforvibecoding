import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, mix, seq, Sv} from './P0601StartCorral';

const K = '#2b2340', CL = [['#ff7f9f', '#ffd6e0'], ['#5fc6ff', '#dff4ff'], ['#ffc94d', '#fff2cf'], ['#7ddb8f', '#e2f9e6'], ['#b692ff', '#efe5ff'], ['#ff9a5c', '#ffe7d6'], ['#5fd6cf', '#dcfaf7']];
/** Menara kasut bertimbun goyah, hampir tumbang; kartun garis tebal. */
export const P0690ShoeTower: React.FC = () => {
  const t = useT(), lean = (i: number) => 1.55 * i * Math.sin(TAU * (2 * t - i * 0.02)) + 0.7 * i * Math.sin(TAU * (3 * t - i * 0.05));
  let x = 1180, y = 930, a = 0;
  const pos = seq(7, (i) => { const q = {x, y, a: lean(i) * 0.55, i, d: i % 2 ? -1 : 1}; a = ((lean(i) * 2.2 + 0) * Math.PI) / 180; x += Math.sin(a) * 110 + (i % 2 ? 12 : -12); y -= Math.cos(a) * 110; return q; }), top = {x, y};
  const Sh = ({i, d}: {i: number; d: number}) => { const [c, l] = CL[i]; return <g transform={`scale(${d} 1)`} stroke={K} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round"><path d="M-156 -32C-172 -24 -170 0 -150 2H152C174 0 176 -22 160 -32Z" fill="#fff" /><path d="M-150 -12H156" strokeWidth={5} stroke={l} /><path d="M-154 -32C-170 -66 -166 -104 -148 -126C-136 -138 -122 -132 -114 -122C-94 -102 -62 -104 -44 -124C-34 -134 -20 -130 -12 -120C18 -84 62 -76 112 -68C156 -60 176 -46 160 -30Z" fill={c} /><path d="M-154 -32C-164 -54 -166 -80 -158 -102C-124 -98 -104 -64 -102 -31Z" fill={mix(c, K, 0.28)} strokeWidth={5} /><path d="M104 -69C84 -58 80 -44 84 -31H160C174 -44 156 -60 104 -69Z" fill={l} strokeWidth={5} />{seq(3, (k) => <path key={k} d={`M${4 + k * 24} ${-104 + k * 9}l-20 22`} stroke="#fff" strokeWidth={9} />)}{i % 3 === 0 ? <circle cx={-52} cy={-58} r={15} fill="#fff" strokeWidth={5} /> : i % 3 === 1 ? <path d="M-74 -46l18 -26l18 26Z" fill="#fff" strokeWidth={5} /> : <rect x={-70} y={-72} width={30} height={28} rx={6} fill="#fff" strokeWidth={5} />}</g>; };
  return (
    <Sv bg="#ffeec2">
      <circle cx={1180} cy={560} r={470} fill="#ffdf94" /><circle cx={1180} cy={560} r={330} fill="#ffe8ae" />
      {seq(9, (i) => { const u = fr(t + i / 9), X = 180 + ((i * 397) % 1700), s = 14 + (i % 3) * 7; return <g key={i} transform={`translate(${X} ${1000 - u * 980}) rotate(${u * 360})`} opacity={Math.sin(Math.PI * u) * 0.8}><path d={`M${-s} 0H${s}M0 ${-s}V${s}`} stroke={CL[i % 7][0]} strokeWidth={9} strokeLinecap="round" /></g>; })}
      <path d="M0 942H1920V1080H0Z" fill="#8fd8c2" /><path d="M0 942H1920" stroke={K} strokeWidth={9} />{seq(16, (i) => <path key={i} d={`M${i * 130} 990h60`} stroke="#5fb8a0" strokeWidth={9} strokeLinecap="round" />)}
      <ellipse cx={1180} cy={958} rx={230} ry={15} fill={K} opacity={0.25} />
      {pos.map((q) => <g key={q.i} transform={`translate(${q.x} ${q.y}) rotate(${q.a * (1 + q.i * 0.15) + (q.i % 2 ? 2 : -2)})`}><Sh i={q.i} d={q.d} /></g>)}
      {/* burung kecil di puncak, mengimbang */}
      <g transform={`translate(${top.x - 30} ${top.y + 2}) rotate(${-lean(7) * 0.9})`} stroke={K} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round"><path d="M-10 0v-18M12 0v-18" stroke="#f0892c" /><path d="M-48 -42C-50 -84 -8 -98 22 -84C48 -72 50 -30 22 -18C-6 -8 -44 -14 -48 -42Z" fill="#5fc6ff" /><path d={`M-26 -52Q${-60} ${-66 - 44 * Math.abs(wave(t, 8))} -84 ${-40 - 60 * Math.abs(wave(t, 8))}Q-60 -22 -18 -32Z`} fill="#3a9fe0" /><path d="M40 -66L68 -56L42 -48Z" fill="#ffc94d" /><circle cx={22} cy={-64} r={5} fill={K} /><path d="M-46 -40L-78 -30" /></g>
      {[-1, 1].map((d) => seq(2, (i) => <path key={`${d}${i}`} d={`M${1180 + d * (250 + i * 40)} ${300 - i * 10}q${d * 26} ${70} 0 ${140 + i * 20}`} stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.max(0, d * wave(t, 2, -0.08)) * (0.9 - i * 0.3)} />))}
      <rect x={10} y={10} width={W - 20} height={H - 20} fill="none" stroke={K} strokeWidth={12} rx={20} />
    </Sv>
  );
};
