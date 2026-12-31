import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Vektor rata: pinggan berpusing atas galah di pentas sarkas, setiap satu membawa ikon hutang. */
const PL = [{x: 300, h: 430, k: 0, c: ['#ff7a59', '#d9512f'], p: 0}, {x: 610, h: 540, k: 1, c: ['#2a9d8f', '#1b7469'], p: 0.35}, {x: 960, h: 470, k: 2, c: ['#f4a93b', '#ca7f16'], p: 0.6}, {x: 1310, h: 560, k: 3, c: ['#5a6acf', '#3f4ca6'], p: 0.15}, {x: 1620, h: 440, k: 4, c: ['#e7568b', '#b73565'], p: 0.8}];
const Icon: React.FC<{k: number}> = ({k}) => (
  <g stroke="#3d2338" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    {k === 0 ? <><path d="M-46 0V-56H46V0Z" fill="#fff6e6" /><path d="M-60 -52L0 -104L60 -52Z" fill="#ff7a59" /><rect x={-13} y={-36} width={26} height={36} fill="#f4a93b" /></>
      : k === 1 ? <><path d="M-72 -14V-44L-46 -50L-26 -80H26L48 -48L72 -42V-14Z" fill="#7fd6c8" /><path d="M-32 -50L-18 -70H-2V-50ZM10 -50V-70H22L36 -50Z" fill="#fff6e6" /><circle cx={-40} cy={-12} r={15} fill="#3d2338" /><circle cx={42} cy={-12} r={15} fill="#3d2338" /></>
      : k === 2 ? <g transform="rotate(-8)"><rect x={-68} y={-94} width={136} height={86} rx={12} fill="#ffd27a" /><path d="M-68 -68H68" strokeWidth={17} /><path d="M-46 -34H-10M22 -34H46" stroke="#fff" /></g>
      : k === 3 ? <path d="M16 -124L-40 -52H-4L-18 0L42 -72H6Z" fill="#ffe066" /> : <><path d="M-50 -70L0 -94L50 -70L0 -46Z" fill="#e7568b" /><path d="M-28 -58V-26C-16 -12 16 -12 28 -26V-58L0 -46Z" fill="#fff6e6" /><path d="M50 -70V-30" fill="none" /><circle cx={50} cy={-24} r={7} fill="#f4a93b" /></>}
  </g>
);

export const W126SpinningPlates: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ffe9d1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d94f45" /><stop offset="1" stopColor="#a5313a" /></linearGradient></defs>
        <rect width={W} height={H} fill="#fff0da" />
        <g transform={`rotate(${t * 22.5} 960 1000)`}>{Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, b = ((i + 0.5) / 16) * TAU; return <path key={i} d={`M960 1000L${960 + Math.cos(a) * 1600} ${1000 + Math.sin(a) * 1600}L${960 + Math.cos(b) * 1600} ${1000 + Math.sin(b) * 1600}Z`} fill="#ffd9b0" opacity={0.7} />; })}</g>
        {/* lampu bebola */}
        <path d="M0 40Q240 130 480 40T960 40T1440 40T1920 40" stroke="#3d2338" strokeWidth={5} fill="none" />{Array.from({length: 16}, (_, i) => { const x = 60 + i * 120, u = (x % 480) / 480, up = Math.floor(x / 480) % 2 === 0 ? 1 : -1, y = 40 + up * 90 * 2 * u * (1 - u); return <g key={i}><circle cx={x} cy={y + 17} r={14} fill={wave(t, 5, i / 2) > 0 ? '#ffd23c' : '#ff9d6b'} stroke="#3d2338" strokeWidth={4} /></g>; })}
        <rect y={930} width={W} height={150} fill="url(#fl)" /><rect y={930} width={W} height={12} fill="#ff8d74" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 130} 942L${960 + (i - 6) * 220} 1080`} stroke="#8a2430" strokeWidth={5} opacity={0.45} />)}
        {PL.map((p, i) => {
          const wob = 0.5 - 0.5 * Math.cos(TAU * (t + p.p)), am = 5 + 21 * wob ** 2, ph = TAU * (4 * t + p.p), dx = Math.cos(ph) * am, dy = Math.sin(ph) * am * 0.2, tilt = Math.cos(ph + 0.5) * am * 0.62, B = 968, y = B - p.h, x = p.x;
          return (
            <g key={i}>
              <ellipse cx={x} cy={B + 6} rx={76} ry={16} fill="#5e1622" opacity={0.5} />
              <path d={`M${x - 58} ${B}L${x - 20} ${B - 38}H${x + 20}L${x + 58} ${B}Z`} fill={p.c[1]} stroke="#3d2338" strokeWidth={6} strokeLinejoin="round" />
              <path d={`M${x} ${B - 36}C${x} ${B - p.h * 0.45} ${x + dx * 0.2} ${y + p.h * 0.3} ${x + dx} ${y + dy + 10}`} stroke="#3d2338" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={`M${x} ${B - 38}C${x} ${B - p.h * 0.45} ${x + dx * 0.2} ${y + p.h * 0.3} ${x + dx} ${y + dy + 10}`} stroke="#ffc46b" strokeWidth={9} fill="none" strokeLinecap="round" />
              <g transform={`translate(${x + dx} ${y + dy}) rotate(${tilt})`}>
                <path d="M-128 -8C-120 24 -60 34 0 34S120 24 128 -8Z" fill={p.c[1]} stroke="#3d2338" strokeWidth={7} strokeLinejoin="round" /><ellipse cy={-9} rx={129} ry={27} fill={p.c[0]} stroke="#3d2338" strokeWidth={7} /><ellipse cy={-9} rx={82} ry={15} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} />
                {[0, 1, 2].map((k) => { const a = TAU * (6 * t + k / 3), c = Math.cos(a), s = Math.sin(a); return s > -0.3 ? <ellipse key={k} cx={c * 107} cy={-9 + s * 21} rx={13} ry={4.5} fill="#fff" opacity={0.95} transform={`rotate(${-c * 10} ${c * 107} ${-9 + s * 21})`} /> : null; })}
                <g transform={`translate(${-Math.cos(ph + 0.5) * am * 0.5} -10) rotate(${-tilt * 0.35})`}><Icon k={p.k} /></g>
              </g>
              {[-1, 1].map((d) => <path key={d} d={`M${x + dx + d * (150 + am)} ${y - 40}q${d * 24} 34 0 70M${x + dx + d * (178 + am)} ${y - 26}q${d * 16} 22 0 44`} stroke={p.c[0]} strokeWidth={7} fill="none" strokeLinecap="round" opacity={wob} />)}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
