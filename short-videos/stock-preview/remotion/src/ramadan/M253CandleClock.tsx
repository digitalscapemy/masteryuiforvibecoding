import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jam lilin loyang: bola bergolek turun landasan pilin mengelilingi tiang dan masuk ke dulang, api menari. */
const CX = 1330, TOP = 470, BOT = 850, TURNS = 3, RX = 150, RY = 34;
const pos = (u: number) => { const a = TAU * TURNS * u + 1.2; return {x: CX + RX * Math.cos(a), y: TOP + (BOT - TOP) * u + RY * Math.sin(a), z: Math.sin(a), a}; };
const N = 240;
const seg = (front: boolean, dy: number) => {
  let d = '', on = false;
  for (let i = 0; i <= N; i++) { const p = pos(i / N); if (p.z >= -0.02 === front) { d += `${on ? 'L' : 'M'}${p.x.toFixed(1)} ${(p.y + dy).toFixed(1)}`; on = true; } else on = false; }
  return d;
};
const RAIL = {f: seg(true, 0), b: seg(false, 0), ft: seg(true, -15), bt: seg(false, -15)};
const DUST = (() => { const r = mulberry32(3); return Array.from({length: 40}, () => ({x: 780 + r() * 1080, y: r() * 760, p: r(), k: 1 + Math.floor(r() * 2), s: 1 + r() * 2.4})); })();

