import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bola kaca iridesen pastel: mesin gula-gula berisi bola syiling/buah berpusar; satu bola bergolek turun pilin ke dulang. */
const r = mulberry32(58), X = 1230, CY = 390, R = 300;
const COL = [['#ffe9a8', '#f5b93e', '#b8790f'], ['#ffd0d8', '#ff7f97', '#c9425f'], ['#cdf5d8', '#6fd29a', '#2f9563'], ['#cfe6ff', '#6fb0f5', '#2f6fbe'], ['#e8d6ff', '#b08cf0', '#6f49bd'], ['#ffdcc0', '#ff9f66', '#cf6028']];
const B = Array.from({length: 74}, (_, i) => { const row = Math.floor(i / 9), y = 232 - row * 50, hw = Math.sqrt(Math.max(0, (R - 34) ** 2 - y * y)); return {x: (((i % 9) + (row % 2 ? 0.5 : 0) + 0.3) / 9.2 - 0.5) * 2 * hw, y: y + (r() - 0.5) * 10, k: Math.floor(r() * 6), ic: Math.floor(r() * 5), a: r() * 360, p: r(), row}; }).filter((b) => b.x * b.x + b.y * b.y < (R - 32) ** 2 && b.row < 7);
const BB = Array.from({length: 18}, () => ({x: r() * W, y: r() * H, s: 24 + r() * 100, p: r()}));
const Ball: React.FC<{k: number; ic: number; s?: number; a: number}> = ({k, ic, s = 36, a}) => <g><circle r={s} fill={`url(#c${k})`} /><g transform={`rotate(${a}) scale(${s / 36})`} fill="#fff" opacity={0.92}>{ic === 0 ? <path d="M0 -17L5 -5L17 -5L7 3L11 15L0 7L-11 15L-7 3L-17 -5L-5 -5Z" /> : ic === 1 ? <><circle cy={3} r={12} /><path d="M0 -8q2 -9 10 -10" stroke="#fff" strokeWidth={4} fill="none" /></> : ic === 2 ? <path d="M-15 6C-17 -10 15 -10 15 6C15 13 -15 13 -15 6ZM-7 -5v7M0 -6v7M7 -5v7" stroke={COL[k][1]} strokeWidth={2} /> : ic === 3 ? <path d="M0 -17C11 -1 14 4 14 8A14 13 0 0 1 -14 8C-14 4 -11 -1 0 -17Z" /> : <path d="M4 -17L-11 3H-1L-4 17L11 -3H1Z" />}</g><ellipse cx={-s * 0.34} cy={-s * 0.42} rx={s * 0.3} ry={s * 0.18} transform={`rotate(-34 ${-s * 0.34} ${-s * 0.42})`} fill="#fff" opacity={0.85} /></g>;

