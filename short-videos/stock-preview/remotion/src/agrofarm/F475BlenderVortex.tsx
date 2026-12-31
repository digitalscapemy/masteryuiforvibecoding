import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kaca lutsinar: pusaran smoothie beri dalam jag pengisar, buah berputar di permukaan corong pusaran. */
const CX = 690, TOP = 190, BOT = 790, half = (y: number) => 262 - ((y - TOP) / (BOT - TOP)) * 92;
const Straw: React.FC<{s: number}> = ({s}) => <g transform={`scale(${s})`}><path d="M0 40C-44 12 -40 -34 0 -30C40 -34 44 12 0 40Z" fill="#ff4d6a" /><path d="M-24 -18C-32 0 -20 20 -6 30" stroke="#ffb0ba" strokeWidth={6} strokeLinecap="round" fill="none" />{[[-10, -6], [10, -8], [0, 8], [14, 8], [-12, 12], [2, 24]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={2.2} ry={3.6} fill="#ffe08a" />)}<path d="M0 -28L-22 -34L-8 -40L0 -52L8 -40L22 -34Z" fill="#63c46a" /></g>;
const Blue: React.FC<{s: number}> = ({s}) => <g transform={`scale(${s})`}><circle r={26} fill="#3d4fb8" /><circle cx={-5} cy={-6} r={18} fill="#6377dd" /><path d="M0 -14L4 -5L13 -6L7 1L11 10L0 5L-11 10L-7 1L-13 -6L-4 -5Z" fill="#232f7d" /></g>;
const Ban: React.FC<{s: number}> = ({s}) => <g transform={`scale(${s})`}><ellipse cy={5} rx={33} ry={30} fill="#e0b94a" /><circle r={31} fill="#fff1b8" /><circle r={15} fill="#ffe28a" />{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cy={-11} rx={2} ry={4} fill="#8a6a2a" transform={`rotate(${a})`} />)}</g>;
const Leaf: React.FC<{s: number}> = ({s}) => <g transform={`scale(${s})`}><path d="M0 30C-26 10 -24 -20 0 -36C24 -20 26 10 0 30Z" fill="#59c06e" /><path d="M0 24V-26" stroke="#c9f5c0" strokeWidth={3.5} /></g>;
const KIND = [Straw, Blue, Ban, Blue, Leaf, Straw, Blue, Ban];

