import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rak makmal: enam tiub kaca sebagai carta bar; cecair surut bergilir dari kiri ke kanan melalui muncung bawah, kemudian diisi semula. */
const r = mulberry32(41), COL = [['#3a7bff', '#8fb8ff'], ['#5a6bff', '#a9b2ff'], ['#7e5cf5', '#c0adff'], ['#a94de8', '#dcaeff'], ['#d43fb4', '#ffb0e6'], ['#f0407e', '#ffb3cb']];
const TB = COL.map((c, i) => ({x: 200 + i * 172, c, full: [560, 500, 520, 430, 360, 300][i], low: [300, 230, 170, 120, 70, 34][i], b: Array.from({length: 13}, () => ({x: r() * 74 - 37, p: r(), s: 4 + r() * 8, k: 1 + Math.floor(r() * 3)}))}));
const TOP = 150, BOT = 800, RW = 58;
export const W041GlassTubes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#f4f8fd 0%, #e3ebf6 70%, #cdd9ea 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          {COL.map((c, i) => <linearGradient key={i} id={'w41l' + i} x1="0" x2="1"><stop offset="0" stopColor={c[0]} /><stop offset=".35" stopColor={c[1]} /><stop offset=".6" stopColor={c[0]} /><stop offset="1" stopColor={c[0]} stopOpacity=".85" /></linearGradient>)}
          <linearGradient id="w41g" x1="0" x2="1"><stop offset="0" stopColor="#9fb6d4" stopOpacity=".55" /><stop offset=".12" stopColor="#fff" stopOpacity=".75" /><stop offset=".25" stopColor="#fff" stopOpacity=".1" /><stop offset=".8" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor="#8fa8c8" stopOpacity=".6" /></linearGradient>
          <linearGradient id="w41m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".4" stopColor="#d3dce8" /><stop offset="1" stopColor="#92a3ba" /></linearGradient>
          <linearGradient id="w41f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbe5f2" /><stop offset="1" stopColor="#b8c8de" /></linearGradient>
        </defs>
        {Array.from({length: 7}, (_, i) => <rect key={i} x={i * 300 - 30} y={0} width={150} height={930} fill="#fff" opacity={0.35} />)}
        <rect y={930} width={W} height={150} fill="url(#w41f)" /><path d="M0 932H1920" stroke="#fff" strokeWidth={5} />
        <rect x={96} y={250} width={1068} height={34} rx={10} fill="url(#w41m)" /><rect x={96} y={640} width={1068} height={34} rx={10} fill="url(#w41m)" />
        {TB.map((b, i) => {
          const v = (t - i * 0.055 + 1) % 1, q = v < 0.5 ? (0.5 - 0.5 * Math.cos(v * TAU)) : 0.5 - 0.5 * Math.cos(v * TAU), lv = b.full + (b.low - b.full) * q, y = BOT - lv, flow = Math.sin(v * TAU), sl = 7 * wave(t, 6, i * 0.2) * (0.4 + Math.abs(flow)), dr = Math.max(0, flow);
          return (
            <g key={i} transform={`translate(${b.x} 0)`}>
              <ellipse cx={14} cy={952} rx={92} ry={16} fill="#6f86a8" opacity={0.3} />
              {dr > 0.04 && <path d={`M-7 ${BOT + 52}h14l${2 + 3 * wave(t, 20)} 84h-18Z`} fill={b.c[0]} opacity={Math.min(1, dr * 2)} />}
              <path d={`M-52 902h104l-8 44h-88Z`} fill={b.c[1]} opacity={0.5} /><path d={`M${-50 + 6 * (1 - q)} ${934 - 22 * q}Q0 ${930 - 22 * q + 4 * wave(t, 12, i / 5)} ${50 - 6 * (1 - q)} ${934 - 22 * q}L44 944H-44Z`} fill={b.c[0]} /><path d="M-54 896H54L45 948H-45Z" fill="none" stroke="#8fa8c8" strokeWidth={5} strokeLinejoin="round" /><path d="M-40 906l5 32" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
              <rect x={-RW} y={TOP} width={RW * 2} height={BOT - TOP + 6} fill="#fff" opacity={0.35} />
              <path d={`M${-RW + 5} ${y + sl}Q${-RW / 2} ${y - sl * 1.6} 0 ${y}T${RW - 5} ${y - sl}V${BOT}Q${RW - 6} ${BOT + 34} 9 ${BOT + 40}V${BOT + 54}H-9V${BOT + 40}Q${-RW + 6} ${BOT + 34} ${-RW + 5} ${BOT}Z`} fill={`url(#w41l${i})`} /><ellipse cy={y} rx={RW - 6} ry={9 + Math.abs(sl) * 0.4} fill={b.c[1]} transform={`rotate(${-sl * 0.9} 0 ${y})`} />
              {b.b.map((k, j) => { const u = (t * k.k + k.p) % 1, yy = BOT - 6 - u * (lv - 14); return <circle key={j} cx={k.x + 8 * wave(t, 3, k.p)} cy={yy} r={k.s * Math.min(1, u * 6, (1 - u) * 8)} fill="#fff" opacity={0.55} />; })}
              <path d={`M${-RW} ${TOP}V${BOT}Q${-RW} ${BOT + 40} -12 ${BOT + 42}V${BOT + 58}H12V${BOT + 42}Q${RW} ${BOT + 40} ${RW} ${BOT}V${TOP}`} fill="url(#w41g)" stroke="#8fa8c8" strokeWidth={5} /><ellipse cy={TOP} rx={RW + 8} ry={13} fill="#eef4fb" stroke="#8fa8c8" strokeWidth={6} />
              <rect x={-RW + 13} y={TOP + 34} width={11} height={BOT - TOP - 70} rx={5} fill="#fff" opacity={0.8} />{Array.from({length: 13}, (_, j) => <path key={j} d={`M${RW - 6} ${TOP + 60 + j * 46}h${j % 3 ? -16 : -30}`} stroke="#5f789c" strokeWidth={3.5} opacity={0.65} />)}
              <rect x={-16} y={BOT + 34} width={32} height={18} rx={5} fill="url(#w41m)" /><g transform={`translate(30 ${BOT + 43}) rotate(${90 * Math.min(1, dr * 3)})`}><rect x={-15} y={-5} width={30} height={10} rx={5} fill="#5f789c" /></g>
            </g>
          );
        })}
        {[96, 1130].map((x) => <rect key={x} x={x} y={190} width={34} height={752} rx={9} fill="url(#w41m)" />)}<rect x={60} y={924} width={104} height={26} rx={9} fill="url(#w41m)" /><rect x={1096} y={924} width={104} height={26} rx={9} fill="url(#w41m)" />
      </svg>
    </AbsoluteFill>
  );
};
