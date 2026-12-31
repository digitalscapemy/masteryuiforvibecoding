import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Panel art nouveau: kacang panjang memanjat ajir buluh, sulur berpusar membuka dan mengetat, lenggai berayun. */
const PLUM = '#5b2742', CR = '#f6ebcf', GR = '#5f8f4a', DG = '#2f5a3c', GO = '#c99a3f';
const PX = 1330;
const vine = (y: number, t: number, ph: number) => { const a = (1040 - y) / 210 * TAU + ph; return {x: PX + Math.sin(a) * (46 + 10 * Math.sin(y / 160)) + wave(t, 1, y / 1400) * 3, z: Math.cos(a)}; };
const Leaf: React.FC<{x: number; y: number; r: number; s: number; t: number; p: number; f?: boolean}> = ({x, y, r, s, t, p, f}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p) * 5}) scale(${f ? -s : s} ${s})`}>
    <path d="M0 0C20 6 36 6 54 0" stroke={PLUM} strokeWidth={9} fill="none" /><path d="M0 0C20 6 36 6 54 0" stroke={GR} strokeWidth={4} fill="none" />
    <path d="M52 0C46 -44 84 -84 134 -78C176 -74 210 -40 252 -34C212 -8 196 34 150 50C102 64 54 44 52 0Z" fill={GR} stroke={PLUM} strokeWidth={5} strokeLinejoin="round" /><path d="M52 0C100 -8 170 -16 252 -34C212 -8 196 34 150 50C102 64 54 44 52 0Z" fill={DG} opacity={0.55} />
    <path d="M54 0C110 -8 180 -18 236 -32M84 -4C96 -30 112 -48 134 -62M120 -10C140 -30 160 -42 182 -48M88 0C104 18 122 30 142 36M126 -8C146 6 164 12 184 10" stroke={CR} strokeWidth={2.6} fill="none" opacity={0.85} strokeLinecap="round" />
  </g>
);
/** Sulur spiral: jejari dalam bernafas. */
const Tendril: React.FC<{x: number; y: number; d: number; s: number; t: number; p: number; turns?: number}> = ({x, y, d, s, t, p, turns = 2.6}) => {
  const k = 0.5 + 0.5 * wave(t, 1, p), T = turns * (0.72 + 0.4 * k), pts: string[] = [], ex = 120 * s * (0.9 + 0.12 * k), ey = -50 * s;
  for (let i = 0; i <= 90; i++) { const u = i / 90, a = Math.PI * 0.5 - T * TAU * u, r = 52 * s * (1 - u) ** 0.8 + 3; pts.push(`${(x + d * (ex + Math.cos(a) * r)).toFixed(1)} ${(y + ey + Math.sin(a) * r).toFixed(1)}`); }
  const D = `M${x} ${y}C${x + d * 40 * s} ${y + 26 * s} ${x + d * (ex - 40 * s)} ${y + ey + 52 * s + 3} ${pts[0]}L${pts.join('L')}`;
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={D} stroke={PLUM} strokeWidth={9} /><path d={D} stroke="#8ab35d" strokeWidth={4.4} /></g>;
};
const Bean: React.FC<{x: number; y: number; len: number; t: number; p: number; c: string}> = ({x, y, len, t, p, c}) => {
  const pt: number[][] = [[x, y]]; let a = Math.PI / 2; for (let i = 1; i <= 26; i++) { const s = i / 26; a = Math.PI / 2 + (wave(t, 1, p) * 0.16 + wave(t, 2, p + 0.2) * 0.05) * (0.4 + s) + Math.sin(s * 5 + p * 9) * 0.1; pt.push([pt[i - 1][0] + Math.cos(a) * len / 26, pt[i - 1][1] + Math.sin(a) * len / 26]); }
  const D = 'M' + pt.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L');
  return <g strokeLinecap="round" fill="none"><path d={D} stroke={PLUM} strokeWidth={23} /><path d={D} stroke={c} strokeWidth={15} /><path d={D} stroke="#eef5bd" strokeWidth={3.4} opacity={0.8} transform="translate(-3 0)" />{pt.filter((_, i) => i % 3 === 2 && i < 25).map((q, i) => <ellipse key={i} cx={q[0]} cy={q[1]} rx={5} ry={9} fill={DG} opacity={0.35} />)}<path d={`M${x} ${y - 16}V${y + 8}`} stroke={PLUM} strokeWidth={13} /><path d={`M${x} ${y - 16}V${y + 8}`} stroke={DG} strokeWidth={6} /></g>;
};
const Flower: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => <g transform={`translate(${x} ${y}) rotate(${wave(t, 1, p) * 8}) scale(${s})`} stroke={PLUM} strokeWidth={4.5} strokeLinejoin="round"><path d="M0 0C-60 -6 -74 -70 -30 -86C-14 -94 14 -94 30 -86C74 -70 60 -6 0 0Z" fill="#e7b7c4" /><path d="M0 0C-10 -30 -8 -60 0 -90" fill="none" strokeWidth={2.4} /><path d="M0 6C-34 0 -36 -40 -6 -44C30 -44 36 -2 0 6Z" fill="#a94c78" /><path d="M-12 -30C-4 -20 8 -20 16 -30" fill="none" stroke={CR} strokeWidth={3} /></g>;

export const F221BeanTendril: React.FC = () => {
  const t = useT();
  const seg = (ph: number, front: boolean) => { let d = '', on = false; for (let y = 1080; y >= 96; y -= 6) { const v = vine(y, t, ph); if (v.z > -0.12 === front) { d += `${on ? 'L' : 'M'}${v.x.toFixed(1)} ${y}`; on = true; } else on = false; } return d; };
  const V = (ph: number, front: boolean) => <g fill="none" strokeLinecap="round"><path d={seg(ph, front)} stroke={PLUM} strokeWidth={23} /><path d={seg(ph, front)} stroke={ph ? '#7ba352' : GR} strokeWidth={14} /><path d={seg(ph, front)} stroke="#cfe08e" strokeWidth={3} opacity={0.75} /></g>;
  const NODES = [170, 300, 440, 590, 740, 890];
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f9f0d8" /><stop offset="1" stopColor="#ecd6a6" /></linearGradient>
          <linearGradient id="bam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f0d48c" /><stop offset="0.5" stopColor="#d9b25c" /><stop offset="1" stopColor="#a87a35" /></linearGradient>
          <radialGradient id="disc"><stop offset="0" stopColor="#f7dca0" /><stop offset="0.7" stopColor="#eab98a" /><stop offset="1" stopColor="#d58a75" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* cakera berhias di belakang */}
        <circle cx={PX} cy={520} r={452} fill={PLUM} /><circle cx={PX} cy={520} r={443} fill={GO} /><circle cx={PX} cy={520} r={384} fill={PLUM} /><circle cx={PX} cy={520} r={377} fill="url(#disc)" />
        <g transform={`translate(${PX} 520) rotate(${t * 360 / 18})`}>{Array.from({length: 36}, (_, i) => <g key={i} transform={`rotate(${i * 10}) translate(0 -414)`}>{i % 2 ? <g><circle r={20} fill={PLUM} /><circle r={14} fill="#e7b7c4" /><circle r={5} fill={PLUM} /></g> : <path d="M0 -26C16 -12 16 12 0 26C-16 12 -16 -12 0 -26Z" fill={DG} stroke={PLUM} strokeWidth={4} />}</g>)}</g>
        {Array.from({length: 15}, (_, i) => { const a = -Math.PI / 2 + (i - 7) * 0.2; return <path key={i} d={`M${PX} 900C${PX + Math.cos(a) * 160 + 30} ${800 + Math.sin(a) * 160} ${PX + Math.cos(a) * 300 - 30} ${700 + Math.sin(a) * 240} ${PX + Math.cos(a) * 366} ${520 + Math.sin(a) * 366}`} stroke="#fff3cf" strokeWidth={4} fill="none" opacity={0.4 + 0.25 * wave(t, 2, i / 15)} />; })}
        {/* garis sebat kiri: rangka lengkung */}
        {[[0, 11, PLUM], [0, 4, GO], [22, 4, PLUM], [38, 3, DG]].map(([o, w, c], i) => <path key={i} d={`M${46 + +o} ${1040 - +o}V240C${46 + +o} 120 ${130 + +o * 0.8} ${46 + +o} 260 ${46 + +o}H760C860 ${46 + +o} 880 ${120 + +o} 830 ${150 + +o * 0.6}C790 ${170} 760 ${140} 778 ${112 + +o * 0.3}`} stroke={c as string} strokeWidth={w as number} fill="none" strokeLinecap="round" />)}
        {[[0, 11, PLUM], [0, 4, GO], [22, 4, PLUM], [38, 3, DG]].map(([o, w, c], i) => <path key={i} d={`M${46 + +o} ${1040 - +o}H640C760 ${1040 - +o} 800 ${960 - +o * 0.6} 740 ${924}C700 904 664 940 690 968`} stroke={c as string} strokeWidth={w as number} fill="none" strokeLinecap="round" />)}
        <g transform="translate(74 0)">{[700, 760, 820, 880, 940].map((y, i) => <g key={y} transform={`translate(${30 + wave(t, 1, i * 0.1) * 4} ${y})`}><path d="M0 0C30 -34 70 -30 92 -4C64 18 26 22 0 0Z" fill={i % 2 ? GR : DG} stroke={PLUM} strokeWidth={4} /></g>)}</g>
        {/* ajir */}
        {V(0, false)}{V(2.6, false)}
        <rect x={PX - 21} y={40} width={42} height={1060} fill={PLUM} /><rect x={PX - 16} y={40} width={32} height={1060} fill="url(#bam)" />{[190, 380, 570, 760, 950].map((y) => <g key={y}><path d={`M${PX - 24} ${y - 7}Q${PX} ${y - 14} ${PX + 24} ${y - 7}V${y + 7}Q${PX} ${y} ${PX - 24} ${y + 7}Z`} fill="#c08e3f" stroke={PLUM} strokeWidth={4} /></g>)}
        {V(0, true)}{V(2.6, true)}
        {NODES.map((y, i) => { const v = vine(y, t, i % 2 ? 2.6 : 0), d = i % 2 ? 1 : -1; return <g key={i}><Leaf x={v.x} y={y} r={i % 2 ? -26 : 26} s={1.08 - i * 0.02} t={t} p={i * 0.17} f={d < 0} /><Tendril x={v.x} y={y - 34} d={-d} s={1.1} t={t} p={i * 0.21} /></g>; })}
        {([[1190, 330, 430, 0.1, '#8fb457'], [1236, 350, 380, 0.24, '#a9c566'], [1470, 470, 470, 0.4, '#8fb457'], [1512, 486, 390, 0.55, '#7aa34e'], [1150, 640, 330, 0.7, '#a9c566'], [1500, 230, 190, 0.85, '#a9c566']] as [number, number, number, number, string][]).map((b, i) => { const s = b[0] > PX ? 1 : -1, v = vine(b[1] - 30, t, i % 2 ? 2.6 : 0); return <g key={i}><path d={`M${v.x} ${b[1] - 30}Q${b[0] - s * 30} ${b[1] - 60} ${b[0]} ${b[1] - 12}`} stroke={PLUM} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M${v.x} ${b[1] - 30}Q${b[0] - s * 30} ${b[1] - 60} ${b[0]} ${b[1] - 12}`} stroke={GR} strokeWidth={5} fill="none" strokeLinecap="round" /><Bean x={b[0]} y={b[1]} len={b[2]} t={t} p={b[3]} c={b[4]} /></g>; })}
        <Flower x={1240} y={210} s={1.1} t={t} p={0.2} /><Flower x={1430} y={360} s={1} t={t} p={0.5} /><Flower x={1216} y={560} s={0.95} t={t} p={0.8} /><Flower x={1440} y={720} s={1.05} t={t} p={0.35} />
        {Array.from({length: 22}, (_, i) => { const r = mulberry32(i + 4), u = (t + r()) % 1; return <circle key={i} cx={980 + r() * 720 + wave(u, 1, r()) * 30} cy={960 - u * 800} r={4 * Math.sin(Math.PI * u)} fill="#fff6d8" stroke={GO} strokeWidth={1.4} />; })}
      </svg>
    </AbsoluteFill>
  );
};
