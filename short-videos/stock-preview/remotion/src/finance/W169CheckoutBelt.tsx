import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Vektor rata: barang dapur atas tali kaunter; pengimbas merah berkelip setiap barang lalu, lajur harga meninggi. */
const N = 7, SP = 330, PER = N * SP, IN = '#29324a', SX = 1180, GY = 800;
const It: React.FC<{k: number}> = ({k}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {k === 0 ? <><path d="M-62 0V-190L-34 -244H34L62 -190V0Z" fill="#fff" /><path d="M20 0V-190L34 -244L62 -190V0Z" fill="#d4dbe8" /><path d="M-62 -140H62V-54H-62Z" fill="#4f8df0" /><path d="M-38 -262H38V-242H-38Z" fill="#4f8df0" /><path d="M0 -128C14 -110 20 -100 20 -90A20 20 0 0 1 -20 -90C-20 -100 -14 -110 0 -128Z" fill="#fff" /></>
      : k === 1 ? <><path d="M-116 0C-140 -60 -128 -118 -70 -122H70C128 -118 140 -60 116 0Z" fill="#e6a257" /><path d="M-104 -78C-94 -104 -76 -110 -56 -110H60" stroke="#f9cb8c" strokeWidth={13} fill="none" /><path d="M-60 -116l22 46M-8 -118l22 46M44 -118l22 46" stroke="#a96a28" strokeWidth={10} /></>
      : k === 2 ? <>{[[-66, 0], [66, 0], [0, 0], [-33, -76], [35, -76]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y - 44} r={44} fill={i % 2 ? '#e8453f' : '#f25c4d'} /><path d={`M${x - 22} ${y - 58}q6 -16 22 -18`} stroke="#ffb3a6" strokeWidth={8} fill="none" /><path d={`M${x} ${y - 84}q2 -14 12 -18`} stroke="#3f7a46" strokeWidth={7} fill="none" /></g>)}</>
      : k === 3 ? <><rect x={-72} y={-210} width={144} height={210} rx={8} fill="#ffc445" /><rect x={36} y={-210} width={36} height={210} fill="#e5a322" /><circle cx={-16} cy={-120} r={42} fill="#fff" /><path d="M-40 -112a26 26 0 0 0 50 0Z" fill="#e8453f" /><rect x={-56} y={-196} width={80} height={16} rx={8} fill="#e8453f" /><rect x={-56} y={-46} width={78} height={12} rx={6} fill="#a86f0c" /></>
      : k === 4 ? <><path d="M-52 0V-120C-52 -150 -24 -156 -24 -190V-226H24V-190C24 -156 52 -150 52 -120V0Z" fill="#8bc34a" /><path d="M24 0V-120C24 -150 6 -156 6 -226H24V-190C24 -156 52 -150 52 -120V0Z" fill="#6ba232" /><rect x={-30} y={-250} width={60} height={28} rx={6} fill="#4a7a1e" /><rect x={-52} y={-108} width={104} height={62} fill="#fff" /><path d="M0 -100C10 -88 14 -80 14 -72A14 14 0 0 1 -14 -72C-14 -80 -10 -88 0 -100Z" fill="#f0b429" /></>
      : k === 5 ? <><path d="M-128 0H128L112 -66H-112Z" fill="#9aa5b8" />{[-84, -28, 28, 84].map((x, i) => <path key={x} d={`M${x - 30} -52C${x - 30} -104 ${x - 12} -130 ${x} -130S${x + 30} -104 ${x + 30} -52Z`} fill={i % 2 ? '#fff3e2' : '#eec59b'} />)}<path d="M-128 0H128L118 -44H-118Z" fill="#7b879d" /></>
      : <><path d="M-70 0V-120H70V0Z" fill="#c9d1de" /><path d="M-70 -104H70V-20H-70Z" fill="#e8453f" /><path d="M36 -104H70V-20H36Z" fill="#c03530" /><ellipse cy={-120} rx={70} ry={15} fill="#e8edf5" /><ellipse cy={-120} rx={52} ry={10} fill="#aab4c6" /><circle cx={-14} cy={-62} r={27} fill="#fff" /><path d="M-26 -62h24" stroke="#5fa352" strokeWidth={10} /></>}
  </g>
);

