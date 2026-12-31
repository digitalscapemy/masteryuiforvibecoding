import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik: kukusan manti (mantyshnitsa) bertingkat terbuka dan tertutup, wap keluar. */
const CX = 660, RX = 270, RY = 135, BASE = 905;
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * c * (c * (6 * c - 15) + 10); };
const HOLE = (() => { const o: number[][] = []; for (let r = 1; r < 6; r++) for (let i = 0; i < r * 7; i++) { const a = (i / (r * 7)) * TAU; o.push([Math.cos(a) * r * 44, Math.sin(a) * r * 22]); } return o; })();
const DUM = [[0, 0], ...Array.from({length: 7}, (_, i) => [Math.cos((i / 7) * TAU + 0.3) * 172, Math.sin((i / 7) * TAU + 0.3) * 84])].sort((a, b) => a[1] - b[1]);
const STM = (() => { const r = mulberry32(5); return Array.from({length: 26}, () => ({a: r() * TAU, d: 0.3 + r() * 0.8, ph: r(), k: 2, s: 0.7 + r() * 0.7, l: Math.floor(r() * 4)})); })();
const Manti: React.FC<{s: number}> = ({s}) => (<g transform={`scale(${s})`}><ellipse cx={5} cy={16} rx={54} ry={20} fill="#3f4d5c" opacity={0.45} /><path d="M-52 6C-56 -26 -30 -46 0 -46C30 -46 56 -26 52 6C44 26 -44 26 -52 6Z" fill="#f6e6c4" /><path d="M20 -42C46 -30 56 -8 50 8C40 22 14 22 0 21C30 8 34 -20 20 -42Z" fill="#d9bd8c" /><path d="M-40 -22Q-14 -34 0 -48Q14 -34 40 -22M-46 4Q-20 -20 0 -48Q20 -20 46 4" stroke="#c9a56a" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-12 -46C-16 -62 -4 -60 0 -52C4 -60 16 -62 12 -46C6 -38 -6 -38 -12 -46Z" fill="#fff3d8" stroke="#c9a56a" strokeWidth={3} /><path d="M-36 -8Q-32 -24 -18 -30" stroke="#fffaf0" strokeWidth={7} fill="none" strokeLinecap="round" /></g>);
const drum = (y: number, h: number, rx = RX, ry = RY) => `M${CX - rx} ${y - h}V${y}A${rx} ${ry} 0 0 0 ${CX + rx} ${y}V${y - h}A${rx} ${ry} 0 0 1 ${CX - rx} ${y - h}Z`;

export const M089MantiSteamer: React.FC = () => {
  const t = useT(), op = (d: number) => sm((t - d) / 0.24) - sm((t - 0.66 + d * 0.8) / 0.24);
  const T = [{y: BASE - 170, o: op(0.14) * 50}, {y: BASE - 254, o: op(0.09) * 152}, {y: BASE - 338, o: op(0.04) * 254}], lid = {y: BASE - 338, o: op(0) * 390}, any = op(0.06);
  return (
    <AbsoluteFill style={{background: '#8fa9bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="al" x1="0" x2="1"><stop offset="0" stopColor="#6d8194" /><stop offset="0.2" stopColor="#dfe9f0" /><stop offset="0.36" stopColor="#a9bccb" /><stop offset="0.6" stopColor="#c6d5e0" /><stop offset="1" stopColor="#5a6d80" /></linearGradient>
          <linearGradient id="lb" x1="0" x2="1"><stop offset="0" stopColor="#7d92a5" /><stop offset="0.26" stopColor="#f2f7fa" /><stop offset="0.6" stopColor="#b6c7d4" /><stop offset="1" stopColor="#667a8d" /></linearGradient>
          <radialGradient id="st"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#9db5c7" /><path d="M0 0L1920 0V620L960 1080H0Z" fill="#a9c0d0" />
        {Array.from({length: 22}, (_, i) => <path key={i} d={`M${-1200 + i * 190} 1100L${i * 190 + 720} 0`} stroke="#fff" strokeWidth={3} opacity={0.14} />)}
        {/* meja isometrik */}
        <path d={`M${CX} 640L${CX + 560} 920L${CX} 1200L${CX - 560} 920Z`} fill="#f2b73c" /><path d={`M${CX} 668L${CX + 504} 920L${CX} 1172L${CX - 504} 920Z`} fill="none" stroke="#fff0c0" strokeWidth={7} strokeDasharray="30 16" />
        <ellipse cx={CX + 60} cy={BASE + 22} rx={330} ry={150} fill="#a86f12" opacity={0.5} />
        {/* periuk bawah */}
        <path d={drum(BASE, 170)} fill="url(#al)" /><path d={drum(BASE - 128, 20, RX + 4, RY + 2)} fill="#e0503c" /><path d={drum(BASE - 10, 14, RX + 2, RY + 1)} fill="#5a6d80" opacity={0.6} />
        {[-1, 1].map((s) => <path key={s} d={`M${CX + s * (RX - 6)} ${BASE - 104}c${s * 70} -14 ${s * 78} 60 ${s * 2} 54`} stroke="#3f4d5c" strokeWidth={20} fill="none" strokeLinecap="round" />)}
        <ellipse cx={CX} cy={BASE - 170} rx={RX} ry={RY} fill="#eef4f8" /><ellipse cx={CX} cy={BASE - 168} rx={RX - 14} ry={RY - 8} fill="#4a86b0" />{[0, 1, 2].map((i) => { const p = (2 * t + i / 3) % 1; return <ellipse key={i} cx={CX} cy={BASE - 166} rx={30 + p * 210} ry={15 + p * 104} fill="none" stroke="#bfe4f5" strokeWidth={6} opacity={(1 - p) * 0.8} />; })}
        {/* tingkat */}
        {T.map((q, k) => { const y = q.y - q.o; return <g key={k}>
          {STM.filter((s) => s.l === k).map((s, i) => { const p = (t * s.k + s.ph) % 1; return <ellipse key={i} cx={CX + Math.cos(s.a) * RX * (s.d + p * 0.5)} cy={y + 40 + Math.sin(s.a) * RY * s.d - p * 90} rx={(50 + p * 70) * s.s} ry={(40 + p * 50) * s.s} fill="url(#st)" opacity={Math.sin(p * Math.PI) * any} />; })}
          <path d={drum(y, 84)} fill="url(#al)" /><path d={drum(y - 34, 14, RX + 2, RY + 1)} fill="#5a6d80" opacity={0.35} />{Array.from({length: 17}, (_, i) => { const a = Math.PI * (0.06 + (i / 16) * 0.88); return <circle key={i} cx={CX + Math.cos(a) * RX} cy={y - 22 + Math.sin(a) * RY} r={6} fill="#3f4d5c" opacity={0.7} />; })}
          {[-1, 1].map((s) => <path key={s} d={`M${CX + s * (RX - 4)} ${y - 56}c${s * 44} -8 ${s * 50} 38 ${s * 2} 34`} stroke="#3f4d5c" strokeWidth={13} fill="none" strokeLinecap="round" />)}
          <ellipse cx={CX} cy={y - 84} rx={RX} ry={RY} fill="#eef4f8" /><ellipse cx={CX} cy={y - 82} rx={RX - 13} ry={RY - 7} fill="#8ba0b2" /><ellipse cx={CX} cy={y - 74} rx={RX - 20} ry={RY - 13} fill="#b9cad7" />{HOLE.map((h, i) => <ellipse key={i} cx={CX + h[0]} cy={y - 74 + h[1]} rx={7} ry={4} fill="#5a6d80" />)}
          {DUM.map((d, i) => <g key={i} transform={`translate(${CX + d[0]} ${y - 84 + d[1] - Math.abs(wave(t, 3, i * 0.13 + k * 0.2)) * 4 * any})`}><Manti s={0.98} /></g>)}
        </g>; })}
        {/* wap atas */}
        {STM.filter((s) => s.l === 3 || s.l === 0).map((s, i) => { const p = (t * s.k + s.ph) % 1; return <ellipse key={i} cx={CX + Math.cos(s.a) * RX * s.d * 0.8 + Math.sin(p * 6 + i) * 24} cy={lid.y - 84 - lid.o * 0.72 + Math.sin(s.a) * 60 - p * 240} rx={(70 + p * 90) * s.s} ry={(56 + p * 80) * s.s} fill="url(#st)" opacity={Math.sin(p * Math.PI) * any} />; })}
        {/* tudung */}
        <g transform={`translate(0 ${lid.y - 84 - lid.o})`}><path d={`M${CX - RX - 6} 0V14A${RX + 6} ${RY + 3} 0 0 0 ${CX + RX + 6} 14V0Z`} fill="#667a8d" /><path d={`M${CX - RX - 6} 0A${RX + 6} ${RY + 3} 0 0 0 ${CX + RX + 6} 0C${CX + RX} -80 ${CX + 130} -128 ${CX} -132C${CX - 130} -128 ${CX - RX} -80 ${CX - RX - 6} 0Z`} fill="url(#lb)" /><path d={`M${CX - 206} -26C${CX - 190} -70 ${CX - 130} -98 ${CX - 70} -108`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${CX - 206} 46A${RX - 40} ${RY - 26} 0 0 0 ${CX + 206} 46`} stroke="#667a8d" strokeWidth={5} fill="none" opacity={0.6} /><rect x={CX - 13} y={-156} width={26} height={30} fill="#3f4d5c" /><ellipse cx={CX} cy={-164} rx={42} ry={24} fill="#e0503c" /><ellipse cx={CX - 10} cy={-172} rx={16} ry={7} fill="#ffb0a0" /></g>
        {/* mangkuk sos + herba di kanan */}
        <g transform="translate(1080 962)"><ellipse cx={14} cy={20} rx={100} ry={48} fill="#a86f12" opacity={0.45} /><path d="M-92 -10C-88 34 -40 52 0 52C40 52 88 34 92 -10Z" fill="#3f86a8" /><ellipse cy={-10} rx={92} ry={44} fill="#e8f3f8" /><ellipse cy={-8} rx={78} ry={35} fill="#fffaf0" />{[[-30, -14], [8, -2], [34, -18], [-8, -24], [-40, 4]].map((q, i) => <path key={i} transform={`translate(${q[0]} ${q[1]}) rotate(${i * 50 + wave(t, 1, i * 0.2) * 14})`} d="M-10 0Q0 -8 10 0Q0 8 -10 0Z" fill="#4f9a3c" />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
