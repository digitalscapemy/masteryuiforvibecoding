import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Still life: penimbang gantung loyang dalam kedai runcit lama, kuali kentang naik turun dan jarum berayun. */
const PO = (() => { const r = mulberry32(87); const L: [number, number, number][] = [[-120, -8, 1], [-62, -4, 1.05], [0, -2, 1.1], [64, -4, 1.05], [122, -10, 1], [-92, -58, 1], [-30, -62, 1.08], [34, -60, 1.04], [94, -58, 0.96], [-56, -112, 0.98], [4, -116, 1.04], [60, -108, 0.95], [-20, -160, 0.94], [32, -156, 0.9]]; return L.map(([x, y, s]) => ({x, y, s, a: r() * 360, c: r()})); })();
const Jar: React.FC<{x: number; y: number; k: number; w?: number; h?: number}> = ({x, y, k, w = 84, h = 130}) => { const c = [['#d9a441', '#8a5a1c'], ['#a8432f', '#5a1c18'], ['#6f8a3c', '#36461c'], ['#e6d3a8', '#a58a55'], ['#5a3a2c', '#2a1812']][k % 5]; return <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h} width={w} height={h} rx={12} fill="#cfe0d4" opacity={0.22} /><path d={`M${-w / 2 + 6} ${-h * 0.72}q${w * 0.22} -8 ${w * 0.45} 0t${w * 0.42} 0V-10q0 6 -6 6H${-w / 2 + 12}q-6 0 -6 -6Z`} fill={c[0]} /><path d={`M${w * 0.1} ${-h * 0.74}H${w / 2 - 7}V-8H${w * 0.1}Z`} fill={c[1]} opacity={0.5} /><rect x={-w / 2} y={-h - 18} width={w} height={22} rx={5} fill="#8a6a35" /><path d={`M${-w / 2 + 12} ${-h + 16}V-22`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} /></g>; };

