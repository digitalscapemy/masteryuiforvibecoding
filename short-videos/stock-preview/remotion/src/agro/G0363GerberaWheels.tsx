import React from 'react';
import {H, pulse, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0363GerberaWheels: React.FC = () => {
  const t = useT(), C = [['#ff3f7f', '#d91f5f'], ['#ff8a2c', '#e0660c'], ['#ffd23c', '#eab012'], ['#fff6f0', '#e6d5d0'], ['#e0283a', '#b3142a'], ['#ff9ac0', '#f06a9c']];
  const Ger = ({r0, a, c}: {r0: number; a: number; c: number}) => <g transform={`rotate(${a}) scale(${r0 / 100})`}>{R(20).map((i) => <path key={i} d="M0 -20C-15 -40 -14 -86 0 -100C14 -86 15 -40 0 -20Z" transform={`rotate(${i * 18})`} fill={C[c][1]} />)}{R(20).map((i) => <path key={i} d="M0 -16C-12 -34 -12 -72 0 -84C12 -72 12 -34 0 -16Z" transform={`rotate(${i * 18 + 9})`} fill={C[c][0]} />)}<circle r={32} fill={C[c][1]} />{R(24).map((i) => <circle key={i} cx={Math.cos(i * 0.2618) * 27} cy={Math.sin(i * 0.2618) * 27} r={3.6} fill="#ffe28a" />)}<circle r={19} fill="#3a2026" />{R(10).map((i) => <circle key={i} cx={Math.cos(i * 2.4) * Math.sqrt(i) * 4.6} cy={Math.sin(i * 2.4) * Math.sqrt(i) * 4.6} r={2.3} fill="#a8703f" />)}</g>;
  const rows = [[330, 92, 1, 9], [660, 104, -1, 9], [1000, 92, 1, 9]];
  return (
    <Svg bg="#dfe6ea">
      {R(12).map((i) => <path key={i} d={`M${i * 170} 0V1080`} stroke="#cfd8de" strokeWidth={6} />)}{R(5).map((i) => <g key={i} transform={`translate(${190 + i * 390} 0)`}><path d="M0 0V54" stroke="#8fa0ab" strokeWidth={8} /><path d="M-90 54H90L66 92H-66Z" fill="#5f7480" /><path d="M-66 92H66L170 240H-170Z" fill="#fff" opacity={0.3 + 0.08 * wave(t, 2, i * 0.2)} /></g>)}
      {rows.map(([y, r0, d, n], j) => { const sp = 2400 / n * 1, off = d * t * sp * 3; return <g key={j}>{R(n).map((i) => { const x = (((i * sp + off) % 2400) + 2400) % 2400 - 240, a = (x / r0) * 57.2958, sc = j === 1 ? pulse((x - 960) / 1000, 0, 0.1) : 0, b = Math.abs(Math.sin(x / 90)) * 5; return <g key={i}><ellipse cx={x} cy={y + 2} rx={r0 * 0.7} ry={9} fill="#2c3a44" opacity={0.25} /><g transform={`translate(${x} ${y - r0 - b})`}><Ger r0={r0 * (1 + sc * 0.08)} a={a} c={((i % 3) * 2 + j) % 6} /></g></g>; })}
        <rect x={-40} y={y + 2} width={2000} height={46} rx={23} fill="#3c4c58" /><path d={`M-200 ${y + 25}H2120`} stroke="#5f7480" strokeWidth={28} strokeDasharray="26 24" strokeDashoffset={-off} /><path d={`M0 ${y + 4}H1920`} stroke="#8fa0ab" strokeWidth={5} />{R(8).map((i) => <g key={i} transform={`translate(${120 + i * 240} ${y + 25}) rotate(${d * t * 1980})`}><circle r={18} fill="#dfe6ea" stroke="#3c4c58" strokeWidth={5} /><path d="M-11 0H11M0 -11V11" stroke="#3c4c58" strokeWidth={5} /></g>)}{R(4).map((i) => j < 2 ? <path key={i} d={`M${240 + i * 480} ${y + 48}V${y + 120}`} stroke="#8fa0ab" strokeWidth={17} /> : null)}</g>; })}
      <g><path d="M820 690V392C820 372 832 360 852 360H1068C1088 360 1100 372 1100 392V690H1056V410H864V690Z" fill="#1f9a8c" /><path d="M834 378H1086V402H834Z" fill="#5fd3c4" /><rect x={930} y={338} width={60} height={34} rx={9} fill="#14736a" /><circle cx={960} cy={354} r={9} fill={Math.floor(t * 20) % 2 ? '#ffe14a' : '#ff6a4a'} /><path d={`M868 ${420 + 110 * (0.5 + 0.5 * wave(t, 6))}H1052`} stroke="#4dffd8" strokeWidth={7} /><path d={`M868 ${420 + 110 * (0.5 + 0.5 * wave(t, 6))}H1052V${400 + 110 * (0.5 + 0.5 * wave(t, 6))}H868Z`} fill="#4dffd8" opacity={0.25} /></g>
      <g transform="translate(1180 410)"><rect width={190} height={120} rx={14} fill="#26343e" /><rect x={12} y={12} width={166} height={96} rx={7} fill="#0f2a30" />{R(7).map((i) => <rect key={i} x={24 + i * 21} y={94 - 60 * (0.5 + 0.45 * wave(t, 2, i * 0.17))} width={14} height={60 * (0.5 + 0.45 * wave(t, 2, i * 0.17))} fill={C[i % 3][0]} />)}</g>
    </Svg>
  );
};
