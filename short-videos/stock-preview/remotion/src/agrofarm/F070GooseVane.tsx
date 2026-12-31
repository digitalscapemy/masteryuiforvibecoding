import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Penunjuk angin angsa tembaga berpusing penuh pada tiang di atas menara bangsal; ketebalan logam dilukis berlapis (ekstrusi 2.5D). */
const PX = 1290, PY = 420;
const GOOSE = 'M330 -58C352 -60 372 -54 398 -44C374 -36 354 -34 336 -34C312 -22 268 -16 220 -8C190 8 150 30 90 40C40 48 -40 50 -110 34L-226 62L-196 24L-248 4L-150 -2C-130 -18 -110 -28 -84 -34C-150 -90 -200 -170 -214 -262C-160 -226 -130 -214 -104 -206C-100 -240 -96 -270 -84 -304C-44 -240 0 -170 66 -36C130 -34 200 -34 262 -44C286 -62 306 -66 330 -58Z';
const r = mulberry32(70);
const CLD = Array.from({length: 9}, (_, i) => ({y: 90 + i * 92 + r() * 40, k: 1 + (i % 2), x: r() * W, w: 320 + r() * 460, h: 16 + r() * 26, c: ['#f7a97e', '#d97f8e', '#8c5f9a', '#ffd0a0'][i % 4], o: 0.35 + r() * 0.4}));
const PAT = Array.from({length: 110}, () => ({x: -240 + r() * 600, y: -280 + r() * 330, s: 5 + r() * 26, c: r() > 0.45 ? '#5fb39c' : '#8ed2ba', o: 0.25 + r() * 0.5}));
const STAR = Array.from({length: 40}, () => ({x: r() * W, y: r() * 420, s: 1.2 + r() * 2, ph: r()}));
const SHG = Array.from({length: 12}, (_, y) => Array.from({length: 56}, () => r()));