export const W169CheckoutBelt: React.FC = () => {
  const t = useT(), off = t * PER;
  const xs = Array.from({length: N}, (_, i) => ({k: i, x: ((i * SP + off) % PER) - 210}));
  const hit = xs.reduce((m, q) => Math.max(m, Math.max(0, 1 - Math.abs(q.x - SX) / 62)), 0), n = Math.floor((off + PER - SX - 210 + 90 + PER) / SP), cnt = ((n % N) + N) % N;
  return (
    <AbsoluteFill style={{background: '#e4e8ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f1f4f8" /><stop offset="1" stopColor="#cfd6e2" /></linearGradient><linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff2e3a" stopOpacity=".75" /><stop offset="1" stopColor="#ff2e3a" stopOpacity=".12" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={430} cy={330} r={250} fill="#fff" opacity={0.5} />{[0, 1, 2].map((i) => <rect key={i} x={0} y={470 + i * 26} width={W} height={5} fill="#b9c3d3" opacity={0.4} />)}
        <rect y={940} width={W} height={140} fill="#aab4c6" />
        {/* menara pengimbas */}
        <rect x={SX - 72} y={330} width={144} height={490} rx={24} fill={IN} /><rect x={SX - 56} y={346} width={40} height={440} rx={20} fill="#3e4a68" /><rect x={SX - 190} y={230} width={380} height={150} rx={30} fill={IN} /><rect x={SX - 170} y={250} width={340} height={110} rx={18} fill="#101828" />
        {Array.from({length: 7}, (_, i) => { const on = i <= cnt, h = 22 + i * 9; return <rect key={i} x={SX - 150 + i * 44} y={344 - h} width={30} height={h} rx={5} fill={on ? (i > 4 ? '#ff4a50' : i > 2 ? '#ffc445' : '#58d68d') : '#2b3650'} />; })}
        <g transform={`translate(${SX} 196)`}><rect x={-10} y={-10} width={20} height={48} fill={IN} /><circle cy={-26} r={30} fill={hit > 0.1 ? '#ff4a50' : '#8d2f3c'} />{hit > 0.1 && Array.from({length: 7}, (_, i) => <path key={i} d="M0 -72V-98" stroke="#ff4a50" strokeWidth={9} strokeLinecap="round" transform={`translate(0 -26) rotate(${-90 + i * 30}) translate(0 26)`} opacity={hit} />)}</g>
        {/* tali */}
        <rect x={-20} y={GY} width={1960} height={150} fill="#3e4a68" /><rect x={-20} y={GY} width={1960} height={26} fill="#1b2438" />{Array.from({length: 34}, (_, i) => <rect key={i} x={((i * 60 + off) % 2040) - 60} y={GY + 3} width={34} height={7} rx={3} fill="#4d5b7c" />)}<rect x={-20} y={GY + 26} width={1960} height={9} fill="#e8453f" /><rect x={-20} y={GY + 44} width={1960} height={92} fill="#5a6886" />{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${60 + i * 225} ${GY + 90})`}><circle r={29} fill="#2b3650" /><circle r={20} fill="#8d9ab4" /><path d="M-13 0H13" stroke="#2b3650" strokeWidth={6} transform={`rotate(${t * 360 * 7})`} /></g>)}
        {xs.map((q) => { const s = Math.max(0, 1 - Math.abs(q.x - SX) / 70); return <g key={q.k} transform={`translate(${q.x} ${GY + 2}) scale(${1.12 + s * 0.05} ${1.12 - s * 0.05 + 0.006 * wave(t, 12, q.k / 7)})`}><ellipse rx={104} ry={9} fill="#0e1526" opacity={0.4} /><It k={q.k} /></g>; })}
        {/* sinar imbasan */}
        <path d={`M${SX - 56} 380H${SX + 56}L${SX + 104} ${GY}H${SX - 104}Z`} fill="url(#bm)" opacity={0.22 + 0.78 * hit} /><path d={`M${SX - 96} ${GY - 20 - 360 * (0.5 + 0.5 * wave(t, 14))}H${SX + 96}`} stroke="#ff2e3a" strokeWidth={8} strokeLinecap="round" opacity={0.35 + 0.65 * hit} /><rect x={SX - 74} y={372} width={148} height={14} rx={7} fill="#ff5a60" />
        <circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
