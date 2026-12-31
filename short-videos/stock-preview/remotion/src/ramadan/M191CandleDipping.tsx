import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Roda pencelup lilin: enam rak lilin berpusing, setiap satu tercelup ke tab lilin lebah lutsinar di bawah. */
const CX = 1230, CY = 330, R = 262, SURF = 742;
const COL = [['#f6b7a4', '#ffe0d4', '#d88672'], ['#f5cf6e', '#fff0bf', '#cf9a35']];

export const M191CandleDipping: React.FC = () => {
  const t = useT(), rot = (t * TAU) / 3;
  const arms = Array.from({length: 6}, (_, i) => { const a = (i * TAU) / 6 + rot, x = CX + Math.sin(a) * R, y = CY + Math.cos(a) * R; return {i, a, x, y, sw: -Math.cos(a) * 1.2 + Math.sin(a * 6) * 1.3, z: Math.cos(a)}; });
  const Rack: React.FC<{q: (typeof arms)[0]}> = ({q}) => { const c = COL[q.i % 2], wet = Math.max(0, Math.cos(q.a - 0.5)); return (
    <g transform={`translate(${q.x} ${q.y}) rotate(${q.sw})`}>
      <rect x={-104} y={26} width={208} height={13} rx={6} fill="#a8795a" /><path d="M0 0L-88 30M0 0L88 30" stroke="#a8795a" strokeWidth={6} /><circle r={13} fill="#fff6ea" stroke="#a8795a" strokeWidth={5} />
      {[-80, -40, 0, 40, 80].map((x, k) => <g key={x} transform={`translate(${x} 36)`}><path d="M0 0V44" stroke="#fffaf0" strokeWidth={4} /><path d={`M-4 34C-13 70 -15 150 -14 214C-14 232 -6 238 0 ${244 + (wet > 0.8 ? 6 : 0)}C6 238 14 232 14 214C15 150 13 70 4 34C2 30 -2 30 -4 34Z`} fill={c[0]} /><path d="M-7 70C-10 120 -10 170 -9 210" stroke={c[1]} strokeWidth={5} strokeLinecap="round" fill="none" /><path d="M9 80C12 130 12 180 11 212" stroke={c[2]} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.6} />{wet > 0.1 && <path d={`M-3 ${90 + ((k * 37) % 40)}V${190}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7 * wet} />}</g>)}
    </g>); };
  return (
    <AbsoluteFill style={{background: '#fbe9dd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf3e8" /><stop offset="1" stopColor="#f7d5c8" /></linearGradient>
          <linearGradient id="wx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd874" stopOpacity="0.8" /><stop offset="1" stopColor="#ef9f38" stopOpacity="0.94" /></linearGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.65" /><stop offset="0.12" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.9" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#fff" stopOpacity="0.5" /></linearGradient>
          <clipPath id="up"><rect width={W} height={SURF} /></clipPath><clipPath id="dn"><rect x={CX - 330} y={SURF} width={660} height={300} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX} cy={CY + 40} r={450} fill="#fff" opacity={0.4} /><path d={`M0 1000H${W}V1080H0Z`} fill="#e8b7a2" /><path d={`M0 1000H${W}`} stroke="#fff3e6" strokeWidth={7} />
        {/* sarang lebah + lilin siap */}
        <g transform="translate(170 850)">{[[0, 0], [78, 0], [156, 0], [39, 67], [117, 67], [195, 67], [0, 134], [78, 134], [156, 134]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y - 26}) scale(0.96)`} d="M0 -45L39 -22V22L0 45L-39 22V-22Z" fill={i % 3 ? '#f5cf6e' : '#ffe39a'} stroke="#dba03c" strokeWidth={7} />)}</g>
        {[[440, 210, 0], [510, 160, 1], [580, 240, 0]].map(([x, h, c], i) => <g key={i}><ellipse cx={x + 6} cy={1003} rx={36} ry={7} fill="#a9664e" opacity={0.35} /><path d={`M${x - 24} 1000V${1000 - h}Q${x} ${1000 - h - 18} ${x + 24} ${1000 - h}V1000Z`} fill={COL[c][0]} /><path d={`M${x - 13} 986V${1008 - h}`} stroke={COL[c][1]} strokeWidth={7} strokeLinecap="round" /><path d={`M${x} ${1000 - h - 8}v-18`} stroke="#8a5a40" strokeWidth={4} /><path d={`M${x} ${966 - h - 34 + wave(t, 3, i / 3) * 4}C${x + 17} ${984 - h - 16} ${x + 11} ${1000 - h - 22} ${x} ${1000 - h - 22}S${x - 17} ${984 - h - 16} ${x + wave(t, 2, i / 3) * 3} ${966 - h - 34}Z`} fill="#ffb347" /><circle cx={x} cy={975 - h - 10} r={50} fill="#ffe7a8" opacity={0.35 + 0.08 * wave(t, 4, i / 3)} /></g>)}
        {/* tiang */}
        <path d={`M${CX - 14} ${CY}L${CX - 400} 1000H${CX - 372}L${CX + 6} ${CY}ZM${CX + 14} ${CY}L${CX + 400} 1000H${CX + 372}L${CX - 6} ${CY}Z`} fill="#d9a88c" />
        {arms.filter((q) => q.z < 0).map((q) => <Rack key={q.i} q={q} />)}
        <g transform={`translate(${CX} ${CY}) rotate(${(-rot * 180) / Math.PI})`}>{Array.from({length: 6}, (_, i) => <path key={i} transform={`rotate(${i * 60})`} d={`M-9 0L-6 ${R}H6L9 0Z`} fill="#c69272" />)}<circle r={R * 0.62} fill="none" stroke="#c69272" strokeWidth={11} /><circle r={R * 0.62} fill="none" stroke="#f3cdb2" strokeWidth={3} /></g>
        <circle cx={CX} cy={CY} r={34} fill="#a8795a" /><circle cx={CX} cy={CY} r={18} fill="#fff6ea" />
        <g clipPath="url(#up)">{arms.filter((q) => q.z >= 0).map((q) => <Rack key={q.i} q={q} />)}</g>
        {/* tab kaca */}
        <rect x={CX - 330} y={SURF} width={660} height={250} fill="#f7c257" /><g clipPath="url(#dn)">{arms.filter((q) => q.z >= 0).map((q) => <Rack key={q.i} q={q} />)}<rect x={CX - 330} y={SURF} width={660} height={250} fill="url(#wx)" opacity={0.78} />{Array.from({length: 12}, (_, i) => { const p = (t * 2 + i / 12) % 1; return <circle key={i} cx={CX - 290 + i * 53} cy={SURF + 240 - p * 230} r={4 + (i % 3) * 3} fill="#fff6d6" opacity={0.6 * Math.sin(Math.PI * p)} />; })}</g>
        <path d={`M${CX - 330} ${SURF}q41 ${8 * wave(t, 3)} 82.5 0t82.5 0t82.5 0t82.5 0t82.5 0t82.5 0t82.5 0t82.5 0`} stroke="#fff3c4" strokeWidth={8} fill="none" />
        <path d={`M${CX - 346} ${SURF - 44}V980Q${CX - 346} 1000 ${CX - 326} 1000H${CX + 326}Q${CX + 346} 1000 ${CX + 346} 980V${SURF - 44}`} stroke="#fff" strokeOpacity={0.85} strokeWidth={13} fill="none" /><rect x={CX - 340} y={SURF - 40} width={680} height={1034 - SURF} fill="url(#gs)" /><path d={`M${CX - 312} ${SURF - 20}V950`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.75} />
      </svg>
    </AbsoluteFill>
  );
};
