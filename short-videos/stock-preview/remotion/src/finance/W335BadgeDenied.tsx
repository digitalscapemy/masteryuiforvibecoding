import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pas pekerja ditolak pembaca akses: kad kaca menghampiri, gelang bertukar merah, bergegar dan berundur. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
export const W335BadgeDenied: React.FC = () => {
  const t = useT(), near = ss((t - 0.08) / 0.24) * (1 - ss((t - 0.66) / 0.26)), deny = ss((t - 0.33) / 0.02) * (1 - ss((t - 0.68) / 0.08)), scan = t > 0.22 && t < 0.34 ? Math.sin(((t - 0.22) / 0.12) * Math.PI) : 0;
  const shk = deny * Math.exp(-Math.max(0, t - 0.34) * 16) * 18 * Math.sin(t * TAU * 60), cx = 830 + near * 210, cy = 690 - near * 90 + 9 * wave(t, 2), RX = 1370, RY = 540;
  const col = deny > 0.5 ? '#ff3b58' : scan > 0.1 ? '#ffd36a' : '#8f7bff';
  return (
    <AbsoluteFill style={{background: '#150a2e'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b335" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b1259" /><stop offset=".55" stopColor="#1a0c3a" /><stop offset="1" stopColor="#0b0520" /></linearGradient><radialGradient id="v335"><stop offset="0" stopColor="#7b4dff" stopOpacity=".85" /><stop offset="1" stopColor="#7b4dff" stopOpacity="0" /></radialGradient><radialGradient id="m335"><stop offset="0" stopColor="#ff3f8f" stopOpacity=".75" /><stop offset="1" stopColor="#ff3f8f" stopOpacity="0" /></radialGradient><radialGradient id="r335"><stop offset="0" stopColor="#ff2d4a" stopOpacity=".8" /><stop offset="1" stopColor="#ff2d4a" stopOpacity="0" /></radialGradient>
        <linearGradient id="g335" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".4" /><stop offset=".45" stopColor="#c9b6ff" stopOpacity=".13" /><stop offset="1" stopColor="#fff" stopOpacity=".2" /></linearGradient><linearGradient id="e335" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".5" stopColor="#fff" stopOpacity=".15" /><stop offset="1" stopColor="#fff" stopOpacity=".6" /></linearGradient><linearGradient id="k335" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a98bff" /><stop offset="1" stopColor="#ff6fae" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b335)" /><circle cx={1540 + 40 * wave(t, 1)} cy={260} r={520} fill="url(#v335)" opacity={0.75} /><circle cx={860} cy={940 + 40 * wave(t, 1, 0.3)} r={480} fill="url(#m335)" opacity={0.5} />
      {/* pintu kaca berjalur */}
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${140 + i * 290} -20L${-60 + i * 290} 1100`} stroke="#fff" strokeWidth={i % 2 ? 3 : 90} opacity={i % 2 ? 0.2 : 0.02} />)}
      <circle cx={RX} cy={RY} r={620} fill="url(#r335)" opacity={deny * (0.6 + 0.3 * wave(t, 12))} />
      {/* pembaca */}
      <g transform={`translate(${RX} ${RY})`}><rect x={-230} y={-350} width={460} height={700} rx={70} fill="#080316" opacity={0.45} transform="translate(22 30)" /><rect x={-230} y={-350} width={460} height={700} rx={70} fill="#2a1a55" fillOpacity={0.72} /><rect x={-230} y={-350} width={460} height={700} rx={70} fill="url(#g335)" /><rect x={-230} y={-350} width={460} height={700} rx={70} fill="none" stroke="url(#e335)" strokeWidth={4} />
        <circle cy={-60} r={158} fill="#0c0524" fillOpacity={0.55} /><circle cy={-60} r={158} fill="none" stroke={col} strokeWidth={28} opacity={0.18} /><circle cy={-60} r={158} fill="none" stroke={col} strokeWidth={9} strokeDasharray={scan > 0.1 ? '60 40' : undefined} transform={`rotate(${t * 720} 0 -60)`} />
        {deny > 0.05 ? <g transform={`translate(0 -60) scale(${0.6 + 0.4 * deny})`} stroke="#ff5d74" strokeWidth={30} strokeLinecap="round" opacity={deny}><path d="M-54 -54L54 54M54 -54L-54 54" /></g> : <g transform="translate(0 -60)" fill="none" stroke={col} strokeWidth={13} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${-26 + i * 28} ${-26 - i * 18}q${18 + i * 8} ${26 + i * 18} 0 ${52 + i * 36}`} opacity={0.35 + 0.65 * Math.max(0, wave(t, 6, -i * 0.16))} />)}<circle cx={-56} r={11} fill={col} stroke="none" /></g>}
        {[-1, 0, 1].map((i) => <rect key={i} x={i * 76 - 26} y={186} width={52} height={14} rx={7} fill={deny > 0.5 ? '#ff3b58' : i === -1 ? '#8f7bff' : '#6b5aa8'} opacity={deny > 0.5 ? 0.6 + 0.4 * wave(t, 12) : 0.9} />)}<rect x={-90} y={248} width={180} height={12} rx={6} fill="#fff" opacity={0.2} /></g>
      {/* gelombang isyarat */}
      {[0, 1, 2].map((i) => { const q = (t * 6 + i / 3) % 1; return <path key={i} d={`M${RX - 250 - q * 90} ${RY + 40 - 60 - q * 50}q${-30 - q * 20} ${70 + q * 40} 0 ${140 + q * 80}`} fill="none" stroke={col} strokeWidth={7} strokeLinecap="round" opacity={near * Math.sin(q * Math.PI) * 0.8} />; })}
      {/* pas */}
      <g transform={`translate(${cx + shk} ${cy}) rotate(${-14 + near * 10})`}><rect x={-160} y={-230} width={320} height={460} rx={36} fill="#080316" opacity={0.5} transform={`translate(${26 - near * 10} ${40 - near * 12})`} /><path d="M-40 -230C-40 -330 -190 -520 -330 -900" stroke="#6f4ddb" strokeWidth={22} fill="none" /><path d="M40 -230C40 -340 -90 -560 -250 -900" stroke="#8f6bff" strokeWidth={22} fill="none" /><rect x={-54} y={-262} width={108} height={54} rx={16} fill="#d8ccff" />
        <rect x={-160} y={-230} width={320} height={460} rx={36} fill="#4a2f92" fillOpacity={0.55} /><rect x={-160} y={-230} width={320} height={460} rx={36} fill="url(#g335)" /><rect x={-160} y={-230} width={320} height={460} rx={36} fill="none" stroke="url(#e335)" strokeWidth={4} /><rect x={-44} y={-204} width={88} height={16} rx={8} fill="#150a2e" opacity={0.7} />
        <rect x={-92} y={-150} width={184} height={184} rx={34} fill="url(#k335)" /><path d="M-52 -10L-10 -84L18 -40L34 -62L62 -10Z" fill="#fff" opacity={0.85} /><circle cx={40} cy={-104} r={16} fill="#fff" opacity={0.85} /><rect x={-92} y={70} width={184} height={18} rx={9} fill="#fff" opacity={0.85} /><rect x={-92} y={106} width={120} height={14} rx={7} fill="#fff" opacity={0.45} />{Array.from({length: 15}, (_, i) => <rect key={i} x={-92 + i * 12.6} y={150} width={i % 3 ? 4 : 8} height={42} fill="#fff" opacity={0.65} />)}</g>
    </svg></AbsoluteFill>
  );
};
