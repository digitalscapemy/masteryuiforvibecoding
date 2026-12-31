import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mekanikal keluli: turet mesin tablet berputar; penebuk atas dan bawah naik turun ikut sesondol, tablet kuning keluar melalui pelongsor. */
const N = 16;
export const D267RotaryPress: React.FC = () => {
  const t = useT(), RX = 430, RY = 104, CX = 900, rot = t * TAU; // satu pusingan penuh
  const S = Array.from({length: N}, (_, i) => {const a = (i / N) * TAU + rot, x = Math.cos(a) * RX, z = Math.sin(a), q = (((a + TAU * 2.5 - 0.9) % TAU) - Math.PI) / 0.42, pr = Math.exp(-(q ** 2)); return {x, z, y: z * RY, pr, i, a};}).sort((p, q) => p.z - q.z);
  const ring = (y: number, h: number, rx: number, ry: number, a: string, b: string) => <><path d={`M${-rx} ${y}V${y + h}A${rx} ${ry} 0 0 0 ${rx} ${y + h}V${y}Z`} fill={`url(#${a})`} /><ellipse cy={y} rx={rx} ry={ry} fill={b} /></>;
  const punch = (s: (typeof S)[0], up: boolean) => {const d = up ? -150 + s.pr * 62 : 176 - s.pr * 40 - Math.max(0, Math.cos(s.a - 2.6)) ** 8 * 52, k = 0.82 + (s.z + 1) * 0.12; return <g transform={`translate(${s.x} ${s.y + d}) scale(${k})`}><rect x={-19} y={up ? -96 : -20} width={38} height={116} rx={7} fill="url(#st)" /><rect x={-28} y={up ? -112 : 78} width={56} height={30} rx={8} fill="url(#st)" /><rect x={-12} y={up ? 16 : -44} width={24} height={34} fill="url(#s2)" /></g>;};
  return (
    <AbsoluteFill style={{background: '#26323c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.47" cy="0.45" r="0.8"><stop offset="0" stopColor="#8b9fae" /><stop offset="0.5" stopColor="#465867" /><stop offset="1" stopColor="#1a242c" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#66757f" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="0.55" stopColor="#b6c3cb" /><stop offset="1" stopColor="#4c5a64" /></linearGradient>
          <linearGradient id="s2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3f4b54" /><stop offset="0.35" stopColor="#d9e2e8" /><stop offset="1" stopColor="#2f3a42" /></linearGradient>
          <linearGradient id="di" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4c5a64" /><stop offset="0.16" stopColor="#cfdae1" /><stop offset="0.3" stopColor="#8696a1" /><stop offset="0.52" stopColor="#f4f8fa" /><stop offset="0.72" stopColor="#7d8d98" /><stop offset="0.9" stopColor="#c2ced6" /><stop offset="1" stopColor="#3f4b54" /></linearGradient>
          <linearGradient id="ye" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b97a00" /><stop offset="0.3" stopColor="#ffd84a" /><stop offset="1" stopColor="#c58400" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#0b1116" stopOpacity="0.7" /><stop offset="1" stopColor="#0b1116" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0V860`} stroke="#1a242c" strokeWidth={3} opacity={0.35} />)}
        <path d="M0 900H1920V1080H0Z" fill="#2f3c47" /><path d="M0 900H1920" stroke="#7f93a2" strokeWidth={6} /><ellipse cx={CX} cy={980} rx={620} ry={56} fill="url(#sh)" />
        <g transform={`translate(${CX} 560)`}>
          {/* tapak + tiang */}
          {ring(300, 110, 520, 120, 'di', '#93a4b0')}{ring(262, 44, 300, 66, 's2', '#b6c3cb')}
          {[-560, 560].map((x) => <g key={x}><rect x={x - 26} y={-420} width={52} height={760} rx={10} fill="url(#st)" /><rect x={x - 40} y={-300} width={80} height={30} rx={8} fill="url(#ye)" /><rect x={x - 40} y={180} width={80} height={30} rx={8} fill="url(#ye)" /></g>)}
          <rect x={-30} y={-420} width={60} height={680} fill="url(#s2)" />
          {/* belakang */}
          {S.filter((s) => s.z < 0).map((s) => <g key={s.i}>{punch(s, false)}{punch(s, true)}</g>)}
          {/* cakera acuan */}
          {ring(-16, 62, 520, 132, 'di', '#cbd6dd')}<ellipse cy={-16} rx={520} ry={132} fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} /><ellipse cy={-16} rx={330} ry={76} fill="#9fb0bb" /><ellipse cy={-16} rx={330} ry={76} fill="none" stroke="#6f818d" strokeWidth={5} />
          {Array.from({length: 24}, (_, i) => {const a = (i / 24) * TAU + rot; return <ellipse key={i} cx={Math.cos(a) * 290} cy={-16 + Math.sin(a) * 65} rx={8} ry={4} fill="#4c5a64" />;})}
          {S.map((s) => <g key={s.i} transform={`translate(${s.x} ${s.y - 16})`}><ellipse rx={27} ry={10} fill="#2f3a42" /><ellipse cy={3} rx={20} ry={6.5} fill={s.pr > 0.4 || Math.cos(s.a - 0.9) > 0 ? '#ffd84a' : '#d9a81c'} opacity={0.95} /></g>)}
          <ellipse cy={-20} rx={120} ry={34} fill="#7d8d98" />{ring(-150, 134, 104, 28, 'di', '#cbd6dd')}
          {/* suapan serbuk */}
          <g transform="translate(-300 -40)"><path d="M-64 -250H64L30 -110V10H-30V-110Z" fill="#d6ecf5" opacity={0.6} stroke="#e9f6fb" strokeWidth={5} /><path d={`M-52 ${-200 + 5 * wave(t, 3)}Q0 ${-216 - 5 * wave(t, 3)} 52 ${-200 + 5 * wave(t, 3)}L26 -108V8H-26V-108Z`} fill="#ffd84a" /><ellipse cy={-250} rx={64} ry={14} fill="none" stroke="#e9f6fb" strokeWidth={6} />{Array.from({length: 18}, (_, i) => {const u = (t * 6 + i / 18) % 1; return <circle key={i} cx={((i * 37) % 44) - 22} cy={-100 + u * 110} r={4} fill="#fff3b8" opacity={0.8} />;})}</g>
          {/* penggelek tekan */}
          <g transform="translate(262 -300)"><circle r={78} fill="url(#di)" /><circle r={78} fill="none" stroke="#39454e" strokeWidth={5} /><g transform={`rotate(${t * 360 * 5})`}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={46} r={12} transform={`rotate(${k * 72})`} fill="#4c5a64" />)}</g><circle r={18} fill="url(#ye)" /></g>
          {S.filter((s) => s.z >= 0).map((s) => <g key={s.i}>{punch(s, true)}</g>)}
          {ring(-380, 60, 560, 118, 'di', '#a9b9c4')}<path d="M-558 -352A560 118 0 0 0 558 -352" stroke="url(#ye)" strokeWidth={20} fill="none" />
          {/* depan bawah */}
          <path d="M-520 -16V46A520 132 0 0 0 520 46V-16A520 132 0 0 1 -520 -16Z" fill="url(#di)" />{Array.from({length: 40}, (_, i) => {const a = (i / 40) * TAU + rot; return Math.sin(a) > 0 ? <rect key={i} x={Math.cos(a) * 520 - 5} y={8 + Math.sin(a) * 132} width={10} height={24} rx={3} fill="#4c5a64" opacity={0.6} /> : null;})}
          {S.filter((s) => s.z >= 0).map((s) => <g key={s.i} transform="translate(0 22)">{punch(s, false)}</g>)}
          {/* pelongsor tablet */}
          <path d="M410 96L820 250V292L400 146Z" fill="url(#di)" /><path d="M430 84L840 236L820 252L410 98Z" fill="#dfe7ec" />
          {Array.from({length: 7}, (_, i) => {const u = (i + ((t * N) % 1)) / 7, x = 420 + u * 420, y = 84 + u * 152 + (u > 0.94 ? ((u - 0.94) / 0.06) ** 2 * 60 : 0); return <g key={i} transform={`translate(${x} ${y - 14})`} opacity={u > 0.94 ? 1 - (u - 0.94) / 0.06 : Math.min(1, u * 8)}><path d="M-27 -4V8A27 12 0 0 0 27 8V-4Z" fill="#d19a0a" /><ellipse cy={-4} rx={27} ry={12} fill="#ffe27a" /><path d="M-14 -4H14" stroke="#d19a0a" strokeWidth={4} /></g>;})}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
