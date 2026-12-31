import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bilik mesyuarat kosong dari atas: peranti persidangan memancar riak suara, satu benang merah keluar bilik. */
const CX = 1180, CY = 540;
const SEATS = Array.from({length: 9}, (_, i) => (i / 9) * TAU + 0.2);

export const Y319ConferenceTap: React.FC = () => {
  const t = useT();
  const leak = 'M1130 575C1000 660 960 700 800 690S560 800 420 760S180 860 -60 830';
  return (
    <AbsoluteFill style={{background: '#8d929c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="fl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b9bec8" /><stop offset="1" stopColor="#7e8490" /></linearGradient>
          <radialGradient id="tb" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#a9703f" /><stop offset="0.7" stopColor="#7d4b26" /><stop offset="1" stopColor="#5a3218" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.6" stopColor="#1b1d25" stopOpacity="0.65" /><stop offset="1" stopColor="#1b1d25" stopOpacity="0" /></radialGradient>
          <linearGradient id="ch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#56607a" /><stop offset="1" stopColor="#272d3f" /></linearGradient>
          <linearGradient id="dv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a5f6b" /><stop offset="1" stopColor="#14161c" /></linearGradient>
          <linearGradient id="win" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="1" stopColor="#fff" stopOpacity="0.02" /></linearGradient>
          <radialGradient id="rg"><stop offset="0" stopColor="#ff2e43" stopOpacity="0.85" /><stop offset="1" stopColor="#ff2e43" stopOpacity="0" /></radialGradient>
          <clipPath id="tc"><circle cx={CX} cy={CY} r={318} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#fl)" />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 160 - 80} 0V1080M0 ${i * 160 - 60}H1920`} stroke="#6b717d" strokeWidth={2.5} opacity={0.32} />)}
        <circle cx={CX} cy={CY} r={520} fill="#4a566e" opacity={0.55} /><circle cx={CX} cy={CY} r={500} fill="none" stroke="#c9d1e0" strokeWidth={4} opacity={0.35} strokeDasharray="4 12" />
        <g opacity={0.8 + 0.12 * wave(t, 1)}>{[0, 1, 2].map((i) => <path key={i} d={`M${-100 + i * 420} 0H${200 + i * 420}L${900 + i * 420} 1080H${600 + i * 420}Z`} fill="url(#win)" />)}</g>
        {/* kerusi */}
        {SEATS.map((a, i) => { const p = wave(t, 1, i * 0.21) * 5; return <g key={i} transform={`translate(${CX + Math.cos(a) * 418} ${CY + Math.sin(a) * 418}) rotate(${(a * 180) / Math.PI + 90 + p})`}><ellipse cx={14} cy={18} rx={82} ry={76} fill="url(#sh)" /><rect x={-58} y={-46} width={116} height={108} rx={34} fill="url(#ch)" /><rect x={-44} y={-34} width={88} height={78} rx={24} fill="#6d7994" opacity={0.45} /><path d="M-62 -34Q0 -88 62 -34L54 -16Q0 -62 -54 -16Z" fill="#1c2130" /><path d="M-56 -36Q0 -82 56 -36" stroke="#8fa0c4" strokeWidth={4} fill="none" opacity={0.7} /><rect x={-74} y={-14} width={17} height={56} rx={8} fill="#1c2130" /><rect x={57} y={-14} width={17} height={56} rx={8} fill="#1c2130" /></g>; })}
        {/* meja */}
        <circle cx={CX + 20} cy={CY + 26} r={352} fill="url(#sh)" /><circle cx={CX} cy={CY} r={320} fill="#3f220f" /><circle cx={CX} cy={CY} r={314} fill="url(#tb)" />
        <g clipPath="url(#tc)">{Array.from({length: 22}, (_, i) => <path key={i} d={`M${CX - 330} ${CY - 310 + i * 29}C${CX - 120} ${CY - 330 + i * 30 + (i % 3) * 14} ${CX + 120} ${CY - 290 + i * 28} ${CX + 330} ${CY - 312 + i * 29}`} stroke={i % 2 ? '#4a2812' : '#c78a54'} strokeWidth={i % 3 ? 2.5 : 5} fill="none" opacity={0.28} />)}
          {Array.from({length: 5}, (_, i) => { const k = (t * 3 + i / 5) % 1; return <circle key={i} cx={CX} cy={CY} r={92 + k * 240} fill="none" stroke="#ffe7c4" strokeWidth={9 * (1 - k) + 2} opacity={Math.sin(Math.PI * k) * 0.55} />; })}</g>
        <path d={`M${CX - 250} ${CY - 190}A314 314 0 0 1 ${CX + 40} ${CY - 311}`} stroke="#ffdcb0" strokeWidth={5} fill="none" opacity={0.75} strokeLinecap="round" />
        {/* buku nota dan cawan */}
        {SEATS.filter((_, i) => i % 2 === 0).map((a, i) => <g key={i} transform={`translate(${CX + Math.cos(a) * 238} ${CY + Math.sin(a) * 238}) rotate(${(a * 180) / Math.PI + 90})`}><rect x={-34} y={-26} width={78} height={62} rx={4} fill="#000" opacity={0.28} /><rect x={-40} y={-34} width={78} height={62} rx={4} fill={['#f4efe4', '#dfe8f2'][i % 2]} /><path d="M-30 -20H14M-30 -8H26M-30 4H4" stroke="#9aa3b2" strokeWidth={4} strokeLinecap="round" /><path d="M46 -30L52 22" stroke="#c93e3e" strokeWidth={6} strokeLinecap="round" /></g>)}
        {[1.1, 3.6].map((a, i) => <g key={a} transform={`translate(${CX + Math.cos(a) * 214} ${CY + Math.sin(a) * 214})`}><circle cx={6} cy={9} r={40} fill="#000" opacity={0.3} /><circle r={40} fill="#f7f4ee" /><circle r={26} fill="#fff" /><circle r={21} fill="#5b341b" /><path d={`M-12 ${-3 + 3 * wave(t, 2, i * 0.5)}Q0 -14 12 -3`} stroke="#a87448" strokeWidth={4} fill="none" /><rect x={25} y={-6} width={22} height={11} rx={5} fill="#f7f4ee" /></g>)}
        {/* kebocoran merah */}
        <path d={leak} stroke="#1b1d25" strokeWidth={15} fill="none" opacity={0.3} transform="translate(7 11)" /><path d={leak} stroke="#5d1220" strokeWidth={11} fill="none" strokeLinecap="round" /><path d={leak} stroke="#ff2e43" strokeWidth={11} fill="none" strokeLinecap="round" strokeDasharray="46 74" strokeDashoffset={-t * 120 * 8} /><path d={leak} stroke="#ffd0d5" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="30 90" strokeDashoffset={-t * 120 * 8 - 8} />
        {/* peranti tiga kaki */}
        <g transform={`translate(${CX} ${CY})`}><g transform="translate(9 14)" opacity={0.4}><path d="M0 -104L38 -40L102 50L46 50L0 60L-46 50L-102 50L-38 -40Z" fill="#000" stroke="#000" strokeWidth={30} strokeLinejoin="round" /></g><path d="M0 -98C22 -98 24 -60 40 -34S104 30 96 52S50 48 0 48S-88 74 -96 52S-56 -8 -40 -34S-22 -98 0 -98Z" fill="url(#dv)" stroke="#7b818f" strokeWidth={4} />
          {[0, 120, 240].map((r) => <g key={r} transform={`rotate(${r})`}>{[0, 1, 2].map((i) => <circle key={i} cy={-84 + i * 13} r={3.6} fill="#050608" />)}</g>)}
          <circle r={44} fill="#0c0d11" />{Array.from({length: 24}, (_, i) => { const l = 0.5 + 0.5 * Math.sin(TAU * (6 * t + i * 0.13)) * Math.sin(TAU * (2 * t + i * 0.29)); return <path key={i} d={`M0 -26V${-30 - 12 * l}`} stroke={i > 12 && i < 17 ? '#ff2e43' : '#59e0b5'} strokeWidth={4.5} strokeLinecap="round" transform={`rotate(${i * 15})`} />; })}
          <circle r={16} fill="#ff2e43" /><circle r={78} fill="url(#rg)" opacity={0.4 + 0.35 * wave(t, 4)} /><circle cx={-5} cy={-5} r={4} fill="#fff" /></g>
      </svg>
    </AbsoluteFill>
  );
};
