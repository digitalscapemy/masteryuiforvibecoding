import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kamera obscura Ibn al-Haytham: keratan bilik gelap, pemandangan luar terbalik pada skrin, sinar menyilang di lubang. */
const HX = 860, HY = 520; // lubang
const rn = mulberry32(11);
const DUST = Array.from({length: 44}, () => ({u: rn(), v: rn() * 2 - 1, k: 1 + Math.floor(rn() * 2), s: 1.5 + rn() * 3}));

const Outdoor: React.FC<{t: number}> = ({t}) => ( // koordinat: tengah (0,0), tinggi ±330, lebar ±300
  <g>
    <rect x={-330} y={-360} width={660} height={720} fill="url(#sky)" /><circle cx={-150} cy={-200} r={90} fill="#fff3b8" opacity={0.4} /><circle cx={-150} cy={-200} r={48} fill="#ffe36b" />
    {[0, 1].map((i) => { const u = (t + i * 0.5) % 1; return <path key={i} transform={`translate(${-430 + u * 860} ${-250 + i * 90}) scale(${0.9 - i * 0.2})`} d="M-92 14C-98 -6 -68 -16 -50 -8C-38 -36 14 -36 24 -10C44 -24 80 -14 78 6C94 6 98 22 86 24H-84Z" fill="#fff" opacity={0.95 * Math.min(1, u * 12, (1 - u) * 12)} />; })}
    <path d="M-330 170C-200 110 -60 150 60 130C180 110 260 150 330 120V360H-330Z" fill="#8cc07a" /><path d="M-330 230C-160 190 60 240 330 200V360H-330Z" fill="#5f9f5c" />
    <g><path d="M52 210V-120H112V210Z" fill="#fff0d4" /><path d="M88 210V-120H112V210Z" fill="#d9b98c" /><path d="M40 -120H124V-138H40ZM46 -20H118V-34H46Z" fill="#c4553a" /><path d="M56 -138V-190H108V-138Z" fill="#fff0d4" /><path d="M48 -190C48 -232 76 -240 82 -276C88 -240 116 -232 116 -190Z" fill="#2f8f8a" /><path d="M82 -276V-292" stroke="#d9a441" strokeWidth={5} /><circle cx={82} cy={-298} r={7} fill="#d9a441" />{[-90, 20, 100].map((y) => <path key={y} d={`M74 ${y + 34}V${y + 10}a8 10 0 0 1 16 0V${y + 34}Z`} fill="#5a3a2a" />)}<path d="M112 210V60H230V210Z" fill="#f2c896" /><path d="M118 60C118 10 160 6 171 -26C182 6 224 10 224 60Z" fill="#e8a24a" /></g>
    <g transform={`translate(-90 220)`}><path d="M-10 6C-4 -90 -14 -170 10 -240H26C8 -170 16 -90 12 6Z" fill="#8a5a32" />{[-175, -145, -112, -78, -45, -12, 12].map((a, j) => <path key={j} transform={`translate(18 -240) rotate(${a + wave(t, 2, j * 0.1) * 6})`} d="M0 0C36 -30 90 -24 124 18C86 0 42 4 0 10Z" fill={j % 2 ? '#2f7a45' : '#4d9a55'} />)}<circle cx={10} cy={-232} r={11} fill="#b8622a" /><circle cx={28} cy={-228} r={11} fill="#9c4f20" /></g>
  </g>
);