export const W184GumballPrices: React.FC = () => {
  const t = useT(), K = 4, s = t * K, n = Math.floor(s) % K, u = s - Math.floor(s), sh = u > 0.08 && u < 0.36 ? Math.sin((u - 0.08) * 90) * 3 * Math.sin(((u - 0.08) / 0.28) * Math.PI) : 0, turn = u < 0.3 ? (1 - Math.cos((Math.PI * u) / 0.3)) / 2 : 1;
  const path = (v: number) => { if (v < 0.62) { const q = v / 0.62, a = q * TAU * 2; return {x: X + Math.sin(a) * 86, y: 742 + q * 130, z: Math.cos(a)}; } const q = (v - 0.62) / 0.38; return {x: X - 10 - q * 230 + Math.sin(q * Math.PI * 2) * 0, y: 874 + q * 64 - Math.abs(Math.sin(q * Math.PI * 2)) * 26 * (1 - q), z: 1}; };
  const v = Math.min(1, Math.max(0, (u - 0.24) / 0.6)), bp = path(v), bk = (n * 2 + 1) % 6;
  return (
    <AbsoluteFill style={{background: '#e6defb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe3ee" /><stop offset=".45" stopColor="#e4ddff" /><stop offset="1" stopColor="#c3e9f5" /></linearGradient>{COL.map((c, i) => <radialGradient key={i} id={`c${i}`} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor={c[0]} /><stop offset=".5" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}<radialGradient id="gl" cx=".4" cy=".35" r=".68"><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset=".84" stopColor="#c8e6ff" stopOpacity=".25" /><stop offset=".94" stopColor="#ffc6ea" stopOpacity=".4" /><stop offset="1" stopColor="#fff" stopOpacity=".85" /></radialGradient><linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9517c" /><stop offset=".28" stopColor="#ffa6c2" /><stop offset=".6" stopColor="#f2719a" /><stop offset="1" stopColor="#b8386a" /></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a9a4c4" /><stop offset=".35" stopColor="#ffffff" /><stop offset="1" stopColor="#8f88b0" /></linearGradient><radialGradient id="bb" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset=".6" stopColor="#fff" stopOpacity=".07" /><stop offset=".9" stopColor="#ffb8e6" stopOpacity=".28" /><stop offset="1" stopColor="#a8dcff" stopOpacity=".75" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#6a4a9a" stopOpacity=".45" /><stop offset="1" stopColor="#6a4a9a" stopOpacity="0" /></radialGradient><clipPath id="gb"><circle cx={X} cy={CY} r={R - 8} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />{BB.map((b, i) => { const y = (((b.y / H - t * 1 + b.p) % 1) + 1) % 1; return <circle key={i} cx={b.x + wave(t, 2, b.p) * 20} cy={y * (H + 260) - 130} r={b.s} fill="url(#bb)" opacity={0.75} />; })}
        <ellipse cx={X} cy={1006} rx={430} ry={44} fill="url(#sh)" />
        <g transform={`rotate(${sh * 0.25} ${X} 1000)`}>
          {/* kaki + menara lutsinar */}
          <path d={`M${X - 210} 1000C${X - 214} 960 ${X - 170} 936 ${X - 120} 930H${X + 120}C${X + 170} 936 ${X + 214} 960 ${X + 210} 1000Z`} fill="url(#bd)" /><rect x={X - 226} y={986} width={452} height={26} rx={13} fill="#a02e5c" />
          <rect x={X - 126} y={700} width={252} height={236} rx={24} fill="#fff" opacity={0.45} /><rect x={X - 20} y={712} width={40} height={216} fill="url(#mt)" />
          {/* landasan pilin */}
          {[0, 1].map((f) => <g key={f}>{Array.from({length: 48}, (_, i) => { const q0 = i / 48, q1 = (i + 1) / 48, a = q0 * TAU * 2, z = Math.cos(a + 0.06) > 0; if ((f === 1) !== z) return null; return <path key={i} d={`M${X + Math.sin(a) * 86} ${776 + q0 * 130}L${X + Math.sin(q1 * TAU * 2) * 86} ${776 + q1 * 130}`} stroke={f ? '#b08cf0' : '#8a68c9'} strokeWidth={f ? 19 : 14} strokeLinecap="round" />; })}{v > 0 && v < 0.62 && ((bp.z > 0) === (f === 1)) && <g transform={`translate(${bp.x} ${bp.y})`}><Ball k={bk} ic={n % 5} s={29} a={v * 1400} /></g>}</g>)}
          <rect x={X - 126} y={700} width={252} height={236} rx={24} fill="none" stroke="#fff" strokeWidth={7} opacity={0.9} /><path d={`M${X - 104} 728V900`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.9} />
          {/* leher + tombol */}
          <path d={`M${X - 190} 640H${X + 190}L${X + 158} 716H${X - 158}Z`} fill="url(#bd)" /><rect x={X - 204} y={626} width={408} height={30} rx={15} fill="url(#mt)" /><g transform={`translate(${X + 60} 684) rotate(${(n + turn) * 180})`}><circle r={29} fill="url(#mt)" stroke="#8f88b0" strokeWidth={3} /><rect x={-24} y={-7} width={48} height={14} rx={7} fill="#7a5fb8" /></g><rect x={X - 100} y={676} width={84} height={18} rx={9} fill="#8a2452" /><ellipse cx={X - 58} cy={685} rx={22} ry={4} fill="#ffd15c" opacity={u < 0.1 ? 1 - u * 10 : 0} />
          {u > 0.9 && <g transform={`translate(${X - 58} ${680 - (1 - u) * 900}) scale(${0.3 + 0.7 * Math.abs(Math.cos(u * 40))} 1)`}><circle r={25} fill="url(#c0)" stroke="#b8790f" strokeWidth={3} /></g>}
          {/* bola kaca besar */}
          <circle cx={X} cy={CY} r={R} fill="#fff" opacity={0.38} /><g clipPath="url(#gb)">{B.map((b, i) => { const j = sh * (0.7 + b.p) * (i % 2 ? 1 : -1); return <g key={i} transform={`translate(${X + b.x + j * 1.5 + wave(t, 1, b.p) * 1.5} ${CY + b.y + Math.abs(j) * -1.6})`}><Ball k={b.k} ic={b.ic} a={b.a + wave(t, 1, b.p) * 12 + sh * 4} /></g>; })}<path d={`M${X - R} ${CY + 160}Q${X} ${CY + 260} ${X + R} ${CY + 160}V${CY + R}H${X - R}Z`} fill="#6a4a9a" opacity={0.16} /></g>
          <circle cx={X} cy={CY} r={R} fill="url(#gl)" /><circle cx={X} cy={CY} r={R} fill="none" stroke="#fff" strokeWidth={6} opacity={0.9} /><path d={`M${X - 236} ${CY - 70}A246 246 0 0 1 ${X - 90} ${CY - 230}`} stroke="#fff" strokeWidth={27} fill="none" strokeLinecap="round" opacity={0.85} /><circle cx={X - 240} cy={CY - 10} r={13} fill="#fff" opacity={0.85} /><path d={`M${X + 230} ${CY + 90}A248 248 0 0 1 ${X + 140} ${CY + 204}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.55} />
          <path d={`M${X - 110} ${CY - R + 22}C${X - 90} ${CY - R - 38} ${X + 90} ${CY - R - 38} ${X + 110} ${CY - R + 22}Z`} fill="url(#bd)" /><circle cx={X} cy={CY - R - 34} r={23} fill="url(#mt)" />
          {/* dulang keluar */}
          <path d={`M${X - 40} 902C${X - 120} 900 ${X - 180} 940 ${X - 210} 968H${X - 330}V990H${X - 150}Z`} fill="url(#mt)" /><path d={`M${X - 340} 936V984Q${X - 340} 996 ${X - 326} 996H${X - 196}`} stroke="#8f88b0" strokeWidth={13} fill="none" strokeLinecap="round" />
        </g>
        {v >= 0.62 && <g transform={`translate(${bp.x - 40} ${bp.y + 4}) scale(${u > 0.93 ? Math.max(0, 1 - (u - 0.93) / 0.07) : 1})`}><Ball k={bk} ic={n % 5} s={29} a={-v * 900} /></g>}
      </svg>
    </AbsoluteFill>
  );
};
