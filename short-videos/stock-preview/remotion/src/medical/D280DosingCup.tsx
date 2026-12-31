import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Minimal: cawan sukatan ubat atas latar satu warna. Cecair ungu diisi dari aliran atas hingga garis sasaran, kemudian surut. */
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
export const D280DosingCup: React.FC = () => {
  const t = useT(), c = (t + 0.3) % 1, lv = sm(0.06, 0.5, c) * (1 - sm(0.72, 0.98, c)), flow = sm(0.03, 0.08, c) * (1 - sm(0.46, 0.51, c)), hit = sm(0.48, 0.54, c) * (1 - sm(0.7, 0.76, c));
  const CX = 1250, T0 = 330, B0 = 880, y = 850 - lv * 370, hw = (yy: number) => 268 - ((yy - T0) / (B0 - T0)) * 66;
  const surf = (a: number, ph: number) => Array.from({length: 27}, (_, i) => {const x = -hw(y) + (i / 26) * hw(y) * 2; return `${(CX + x).toFixed(1)} ${(y + (wave(t, 6, x / 300 + ph) * 9 + wave(t, 10, -x / 190) * 5) * a).toFixed(1)}`;}).join('L');
  const am = 0.25 + flow * 0.75;
  return (
    <AbsoluteFill style={{background: '#b79cf2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cbb6fb" /><stop offset="1" stopColor="#a283ea" /></linearGradient>
          <linearGradient id="li" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a3fe0" /><stop offset="1" stopColor="#4d1a9c" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity="0.8" /><stop offset="0.16" stopColor="#ffffff" stopOpacity="0.32" /><stop offset="0.8" stopColor="#ffffff" stopOpacity="0.16" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.62" /></linearGradient>
          <clipPath id="c"><path d={`M${CX - hw(T0)} ${T0}L${CX - hw(860)} 846Q${CX - hw(860)} 868 ${CX - hw(860) + 26} 868H${CX + hw(860) - 26}Q${CX + hw(860)} 868 ${CX + hw(860)} 846L${CX + hw(T0)} ${T0}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 890H1920V1080H0Z" fill="#9576e0" /><path d={`M${CX - 180} 890H${CX + 200}L${CX + 760} 1080H${CX + 120}Z`} fill="#7a57cc" opacity={0.5} />
        <circle cx={CX} cy={560} r={440} fill="#fff" opacity={0.13} /><circle cx={CX} cy={560} r={350 + 8 * wave(t, 2)} fill="#fff" opacity={0.12} />
        {/* aliran */}
        {flow > 0.01 && <g><path d={`M${CX - 22 * flow} -20C${CX - 20 * flow + wave(t, 8) * 3} 200 ${CX - 13 * flow} 400 ${CX - 13 * flow} ${y + 8}H${CX + 13 * flow}C${CX + 13 * flow} 400 ${CX + 20 * flow + wave(t, 8) * 3} 200 ${CX + 22 * flow} -20Z`} fill="#6a2bc4" /><path d={`M${CX - 8 * flow} -20V${y}`} stroke="#c79bff" strokeWidth={6 * flow} strokeLinecap="round" /></g>}
        {/* badan belakang */}
        <path d={`M${CX - hw(T0)} ${T0}L${CX - hw(B0)} ${B0 - 24}Q${CX - hw(B0)} ${B0} ${CX - hw(B0) + 30} ${B0}H${CX + hw(B0) - 30}Q${CX + hw(B0)} ${B0} ${CX + hw(B0)} ${B0 - 24}L${CX + hw(T0)} ${T0}Z`} fill="#fff" opacity={0.2} />
        <g clipPath="url(#c)">
          <path d={`M${surf(am, 0.3)}L${CX + 300} 900H${CX - 300}Z`} fill="#b06cf5" transform="translate(0 -13)" /><path d={`M${surf(am, 0)}L${CX + 300} 900H${CX - 300}Z`} fill="url(#li)" />
          {Array.from({length: 24}, (_, i) => {const u = (t * (3 + (i % 3)) + i * 0.171) % 1, yy = 860 - u * (860 - y - 10); return <circle key={i} cx={CX + (((i * 83) % 340) - 170)} cy={yy} r={(4 + (i % 4) * 3) * Math.sin(u * Math.PI) * Math.min(1, lv * 5)} fill="#d8b6ff" opacity={0.65} />;})}
          {flow > 0.05 && [0, 1, 2].map((i) => {const u = (t * 6 + i / 3) % 1; return <ellipse key={i} cx={CX} cy={y + 4} rx={20 + u * 150} ry={4 + u * 13} fill="none" stroke="#e2c8ff" strokeWidth={6 * (1 - u) * flow} />;})}
        </g>
        {/* tanda aras */}
        {Array.from({length: 11}, (_, i) => {const yy = 830 - i * 42, big = i % 2 === 0, x = CX - hw(yy) + 14, on = y < yy + 4; return <path key={i} d={`M${x} ${yy}h${big ? 82 : 48}`} stroke={on ? '#fff' : '#6b45bf'} strokeWidth={big ? 10 : 7} strokeLinecap="round" />;})}
        {/* garis sasaran */}
        <g opacity={0.55 + hit * 0.45}><path d={`M${CX - hw(480) - 30} 480H${CX + hw(480) + 30}`} stroke="#fff" strokeWidth={6 + hit * 4} strokeDasharray="20 14" strokeLinecap="round" /><path d={`M${CX - hw(480) - 92} 456L${CX - hw(480) - 50} 480L${CX - hw(480) - 92} 504Z`} fill="#fff" stroke="#fff" strokeWidth={10} strokeLinejoin="round" transform={`translate(${-10 * Math.abs(wave(t, 4)) * (1 - hit)} 0)`} /></g>
        {/* badan depan */}
        <path d={`M${CX - hw(T0)} ${T0}L${CX - hw(B0)} ${B0 - 24}Q${CX - hw(B0)} ${B0} ${CX - hw(B0) + 30} ${B0}H${CX + hw(B0) - 30}Q${CX + hw(B0)} ${B0} ${CX + hw(B0)} ${B0 - 24}L${CX + hw(T0)} ${T0}Z`} fill="url(#cu)" stroke="#fff" strokeWidth={7} strokeLinejoin="round" />
        <path d={`M${CX - hw(T0) - 16} ${T0 - 14}H${CX + hw(T0) + 16}Q${CX + hw(T0) + 28} ${T0 - 14} ${CX + hw(T0) + 28} ${T0}T${CX + hw(T0) + 16} ${T0 + 14}H${CX - hw(T0) - 16}Q${CX - hw(T0) - 28} ${T0 + 14} ${CX - hw(T0) - 28} ${T0}T${CX - hw(T0) - 16} ${T0 - 14}Z`} fill="#fff" />
        <path d={`M${CX + hw(420) - 40} 420L${CX + hw(740) - 40} 740`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.65} /><path d={`M${CX + hw(780) - 40} 780L${CX + hw(812) - 40} 812`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.65} />
        {/* tanda semak */}
        <g transform={`translate(${CX + 380} 480) scale(${hit})`}><circle r={62} fill="#fff" /><path d="M-26 2L-8 22L28 -20" stroke="#6a2bc4" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
