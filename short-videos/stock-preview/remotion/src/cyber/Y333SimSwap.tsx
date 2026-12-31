import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dua kad SIM emas mengorbit dan bertukar tempat dalam slot telefon; satu tulen biru, satu klon merah. */
const DUST = (() => { const r = mulberry32(7); return Array.from({length: 60}, () => ({x: r() * W, y: r() * H, p: r(), s: 1.5 + r() * 4})); })();
const Card: React.FC<{x: number; y: number; s: number; turn: number; rz: number; c: string; id: string; bad?: boolean; t: number}> = ({x, y, s, turn, rz, c, id, bad, t}) => {
  const k = Math.cos(turn), front = k > 0, sx = Math.max(0.03, Math.abs(k)) * (front ? 1 : -1), gl = ((Math.sin(turn) + 1) / 2) * 900 - 450;
  const D = 'M-190 -250H96L190 -150V214Q190 250 154 250H-154Q-190 250 -190 214V-214Q-190 -250 -154 -250Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rz}) scale(${s})`}>
      <g transform={`translate(${Math.sin(turn) * 12} 0) scale(${sx} 1)`}><path d={D} fill="#0a0d22" /></g>
      <g transform={`scale(${sx} 1)`}>
        <clipPath id={id}><path d={D} /></clipPath><path d={D} fill={c} /><path d={D} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />
        <g clipPath={`url(#${id})`}>
          {front ? <g>
            <rect x={-124} y={-116} width={248} height={270} rx={34} fill="url(#au)" stroke="#5e3d0c" strokeWidth={5} />
            <path d="M-124 -26H-46M-124 64H-46M124 -26H46M124 64H46M-46 -116V-60Q-46 -40 -30 -34V72Q-46 80 -46 98V154M46 -116V-60Q46 -40 30 -34V72Q46 80 46 98V154M-30 -34H30M-30 72H30" fill="none" stroke="#5e3d0c" strokeWidth={6} />
            <path d="M-108 -98H104" stroke="#fff6cf" strokeWidth={5} opacity={0.8} strokeLinecap="round" />
          </g> : <g fill="none" stroke={bad ? '#ff9aa8' : '#9fd0ff'} strokeWidth={14} strokeLinecap="round">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-90 + i * 60} 120V${80 - i * 52}`} opacity={0.4 + 0.6 * Math.max(0, wave(t, 5, -i / 5))} />)}<path d="M-120 180H120" strokeWidth={6} opacity={0.5} /></g>}
          <path d={`M${gl - 90} 260L${gl + 60} -260H${gl + 170}L${gl + 20} 260Z`} fill="#fff" opacity={0.32} />
        </g>
      </g>
    </g>
  );
};

export const Y333SimSwap: React.FC = () => {
  const t = useT(), a = TAU * t, CX = 960, CY = 420;
  const cards = [{o: 0, bad: false}, {o: Math.PI, bad: true}].map((q) => { const A = a + q.o, z = Math.sin(A); return {...q, x: CX + Math.cos(A) * 430, y: CY + z * 54, z, s: 0.82 + z * 0.26, turn: A * 2 + (q.bad ? 0.6 : 0.6), rz: -8 * Math.cos(A)}; }).sort((m, n) => m.z - n.z);
  const tr = (z: number, k: number) => { const A = a + z - k * 1.15; return [CX + Math.cos(A) * 430, CY + Math.sin(A) * 54 + 20]; };
  return (
    <AbsoluteFill style={{background: '#12163f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#3a43a8" /><stop offset="0.5" stopColor="#1e2468" /><stop offset="1" stopColor="#0a0d2c" /></radialGradient>
          <linearGradient id="au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2b8" /><stop offset="0.35" stopColor="#e3b04b" /><stop offset="0.6" stopColor="#b37a22" /><stop offset="0.8" stopColor="#f6d98a" /><stop offset="1" stopColor="#96621a" /></linearGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6fb4ff" /><stop offset="1" stopColor="#1f58c4" /></linearGradient><linearGradient id="re" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6e80" /><stop offset="1" stopColor="#b0142f" /></linearGradient>
          <radialGradient id="gb"><stop offset="0" stopColor="#5fa8ff" stopOpacity="0.6" /><stop offset="1" stopColor="#5fa8ff" stopOpacity="0" /></radialGradient><radialGradient id="gr"><stop offset="0" stopColor="#ff3d57" stopOpacity="0.6" /><stop offset="1" stopColor="#ff3d57" stopOpacity="0" /></radialGradient>
          <linearGradient id="ed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8c67a" /><stop offset="0.5" stopColor="#a8792c" /><stop offset="1" stopColor="#4f3510" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141a52" /><stop offset="1" stopColor="#070922" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* lipatan baldu */}
        {Array.from({length: 15}, (_, i) => <path key={i} d={`M${i * 140 - 40} 0C${i * 140 + 30 + 10 * wave(t, 1, i * 0.1)} 260 ${i * 140 - 60} 520 ${i * 140 + 10} 800H${i * 140 + 50}C${i * 140} 520 ${i * 140 + 80 + 10 * wave(t, 1, i * 0.1)} 260 ${i * 140 + 10} 0Z`} fill={i % 2 ? '#5863d6' : '#070a26'} opacity={0.12} />)}
        <path d="M0 800H1920V1080H0Z" fill="url(#fl)" />
        {/* orbit */}
        <ellipse cx={CX} cy={CY + 20} rx={430} ry={54} fill="none" stroke="#e3b04b" strokeWidth={3} strokeDasharray="4 15" opacity={0.6} strokeDashoffset={-t * 19 * 6} />
        {[0, Math.PI].map((o, j) => Array.from({length: 34}, (_, i) => { const k = i / 34, [x, y] = tr(o, k), [x2, y2] = tr(o, k + 1 / 34); return <path key={`${j}${i}`} d={`M${x} ${y}L${x2} ${y2}`} stroke={j ? '#ff5f75' : '#7fbaff'} strokeWidth={16 * (1 - k)} strokeLinecap="round" opacity={0.55 * (1 - k)} />; }))}
        {/* slot telefon */}
        <g transform="translate(960 880)"><rect x={-560} y={-46} width={1120} height={96} rx={48} fill="url(#ed)" /><rect x={-516} y={-45} width={1032} height={5} rx={3} fill="#fff1c4" opacity={0.8} /><rect x={-260} y={-20} width={520} height={44} rx={22} fill="#1a1005" /><rect x={-250} y={-12} width={500} height={28} rx={14} fill="none" stroke={Math.sin(a) > 0 ? '#ff5f75' : '#7fbaff'} strokeWidth={4} opacity={0.55 + 0.35 * wave(t, 6)} /><circle cx={-330} cy={2} r={10} fill="#1a1005" /><circle cx={430} cy={2} r={19} fill="#5e3d0c" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-480 + i * 26} cy={2} r={7} fill="#1a1005" />)}</g>
        {cards.map((q) => <g key={q.o}><circle cx={q.x} cy={q.y} r={420 * q.s} fill={q.bad ? 'url(#gr)' : 'url(#gb)'} opacity={0.75} /><Card x={q.x} y={q.y - 20} s={q.s * 0.82} turn={q.turn} rz={q.rz} c={q.bad ? 'url(#re)' : 'url(#bl)'} id={q.bad ? 'k1' : 'k2'} bad={q.bad} t={t} /></g>)}
        {DUST.map((d, i) => <circle key={i} cx={d.x + 24 * wave(t, 1, d.p)} cy={d.y + 24 * wave(t, 1, d.p + 0.3)} r={d.s} fill="#ffe2a0" opacity={0.25 + 0.25 * wave(t, 2, d.p)} />)}
      </svg>
    </AbsoluteFill>
  );
};
