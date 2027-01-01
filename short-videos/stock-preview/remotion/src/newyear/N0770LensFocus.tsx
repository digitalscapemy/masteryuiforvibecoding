import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;

/** Kanta optik meluncur di atas rel menumpukan sinar berwarna. */
export const N0770LensFocus: React.FC = () => {
  const t = useT();
  const lx = 760 + wave(t, 1) * 150, f = 430, l2 = 1420, sx = -20, C = ['#ff4a5a', '#ff9a3c', '#ffe24a', '#4fe88a', '#3fc8ff', '#7a7bff', '#d05fff'];
  const rays = C.map((c, i) => { const y = 540 + (i - 3) * 62, a = Math.atan2(540 - y, f), y2 = y + Math.tan(a) * (l2 - lx); return {c, y, y2, i}; });
  const Ln = ({x, h, w}: any) => <g transform={`translate(${x} 540)`}><path d={`M0 ${-h}Q${w} 0 0 ${h}Q${-w} 0 0 ${-h}Z`} fill="url(#l)" stroke="#dff2ff" strokeWidth={5} /><path d={`M${-w * 0.12} ${-h * 0.8}Q${-w * 0.42} 0 ${-w * 0.12} ${h * 0.7}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" /><path d={`M-24 ${-h - 6}H24V${-h + 26}H-24ZM-24 ${h - 26}H24V${h + 8}H-24Z`} fill="#4a5470" /><rect x={-11} y={h + 8} width={22} height={846 - 540 - h - 8} fill="#7f8ba8" /><rect x={-70} y={290} width={140} height={54} rx={11} fill="#5c6784" /><circle cx={44} cy={317} r={13} fill="#c9d3e8" /><circle cx={-44} cy={317} r={13} fill="#c9d3e8" /></g>;
  return (
    <AbsoluteFill style={{background: '#0a0c14'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#1f2742" /><stop offset="1" stopColor="#070910" /></radialGradient><linearGradient id="l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#bfe6ff" stopOpacity="0.4" /><stop offset="0.5" stopColor="#bfe6ff" stopOpacity="0.12" /><stop offset="1" stopColor="#e8f6ff" stopOpacity="0.5" /></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa6c4" /><stop offset="0.3" stopColor="#4a5470" /><stop offset="1" stopColor="#1c2236" /></linearGradient><radialGradient id="h"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.6" /><stop offset="1" stopColor="#bcd0ff" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 26}, (_, i) => Array.from({length: 4}, (_, j) => <circle key={i + '-' + j} cx={i * 78 + 20} cy={936 + j * 44} r={6} fill="#1f2742" />))}<rect y={860} width={W} height={46} fill="url(#r)" />{Array.from({length: 65}, (_, i) => <path key={i} d={`M${i * 30 + 6} 866v${i % 5 ? 11 : 22}`} stroke="#dfe7f8" strokeWidth={3} opacity={0.7} />)}
{rays.map(({c, y, y2, i}) => { const d = `M${sx} ${y}H${lx}L${l2} ${y2}L1960 ${y2 + (540 - y2) * 0.1}`; return <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={40} opacity={0.1} /><path d={d} stroke={c} strokeWidth={19} opacity={0.3} /><path d={d} stroke={c} strokeWidth={8} /><path d={d} stroke="#fff" strokeWidth={5} strokeDasharray="60 180" strokeDashoffset={-t * 240 * 10 - i * 30} opacity={0.85} strokeLinecap="round" /></g>; })}
<circle cx={lx + f} cy={540} r={170 + 14 * wave(t, 6)} fill="url(#h)" opacity={0.85} /><circle cx={lx + f} cy={540} r={17} fill="#fff" /><Ln x={lx} h={270} w={120} /><Ln x={l2} h={220} w={80} /><path d={`M${lx} 790H${lx + f}M${lx + f} 778v24`} stroke="#9aa6c4" strokeWidth={4} strokeDasharray="12 10" />
{Array.from({length: 40}, (_, i) => { const u = md(i * 0.137 + t); return <circle key={i} cx={(i * 211) % 1920 + wave(u, 2, i * 0.2) * 24} cy={720 - u * 420} r={2 + (i % 3)} fill={C[i % 7]} opacity={Math.sin(Math.PI * u) * 0.7} />; })}<rect x={-20} y={300} width={110} height={480} rx={16} fill="#39425e" /><rect x={74} y={330} width={24} height={420} rx={8} fill="#9aa6c4" />{C.map((c, i) => <circle key={c} cx={96} cy={540 + (i - 3) * 62} r={14} fill={c} />)}
      </svg>
    </AbsoluteFill>
  );
};