export const M253CandleClock: React.FC = () => {
  const t = useT();
  const f = wave(t, 3) * 0.5 + wave(t, 7, 0.2) * 0.3 + wave(t, 11, 0.6) * 0.2, fl = 1 + 0.05 * f, lean = wave(t, 2) * 9 + wave(t, 5, 0.3) * 5;
  const balls = Array.from({length: 7}, (_, i) => { const u = (i / 7 + (t * 7 % 7) / 7) % 1; return {...pos(u), u}; });
  const Ball = ({b}: {b: (typeof balls)[0]}) => (
    <g transform={`translate(${b.x} ${b.y - 17})`} opacity={Math.min(1, b.u * 25, (1 - b.u) * 25)}>
      <ellipse cy={17} rx={16} ry={5} fill="#000" opacity={0.5} /><circle r={16} fill="url(#ball)" /><g transform={`rotate(${b.u * 360 * 24})`}><circle cx={9} r={2} fill="#6b3c0d" opacity={0.6} /></g><circle cx={-5 - b.z * 2} cy={-7} r={4} fill="#fff8d8" opacity={0.9} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#080504'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="g" gradientUnits="userSpaceOnUse" cx={CX} cy={170} r={1050}><stop offset="0" stopColor="#d9791f" stopOpacity="0.75" /><stop offset="0.18" stopColor="#8a3f10" stopOpacity="0.6" /><stop offset="0.5" stopColor="#2f1407" stopOpacity="0.6" /><stop offset="1" stopColor="#080504" stopOpacity="0" /></radialGradient>
          <radialGradient id="halo"><stop offset="0" stopColor="#ffe7a0" stopOpacity="0.9" /><stop offset="0.3" stopColor="#ffb347" stopOpacity="0.35" /><stop offset="1" stopColor="#ff8a1f" stopOpacity="0" /></radialGradient>
          <linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c0d03" /><stop offset="0.22" stopColor="#8f5a1b" /><stop offset="0.4" stopColor="#ffe09a" /><stop offset="0.52" stopColor="#c98a32" /><stop offset="0.85" stopColor="#3b1d07" /><stop offset="1" stopColor="#7a4716" /></linearGradient>
          <linearGradient id="wx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe3a4" /><stop offset="0.35" stopColor="#f2bc72" /><stop offset="1" stopColor="#8e5526" /></linearGradient>
          <linearGradient id="wxs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a1a06" stopOpacity="0.8" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.14" /><stop offset="1" stopColor="#3a1a06" stopOpacity="0.85" /></linearGradient>
          <radialGradient id="ball" cx="0.35" cy="0.28" r="0.8"><stop offset="0" stopColor="#fff2be" /><stop offset="0.3" stopColor="#e3a748" /><stop offset="1" stopColor="#3f1f06" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#4b7bd6" stopOpacity="0.8" /><stop offset="0.2" stopColor="#ffab3d" /><stop offset="0.55" stopColor="#ffe58f" /><stop offset="1" stopColor="#fff7da" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a2c12" /><stop offset="1" stopColor="#0d0603" /></linearGradient>
          <radialGradient id="pool"><stop offset="0" stopColor="#ffb04a" stopOpacity="0.6" /><stop offset="1" stopColor="#ffb04a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#g)" opacity={0.92 + 0.08 * f} />
        {/* bayang lengkung mihrab di dinding */}
        <path d="M900 900V420C900 240 1120 180 1330 40C1540 180 1760 240 1760 420V900" fill="none" stroke="#ffb35c" strokeOpacity={0.1} strokeWidth={16} /><path d="M940 900V430C940 270 1140 215 1330 92C1520 215 1720 270 1720 430V900" fill="none" stroke="#ffb35c" strokeOpacity={0.07} strokeWidth={5} />
        <path d="M0 900C600 880 1300 880 1920 900V1080H0Z" fill="url(#tb)" /><ellipse cx={CX} cy={965} rx={760} ry={90} fill="url(#pool)" opacity={0.75 + 0.12 * f} />
        {[916, 946, 990, 1040].map((y, i) => <path key={y} d={`M0 ${y}C500 ${y - 12 + i * 4} 1200 ${y + 8} 1920 ${y - 6}`} stroke="#1c0b04" strokeWidth={3} fill="none" opacity={0.6} />)}
        {/* kurma di piring */}
        <g transform="translate(850 940)"><ellipse cy={16} rx={150} ry={26} fill="#000" opacity={0.5} /><path d="M-140 -10C-120 26 120 26 140 -10Z" fill="url(#b)" /><ellipse cy={-10} rx={140} ry={22} fill="#5b3310" stroke="#ffcf83" strokeWidth={3} />
          {[[-70, -22, 12], [-10, -30, -8], [54, -22, 18], [-38, -46, -20], [22, -52, 10], [84, -14, -16], [-100, -10, 30]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse rx={37} ry={19} fill="#3a1408" /><path d="M-24 -4C-6 -16 20 -14 30 -4" stroke="#e58b46" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.85} /></g>)}</g>
        <ellipse cx={CX} cy={962} rx={330} ry={44} fill="#000" opacity={0.65} />
        {/* dulang */}
        <path d={`M${CX - 270} 880C${CX - 250} 962 ${CX + 250} 962 ${CX + 270} 880Z`} fill="url(#b)" /><ellipse cx={CX} cy={880} rx={270} ry={48} fill="#6e4212" stroke="#ffd68c" strokeWidth={5} /><ellipse cx={CX} cy={884} rx={236} ry={36} fill="#a56a24" />
        {Array.from({length: 24}, (_, i) => { const a = (i * TAU) / 24; return <circle key={i} cx={CX + 253 * Math.cos(a)} cy={882 + 42 * Math.sin(a)} r={4} fill="#ffe3a4" opacity={0.8} />; })}
        {/* landasan belakang, tiang, depan */}
        <path d={RAIL.b} stroke="#59330f" strokeWidth={13} fill="none" /><path d={RAIL.bt} stroke="#8a5518" strokeWidth={5} fill="none" />
        {balls.filter((b) => b.z < 0).map((b, i) => <Ball key={i} b={b} />)}
        <path d={`M${CX - 62} 420H${CX + 62}L${CX + 56} 880H${CX - 56}Z`} fill="url(#b)" />
        {[520, 640, 760].map((y) => <g key={y}><rect x={CX - 60} y={y - 26} width={120} height={7} fill="#ffdf9b" opacity={0.7} /><rect x={CX - 60} y={y + 26} width={120} height={7} fill="#ffdf9b" opacity={0.7} />{[-38, -13, 13, 38].map((d) => <path key={d} d={`M${CX + d} ${y - 14}l11 17l-11 17l-11 -17Z`} fill="#3b1d07" stroke="#ffd68c" strokeWidth={2} />)}</g>)}
        <path d={RAIL.f} stroke="#3b1d07" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={RAIL.f} stroke="#d99a3e" strokeWidth={12} fill="none" strokeLinecap="round" /><path d={RAIL.f} transform="translate(0 -4)" stroke="#fff0b8" strokeWidth={2.6} fill="none" />
        {balls.filter((b) => b.z >= 0).map((b, i) => <Ball key={i} b={b} />)}
        <path d={RAIL.ft} transform="translate(0 6)" stroke="#ffd68c" strokeWidth={3} fill="none" opacity={0.65} />
        {/* mangkuk lilin + lilin */}
        <path d={`M${CX - 124} 408C${CX - 100} 462 ${CX + 100} 462 ${CX + 124} 408Z`} fill="url(#b)" /><ellipse cx={CX} cy={408} rx={124} ry={22} fill="#80500f" stroke="#ffe09a" strokeWidth={4} />
        <path d={`M${CX - 44} 232C${CX - 46} 300 ${CX - 48} 360 ${CX - 48} 408C${CX - 30} 420 ${CX + 30} 420 ${CX + 48} 408C${CX + 48} 360 ${CX + 46} 300 ${CX + 44} 236C${CX + 20} 222 ${CX - 20} 224 ${CX - 44} 232Z`} fill="url(#wx)" /><path d={`M${CX - 44} 232L${CX - 48} 408C${CX - 30} 420 ${CX + 30} 420 ${CX + 48} 408L${CX + 44} 236Z`} fill="url(#wxs)" />
        <ellipse cx={CX} cy={233} rx={43} ry={10} fill="#ffedbd" /><path d={`M${CX + 30} 236C${CX + 46} 262 ${CX + 38} 312 ${CX + 50} 322C${CX + 60} 312 ${CX + 50} 262 ${CX + 44} 238Z`} fill="#ffd993" />
        {[280, 322, 364].map((y) => <path key={y} d={`M${CX - 47} ${y}Q${CX} ${y + 14} ${CX + 47} ${y}`} stroke="#b5561c" strokeWidth={5} fill="none" opacity={0.8} />)}
        {/* api */}
        <circle cx={CX} cy={165} r={250 * fl} fill="url(#halo)" /><path d={`M${CX} 232C${CX - 1} 220 ${CX + lean * 0.1} 208 ${CX + 3} 200`} stroke="#1c0d03" strokeWidth={5} fill="none" />
        <path d={`M${CX} 224C${CX - 34} 206 ${CX - 26} 160 ${CX - 6 + lean * 0.5} ${130 - f * 6}C${CX + lean * 0.8} ${106 - f * 8} ${CX + lean} ${90 - f * 12} ${CX + lean} ${72 - f * 16}C${CX + 10 + lean * 0.8} ${110 - f * 6} ${CX + 36} 160 ${CX + 28} 194C${CX + 24} 214 ${CX + 14} 224 ${CX} 224Z`} fill="url(#fl)" />
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, d.k, d.p) * 26} cy={d.y + wave(t, 1, d.p * 5) * 18} r={d.s} fill="#ffcf83" opacity={0.18 + 0.16 * wave(t, 2, d.p * 3)} />)}
      </svg>
    </AbsoluteFill>
  );
};