export const F487DialScale: React.FC = () => {
  const t = useT(), b = wave(t, 3) * 0.72 + wave(t, 5, 0.2) * 0.38, dy = 24 * b, sw = 2.6 * wave(t, 2, 0.1), CX = 680, DY = 330, nd = 118 + 46 * b;
  return (
    <AbsoluteFill style={{background: '#1d3329'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.38" cy="0.38" r="0.85"><stop offset="0" stopColor="#4a6b52" /><stop offset="0.5" stopColor="#25412f" /><stop offset="1" stopColor="#0e1b14" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2bd" /><stop offset="0.35" stopColor="#d9a94a" /><stop offset="0.7" stopColor="#8f631d" /><stop offset="1" stopColor="#e6bd66" /></linearGradient>
          <linearGradient id="bh"><stop offset="0" stopColor="#7a5216" /><stop offset="0.3" stopColor="#ffeaa8" /><stop offset="0.6" stopColor="#c9953a" /><stop offset="1" stopColor="#5f3f10" /></linearGradient>
          <radialGradient id="fc" cx="0.4" cy="0.34" r="0.8"><stop offset="0" stopColor="#fffdf2" /><stop offset="0.7" stopColor="#f3e8cc" /><stop offset="1" stopColor="#c9b586" /></radialGradient>
          <radialGradient id="po" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor="#f2d29a" /><stop offset="0.5" stopColor="#c9995a" /><stop offset="1" stopColor="#6f4720" /></radialGradient>
          <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9c6a3a" /><stop offset="1" stopColor="#4a2d16" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0c0" stopOpacity="0.22" /><stop offset="1" stopColor="#fff0c0" stopOpacity="0" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#000" stopOpacity="0.55" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120} 0V880`} stroke="#0e1b14" strokeWidth={4} opacity={0.35} />)}
        {/* rak balang kanan */}
        <g opacity={0.6}>{[380, 640].map((y, r) => <g key={y}><rect x={1150} y={y} width={780} height={22} fill="url(#sf)" /><rect x={1150} y={y + 22} width={780} height={16} fill="#000" opacity={0.3} />{Array.from({length: 6}, (_, i) => <Jar key={i} x={1222 + i * 124} y={y} k={i + r * 2} h={104 + ((i * 37 + r * 20) % 50)} w={82 + (i % 2) * 14} />)}</g>)}</g>
        <path d="M-40 -40H520L1240 900H420Z" fill="url(#ry)" opacity={0.25 + 0.08 * wave(t, 1)} />
        {/* kaunter */}
        <rect y={890} width={W} height={190} fill="url(#sf)" /><rect y={890} width={W} height={8} fill="#e0ae6c" opacity={0.7} />{[930, 975, 1030].map((y, i) => <path key={y} d={`M0 ${y}C500 ${y - 8} 1300 ${y + 10} 1920 ${y - 4}`} stroke="#2e1a0c" strokeWidth={3} fill="none" opacity={0.4} />)}
        <ellipse cx={CX + 60} cy={950} rx={330 - 24 * b} ry={34} fill="url(#sh)" />
        {/* cangkuk siling */}
        <path d={`M${CX} -20V60`} stroke="#2b2116" strokeWidth={22} /><path d={`M${CX} 40C${CX + 46} 60 ${CX + 40} 118 ${CX} 118C${CX - 26} 118 ${CX - 34} 98 ${CX - 26} 84`} stroke="url(#bh)" strokeWidth={14} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${sw * 0.35} ${CX} 110)`}>
          <circle cx={CX} cy={132} r={26} fill="none" stroke="url(#br)" strokeWidth={13} /><path d={`M${CX - 46} 176H${CX + 46}L${CX + 60} 206H${CX - 60}Z`} fill="url(#bh)" />
          {/* dail */}
          <circle cx={CX + 10} cy={DY + 16} r={172} fill="#000" opacity={0.35} /><circle cx={CX} cy={DY} r={170} fill="url(#br)" /><circle cx={CX} cy={DY} r={170} fill="none" stroke="#5f3f10" strokeWidth={4} /><circle cx={CX} cy={DY} r={146} fill="#6b4814" /><circle cx={CX} cy={DY} r={140} fill="url(#fc)" />
          {Array.from({length: 60}, (_, i) => <path key={i} d={`M${CX} ${DY - 132}v${i % 5 ? 12 : 25}`} stroke={i % 5 ? '#5a4a30' : '#2a2012'} strokeWidth={i % 5 ? 2.6 : 6} strokeLinecap="round" transform={`rotate(${i * 6} ${CX} ${DY})`} />)}<circle cx={CX} cy={DY} r={92} fill="none" stroke="#b8432f" strokeWidth={3} /><path d={`M${CX} ${DY - 82}A82 82 0 0 1 ${CX + 82} ${DY}`} stroke="#6f8a3c" strokeWidth={11} fill="none" opacity={0.75} />
          <g transform={`translate(${CX} ${DY + 46}) scale(0.62)`}><path d="M0 20C-34 6 -30 -30 0 -44C30 -30 34 6 0 20Z" fill="#6f8a3c" /><path d="M0 26V-34M0 -4L-14 -16M0 -4L14 -16" stroke="#f3e8cc" strokeWidth={4} /></g>
          <g transform={`rotate(${nd} ${CX} ${DY})`}><path d={`M${CX - 9} ${DY + 40}L${CX - 5} ${DY - 116}L${CX} ${DY - 126}L${CX + 5} ${DY - 116}L${CX + 9} ${DY + 40}Z`} fill="#000" opacity={0.22} transform="translate(5 5)" /><path d={`M${CX - 9} ${DY + 40}L${CX - 4.5} ${DY - 112}L${CX} ${DY - 126}L${CX + 4.5} ${DY - 112}L${CX + 9} ${DY + 40}Z`} fill="#b8301f" /></g><circle cx={CX} cy={DY} r={17} fill="url(#br)" stroke="#5f3f10" strokeWidth={3} />
          <path d={`M${CX - 106} ${DY - 66}A126 126 0 0 1 ${CX - 20} ${DY - 122}L${CX - 34} ${DY - 74}A84 84 0 0 0 ${CX - 76} ${DY - 40}Z`} fill="#fff" opacity={0.38} />
          <rect x={CX - 26} y={DY + 162} width={52} height={36} rx={6} fill="url(#bh)" />
          {/* rod + kuali */}
          <g transform={`translate(0 ${dy}) rotate(${sw} ${CX} ${DY + 190})`}>
            <rect x={CX - 9} y={DY + 150} width={18} height={92} fill="url(#bh)" /><circle cx={CX} cy={DY + 254} r={15} fill="none" stroke="url(#br)" strokeWidth={9} />
            {[-1, 1].map((d) => <g key={d}><path d={`M${CX + d * 8} ${DY + 264}L${CX + d * 226} 792`} stroke="#5f3f10" strokeWidth={9} strokeDasharray="12 6" /><path d={`M${CX + d * 8} ${DY + 264}L${CX + d * 226} 792`} stroke="#ffe39a" strokeWidth={4} strokeDasharray="12 6" /></g>)}<path d={`M${CX} ${DY + 264}L${CX + 34} 770`} stroke="#8f631d" strokeWidth={6} strokeDasharray="12 6" />
            <ellipse cx={CX} cy={796} rx={240} ry={40} fill="#6b4814" />
            {PO.map((p, i) => <g key={i} transform={`translate(${CX + p.x} ${792 + p.y + (i > 8 ? 1.5 * wave(t, 6, i * 0.2) : 0)}) scale(${p.s})`}><g transform={`rotate(${(p.a % 60) - 30})`}><ellipse cx={3} cy={6} rx={47} ry={36} fill="#3a220e" opacity={0.45} /><path d="M-46 0C-46 -28 -16 -38 10 -36C38 -34 50 -14 46 8C42 32 12 36 -14 34C-34 32 -46 20 -46 0Z" fill="url(#po)" />{[[-20, -8], [12, -16], [24, 8], [-6, 14], [-30, 8]].map(([x, y], j) => <path key={j} d={`M${x - 5} ${y}q5 -4 10 0`} stroke="#5f3a18" strokeWidth={3} fill="none" strokeLinecap="round" />)}</g></g>)}
            <path d={`M${CX - 240} 796C${CX - 226} 868 ${CX - 110} 896 ${CX} 896C${CX + 110} 896 ${CX + 226} 868 ${CX + 240} 796C${CX + 170} 842 ${CX - 170} 842 ${CX - 240} 796Z`} fill="url(#bh)" /><path d={`M${CX - 240} 796C${CX - 170} 842 ${CX + 170} 842 ${CX + 240} 796`} stroke="#fff2bd" strokeWidth={6} fill="none" /><path d={`M${CX - 180} 848C${CX - 120} 872 ${CX - 60} 880 ${CX} 881`} stroke="#fff2bd" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} />
          </g>
        </g>
        {/* guni atas kaunter */}
        <g transform="translate(190 990)"><ellipse cy={6} rx={190} ry={24} fill="#000" opacity={0.4} /><path d="M-160 0C-186 -90 -170 -190 -130 -224H124C172 -190 184 -90 158 0C100 14 -100 14 -160 0Z" fill="#b8965c" /><path d="M30 -224H124C172 -190 184 -90 158 0C130 8 100 10 60 11C120 -60 110 -160 30 -224Z" fill="#6f5528" opacity={0.55} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M-168 ${-14 - i * 17}Q0 ${4 - i * 17} 166 ${-14 - i * 17}`} stroke="#8a6c38" strokeWidth={2} fill="none" opacity={0.5} />)}<ellipse cy={-226} rx={132} ry={26} fill="#4a3416" />{[[-80, -240], [-20, -250], [44, -246], [92, -236], [-48, -226], [16, -226], [66, -222]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={38} ry={29} transform={`rotate(${i * 31} ${x} ${y})`} fill="url(#po)" />)}<path d="M-138 -222Q0 -178 134 -222L128 -200Q0 -160 -134 -200Z" fill="#d3b277" /></g>
      </svg>
    </AbsoluteFill>
  );
};
