import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Menara letak kereta putar: palet kereta beredar menegak seperti roda Ferris, satu palet merah terkunci. */
const R = 150, HL = 250, CX = 960, CY = 444, PER = 4 * HL + TAU * R, N = 12;
const at = (u: number): [number, number] => { let s = (((u % 1) + 1) % 1) * PER; if (s < 2 * HL) return [CX - R, CY + HL - s]; s -= 2 * HL; if (s < Math.PI * R) { const a = Math.PI + s / R; return [CX + Math.cos(a) * R, CY - HL + Math.sin(a) * R]; } s -= Math.PI * R; if (s < 2 * HL) return [CX + R, CY - HL + s]; s -= 2 * HL; const a = s / R; return [CX + Math.cos(a) * R, CY + HL + Math.sin(a) * R]; };
const COL = ['#ff8f6b', '#5fc2c9', '#ffd25e', '#8f7bd8', '#7fcf8a', '#f07fa8', '#e8433f', '#6fa8ec', '#ffb055', '#5fc2c9', '#c6d0dc', '#8f7bd8'];
const Pal: React.FC<{c: string; bad: boolean; sw: number; t: number; k: number}> = ({c, bad, sw, t, k}) => <g transform={`rotate(${sw})`}>
  <path d="M0 -8L-92 26M0 -8L92 26" stroke="#4a3f78" strokeWidth={7} /><path d="M-96 24V96M96 24V96" stroke="#4a3f78" strokeWidth={8} /><rect x={-106} y={92} width={212} height={14} rx={5} fill={bad ? '#e8433f' : '#4a3f78'} /><path d="M-106 26H106" stroke="#4a3f78" strokeWidth={8} strokeLinecap="round" />
  {/* kereta dari hadapan / sisi berselang */}
  {k % 2 ? <g><path d="M-58 90V66Q-58 54 -46 52L-34 34Q-30 28 -22 28H22Q30 28 34 34L46 52Q58 54 58 66V90Z" fill={c} /><path d="M-36 52L-27 38Q-25 36 -21 36H21Q25 36 27 38L36 52Z" fill="#e6f4fb" /><circle cx={-42} cy={67} r={7} fill="#fff6cf" /><circle cx={42} cy={67} r={7} fill="#fff6cf" /><rect x={-24} y={64} width={48} height={11} rx={5} fill="#2d2650" opacity={0.7} /><rect x={-54} y={84} width={20} height={9} fill="#2d2650" /><rect x={34} y={84} width={20} height={9} fill="#2d2650" /></g>
    : <g><path d="M-84 82V66Q-84 56 -72 54L-46 51L-28 35Q-24 31 -16 31H22Q32 31 38 37L52 52L74 57Q84 60 84 70V82Z" fill={c} /><path d="M-36 51L-22 38H0V51ZM8 51V38H22Q28 38 32 42L40 51Z" fill="#e6f4fb" />{[-48, 48].map((x) => <g key={x}><circle cx={x} cy={81} r={13} fill="#2d2650" /><circle cx={x} cy={81} r={6} fill="#d9d2f2" /></g>)}<rect x={76} y={63} width={8} height={7} rx={3} fill="#fff6cf" /></g>}
  {bad && <g transform={`translate(0 8) scale(${1 + 0.1 * wave(t, 6)})`}><circle r={29} fill="#e8433f" stroke="#fff" strokeWidth={5} /><rect x={-12} y={-3} width={24} height={17} rx={4} fill="#fff" /><path d="M-7 -3V-9A7 7 0 0 1 7 -9V-3" stroke="#fff" strokeWidth={5} fill="none" /></g>}</g>;

