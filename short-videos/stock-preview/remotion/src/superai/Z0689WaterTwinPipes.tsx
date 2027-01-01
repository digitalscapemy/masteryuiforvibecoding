import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** rangkaian paip bandar, kebocoran ditutup sendiri | air mengalir */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const PP = [[[-20, 250], [420, 250], [420, 560], [860, 560], [860, 250], [1400, 250], [1400, 560], [1940, 560]], [[420, 560], [420, 850], [1130, 850], [1130, 560], [860, 560]], [[1130, 850], [1640, 850], [1640, 560]], [[860, 250], [860, -20]], [[420, 850], [-20, 850]], [[1640, 850], [1640, 1100]]];
const S0: React.FC = () => {
  const t = useT();
const IK = '#173a7a', lk = trap(t, 0.06, 0.12, 0.34, 0.46), al2 = trap(t, 0.1, 0.16, 0.42, 0.5), fx = ss(0.36, 0.46, t) * (1 - ss(0.92, 0.99, t)), LX = 640, LY = 850;
return <>
  <rect width={W} height={H} fill="#eef5ff" /><path d={N(33).map((i) => `M${i * 60} 0V1080`).join('') + N(19).map((i) => `M0 ${i * 60}H1920`).join('')} stroke="#d3e2f8" strokeWidth={3} />
  {[[160, 400], [640, 400], [1130, 380], [1660, 300], [180, 700], [760, 700], [1390, 700], [1780, 750]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{i % 3 === 0 ? <path d="M-70 60V-30L0 -80L70 -30V60Z" fill="#fff" stroke={IK} strokeWidth={9} strokeLinejoin="round" /> : i % 3 === 1 ? <path d="M-56 60V-90H56V60Z" fill="#fff" stroke={IK} strokeWidth={9} strokeLinejoin="round" /> : <><path d="M0 60V0" stroke={IK} strokeWidth={12} /><circle cy={-34} r={50} fill="#c8ecd2" stroke={IK} strokeWidth={9} /></>}{i % 3 !== 2 && N(4).map((j) => <rect key={j} x={-34 + (j % 2) * 42} y={-34 + Math.floor(j / 2) * 44} width={26} height={28} fill={(i + j) % 2 ? '#ffd166' : '#a9d4f7'} stroke={IK} strokeWidth={5} />)}</g>)}
  {PP.map((p, i) => <path key={`a${i}`} d={pl(p, false)} stroke={IK} strokeWidth={56} fill="none" strokeLinejoin="round" />)}{PP.map((p, i) => <path key={`b${i}`} d={pl(p, false)} stroke="#7cc4f8" strokeWidth={38} fill="none" strokeLinejoin="round" />)}{PP.map((p, i) => <path key={`c${i}`} d={pl(p, false)} stroke="#fff" strokeWidth={9} fill="none" strokeLinejoin="round" strokeDasharray="34 26" strokeDashoffset={-t * 60 * 12} strokeLinecap="round" />)}
  {[[420, 560], [860, 560], [860, 250], [1130, 850], [1400, 250], [1640, 560], [1640, 850], [1130, 560], [420, 850]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={48} fill="#fff" stroke={IK} strokeWidth={10} /><g transform={`rotate(${i === 8 || i === 3 ? 90 * al2 : 360 * t * (i % 2 ? 1 : -1)})`}><path d="M-26 0H26M0 -26V26" stroke={i === 8 || i === 3 ? '#e8473f' : IK} strokeWidth={11} strokeLinecap="round" /></g></g>)}
  <g opacity={lk}>{N(11).map((i) => { const u = mod(t * 10 + i / 11), d = (i - 5) * 17; return <path key={i} d={`M${LX + d * u * 1.7} ${LY - 26 - 170 * u + 150 * u * u}c8 13 8 20 0 22c-8 -2 -8 -9 0 -22Z`} fill="#4fb0f5" stroke={IK} strokeWidth={4} opacity={Math.min(1, (1 - u) * 3)} />; })}<path d={`M${LX - 22} ${LY - 28}l14 14l10 -12l16 16`} stroke={IK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
  {N(3).map((i) => { const u = mod(t * 6 + i / 3); return <circle key={i} cx={LX} cy={LY} r={60 + u * 120} fill="none" stroke="#e8473f" strokeWidth={9} opacity={al2 * (1 - u)} />; })}
  <g transform={`translate(${LX} ${LY}) scale(${0.6 + 0.4 * fx})`} opacity={Math.min(1, fx * 2)}><rect x={-64} y={-42} width={128} height={84} rx={16} fill="#ffb52e" stroke={IK} strokeWidth={10} /><path d="M-26 2L-6 22L30 -18" stroke={IK} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
</>;
};

export const Z0689WaterTwinPipes: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
