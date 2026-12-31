import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Loket titisan filigri perak: setiap dawai bergulung jadi lingkaran dan terurai semula. Line art perak atas baldu ungu. */
const CX = 1290, CY = 600;
const DROP = 'M0 -330C60 -210 230 -90 230 90C230 220 128 310 0 310C-128 310 -230 220 -230 90C-230 -90 -60 -210 0 -330Z';
const INNER = 'M0 -270C52 -170 196 -66 196 90C196 200 110 276 0 276C-110 276 -196 200 -196 90C-196 -66 -52 -170 0 -270Z';
/** Lingkaran berpusat tetap: hujung luar terikat, hujung dalam bergulung masuk ikut c. */
const coil = (x: number, y: number, r: number, a0: number, dir: number, c: number) => {
  let d = ''; const n = 60, turns = 0.75 + c * 2.1;
  for (let i = 0; i <= n; i++) { const p = i / n, a = a0 + dir * p * turns * TAU, q = r * (1 - p * (0.34 + 0.56 * c)); d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }
  return d;
};
const W0: [number, number, number, number, number][] = [
  [26, -172, 24, 3.1, 1], [46, -112, 38, 2.6, -1], [100, -48, 40, 3.6, 1], [42, -36, 32, 3.0, 1], [138, 26, 42, 3.9, -1], [82, 24, 24, 1.2, 1], [148, 108, 40, 4.4, 1], [94, 92, 24, 3.1, -1], [122, 184, 40, 4.8, -1], [62, 176, 30, 2.4, 1], [34, 234, 32, 3.4, -1], [86, 236, 20, 5.2, 1],
];
const VEL = (() => { const r = mulberry32(3); return Array.from({length: 240}, () => ({x: r() * W, y: r() * H, l: 10 + r() * 34, a: -30 + r() * 60, o: 0.03 + r() * 0.07, c: r() > 0.5})); })();

