// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** mesin jahit digital dengan skrin corak | jarum naik turun, jahitan bergerak | meja jahit | sisi | flat vektor | limau, navy | kiri */
export const U0438SewingPanel: React.FC = () => {
  const t = useT();
  const nd = 46 * Math.abs(Math.sin(Math.PI * t * 20)), fd = fr(t * 20 / 6);
  const zig = (y, c, f, o) => <path d={'M' + A(60, (i) => { const x = 720 + i * 15 - 0; return `${x - fr(t * 20 / 4) * 60} ${y + f(i)}`; }).join('L')} fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" opacity={o} />;
  return (
    <AbsoluteFill style={{background: '#d5ea8c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="st"><rect x={700} y={740} width={330} height={120} /></clipPath><clipPath id="sc"><rect x={1236} y={366} width={228} height={130} rx={12} /></clipPath></defs>
        <rect width={W} height={H} fill="#d5ea8c" /><circle cx={1180} cy={480} r={430} fill="#e6f3b4" /><rect y={880} width={W} height={200} fill="#1d2b53" /><rect y={880} width={W} height={18} fill="#2f4379" />
        <path d="M560 800Q640 770 740 796H1120Q1200 770 1300 796L1340 880H520Z" fill="#ff8fa3" /><path d="M560 800Q640 770 740 796H1120Q1200 770 1300 796L1304 806Q1200 784 1120 808H740Q640 784 556 812Z" fill="#ffc0cb" />
        <path d="M500 880V832H1560V880Z" fill="#fff" /><path d="M500 880V862H1560V880Z" fill="#cfd8ea" />
        <path d="M640 300Q640 230 720 230H1480Q1560 230 1560 310V840H1330V560H820V620H640Z" fill="#fff" /><path d="M1480 230Q1560 230 1560 310V840H1500V320Q1500 250 1450 230Z" fill="#dfe6f2" /><path d="M640 520H820V620H640Z" fill="#dfe6f2" /><path d="M820 560H1330V590H820Z" fill="#cfd8ea" />
        <rect x={1220} y={350} width={260} height={162} rx={20} fill="#1d2b53" /><g clipPath="url(#sc)"><rect x={1236} y={366} width={228} height={130} fill="#26397a" />{[0, 1, 2].map((j) => <path key={j} d={'M' + A(26, (i) => `${1220 + i * 12 - fr(t * 3) * 48} ${392 + j * 38 + (j === 0 ? (i % 2 ? 10 : -10) : j === 1 ? 10 * Math.sin(i * TAU / 4) : i % 4 < 2 ? 10 : -10)}`).join('L')} fill="none" stroke={['#d5ea8c', '#ff8fa3', '#ffd166'][j]} strokeWidth={6} strokeLinejoin="round" />)}</g>
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={1250 + i * 66} cy={548} r={15} fill={['#ff8fa3', '#d5ea8c', '#ffd166', '#7ec8ff'][i]} opacity={0.55 + 0.45 * pulse(fr(t * 2), (i + 0.5) / 4, 0.14)} />)}
        <g transform="translate(1590 400)"><rect x={-34} y={-20} width={30} height={40} fill="#9fb0d0" /><ellipse rx={26} ry={92} fill="#1d2b53" /><ellipse cx={8} rx={22} ry={84} fill="#3b538f" /><circle cx={8} cy={-60 * Math.cos(TAU * t * 10)} r={11} fill="#ffd166" /></g>
        <rect x={940} y={150} width={14} height={84} fill="#9fb0d0" /><path d="M905 214H989L978 130H916Z" fill="#ff5f7e" />{A(5, (i) => <path key={i} d={`M${912 + i} ${206 - i * 17}L${984 - i * 2} ${198 - i * 17}`} stroke="#d93f60" strokeWidth={4} />)}<path d={`M916 140Q820 90 760 226V360`} stroke="#ff5f7e" strokeWidth={4} fill="none" /><path d={`M760 360V${400 + nd}L734 ${420 + nd}V600`} stroke="#ff5f7e" strokeWidth={4} fill="none" /><rect x={722} y={330} width={22} height={170} rx={11} fill="#cfd8ea" /><rect x={716} y={392 + nd} width={34} height={20} rx={8} fill="#1d2b53" />
        <rect x={718} y={620} width={26} height={60 + nd * 0.9} fill="#9fb0d0" /><path d={`M726 ${676 + nd * 0.9}H736L733 ${770 + nd * 0.9}H729Z`} fill="#5b6c96" /><path d="M756 620V770M756 770L800 786V796H700V786L740 776" stroke="#5b6c96" strokeWidth={13} fill="none" strokeLinejoin="round" />
        <path d="M735 802H1120" stroke="#ffc0cb" strokeWidth={0} /><path d={`M735 815H1290`} stroke="#fff" strokeWidth={9} strokeDasharray="22 13" strokeDashoffset={-35 * 20 * t} strokeLinecap="round" />
        <g transform="translate(1690 820)"><path d="M-60 60Q-70 -20 0 -24Q70 -20 60 60Z" fill="#ff5f7e" />{[[-24, 0, '#ffd166'], [10, -14, '#fff'], [34, 14, '#7ec8ff'], [-4, 20, '#d5ea8c']].map(([x, y, c], i) => <g key={i}><path d={`M${x} ${y}V${y - 46}`} stroke="#9fb0d0" strokeWidth={4} /><circle cx={x} cy={y - 48} r={9} fill={c} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
