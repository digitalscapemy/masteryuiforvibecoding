import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const IN = '#2b2147', CX = 760, TOP = 640;
/** Kotak kejutan: engkol berpusing, penutup terbuka, robot pepijat melompat atas spring, kemudian tertekan masuk. */
export const Y068JackBox: React.FC = () => {
  const t = useT(), u = (t + 0.62) % 1;
  const o = Math.max(0, u - 0.4), out = u < 0.4 ? 0 : u < 0.84 ? 1 - Math.exp(-o * 26) * Math.cos(o * 62) * 1 : Math.max(0, 1 - ((u - 0.84) / 0.12)) ** 2 * (3 - 2 * Math.max(0, 1 - (u - 0.84) / 0.12)), lid = u < 0.39 ? 0 : u < 0.41 ? (u - 0.39) / 0.02 : u < 0.9 ? 1 : Math.max(0, 1 - (u - 0.9) / 0.07), sh = u < 0.4 ? wave(t, 24) * 3 * (u / 0.4) ** 2 : 0;
  const L = 24 + 268 * out, sway = out * (wave(t, 3) * 7 + (o > 0 ? 12 * Math.exp(-o * 9) * Math.sin(o * 60) : 0)), crank = u < 0.4 ? u / 0.4 * 360 * 3 : 0;
  const coil = Array.from({length: 13}, (_, i) => i / 12);
  return (
    <AbsoluteFill style={{background: '#ffe9b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3d2" /><stop offset="1" stopColor="#ffd98f" /></linearGradient><linearGradient id="bx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff6b5a" /><stop offset="1" stopColor="#d93a3a" /></linearGradient><radialGradient id="sd"><stop offset="0" stopColor={IN} stopOpacity="0.45" /><stop offset="1" stopColor={IN} stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 13}, (_, i) => <rect key={i} x={i * 160} width={80} height={880} fill="#ffcf7a" opacity={0.35} />)}
        <rect y={880} width={W} height={200} fill="#2fa39a" /><rect y={880} width={W} height={16} fill="#7fd8cc" />
        {/* mainan latar */}
        <g transform="translate(1500 880)"><circle cy={-86} r={86} fill="#ffc83d" stroke={IN} strokeWidth={9} /><path d="M-86 -86A86 86 0 0 1 86 -86Z" fill="#4f8fe8" stroke={IN} strokeWidth={9} transform={`rotate(${wave(t, 1) * 24} 0 -86)`} /><path d="M-50 -128A60 60 0 0 1 -14 -148" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" /></g>
        {[['#ff6b5a', 0, 0], ['#4f8fe8', 130, 0], ['#ffc83d', 66, -124]].map(([c, x, y], i) => <g key={i} transform={`translate(${1640 + (x as number)} ${880 + (y as number)})`}><rect x={0} y={-122} width={122} height={122} rx={14} fill={c as string} stroke={IN} strokeWidth={9} />{i === 0 ? <circle cx={61} cy={-61} r={28} fill="#fff" /> : i === 1 ? <path d="M61 -94L92 -36H30Z" fill="#fff" /> : <rect x={34} y={-88} width={54} height={54} rx={8} fill="#fff" />}</g>)}
        <ellipse cx={CX} cy={890} rx={330} ry={34} fill="url(#sd)" />
        <g transform={`translate(${sh} 0)`}>
          {/* penutup */}
          <g transform={`rotate(${-118 * lid} ${CX - 200} ${TOP + 8})`} strokeLinejoin="round"><rect x={CX - 212} y={TOP - 26} width={424} height={40} rx={14} fill="#ffc83d" stroke={IN} strokeWidth={11} /><circle cx={CX + 180} cy={TOP - 6} r={8} fill={IN} /></g>
          {/* spring + pepijat */}
          {out > 0.02 && <g transform={`rotate(${sway} ${CX} ${TOP + 20})`}>
            {coil.map((k, i) => <g key={i} fill="none"><ellipse cx={CX} cy={TOP + 20 - L * k} rx={62} ry={17} stroke={IN} strokeWidth={24} /><ellipse cx={CX} cy={TOP + 20 - L * k} rx={62} ry={17} stroke={i % 2 ? '#ffc83d' : '#7fd8cc'} strokeWidth={12} /></g>)}
            <g transform={`translate(${CX} ${TOP - L - 86}) rotate(${wave(t, 6) * 5 * out}) scale(${0.9 + 0.12 * out})`} strokeLinejoin="round">
              {[-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${s * 96} ${-10 + k * 40}L${s * (166 + 10 * wave(t, 8, k * 0.2))} ${-50 + k * 46}L${s * (196 + 10 * wave(t, 8, k * 0.2))} ${-10 + k * 50}`} stroke={IN} strokeWidth={17} fill="none" strokeLinecap="round" />))}
              {[-1, 1].map((s) => <g key={s}><path d={`M${s * 40} -96Q${s * 60} -160 ${s * (94 + 8 * wave(t, 8))} -176`} stroke={IN} strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={s * (96 + 8 * wave(t, 8))} cy={-178} r={19} fill="#ff6b5a" stroke={IN} strokeWidth={9} /></g>)}
              <path d="M-122 20C-122 -90 -60 -122 0 -122S122 -90 122 20C122 80 70 108 0 108S-122 80 -122 20Z" fill="#6fcf4a" stroke={IN} strokeWidth={13} /><path d="M40 -114C100 -100 122 -60 122 20C122 80 70 108 20 106C80 70 90 -40 40 -114Z" fill="#47a02f" /><path d="M-92 -20C-90 -66 -60 -90 -30 -96" stroke="#dcffc0" strokeWidth={14} fill="none" strokeLinecap="round" />
              {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 46} -20)`}><circle r={36} fill="#fff" stroke={IN} strokeWidth={10} /><circle cx={wave(t, 2) * 9} cy={4} r={16} fill="#e0243a" /><circle cx={wave(t, 2) * 9 - 5} cy={-2} r={5} fill="#fff" /><path d={`M${-s * 40} -20L${s * 34} -44`} stroke={IN} strokeWidth={13} strokeLinecap="round" /></g>)}
              <path d="M-54 44Q0 86 54 44L42 62L28 54L14 74L0 60L-14 74L-28 54L-42 62Z" fill="#fff" stroke={IN} strokeWidth={9} /><circle cx={-88} cy={58} r={9} fill="#47a02f" /><circle cx={84} cy={70} r={9} fill="#2f7a20" />
            </g></g>}
          {/* kotak */}
          <rect x={CX - 200} y={TOP + 8} width={400} height={262} rx={18} fill="url(#bx)" stroke={IN} strokeWidth={13} strokeLinejoin="round" /><rect x={CX - 170} y={TOP + 38} width={340} height={202} rx={12} fill="none" stroke="#ffc83d" strokeWidth={10} />
          <path d={`M${CX} ${TOP + 66}L${CX + 80} ${TOP + 206}H${CX - 80}Z`} fill="#ffc83d" stroke={IN} strokeWidth={10} strokeLinejoin="round" /><path d={`M${CX + 10} ${TOP + 108}L${CX - 20} ${TOP + 158}H${CX - 1}L${CX - 9} ${TOP + 190}L${CX + 24} ${TOP + 142}H${CX + 4}Z`} fill={IN} />{[[-146, 62], [146, 62], [-146, 216], [146, 216]].map(([x, y]) => <circle key={`${x}${y}`} cx={CX + x} cy={TOP + y} r={10} fill="#7fd8cc" stroke={IN} strokeWidth={6} />)}
          <g transform={`translate(${CX + 214} ${TOP + 140})`}><rect x={-20} y={-13} width={46} height={26} fill="#cfd6e6" stroke={IN} strokeWidth={9} /><g transform={`translate(26 0)`}><path d={`M0 0V${70 * Math.cos((crank * Math.PI) / 180)}`} stroke={IN} strokeWidth={28} strokeLinecap="round" /><path d={`M0 0V${70 * Math.cos((crank * Math.PI) / 180)}`} stroke="#cfd6e6" strokeWidth={12} strokeLinecap="round" /><rect x={-6} y={70 * Math.cos((crank * Math.PI) / 180) - 20} width={78} height={40} rx={18} fill="#4f8fe8" stroke={IN} strokeWidth={10} /></g></g>
        </g>
        {u > 0.4 && u < 0.52 && Array.from({length: 22}, (_, i) => { const v = (u - 0.4) / 0.12, a = -Math.PI * (0.08 + (i / 21) * 0.84), q = 420 * (0.6 + ((i * 7) % 10) / 14) * (1 - (1 - v) ** 2); return <rect key={i} x={CX + Math.cos(a) * q - 12} y={TOP - 60 + Math.sin(a) * q + 220 * v * v} width={24} height={14} rx={4} fill={['#ff6b5a', '#4f8fe8', '#ffc83d', '#6fcf4a'][i % 4]} transform={`rotate(${v * 500 + i * 30} ${CX + Math.cos(a) * q} ${TOP - 60 + Math.sin(a) * q + 220 * v * v})`} opacity={1 - v ** 3} />; })}
      </svg>
    </AbsoluteFill>
  );
};