export const F475BlenderVortex: React.FC = () => {
  const t = useT(), SY = 372, sr = half(SY) - 12, tilt = 5 * wave(t, 3);
  const jug = `M${CX - half(TOP)} ${TOP}L${CX - half(BOT)} ${BOT}Q${CX} ${BOT + 34} ${CX + half(BOT)} ${BOT}L${CX + half(TOP)} ${TOP}`;
  const bands = Array.from({length: 26}, (_, i) => ({i, y: SY + 20 + i * 17}));
  const fr = Array.from({length: 8}, (_, i) => { const q = 0.52 + 0.36 * ((i * 0.37) % 1), a = TAU * (i / 8 + t * 3); return {i, a, x: CX + Math.cos(a) * sr * q, y: SY + (1 - q) * 74 + Math.sin(a) * 52 * q + tilt * Math.cos(a), z: Math.sin(a), q}; }).sort((a, b) => a.z - b.z);
  const srf = `M${CX - sr} ${SY - tilt}A${sr} 60 0 0 1 ${CX + sr} ${SY + tilt}A${sr} 60 0 0 1 ${CX - sr} ${SY - tilt}Z`;
  return (
    <AbsoluteFill style={{background: '#f7d6e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe6ef" /><stop offset="0.55" stopColor="#f3bcd8" /><stop offset="1" stopColor="#c98bd0" /></linearGradient>
          <linearGradient id="sm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a1f6e" /><stop offset="0.25" stopColor="#f0569c" /><stop offset="0.55" stopColor="#d1368a" /><stop offset="1" stopColor="#6d1a68" /></linearGradient>
          <radialGradient id="fn" cx="0.5" cy="0.62" r="0.55"><stop offset="0" stopColor="#5a0f4e" /><stop offset="0.35" stopColor="#a82a7e" /><stop offset="0.8" stopColor="#f07ab4" /><stop offset="1" stopColor="#ff9fc9" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.12" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#fff" stopOpacity="0.55" /></linearGradient>
          <linearGradient id="bs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a4a92" /><stop offset="0.28" stopColor="#c9b8f2" /><stop offset="0.55" stopColor="#8672c4" /><stop offset="1" stopColor="#40336f" /></linearGradient>
          <linearGradient id="ct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3f7" /><stop offset="1" stopColor="#d9a8cf" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5a2a66" stopOpacity="0.5" /><stop offset="1" stopColor="#5a2a66" stopOpacity="0" /></radialGradient>
          <clipPath id="j"><path d={`M${CX - half(TOP) + 10} ${TOP}L${CX - half(BOT) + 10} ${BOT - 2}Q${CX} ${BOT + 24} ${CX + half(BOT) - 10} ${BOT - 2}L${CX + half(TOP) - 10} ${TOP}Z`} /></clipPath>
          <clipPath id="under"><path d={`M${CX - 300} ${SY - tilt}A${sr} 60 0 0 0 ${CX - sr} ${SY - tilt}A${sr} 60 0 0 0 ${CX + sr} ${SY + tilt}H${CX + 300}V900H${CX - 300}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[1300, 260, 200], [1660, 520, 260], [1420, 720, 120], [190, 240, 150], [120, 640, 90]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * (1 + 0.04 * wave(t, 1, i * 0.2))} fill="#fff" opacity={0.16} />)}
        <rect y={930} width={W} height={150} fill="url(#ct)" /><rect y={930} width={W} height={7} fill="#fff" />
        <ellipse cx={CX + 40} cy={1012} rx={420} ry={40} fill="url(#sh)" />
        {/* jag */}
        <path d={jug + 'Z'} fill="#fff" opacity={0.28} />
        <g clipPath="url(#j)">
          <path d={`M${CX - 300} ${SY}H${CX + 300}V${BOT + 40}H${CX - 300}Z`} fill="url(#sm)" />
          <g clipPath="url(#under)">
            {bands.map((b) => { const r = half(b.y) - 6, k = 2 + (b.i % 3), c = ['#ff8fc2', '#a5257c', '#ffc4de', '#7d1a6c', '#f4619f'][b.i % 5], L = r * 2.2; return <path key={b.i} d={`M${CX - r} ${b.y - 20}A${r} 46 0 0 0 ${CX + r} ${b.y - 4}`} stroke={c} strokeWidth={7 + (b.i % 4) * 4} strokeLinecap="round" fill="none" pathLength={300} strokeDasharray={`${60 + (b.i % 4) * 22} ${90 - (b.i % 4) * 22}`} strokeDashoffset={-(t * 150 * k * 2 + b.i * 41)} opacity={0.62} data-l={L} />; })}
            {/* corong pusaran */}
            <path d={`M${CX - 116} ${SY + 40}C${CX - 60} ${SY + 130} ${CX - 26 + 8 * wave(t, 4)} ${SY + 240} ${CX - 8} ${BOT - 46}H${CX + 8}C${CX + 26 + 8 * wave(t, 4, 0.2)} ${SY + 240} ${CX + 60} ${SY + 130} ${CX + 116} ${SY + 40}Z`} fill="#5a0f4e" opacity={0.42} />{Array.from({length: 7}, (_, i) => { const q = (i / 7 + t * 4) % 1, y = SY + 60 + q * 290, r = 96 * (1 - q) ** 1.4 + 8; return <ellipse key={i} cx={CX + 6 * wave(t, 4, q)} cy={y} rx={r} ry={r * 0.2} fill="none" stroke="#ffc4de" strokeWidth={4} opacity={0.6 * Math.sin(Math.PI * q)} />; })}
            {Array.from({length: 22}, (_, i) => { const a = TAU * (i * 0.381 + t * (2 + (i % 2))), z = Math.sin(a), y = SY + 80 + ((i * 61) % 320), r = half(y) - 26; return z > 0 && <circle key={i} cx={CX + Math.cos(a) * r} cy={y + 24 * z} r={5 + (i % 4) * 2} fill="#ffd9ea" opacity={0.75 * z} />; })}
          </g>
          <path d={srf} fill="url(#fn)" />
          {Array.from({length: 6}, (_, i) => { const q = 0.96 - i * 0.15; return <ellipse key={i} cx={CX} cy={SY + (1 - q) * 74} rx={sr * q} ry={58 * q} fill="none" stroke={i % 2 ? '#ffd3e6' : '#c2388c'} strokeWidth={8 - i} pathLength={300} strokeDasharray="70 30 40 10" strokeDashoffset={-t * 150 * (4 + i * 1) * 1 - i * 30} strokeLinecap="round" opacity={0.7} transform={`rotate(${tilt * 0.6} ${CX} ${SY})`} />; })}
          <ellipse cx={CX} cy={SY + 64} rx={32} ry={11} fill="#3d0a38" />
          {fr.map((f) => { const K = KIND[f.i]; return <g key={f.i} transform={`translate(${f.x} ${f.y}) rotate(${(f.a * 360) / TAU + f.i * 60})`}><K s={(1.02 + 0.22 * f.z) * 1.15} /></g>; })}
          {/* bilah */}
          <g transform={`translate(${CX} ${BOT - 22})`}>{[0, 0.25].map((p) => { const c = Math.cos(TAU * (t * 20 + p)); return <path key={p} d={`M0 -5L${108 * c} -22L${100 * c} 4L0 7L${-100 * c} 4L${-108 * c} -22Z`} fill="#e9e4f7" opacity={0.75} />; })}<rect x={-12} y={-24} width={24} height={34} rx={6} fill="#8672c4" /></g>
        </g>
        <path d={jug + 'Z'} fill="url(#gl)" /><path d={jug} fill="none" stroke="#fff" strokeWidth={9} strokeLinejoin="round" opacity={0.92} /><path d={`M${CX - half(TOP) + 34} ${TOP + 40}L${CX - half(BOT) + 30} ${BOT - 60}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.65} />
        {[470, 560, 650, 740].map((y, i) => <path key={y} d={`M${CX + half(y) - 22} ${y}h${i % 2 ? -34 : -54}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />)}
        <path d={`M${CX + half(260)} 262C${CX + 420} 256 ${CX + 420} 640 ${CX + half(660)} 668`} stroke="#fff" strokeWidth={34} fill="none" opacity={0.55} /><path d={`M${CX + half(260)} 262C${CX + 420} 256 ${CX + 420} 640 ${CX + half(660)} 668`} stroke="#fff" strokeWidth={8} fill="none" />
        {/* tudung */}
        <path d={`M${CX - 282} ${TOP - 34}H${CX + 282}V${TOP + 6}Q${CX} ${TOP + 34} ${CX - 282} ${TOP + 6}Z`} fill="url(#bs)" /><path d={`M${CX - 150} ${TOP - 78}H${CX + 150}L${CX + 176} ${TOP - 32}H${CX - 176}Z`} fill="url(#bs)" /><path d={`M${CX - 250} ${TOP - 18}H${CX + 120}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} />
        {/* tapak */}
        <path d={`M${CX - 182} ${BOT - 4}H${CX + 182}L${CX + 240} 990Q${CX + 242} 1008 ${CX + 222} 1010H${CX - 222}Q${CX - 242} 1008 ${CX - 240} 990Z`} fill="url(#bs)" /><rect x={CX - 196} y={BOT - 14} width={392} height={26} rx={12} fill="#40336f" /><circle cx={CX} cy={910} r={48} fill="#40336f" /><circle cx={CX} cy={907} r={40} fill="#efe8ff" /><path d="M-5 0V-28H5V0Z" fill="#d1368a" transform={`translate(${CX} 907) rotate(${60 + 4 * wave(t, 15)})`} />{[-1, 1].map((d) => <circle key={d} cx={CX + d * 104} cy={914} r={16} fill={d > 0 ? '#ff7ab0' : '#efe8ff'} />)}
        {/* buah di kaunter */}
        <g transform={`translate(1120 976) rotate(${4 * wave(t, 1)})`}><Straw s={1.9} /></g><g transform="translate(1240 1000)"><Blue s={1.45} /></g><g transform="translate(1310 1012)"><Blue s={1.2} /></g><g transform="translate(200 984)"><Ban s={1.6} /></g><g transform="translate(290 1006)"><Ban s={1.35} /></g>
      </svg>
    </AbsoluteFill>
  );
};