export const M285CameraObscura: React.FC = () => {
  const t = useT();
  const sx = 0.66; // skala imej
  const OX = 420, SXR = 1620; // pusat luar, skrin
  const rays: [number, number, string][] = [[-262, -240, '#ffe08a'], [-262, 82 - 82, '#ffb27a'], [230, 0, '#9fe0b0']];
  return (
    <AbsoluteFill style={{background: '#e9d6b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58b4e0" /><stop offset="1" stopColor="#d4f0ea" /></linearGradient>
          <linearGradient id="rm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c1512" /><stop offset="1" stopColor="#3a2a20" /></linearGradient>
          <linearGradient id="cone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff2c8" stopOpacity="0.6" /><stop offset="1" stopColor="#fff2c8" stopOpacity="0.08" /></linearGradient>
          <pattern id="bk" width="60" height="30" patternUnits="userSpaceOnUse"><rect width="60" height="30" fill="#c98f58" /><path d="M0 1H60M0 16H60M15 1V16M45 16V31" stroke="#8a5a30" strokeWidth="2.4" /></pattern>
          <clipPath id="oc"><rect x={OX - 320} y={HY - 350} width={640} height={700} rx={24} /></clipPath><clipPath id="ic"><rect x={-300} y={-345} width={600} height={690} /></clipPath>
          <radialGradient id="vg"><stop offset="0.5" stopColor="#1c1512" stopOpacity="0" /><stop offset="1" stopColor="#1c1512" stopOpacity="0.75" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#f0e2c4" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${i * 80} 0V1080M0 ${i * 80}H1920`} stroke="#b89a68" strokeWidth={1} opacity={0.2} />)}
        {/* luar */}
        <g clipPath="url(#oc)"><g transform={`translate(${OX} ${HY})`}><Outdoor t={t} /></g></g><rect x={OX - 320} y={HY - 350} width={640} height={700} rx={24} fill="none" stroke="#6b4426" strokeWidth={6} />
        {/* bilik gelap: dinding tebal dipotong */}
        <path d="M824 110H1810V930H824Z" fill="url(#bk)" stroke="#5a3418" strokeWidth={6} /><path d="M896 176H1744V866H896Z" fill="url(#rm)" stroke="#5a3418" strokeWidth={5} />
        <path d={`M824 ${HY - 34}L896 ${HY - 7}V${HY + 7}L824 ${HY + 34}Z`} fill="#fff6dc" stroke="#5a3418" strokeWidth={4} /><path d="M804 84H1830V116H804Z" fill="#2f7f84" stroke="#184a4e" strokeWidth={5} />{Array.from({length: 25}, (_, i) => <path key={i} d={`M${824 + i * 40.500} 100l12 -10l12 10l-12 10Z`} fill="#f0c76a" />)}
        {/* corak lantai dan lampu padam */}
        <path d="M896 838H1744V866H896Z" fill="#6b4426" />{Array.from({length: 21}, (_, i) => <path key={i} d={`M${902 + i * 40.200} 852l16 -10l16 10l-16 10Z`} fill="#c98f58" opacity={0.7} />)}
        <g transform={`translate(1130 176) rotate(${wave(t, 1) * 3})`}><path d="M0 0V96" stroke="#7a5a3a" strokeWidth={4} /><path d="M-20 96H20L30 118L18 172H-18L-30 118Z" fill="#4a3626" stroke="#8a6a44" strokeWidth={3} /></g>
        {/* kon cahaya + sinar */}
        <path d={`M896 ${HY}L${SXR - 80} ${HY - 345 * sx}V${HY + 345 * sx}Z`} fill="url(#cone)" opacity={0.42 + 0.05 * wave(t, 2)} />
        {rays.map(([y, , c], i) => { const oy = i === 0 ? HY - 276 : i === 1 ? HY + 180 : HY - 40, ox = i === 0 ? OX + 82 : i === 1 ? OX + 171 : OX - 80, k = (HY - oy) / (HX - ox), ey = HY + (SXR - 6 - HX) * k; void y; const e2 = Math.max(HY - 228, Math.min(HY + 228, ey)); return <g key={i}><path d={`M${ox} ${oy}L${HX} ${HY}L${SXR - 6} ${i === 0 ? HY + 276 * sx : i === 1 ? HY - 180 * sx : HY + 40 * sx}`} fill="none" stroke={c} strokeWidth={5} strokeDasharray="22 14" strokeDashoffset={-t * 36 * 8} /><circle cx={ox} cy={oy} r={9} fill={c} stroke="#5a3418" strokeWidth={3} /><circle cx={SXR - 6} cy={i === 0 ? HY + 276 * sx : i === 1 ? HY - 180 * sx : HY + 40 * sx} r={9} fill={c} opacity={e2 ? 1 : 1} /></g>; })}
        {DUST.map((d, i) => { const u = (d.u + t * d.k) % 1, x = 910 + u * 690, h = ((x - HX) / (SXR - HX)) * 220; return <circle key={i} cx={x} cy={HY + d.v * h} r={d.s} fill="#fff6d8" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
        {/* skrin berbingkai dengan imej terbalik */}
        <g transform={`translate(${SXR} ${HY}) skewY(-7)`}><rect x={-102} y={-262} width={204} height={524} fill="#5a3418" stroke="#2a160a" strokeWidth={4} /><g transform={`scale(${0.293} ${sx}) rotate(180)`} clipPath="url(#ic)"><Outdoor t={t} /></g><rect x={-88} y={-228} width={176} height={456} fill="url(#vg)" /><rect x={-88} y={-228} width={176} height={456} fill="#ffd9a0" opacity={0.12} /></g>
        <path d={`M${SXR - 50} ${HY + 262}L${SXR - 84} 838M${SXR + 50} ${HY + 250}L${SXR + 84} 838`} stroke="#5a3418" strokeWidth={13} />
        <circle cx={HX + 2} cy={HY} r={13 + 3 * wave(t, 2)} fill="#fffbe6" opacity={0.9} />
        {/* tanah */}
        <path d="M0 930H1920V1080H0Z" fill="#d9bd88" /><path d="M0 930H1920" stroke="#6b4426" strokeWidth={6} />{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84 - 20} 1000l34 -20l34 20l-34 20Z`} fill="#b8864e" opacity={0.35} />)}
      </svg>
    </AbsoluteFill>
  );
};