export const F070GooseVane: React.FC = () => {
  const t = useT(), a = TAU * t + 0.5 * wave(t, 2) * 0.5, c = Math.cos(a), s = Math.sin(a), TH = 26, N = 9;
  const face = Math.abs(c), lit = 0.5 + 0.5 * Math.cos(a - 0.7);
  const layer = (z: number) => `translate(${PX + z * s * TH} ${PY}) scale(${Math.abs(c) < 0.02 ? 0.02 : c} 1)`;
  const order = Array.from({length: N}, (_, i) => (i / (N - 1)) * 2 - 1).map((z) => (c >= 0 ? z : -z));
  const arm = (k: number, y: number) => { const b = a * 0 + (k * TAU) / 4 + 0.45, x = Math.cos(b) * 190, z = Math.sin(b); return {x, z, y: y + z * 34}; };
  const arms = [0, 1, 2, 3].map((k) => arm(k, 660));
  return (
    <AbsoluteFill style={{background: '#6a4a86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33295c" /><stop offset="0.4" stopColor="#7d5190" /><stop offset="0.75" stopColor="#e88a7c" /><stop offset="1" stopColor="#ffcf96" /></linearGradient>
          <linearGradient id="cl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><mask id="cm" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#cl)" /></mask>
          <linearGradient id="cu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fd8c0" /><stop offset="0.4" stopColor="#3f9582" /><stop offset="0.75" stopColor="#8a5a34" /><stop offset="1" stopColor="#d18a4c" /></linearGradient>
          <linearGradient id="po" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd9a6" /><stop offset="0.3" stopColor="#8b6148" /><stop offset="1" stopColor="#2a1d2e" /></linearGradient>
          <radialGradient id="ba" cx="0.34" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffe9c0" /><stop offset="0.4" stopColor="#c07d45" /><stop offset="1" stopColor="#41252b" /></radialGradient>
          <linearGradient id="rf" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor="#8a4a52" /><stop offset="0.5" stopColor="#5a3048" /><stop offset="1" stopColor="#2a1a35" /></linearGradient>
          <clipPath id="gc"><path d={GOOSE} /></clipPath><clipPath id="rc"><path d={`M${PX} 800C${PX + 60} 870 ${PX + 150} 930 ${PX + 330} 990C${PX + 460} 1030 ${PX + 560} 1050 ${PX + 660} 1070V1120H${PX - 660}V1070C${PX - 560} 1050 ${PX - 460} 1030 ${PX - 330} 990C${PX - 150} 930 ${PX - 60} 870 ${PX} 800Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {STAR.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill="#fff1d8" opacity={(1 - q.y / 460) * (0.5 + 0.4 * wave(t, 2, q.ph))} />)}
        {CLD.map((q, i) => [0, 1].map((k) => { const x = ((q.x + t * q.k * (W + 900)) % (W + 900)) - 900 + (k ? 0 : 0); return k ? null : <g key={i} opacity={q.o}><g mask="url(#cm)"><path d={`M${x} ${q.y}C${x + q.w * 0.2} ${q.y - q.h * 1.6} ${x + q.w * 0.4} ${q.y - q.h * 0.4} ${x + q.w * 0.55} ${q.y - q.h * 1.3}C${x + q.w * 0.75} ${q.y - q.h * 2} ${x + q.w * 0.9} ${q.y - q.h * 0.3} ${x + q.w} ${q.y}C${x + q.w * 0.7} ${q.y + q.h * 0.7} ${x + q.w * 0.3} ${q.y + q.h * 0.7} ${x} ${q.y}Z`} fill={q.c} /></g></g>; }))}
        {/* tiang belakang lengan */}
        {arms.filter((m) => m.z < 0).map((m, i) => <g key={i}><path d={`M${PX} 660L${PX + m.x} ${m.y}`} stroke="#4a2f38" strokeWidth={13} /><circle cx={PX + m.x} cy={m.y} r={19} fill="url(#ba)" opacity={0.85} /></g>)}
        <rect x={PX - 10} y={PY - 10} width={20} height={400} fill="url(#po)" />
        {arms.filter((m) => m.z >= 0).map((m, i) => <g key={i}><path d={`M${PX} 660L${PX + m.x} ${m.y}`} stroke="#8a5a3c" strokeWidth={15} /><path d={`M${PX} 656L${PX + m.x} ${m.y - 4}`} stroke="#f6c58a" strokeWidth={4} /><circle cx={PX + m.x} cy={m.y} r={25} fill="url(#ba)" /></g>)}
        <circle cx={PX} cy={600} r={27} fill="url(#ba)" /><circle cx={PX} cy={660} r={30} fill="url(#ba)" /><circle cx={PX} cy={758} r={44} fill="url(#ba)" />
        {/* angsa berputar */}
        {order.map((z, i) => <g key={i} transform={layer(z)}><path d={GOOSE} fill={i === N - 1 ? 'url(#cu)' : i % 2 ? '#3d2a30' : '#4b3437'} stroke={i === N - 1 ? 'none' : '#5a3c38'} strokeWidth={3} /></g>)}
        <g transform={layer(order[N - 1])}><g clipPath="url(#gc)">
          {PAT.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.s * 1.3} ry={p.s} fill={p.c} opacity={p.o} />)}
          <path d="M-84 -34C-40 -40 10 -40 66 -36M-70 -60C-110 -110 -150 -170 -170 -230M-40 -70C-70 -130 -86 -190 -88 -260M-10 -70C-30 -120 -56 -190 -74 -250M20 -64C0 -100 -30 -150 -50 -200" stroke="#1f4b45" strokeWidth={7} fill="none" /><path d="M-110 10C-20 24 80 18 180 -6M-160 20L-220 48M-150 10L-220 8" stroke="#1f4b45" strokeWidth={6} fill="none" /><circle cx={326} cy={-49} r={7} fill="#16302f" /><path d="M352 -46H390" stroke="#16302f" strokeWidth={4} />
          <path d={GOOSE} fill="none" stroke="#ffe7bf" strokeWidth={9} opacity={0.35 + lit * 0.5} /><rect x={-300 + ((t * 2) % 1) * 900 - 100} y={-340} width={110} height={460} fill="#fff4d8" opacity={0.28 * face} transform="skewX(-18)" /></g></g>
        <rect x={PX - 17} y={PY - 30} width={34} height={90} rx={12} fill="url(#po)" /><circle cx={PX} cy={PY - 34} r={15} fill="url(#ba)" />
        {/* bumbung menara */}
        <path d={`M${PX} 800C${PX + 60} 870 ${PX + 150} 930 ${PX + 330} 990C${PX + 460} 1030 ${PX + 560} 1050 ${PX + 660} 1070V1120H${PX - 660}V1070C${PX - 560} 1050 ${PX - 460} 1030 ${PX - 330} 990C${PX - 150} 930 ${PX - 60} 870 ${PX} 800Z`} fill="url(#rf)" />
        <g clipPath="url(#rc)">{SHG.map((row, y) => row.map((v, x) => <path key={`${x}${y}`} d={`M${PX - 700 + x * 40 + (y % 2) * 20} ${800 + y * 27}h38v18q-19 14 -38 0Z`} fill={v > 0.5 ? '#ffb98e' : '#1d1030'} opacity={0.08 + v * 0.16 * (1 - Math.max(0, x - 14) / 40)} stroke="#1d1030" strokeWidth={2} />))}</g>
        <path d={`M${PX} 800C${PX - 60} 870 ${PX - 150} 930 ${PX - 330} 990C${PX - 460} 1030 ${PX - 560} 1050 ${PX - 660} 1070`} stroke="#ffca98" strokeWidth={6} fill="none" opacity={0.8} />
        <path d={`M0 1040L420 960L960 1040V1090H0Z`} fill="#251732" /><path d="M0 1040L420 960L960 1040" stroke="#c97a7a" strokeWidth={5} fill="none" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
