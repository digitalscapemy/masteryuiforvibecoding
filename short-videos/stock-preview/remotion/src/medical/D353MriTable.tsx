import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Render pastel: mesin MRI hadapan-serong, meja meluncur ke dalam terowong, cincin cahaya berpusing. */
export const D353MriTable: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(TAU * t), e = u * u * (3 - 2 * u), CX = 1180, CY = 470, s0 = 1 - e * 0.36;
  // meja: unjuran satu titik ke arah (CX, CY-10); z=1 depan, 0.4 dalam
  const p = (x: number, y: number, z: number) => [CX - 330 * (z - 0.62) + x * z, CY + 30 + y * z];
  const zf = 1.42 * s0 + 0.08, zb = 0.52 * s0 + 0.06, P = (a: number[][]) => 'M' + a.map((q) => { const v = p(q[0], q[1], q[2]); return `${v[0].toFixed(1)} ${v[1].toFixed(1)}`; }).join('L') + 'Z';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3fbfd" /><stop offset="1" stopColor="#bfe3ea" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9d8e0" /><stop offset="1" stopColor="#dff2f5" /></linearGradient>
        <radialGradient id="bd" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#eef5f8" /><stop offset="1" stopColor="#b5cdd8" /></radialGradient><radialGradient id="tn"><stop offset="0" stopColor="#f2ffff" /><stop offset="0.35" stopColor="#b8eef2" /><stop offset="0.75" stopColor="#5fa9b8" /><stop offset="1" stopColor="#2c6477" /></radialGradient>
        <linearGradient id="sd"><stop offset="0" stopColor="#9fbccb" /><stop offset="1" stopColor="#dbe8ee" /></linearGradient><linearGradient id="bed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd3dc" /><stop offset="1" stopColor="#c9f1f3" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#2f6b7c" stopOpacity="0.5" /><stop offset="1" stopColor="#2f6b7c" stopOpacity="0" /></radialGradient><radialGradient id="gw"><stop offset="0.5" stopColor="#6ff0ec" stopOpacity="0.55" /><stop offset="1" stopColor="#6ff0ec" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#wl)" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${i * 300 - 60} 0V820`} stroke="#fff" strokeWidth={5} opacity={0.8} />)}
      {/* tingkap bilik kawalan */}
      <rect x={90} y={210} width={470} height={270} rx={26} fill="#dff2f5" /><rect x={106} y={226} width={438} height={238} rx={16} fill="#8fc9d4" /><path d="M106 400L330 226H430L190 464H122Z" fill="#fff" opacity={0.3} />
      {[0, 1].map((k) => <g key={k} transform={`translate(${170 + k * 190} 330)`}><rect width={150} height={98} rx={10} fill="#22495a" />{k ? <path d={Array.from({length: 27}, (_, i) => `${i ? 'L' : 'M'}${12 + i * 4.8} ${(50 + 24 * Math.sin(i * 0.7 - TAU * t * 3) * Math.sin(i * 0.23)).toFixed(1)}`).join('')} stroke="#7ff0dc" strokeWidth={5} fill="none" strokeLinejoin="round" /> : <><circle cx={75} cy={49} r={34} fill="#5fa9b8" /><circle cx={75} cy={49} r={22 + 5 * wave(t, 2)} fill="#bfe9ee" /><path d={`M41 ${20 + 58 * ((t * 2) % 1)}h68`} stroke="#ffb59c" strokeWidth={4} /></>}</g>)}
      <rect y={820} width={W} height={260} fill="url(#fl)" /><path d={`M0 820H${W}`} stroke="#fff" strokeWidth={8} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M960 700L${i * 380 - 1100} 1080`} stroke="#fff" strokeWidth={3} opacity={0.4} clipPath="url(#none)" />)}
      <ellipse cx={CX + 40} cy={930} rx={640} ry={90} fill="url(#sh)" />
      {/* badan mesin */}
      <path d={`M${CX + 90} 70H${CX + 470}Q${CX + 580} 70 ${CX + 580} 190V840Q${CX + 580} 930 ${CX + 480} 930H${CX + 90}Z`} fill="url(#sd)" /><rect x={CX - 440} y={56} width={880} height={884} rx={210} fill="url(#bd)" /><rect x={CX - 416} y={80} width={832} height={836} rx={190} fill="none" stroke="#fff" strokeWidth={8} />
      <rect x={CX - 300} y={880} width={600} height={60} rx={24} fill="#c5d9e2" />
      <circle cx={CX} cy={CY} r={350} fill="#d3e4eb" /><circle cx={CX - 4} cy={CY - 6} r={338} fill="#fff" />
      <circle cx={CX} cy={CY} r={345} fill="url(#gw)" opacity={0.55 + 0.35 * wave(t, 2)} /><circle cx={CX} cy={CY} r={292} fill="none" stroke="#d8edf1" strokeWidth={24} />
      {Array.from({length: 48}, (_, i) => { const v = Math.max(0, Math.cos(TAU * (i / 48 - t * 2))) ** 3 + Math.max(0, Math.cos(TAU * (i / 48 - t * 2 + 0.5))) ** 3; return <path key={i} d={`M0 -301V-283`} transform={`translate(${CX} ${CY}) rotate(${i * 7.5})`} stroke="#22c4c8" strokeWidth={15} strokeLinecap="round" opacity={0.14 + 0.86 * v} />; })}
      <circle cx={CX} cy={CY} r={258} fill="url(#tn)" />{[0, 1, 2, 3, 4].map((k) => { const q = ((t * 2 + k / 5) % 1), R = 250 * (0.28 + 0.72 * q * q); return <circle key={k} cx={CX + 14 * (1 - q)} cy={CY - 6 * (1 - q)} r={R} fill="none" stroke="#e6ffff" strokeWidth={3 + 7 * q} opacity={0.5 * Math.sin(Math.PI * q)} />; })}
      {/* meja */}
      <path d={P([[-60, 150, zb], [60, 150, zb], [70, 600 / zf, zf * 0.86], [-70, 600 / zf, zf * 0.86]])} fill="#b9d1dc" opacity={e > 0.98 ? 1 : 1} />
      <path d={P([[-150, 150, zb], [150, 150, zb], [150, 150, zf], [-150, 150, zf]])} fill="#eaf3f6" stroke="#eaf3f6" strokeWidth={14} strokeLinejoin="round" /><path d={P([[-150, 150, zf], [150, 150, zf], [150, 186, zf], [-150, 186, zf]])} fill="#a9c4d0" stroke="#a9c4d0" strokeWidth={14} strokeLinejoin="round" />
      <path d={P([[-124, 138, zb], [124, 138, zb], [124, 138, zf * 0.98], [-124, 138, zf * 0.98]])} fill="url(#bed)" stroke="#7fd3dc" strokeWidth={12} strokeLinejoin="round" />
      {[0.25, 0.5, 0.75].map((k) => { const z = zb + (zf * 0.98 - zb) * k, a = p(-124, 138, z), b = p(124, 138, z); return <path key={k} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#fff" strokeWidth={5} opacity={0.7} />; })}
      {(() => { const z = zb + (zf * 0.98 - zb) * 0.12, c = p(0, 118, z); return <g transform={`translate(${c[0]} ${c[1]}) scale(${z})`}><rect x={-84} y={-24} width={168} height={46} rx={22} fill="#fff" /><path d="M-60 -12H40" stroke="#d3eef1" strokeWidth={8} strokeLinecap="round" /></g>; })()}
      {/* panel */}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${CX + d * 372} ${CY - 130})`}><rect x={-30} y={-84} width={60} height={168} rx={26} fill="#22495a" />{[0, 1, 2, 3].map((i) => <circle key={i} cy={-54 + i * 36} r={11} fill={['#7ff0dc', '#ffb59c', '#ffe08a', '#8fd3ff'][i]} opacity={0.45 + 0.55 * Math.max(0, wave(t, 2, i * 0.25))} />)}</g>)}
      {/* tumbuhan */}
      <g transform="translate(330 900)"><ellipse cy={10} rx={110} ry={20} fill="url(#sh)" />{[-50, -26, 0, 26, 52].map((a, i) => <path key={i} d="M0 -100C-34 -190 -26 -280 0 -340C26 -280 34 -190 0 -100Z" transform={`rotate(${a + 3 * wave(t, 1, i * 0.15)} 0 -90)`} fill={i % 2 ? '#7fcfb8' : '#4fae98'} />)}<path d="M-64 -110H64L46 10H-46Z" fill="#ffc4ad" /><path d="M20 -110H64L46 10H16Z" fill="#ec9f86" /></g>
    </svg>
  );
};