export const M161SilverFiligree: React.FC = () => {
  const t = useT(), sw = wave(t, 1) * 3.4, g = TAU * t;
  const S: React.FC<{d: string; w: number; tw?: boolean}> = ({d, w, tw}) => <><path d={d} stroke="#1c0b2b" strokeOpacity={0.6} strokeWidth={w + 3} transform="translate(5 8)" /><path d={d} stroke="#6f7288" strokeWidth={w + 1.6} /><path d={d} stroke="url(#ag)" strokeWidth={w} />{tw && <path d={d} stroke="#4c4e63" strokeWidth={w * 0.9} strokeDasharray="1.6 4.4" strokeOpacity={0.35} />}</>;
  return (
    <AbsoluteFill style={{background: '#2c1244'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.45" r="0.85"><stop offset="0" stopColor="#6a3a92" /><stop offset="0.5" stopColor="#3d1b5c" /><stop offset="1" stopColor="#1a0829" /></radialGradient>
          <linearGradient id="ag" gradientUnits="userSpaceOnUse" x1={Math.cos(g) * 320} y1={Math.sin(g) * 320} x2={-Math.cos(g) * 320} y2={-Math.sin(g) * 320}><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#d7dbea" /><stop offset="0.6" stopColor="#9fa4bb" /><stop offset="0.8" stopColor="#eef1fa" /><stop offset="1" stopColor="#8388a2" /></linearGradient>
          <radialGradient id="ball" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#c5c9da" /><stop offset="1" stopColor="#5b5e76" /></radialGradient>
          <radialGradient id="gem" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="#d9fff5" /><stop offset="0.35" stopColor="#3cc7a8" /><stop offset="1" stopColor="#0b5a52" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {VEL.map((v, i) => <path key={i} transform={`translate(${v.x} ${v.y}) rotate(${v.a})`} d={`M0 0q${v.l / 2} -5 ${v.l} 0`} stroke={v.c ? '#d9a9ff' : '#0c0214'} strokeOpacity={v.o} strokeWidth={3} fill="none" />)}
        <path d="M0 820C340 690 520 940 900 800S1500 980 1920 860V1080H0Z" fill="#14051f" opacity={0.28} /><path d="M0 830C340 700 520 950 900 810S1500 990 1920 870" stroke="#a873d6" strokeOpacity={0.22} strokeWidth={10} fill="none" />
        <g transform={`rotate(${sw} ${CX} -240)`}>
          {/* rantai */}
          {[-1, 1].map((s) => <g key={s}>{Array.from({length: 15}, (_, i) => { const p = i / 14, x = CX + s * (16 + p * p * 210), y = 206 - p * 262; return <ellipse key={i} cx={x} cy={y} rx={i % 2 ? 5 : 11} ry={13} transform={`rotate(${s * (12 + p * 26)} ${x} ${y})`} stroke="url(#ag2)" fill="none" style={{stroke: i % 2 ? '#9a9eb4' : '#e9ecf6'}} strokeWidth={4.5} />; })}</g>)}
          <g transform={`translate(${CX} ${CY})`} fill="none" strokeLinecap="round">
            <path d={DROP} fill="#12041d" opacity={0.5} transform="translate(22 34)" /><path d={DROP} fill="#3a1a58" opacity={0.75} />
            <circle cy={-366} r={26} stroke="#8a8ea6" strokeWidth={11} /><circle cy={-366} r={26} stroke="#eef1fa" strokeWidth={5} />
            {[1, -1].map((m) => <g key={m} transform={`scale(${m} 1)`}>{W0.map(([x, y, a, L, dir], i) => { const c = 0.5 + 0.5 * Math.cos(g - i * 0.36); return <S key={i} d={coil(x, y, a, L, dir, c)} w={6} tw />; })}</g>)}
            <S d={INNER} w={5} /><S d={DROP} w={13} tw />
            <path d={DROP} stroke="#fff" strokeOpacity={0.85} strokeWidth={5} pathLength={1} strokeDasharray="0.07 0.93" strokeDashoffset={-t * 1} />
            {[[0, -196], [0, -72], [0, -8], [0, 142], [0, 200], [0, 262], [72, -72], [168, -14], [182, 66], [176, 150]].flatMap(([x, y]) => (x ? [[x, y], [-x, y]] : [[x, y]])).map(([x, y], i) => <circle key={`g${i}`} cx={x} cy={y} r={7.5} fill="url(#ball)" />)}
            {Array.from({length: 11}, (_, i) => { const a = Math.PI * (0.02 + (0.96 * i) / 10), x = Math.cos(a) * 246, y = 88 + Math.sin(a) * 236; return <g key={i}><path d={`M${x} ${y}v14`} stroke="#c9cddd" strokeWidth={3} /><circle cx={x} cy={y + 20} r={10} fill="url(#ball)" /></g>; })}
            {/* jumbai loceng kecil */}
            {[-2, -1, 0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 62} ${338 - Math.abs(i) * i * i * 2 - Math.abs(i) * 14}) rotate(${wave(t, 2, 0.12 * i) * 9 - sw * 1.4})`}><path d="M0 0V34" stroke="#d5d9e8" strokeWidth={3.5} /><path d="M0 30C16 40 17 66 0 82C-17 66 -16 40 0 30Z" fill="url(#ball)" /></g>)}
            <circle cy={60} r={40} fill="#5b5e76" /><circle cy={60} r={38} stroke="#eef1fa" strokeWidth={5} /><circle cy={60} r={29} fill="url(#gem)" /><ellipse cx={-9} cy={49} rx={9} ry={5} fill="#fff" opacity={0.85} transform="rotate(-30 -9 49)" />
            {Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos(i * TAU / 12) * 49} cy={60 + Math.sin(i * TAU / 12) * 49} r={5.5} fill="url(#ball)" />)}
            <circle cy={-244} r={12} fill="url(#ball)" />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