export const Y373RotaryParking: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cdbff2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9a7ec" /><stop offset="1" stopColor="#f3dff0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#b)" /><circle cx={1470} cy={270} r={130} fill="#ffe08a" /><circle cx={1470} cy={270} r={180 + 8 * wave(t, 1)} fill="#ffe08a" opacity={0.25} />
        {[[180, 190, 1], [560, 110, 0.7], [1700, 420, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 50 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} fill="#fff" opacity={0.75}><rect x={-110} y={0} width={220} height={40} rx={20} /><rect x={-60} y={-28} width={130} height={50} rx={25} /></g>)}
        {/* bandar geometri */}
        {Array.from({length: 15}, (_, i) => { const x = i * 136 - 40, h = 190 + ((i * 97) % 260); return <g key={i}><path d={`M${x} 930V${930 - h}H${x + 118}V930Z`} fill={['#a893e0', '#b8a5ea', '#9a84d6'][i % 3]} />{i % 3 === 0 && <path d={`M${x} ${930 - h}L${x + 59} ${884 - h}L${x + 118} ${930 - h}Z`} fill="#9a84d6" />}{i % 3 === 1 && <path d={`M${x + 20} ${930 - h}A39 39 0 0 1 ${x + 98} ${930 - h}Z`} fill="#a893e0" />}{Array.from({length: Math.floor(h / 46)}, (_, j) => [0, 1, 2].map((k) => <rect key={`${j}${k}`} x={x + 16 + k * 32} y={948 - h + j * 46} width={20} height={24} rx={3} fill={(i * 7 + j * 3 + k * 5) % 4 ? '#cbbcf3' : '#ffe9ad'} opacity={(i * 7 + j * 3 + k * 5) % 4 ? 0.6 : 0.75 + 0.25 * wave(t, 2, i * 0.13 + j * 0.2)} />))}</g>; })}
        <path d="M0 930H1920V1080H0Z" fill="#6a5aa8" /><path d="M0 932H1920" stroke="#f3dff0" strokeWidth={6} /><path d="M0 1010H1920" stroke="#ffe08a" strokeWidth={8} strokeDasharray="60 44" />
        {/* rangka menara */}
        <path d={`M${CX - 320} 930L${CX - 286} 40H${CX + 286}L${CX + 320} 930Z`} fill="#fff" opacity={0.42} /><path d={`M${CX - 320} 930L${CX - 286} 40H${CX + 286}L${CX + 320} 930`} fill="none" stroke="#4a3f78" strokeWidth={18} strokeLinejoin="round" />{Array.from({length: 5}, (_, i) => { const y = 40 + i * 178, w = 286 + i * 6.8, w2 = w + 6.8; return <g key={i}><path d={`M${CX - w} ${y}L${CX + w2} ${y + 178}M${CX + w} ${y}L${CX - w2} ${y + 178}`} stroke="#8f7bd8" strokeWidth={6} opacity={0.55} /><path d={`M${CX - w2} ${y + 178}H${CX + w2}`} stroke="#4a3f78" strokeWidth={7} opacity={0.7} /></g>; })}
        {/* rantai + gear */}
        <path d={`M${CX - R} ${CY + HL}V${CY - HL}A${R} ${R} 0 0 1 ${CX + R} ${CY - HL}V${CY + HL}A${R} ${R} 0 0 1 ${CX - R} ${CY + HL}Z`} fill="none" stroke="#4a3f78" strokeWidth={17} /><path d={`M${CX - R} ${CY + HL}V${CY - HL}A${R} ${R} 0 0 1 ${CX + R} ${CY - HL}V${CY + HL}A${R} ${R} 0 0 1 ${CX - R} ${CY + HL}Z`} fill="none" stroke="#ffd25e" strokeWidth={7} pathLength={720} strokeDasharray="4 4" strokeDashoffset={-t * 720} />
        {[-HL, HL].map((q) => <g key={q} transform={`translate(${CX} ${CY + q}) rotate(${t * 360 * 2})`}>{Array.from({length: 16}, (_, k) => <rect key={k} x={-10} y={-R + 2} width={20} height={26} rx={5} fill="#8f7bd8" transform={`rotate(${k * 22.5})`} />)}<circle r={R - 20} fill="#8f7bd8" /><circle r={R - 44} fill="#cbbcf3" />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M-9 0L-15 -${R - 34}H15L9 0Z`} fill="#8f7bd8" transform={`rotate(${a})`} />)}<circle r={30} fill="#4a3f78" /><circle r={12} fill="#ffd25e" /></g>)}
        {Array.from({length: N}, (_, i) => ({i, p: at(t + i / N)})).sort((a, b) => b.p[1] - a.p[1]).map(({i, p}) => <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(0.84)`}><circle r={13} fill="#ffd25e" stroke="#4a3f78" strokeWidth={5} /><Pal c={COL[i]} bad={i === 6} sw={3.4 * wave(t, 3, i / N)} t={t} k={i} /></g>)}
        {/* pangkalan + gerai */}
        <path d={`M${CX - 350} 930V880H${CX + 350}V930Z`} fill="#4a3f78" /><path d={`M${CX - 350} 886H${CX + 350}`} stroke="#8f7bd8" strokeWidth={8} />{Array.from({length: 9}, (_, i) => <circle key={i} cx={CX - 300 + i * 75} cy={910} r={9} fill={i === Math.floor(t * 36) % 9 ? '#ffe08a' : '#6a5aa8'} />)}
        <g transform="translate(1400 930)"><rect x={-60} y={-150} width={120} height={150} fill="#fff" /><path d="M-76 -150H76L60 -186H-60Z" fill="#e8433f" /><rect x={-40} y={-124} width={80} height={56} rx={6} fill="#5fc2c9" /><path d={`M-28 -96${Array.from({length: 7}, (_, k) => `L${-28 + (k + 1) * 8} ${-96 + 14 * wave(t, 9, k * 0.31)}`).join('')}`} stroke="#fff" strokeWidth={5} fill="none" /></g>
        <g transform="translate(470 930)"><path d="M-7 0V-150H7V0Z" fill="#4a3f78" /><g transform={`rotate(${-26 + 26 * wave(t, 2)} 0 -140)`}><rect x={-8} y={-148} width={220} height={16} rx={6} fill="#fff" />{[0, 1, 2, 3].map((i) => <rect key={i} x={24 + i * 48} y={-148} width={24} height={16} fill="#e8433f" />)}</g><circle cy={-140} r={14} fill="#ffd25e" /></g>
      </svg>
    </AbsoluteFill>
  );
};
