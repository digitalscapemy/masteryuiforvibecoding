import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Manik kaca berputar pada jarum besi dalam api obor; rod kaca merah cair menitis dan melilit jadi pilin. */
const BX = 1010, BY = 640, RX = 168, RY = 124;
const SPK = (() => { const r = mulberry32(6); return Array.from({length: 46}, () => ({p: r(), a: -0.5 + r() * 1.1, d: 160 + r() * 620, k: 1 + Math.floor(r() * 3), s: 1.4 + r() * 3})); })();
const BEAD = [['#ff4f7b', '#ffd0dc'], ['#2ad4c8', '#d3fffb'], ['#ffb52e', '#fff0c4'], ['#5a7bff', '#d7e0ff'], ['#b05cff', '#efdcff'], ['#48d67a', '#d8ffe6']];

export const M186GlassBeadTorch: React.FC = () => {
  const t = useT(), rot = t * 4, fl = (k: number, p: number) => wave(t, k, p);
  const flame = (s: number, o: number) => { const tip = 640 * s + 26 * fl(5, o), w = 64 * s; return `M0 ${-w * 0.5}C${tip * 0.25} ${-w * 1.25 + fl(7, o) * 6} ${tip * 0.6} ${-w * 0.8 + fl(6, o + 0.2) * 12} ${tip} ${fl(4, o) * 16}C${tip * 0.6} ${w * 0.8 + fl(6, o + 0.5) * 12} ${tip * 0.25} ${w * 1.25 + fl(7, o + 0.4) * 6} 0 ${w * 0.5}Z`; };
  const heat = 0.8 + 0.2 * fl(3, 0);
  return (
    <AbsoluteFill style={{background: '#0a0d1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={BX} cy={BY} r={1150}><stop offset="0" stopColor="#4a2340" /><stop offset="0.3" stopColor="#1f1a3e" /><stop offset="1" stopColor="#070913" /></radialGradient>
          <linearGradient id="f1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3b6dff" stopOpacity="0.95" /><stop offset="0.45" stopColor="#5a5cff" stopOpacity="0.55" /><stop offset="1" stopColor="#ff7a3c" stopOpacity="0" /></linearGradient>
          <linearGradient id="f2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c6f4ff" /><stop offset="0.5" stopColor="#4fc3ff" stopOpacity="0.85" /><stop offset="1" stopColor="#6a7bff" stopOpacity="0" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.85" /><stop offset="0.35" stopColor="#ff7a3c" stopOpacity="0.38" /><stop offset="1" stopColor="#ff5a3c" stopOpacity="0" /></radialGradient>
          <radialGradient id="bd" cx="0.38" cy="0.34" r="0.75"><stop offset="0" stopColor="#d9fffb" /><stop offset="0.3" stopColor="#3f7bff" /><stop offset="0.75" stopColor="#1a2fae" /><stop offset="1" stopColor="#0c1258" /></radialGradient>
          <linearGradient id="hot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity={0.75 * heat} /><stop offset="0.4" stopColor="#ffb04a" stopOpacity={0.55 * heat} /><stop offset="1" stopColor="#ff6a2a" stopOpacity="0" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe7f2" /><stop offset="0.5" stopColor="#7e8aa0" /><stop offset="1" stopColor="#2b3346" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe2a0" /><stop offset="0.4" stopColor="#c88c35" /><stop offset="1" stopColor="#573610" /></linearGradient>
          <linearGradient id="rod" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="620" y2="0"><stop offset="0" stopColor="#fff2b8" /><stop offset="0.12" stopColor="#ff9a3c" /><stop offset="0.3" stopColor="#f0385e" /><stop offset="1" stopColor="#7d1236" /></linearGradient>
          <clipPath id="be"><ellipse cx={BX} cy={BY} rx={RX} ry={RY} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={`M0 900H${W}V1080H0Z`} fill="#0b0e1c" /><path d={`M0 900H${W}`} stroke="#8a4a5a" strokeWidth={4} opacity={0.7} /><ellipse cx={BX} cy={930} rx={620} ry={50} fill="url(#gl)" opacity={0.5 * heat} />
        {/* obor */}
        <g transform={`translate(300 ${BY})`}>
          <path d="M-330 -48H-90V48H-330Z" fill="url(#br)" /><path d="M-90 -62H-40V62H-90Z" fill="url(#st)" /><path d="M-40 -40L40 -30V30L-40 40Z" fill="url(#br)" />{[-300, -270, -240, -210].map((x) => <path key={x} d={`M${x} -48V48`} stroke="#573610" strokeWidth={6} />)}<circle cx={-150} cy={76} r={28} fill="url(#br)" stroke="#573610" strokeWidth={3} /><path d="M-190 48V260M-150 104V260" stroke="#2b3346" strokeWidth={22} /><path d="M-240 260H-100V276H-240Z" fill="url(#st)" />
          <g transform="translate(40 0)"><path d={flame(1.45, 0)} fill="url(#f1)" opacity={0.75} /><path d={flame(1.12, 0.3)} fill="url(#f1)" /><path d={flame(0.72, 0.55)} fill="url(#f2)" opacity={0.9} />{[-18, 0, 18].map((y, i) => <path key={y} d={`M0 ${y - 7}Q${130 + 14 * fl(8, i / 3)} ${y} 0 ${y + 7}Z`} fill="#f2fdff" />)}</g>
        </g>
        {/* jarum besi */}
        <path d={`M0 0`} /><rect x={BX - 9} y={BY - 40} width={18} height={330} fill="url(#st)" transform={`rotate(0 ${BX} ${BY})`} /><rect x={BX - 9} y={BY - 210} width={18} height={80} fill="url(#st)" /><path d={`M${BX - 22} ${BY + 210}H${BX + 22}V${BY + 262}H${BX - 22}Z`} fill="url(#br)" /><path d={`M${BX - 90} 916L${BX - 40} ${BY + 262}H${BX + 40}L${BX + 90} 916Z`} fill="#1c2236" stroke="#59647e" strokeWidth={3} />
        <circle cx={BX - 30} cy={BY} r={400} fill="url(#gl)" opacity={0.8 * heat} />
        {/* manik */}
        <ellipse cx={BX} cy={BY} rx={RX} ry={RY} fill="url(#bd)" />
        <g clipPath="url(#be)">
          {Array.from({length: 4}, (_, i) => { const o: string[] = []; for (let k = 0; k <= 24; k++) { const a = -Math.PI / 2 + (Math.PI * k) / 24, y = -RY + ((i + a / TAU + 0.5) / 4) * RY * 2, rr = Math.sqrt(Math.max(0, 1 - (y / RY) ** 2)); o.push(`${(BX + Math.sin(a) * RX * rr).toFixed(1)} ${(BY + y + Math.cos(a) * 14).toFixed(1)}`); } return <g key={i}><path d={`M${o.join('L')}`} stroke="#8d1236" strokeWidth={17} fill="none" /><path d={`M${o.join('L')}`} stroke="#ff4f7b" strokeWidth={12} fill="none" /><path d={`M${o.join('L')}`} stroke="#ffd0dc" strokeWidth={3} fill="none" transform="translate(0 -4)" /></g>; })}
          {Array.from({length: 24}, (_, i) => { const row = i % 3, a = ((i / 24) * 3 + rot + row * 0.06) * TAU, z = Math.cos(a), y = -62 + row * 62, rr = Math.sqrt(1 - (y / RY) ** 2); return z > 0 && row === 1 ? <g key={i} transform={`translate(${BX + Math.sin(a) * RX * rr} ${BY + y + z * 10}) scale(${Math.max(0.12, z)} 1)`}><circle r={21} fill="#fff3cf" /><circle r={12} fill="#ffb52e" /><circle cx={-3} cy={-4} r={3.4} fill="#fff" /></g> : null; })}
          <rect x={BX - RX} y={BY - RY} width={RX * 2} height={RY * 2} fill="url(#hot)" />
          <path d={`M${BX - 98} ${BY - 74}C${BX - 134} ${BY - 30} ${BX - 136} ${BY + 20} ${BX - 112} ${BY + 60}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.7} /><path d={`M${BX + 104} ${BY + 74}C${BX + 130} ${BY + 46} ${BX + 142} ${BY + 10} ${BX + 140} ${BY - 20}`} stroke="#9af7ff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} />
        </g>
        <ellipse cx={BX} cy={BY - RY + 5} rx={20} ry={7} fill="#063b52" /><rect x={BX - 9} y={BY - 230} width={18} height={110} fill="url(#st)" />
        {/* rod kaca cair */}
        {(() => { const px = BX + 112, py = BY - 96, dx = fl(1, 0) * 12; return <g><path d={`M${px + 74 + dx} ${py - 58}C${px + 40 + dx * 0.6} ${py - 40 + fl(2, 0) * 6} ${px + 22} ${py - 6} ${px - 6} ${py + 10}`} stroke="#ff8a3c" strokeWidth={24} strokeLinecap="round" fill="none" /><path d={`M${px + 74 + dx} ${py - 58}C${px + 40 + dx * 0.6} ${py - 40 + fl(2, 0) * 6} ${px + 22} ${py - 6} ${px - 6} ${py + 10}`} stroke="#fff0b0" strokeWidth={10} strokeLinecap="round" fill="none" opacity={heat} /><g transform={`translate(${px + 70 + dx} ${py - 56}) rotate(-36)`}><rect x={-14} y={-17} width={700} height={34} rx={17} fill="url(#rod)" /><path d="M20 -8H660" stroke="#fff" strokeWidth={5} opacity={0.5} strokeLinecap="round" /></g><circle cx={px + 40} cy={py - 20} r={110} fill="url(#gl)" opacity={0.7 * heat} /></g>; })()}
        {SPK.map((s, i) => { const p = (t * s.k + s.p) % 1; return <circle key={i} cx={BX + 60 + Math.cos(s.a) * s.d * p} cy={BY + Math.sin(s.a) * s.d * p - Math.sin(Math.PI * p) * 90} r={s.s * (1 - p)} fill={i % 3 ? '#ffc06a' : '#9ad8ff'} opacity={Math.min(1, p * 8)} />; })}
        {/* manik siap */}
        {BEAD.map(([a, b], i) => { const x = 1270 + i * 100, y = 944 + (i % 2) * 26; return <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={4} cy={36} rx={44} ry={9} fill={a} opacity={0.3} /><circle r={36} fill={a} /><path d="M-34 -10Q0 8 34 -10M-34 10Q0 28 34 10" stroke={b} strokeWidth={6} fill="none" /><path d={`M36 0A36 36 0 0 1 -36 0A40 30 0 0 0 36 0Z`} fill="#000" opacity={0.25} /><circle cx={-12} cy={-15} r={8} fill="#fff" opacity={0.75 + 0.25 * wave(t, 2, i / 6)} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
