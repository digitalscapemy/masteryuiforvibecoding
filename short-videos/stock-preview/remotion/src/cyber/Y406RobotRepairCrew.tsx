import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik pastel: empat robot kecil membaiki menara pelayan di atas platform terapung. */
const S = 62, I = (x: number, y: number, z: number): [number, number] => [880 + (x - y) * 0.866 * S, 640 + (x + y) * 0.5 * S - z * S];
const pp = (a: [number, number][]) => 'M' + a.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]}> = ({x, y, z, w, d, h, c}) => (
  <g strokeLinejoin="round">
    <path d={pp([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} />
    <path d={pp([I(x, y + d, z + h), I(x + w, y + d, z + h), I(x + w, y + d, z), I(x, y + d, z)])} fill={c[1]} stroke={c[1]} />
    <path d={pp([I(x + w, y, z + h), I(x + w, y + d, z + h), I(x + w, y + d, z), I(x + w, y, z)])} fill={c[2]} stroke={c[2]} />
  </g>
);
const Shadow: React.FC<{x: number; y: number; r: number; z?: number}> = ({x, y, r, z = 0}) => { const p = I(x, y, z); return <ellipse cx={p[0]} cy={p[1]} rx={r * S * 1.2} ry={r * S * 0.68} fill="#3a4a86" opacity={0.2} />; };
const YEL: [string, string, string] = ['#ffe08a', '#f7b93c', '#dd9626'], PNK: [string, string, string] = ['#ffc9cf', '#f58e9c', '#d86c80'], MNT: [string, string, string] = ['#c5f3df', '#7fd6b8', '#57b398'], WHT: [string, string, string] = ['#ffffff', '#dfe6f8', '#bcc8ea'];
const Bot: React.FC<{x: number; y: number; z?: number; c: [string, string, string]; t: number; ph: number; arm?: React.ReactNode}> = ({x, y, z = 0, c, t, ph, arm}) => {
  const b = 0.05 + 0.05 * wave(t, 6, ph), e = I(x + 0.62, y + 0.62, z + b + 1.22), blink = Math.abs(((t * 3 + ph) % 1) - 0.5) < 0.02 ? 0.15 : 1, an = I(x + 0.31, y + 0.31, z + b + 1.62);
  return (
    <g>
      <Shadow x={x + 0.35} y={y + 0.35} z={z} r={0.55} />
      <Box x={x} y={y + 0.02} z={z} w={0.2} d={0.62} h={0.2} c={['#6574ad', '#4b5a94', '#3d4a80']} /><Box x={x + 0.44} y={y + 0.02} z={z} w={0.2} d={0.62} h={0.2} c={['#6574ad', '#4b5a94', '#3d4a80']} />
      <Box x={x} y={y} z={z + 0.18 + b} w={0.64} d={0.64} h={0.58} c={c} />
      <Box x={x - 0.05} y={y - 0.05} z={z + 0.84 + b} w={0.74} d={0.74} h={0.6} c={WHT} />
      <path d={pp([I(x + 0.05, y + 0.69, z + b + 1.32), I(x + 0.6, y + 0.69, z + b + 1.32), I(x + 0.6, y + 0.69, z + b + 0.98), I(x + 0.05, y + 0.69, z + b + 0.98)])} fill="#27315f" />
      {[0.2, 0.44].map((q) => { const p = I(x + q, y + 0.69, z + b + 1.15); return <ellipse key={q} cx={p[0]} cy={p[1]} rx={5} ry={7 * blink} fill="#8ff3ff" />; })}
      <path d={`M${an[0]} ${an[1] + 14}V${an[1] - 16}`} stroke="#4b5a94" strokeWidth={4} /><circle cx={an[0]} cy={an[1] - 18} r={7} fill={c[1]} /><circle cx={an[0] - 2} cy={an[1] - 20} r={2.5} fill="#fff" />
      {e && arm}
    </g>
  );
};
export const Y406RobotRepairCrew: React.FC = () => {
  const t = useT(), fl = 7 * wave(t, 1), r = mulberry32(9);
  const lift = 0.5 - 0.5 * Math.cos(TAU * t), slot = 2.15, mz = slot + 1.75 * lift, mx = 1.62 * Math.min(1, lift * 2.4);
  const walk = TAU * t, wx = 0.9 + 3.05 * Math.cos(walk), wy = 3.55 + 0.35 * Math.sin(walk);
  const on = wave(t, 12) > -0.3 && wave(t, 2) > -0.4;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#cfe0ff'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8f0ff" /><stop offset="0.55" stopColor="#c9daff" /><stop offset="1" stopColor="#a9bff5" /></linearGradient>
        <radialGradient id="arc"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#ffe9a0" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd25e" stopOpacity="0" /></radialGradient>
        <linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0.15" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[[240, 260, 1.2], [1610, 420, 1], [1500, 900, 1.5], [180, 830, 1.35]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.27)} ${y}) scale(${s})`} d="M-130 30C-150 -4 -96 -22 -78 -12C-66 -56 4 -58 18 -20C44 -40 88 -24 84 4C120 2 128 30 106 34H-116Z" fill="url(#cl)" />)}
      <ellipse cx={880} cy={1010} rx={460 - fl * 4} ry={48} fill="#5b72b8" opacity={0.22} />
      <g transform={`translate(0 ${fl})`}>
        <Box x={-3.6} y={-3.6} z={-0.75} w={8.6} d={8.6} h={0.55} c={['#9db2ef', '#6a82cc', '#5167ad']} /><Box x={-3.6} y={-3.6} z={-0.2} w={8.6} d={8.6} h={0.2} c={['#f4f7ff', '#d3defa', '#b7c7f2']} />
        {Array.from({length: 7}, (_, i) => { const a = I(-3.6 + (i + 1) * 1.075, -3.6, 0), b = I(-3.6 + (i + 1) * 1.075, 5, 0), c = I(-3.6, -3.6 + (i + 1) * 1.075, 0), d = I(5, -3.6 + (i + 1) * 1.075, 0); return <path key={i} d={`M${a}L${b}M${c}L${d}`} stroke="#c5d3f7" strokeWidth={2} />; })}
        {/* paip kabel */}
        {[-2.6, -2.1].map((y, k) => { const a = I(-3.4, y, 0.05), b = I(4.8, y, 0.05); return <g key={k}><path d={`M${a}L${b}`} stroke={k ? '#f58e9c' : '#57b398'} strokeWidth={9} strokeLinecap="round" /><path d={`M${a}L${b}`} stroke="#fff" strokeWidth={4} strokeDasharray="16 44" strokeDashoffset={-60 * 8 * t} /></g>; })}
        <Shadow x={1.5} y={1.4} r={2.3} />
        {/* menara pelayan */}
        <Box x={-0.1} y={-0.1} z={0} w={2.2} d={2.2} h={0.25} c={['#6574ad', '#4b5a94', '#3d4a80']} />
        {[0, 1, 2].map((k) => { const z = 0.28 + k * 0.95 + (k === 2 ? 0.9 : 0), hot = k === 0; const zz = k === 2 ? 3.12 : z; return k === 2 ? null : <g key={k}><Box x={0} y={0} z={zz} w={2} d={2} h={0.88} c={WHT} />
          {[0, 1, 2, 3, 4].map((q) => { const p = I(0.24 + q * 0.2, 2, zz + 0.3); return <circle key={q} cx={p[0]} cy={p[1]} r={6} fill={['#7fd6b8', '#ffd25e', '#7fd6b8', '#8fb0ff', '#f58e9c'][q]} opacity={0.6 + 0.4 * wave(t, 2 + q, k * 0.3 + q * 0.2)} />; })}
          <path d={pp([I(0.2, 2, zz + 0.72), I(1.8, 2, zz + 0.72), I(1.8, 2, zz + 0.52), I(0.2, 2, zz + 0.52)])} fill="#27315f" /><path d={pp([I(0.26, 2, zz + 0.66), I(0.3 + 1.4 * (0.55 + 0.4 * wave(t, 2, k * 0.4)), 2, zz + 0.66), I(0.3 + 1.4 * (0.55 + 0.4 * wave(t, 2, k * 0.4)), 2, zz + 0.58), I(0.26, 2, zz + 0.58)])} fill={hot ? '#ffd25e' : '#7fe7d0'} />
          {[0, 1, 2, 3].map((q) => { const a = I(2, 0.3, zz + 0.2 + q * 0.16), b = I(2, 1.7, zz + 0.2 + q * 0.16); return <path key={q} d={`M${a}L${b}`} stroke="#8d9cc9" strokeWidth={5} strokeLinecap="round" />; })}</g>; })}
        <path d={pp([I(0, 0, 2.12), I(2, 0, 2.12), I(2, 2, 2.12), I(0, 2, 2.12)])} fill="#5a6aa8" />{[0.4, 1, 1.6].map((q) => { const p = I(q, 1, 2.12); return <ellipse key={q} cx={p[0]} cy={p[1]} rx={15} ry={9} fill="#ffd25e" opacity={0.6 + 0.4 * wave(t, 3, q)} />; })}
        {/* retak pada unit bawah */}
        <path d={(() => { const a = I(2, 0.6, 1.1), b = I(2, 0.9, 0.8), c = I(2, 0.75, 0.62), d = I(2, 1.2, 0.34); return `M${a}L${b}L${c}L${d}`; })()} stroke="#e2566c" strokeWidth={6} fill="none" strokeLinejoin="round" />
        {/* kren */}
        <Box x={2.9} y={-1.5} z={0} w={0.7} d={0.7} h={0.3} c={YEL} /><Box x={3.08} y={-1.32} z={0.3} w={0.34} d={0.34} h={5.7} c={YEL} />
        {Array.from({length: 9}, (_, i) => { const a = I(3.42, -1.32, 0.4 + i * 0.62), b = I(3.42, -0.98, 1.0 + i * 0.62); return <path key={i} d={`M${a}L${b}`} stroke="#fff3c9" strokeWidth={4} />; })}
        {/* modul dibawa kren */}
        <g><Box x={mx * 0.62} y={0.2} z={mz} w={2} d={1.8} h={0.78} c={MNT} />{[0, 1, 2, 3].map((q) => { const p = I(mx * 0.62 + 0.3 + q * 0.28, 2, mz + 0.38); return <circle key={q} cx={p[0]} cy={p[1]} r={7} fill={wave(t, 4, q * 0.25) > 0 ? '#fff' : '#3f9a80'} />; })}</g>
        {(() => { const c = I(1 + mx * 0.62, 1.1, mz + 0.8), top = I(1 + mx * 0.62, 1.1, 5.85), m = I(3.25, -1.15, 5.95); return <g><path d={`M${m}L${top}`} stroke="#dd9626" strokeWidth={20} strokeLinecap="round" /><path d={`M${m}L${top}`} stroke="#ffe08a" strokeWidth={9} strokeLinecap="round" /><path d={`M${top}V${c[1] - 26}`} stroke="#4b5a94" strokeWidth={4} /><path d={`M${c[0] - 46} ${c[1] + 6}L${c[0]} ${c[1] - 30}L${c[0] + 46} ${c[1] + 6}`} stroke="#4b5a94" strokeWidth={4} fill="none" /><circle cx={c[0]} cy={c[1] - 30} r={9} fill="#f7b93c" /></g>; })()}
        {/* robot kimpal */}
        <Bot x={2.9} y={0.75} c={PNK} t={t} ph={0.2} arm={(() => { const a = I(2.95, 1.45, 0.6), b = I(2.08, 1.15, 0.5); return <g><path d={`M${a}L${b}`} stroke="#d86c80" strokeWidth={11} strokeLinecap="round" /><circle cx={b[0]} cy={b[1]} r={on ? 62 : 24} fill="url(#arc)" />{on && Array.from({length: 9}, (_, i) => { const e = (t * 14 + i / 9) % 1, an = r() * TAU; return <circle key={i} cx={b[0] + Math.cos(an) * e * 80} cy={b[1] + Math.sin(an) * e * 46 + e * e * 60} r={4.5 * (1 - e)} fill="#ffb52e" />; })}</g>; })()} />
        {/* robot membawa kotak */}
        <Bot x={wx} y={wy} c={YEL} t={t} ph={0.6} arm={<Box x={wx - 0.02} y={wy + 0.72} z={0.42 + 0.05 * wave(t, 6, 0.6)} w={0.68} d={0.42} h={0.42} c={['#b6cbff', '#7f9cf0', '#627fd3']} />} />
        {/* robot pengimbas */}
        {(() => { const p = I(-2.05, 1.6, 1.15), q = I(-0.02, 2, 0.3 + 1.6 * (0.5 + 0.5 * wave(t, 2))), q2 = I(-0.02, 0.2, 0.3 + 1.6 * (0.5 + 0.5 * wave(t, 2))); return <><Bot x={-2.7} y={1.2} c={MNT} t={t} ph={0.9} /><path d={`M${p}L${q}L${q2}Z`} fill="#6ff0d8" opacity={0.28} /><path d={`M${q}L${q2}`} stroke="#38cdb0" strokeWidth={5} /></>; })()}
      </g>
    </svg>
  );
};
