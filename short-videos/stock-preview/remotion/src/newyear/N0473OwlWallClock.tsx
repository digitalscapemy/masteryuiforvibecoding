import React from 'react';
import {TAU, useT, wave} from '../lib';
import {fr, LG, Svg} from './N0401Kit';

/** Jam burung hantu mid-century rekaan sendiri: mata dan ekor bandul berayun bertentangan (8 kitar), sayap mengipas pada puncak, jarum sesaat pada perut. */
export const N0473OwlWallClock: React.FC = () => {
  const t = useT(), s = Math.sin(TAU * 8 * t), CX = 1240, e = 22 * s, bl = Math.max(0, 1 - Math.abs(fr(t * 2 + 0.3) - 0.5) * 50), w = 7 * Math.max(0, wave(t, 4)) ** 2;
  return (
    <Svg bg="#e3a82e">
      <defs><LG i="wl" s={['#edb83e', '#d99a22']} /><LG i="wd" s={['#8a4a22', '#b56a35@0.4', '#7a3f1b']} v={[0, 0, 1, 0]} /><LG i="tl" s={['#1f8f8f', '#136a70']} /></defs>
      <rect width={1920} height={1080} fill="url(#wl)" />{Array.from({length: 13}, (_, i) => Array.from({length: 7}, (_, j) => { const x = i * 160, y = j * 170 + (i % 2) * 85; return <g key={`${i}${j}`} transform={`translate(${x} ${y})`} opacity={0.5}><path d="M0 -62Q26 -20 0 62Q-26 -20 0 -62Z" fill={(i + j) % 3 ? '#c98418' : '#f6cf74'} /><path d="M0 -62V62" stroke="#a86a10" strokeWidth={3} /></g>; }))}
      <g transform="translate(40 50)" opacity={0.22}><path d={`M${CX - 190} 210Q${CX} 130 ${CX + 190} 210V640Q${CX} 820 ${CX - 190} 640Z`} /></g>
      {/* ekor bandul */}
      <g transform={`rotate(${-13 * s} ${CX} 640)`}><path d={`M${CX - 9} 640V900H${CX + 9}V640Z`} fill="#5b2f14" /><path d={`M${CX} 860C${CX - 80} 900 ${CX - 70} 1000 ${CX} 1040C${CX + 70} 1000 ${CX + 80} 900 ${CX} 860Z`} fill="#e0562a" stroke="#5b2f14" strokeWidth={9} /><path d={`M${CX} 890C${CX - 36} 920 ${CX - 30} 980 ${CX} 1004C${CX + 30} 980 ${CX + 36} 920 ${CX} 890Z`} fill="#f6e3b6" /></g>
      {/* badan */}
      {[-1, 1].map((d) => <path key={d} d={`M${CX + d * 170} 330Q${CX + d * 290} 440 ${CX + d * 196} 690Q${CX + d * 150} 620 ${CX + d * 150} 520Z`} fill="url(#tl)" stroke="#3b1d0c" strokeWidth={9} transform={`rotate(${-d * w * 2} ${CX + d * 170} 330)`} />)}
      <path d={`M${CX - 210} 120Q${CX - 160} 190 ${CX} 176Q${CX + 160} 190 ${CX + 210} 120Q${CX + 236} 260 ${CX + 200} 340Q${CX + 230} 600 ${CX} 740Q${CX - 230} 600 ${CX - 200} 340Q${CX - 236} 260 ${CX - 210} 120Z`} fill="url(#wd)" stroke="#3b1d0c" strokeWidth={11} strokeLinejoin="round" />{[240, 420, 560, 660].map((y, i) => <path key={y} d={`M${CX - 180 + i * 14} ${y}Q${CX} ${y + 20 - i * 10} ${CX + 180 - i * 14} ${y - 6}`} stroke="#5b2f14" strokeWidth={3} fill="none" opacity={0.5} />)}
      {[-1, 1].map((d) => <g key={d}><circle cx={CX + d * 92} cy={290} r={98} fill="#f6e3b6" stroke="#3b1d0c" strokeWidth={9} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${CX + d * 92} 206V222`} stroke="#c98418" strokeWidth={7} transform={`rotate(${i * 22.5} ${CX + d * 92} 290)`} />)}<circle cx={CX + d * 92} cy={290} r={62} fill="#fffaf0" /><circle cx={CX + d * 92 + e} cy={290} r={35} fill="#1f8f8f" /><circle cx={CX + d * 92 + e * 1.1} cy={290} r={19} fill="#1a0f08" /><circle cx={CX + d * 92 + e - 9} cy={280} r={8} fill="#fff" />{bl > 0 && <path d={`M${CX + d * 92 - 64} ${226}h128v${64 * bl}q-64 20 -128 0Z`} fill="#b56a35" stroke="#3b1d0c" strokeWidth={5} />}</g>)}
      <path d={`M${CX} 330L${CX - 34} 358L${CX} 420L${CX + 34} 358Z`} fill="#e0562a" stroke="#3b1d0c" strokeWidth={8} strokeLinejoin="round" />
      <circle cx={CX} cy={560} r={124} fill="#3b1d0c" /><circle cx={CX} cy={560} r={112} fill="#fffaf0" />{Array.from({length: 12}, (_, i) => <path key={i} d={i % 3 ? `M${CX} 458v14` : `M${CX} 458v26`} stroke={i ? '#3b1d0c' : '#e0562a'} strokeWidth={i % 3 ? 7 : 13} strokeLinecap="round" transform={`rotate(${i * 30} ${CX} 560)`} />)}<path d={`M${CX - 7} 574L${CX - 4} 504H${CX + 4}L${CX + 7} 574Z`} fill="#3b1d0c" transform={`rotate(-26 ${CX} 560)`} /><path d={`M${CX - 5} 578L${CX - 3} 474H${CX + 3}L${CX + 5} 578Z`} fill="#3b1d0c" transform={`rotate(48 ${CX} 560)`} /><path d={`M${CX} 590V466`} stroke="#e0562a" strokeWidth={4} transform={`rotate(${(Math.floor(t * 16) + Math.min(1, fr(t * 16) * 5)) * 22.5} ${CX} 560)`} /><circle cx={CX} cy={560} r={10} fill="#e0562a" />
      {[-60, 60].map((x) => <path key={x} d={`M${CX + x - 26} 706q13 24 26 0q13 24 26 0`} stroke="#e0562a" strokeWidth={13} fill="none" strokeLinecap="round" />)}<path d={`M${CX - 240} 738H${CX + 240}`} stroke="#5b2f14" strokeWidth={24} strokeLinecap="round" />
      <g transform="translate(260 1080)"><path d="M-70 0L-84 -170H84L70 0Z" fill="#e0562a" /><path d="M-84 -170H84L80 -120H-80Z" fill="#f6e3b6" />{[-46, -24, 0, 22, 44].map((a, i) => <g key={a} transform={`translate(0 -160) rotate(${a + 2 * wave(t, 1, i * 0.2)})`}><path d="M0 0V-280" stroke="#136a70" strokeWidth={7} /><ellipse cy={-300} rx={40} ry={74} fill={i % 2 ? '#1f8f8f' : '#136a70'} /><path d="M0 -366V-236" stroke="#8fd0c8" strokeWidth={4} /></g>)}</g>
    </Svg>
  );
};
