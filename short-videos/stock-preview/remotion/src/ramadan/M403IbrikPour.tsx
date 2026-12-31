import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster art deco: kendi ibrik tembaga menuang air wuduk ke besen. */
const ss = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const PX = 1500, PY = 430; // paksi condong
const rot = (x: number, y: number, a: number): [number, number] => { const c = Math.cos(a), s = Math.sin(a); return [PX + x * c - y * s, PY + x * s + y * c]; };
const BX = 990, BY = 850;
const Ibrik: React.FC = () => (
  <g strokeLinejoin="round">
    {/* pemegang */}
    <path d="M46 -190C170 -250 250 -120 210 0C186 80 140 130 112 150" fill="none" stroke="#7c3b1c" strokeWidth={30} strokeLinecap="round" /><path d="M46 -190C170 -250 250 -120 210 0C186 80 140 130 112 150" fill="none" stroke="url(#br)" strokeWidth={20} strokeLinecap="round" />
    {/* muncung */}
    <path d="M-104 130C-190 110 -196 0 -214 -80C-222 -120 -246 -140 -276 -140L-270 -172C-226 -176 -190 -150 -178 -96C-160 -10 -150 50 -92 60Z" fill="url(#br)" stroke="#6d3016" strokeWidth={4} />
    <path d="M-278 -178L-264 -134" stroke="#ffe0a3" strokeWidth={12} strokeLinecap="round" />
    {/* badan */}
    <path d="M-52 -180C-46 -110 -40 -80 -84 -40C-170 30 -170 170 -70 226H70C170 170 170 30 84 -40C40 -80 46 -110 52 -180Z" fill="url(#bd)" stroke="#6d3016" strokeWidth={4} />
    <path d="M-70 226H70L96 268H-96Z" fill="url(#br)" stroke="#6d3016" strokeWidth={4} />
    <path d="M-140 70H140M-146 106H146" stroke="#6d3016" strokeWidth={5} />
    <path d={Array.from({length: 11}, (_, i) => `M${-132 + i * 24} 102l12 -28l12 28`).join('')} fill="#7c3b1c" />
    {[-90, -45, 0, 45, 90].map((x) => <path key={x} d={`M${x * 0.55} -30Q${x * 1.5} 20 ${x * 1.32} 62`} stroke="#8c4722" strokeWidth={4} fill="none" />)}
    {[-90, -45, 0, 45, 90].map((x) => <path key={x} d={`M${x * 1.35} 112Q${x * 1.2} 180 ${x * 0.66} 222`} stroke="#8c4722" strokeWidth={4} fill="none" />)}
    <path d="M-108 0C-140 60 -134 140 -88 196" stroke="#fff0c6" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.85} />
    <path d="M-66 -196H66L56 -172H-56Z" fill="#ffd892" stroke="#6d3016" strokeWidth={4} /><path d="M-52 -128H52M-48 -112H48" stroke="#6d3016" strokeWidth={4} />
    <path d="M-58 -198C-50 -262 -18 -262 0 -320C18 -262 50 -262 58 -198Z" fill="url(#bd)" stroke="#6d3016" strokeWidth={4} /><circle cy={-330} r={15} fill="#ffd892" stroke="#6d3016" strokeWidth={4} />
  </g>
);
export const M403IbrikPour: React.FC = () => {
  const t = (useT() + 0.45) % 1;
  const tilt = ss((t - 0.05) / 0.17) * (1 - ss((t - 0.78) / 0.17)), a = -tilt * 0.62 + 0.012 * wave(t, 6) * tilt;
  const [sx, sy] = rot(-276, -156, a);
  const head = ss((t - 0.17) / 0.09), tail = ss((t - 0.8) / 0.09), ex = BX + 20, ey = BY - 6;
  const pt = (s: number): [number, number] => [sx + (ex - sx) * (1 - (1 - s) ** 1.6 * 1) * 1, sy + (ey - sy) * s * s * 0.86 + (ey - sy) * 0.14 * s];
  const seg = (off: number, w0: number, w1: number) => { const n = 26, l: string[] = [], r: string[] = []; for (let i = 0; i <= n; i++) { const s = tail + (head - tail) * (i / n), [x, y] = pt(s), w = (w0 + (w1 - w0) * s) * (1 + 0.12 * Math.sin(TAU * (s * 3 - t * 12))); l.push(`${(x - w + off).toFixed(1)} ${y.toFixed(1)}`); r.unshift(`${(x + w + off).toFixed(1)} ${y.toFixed(1)}`); } return `M${l.join('L')}L${r.join('L')}Z`; };
  const flow = head * (1 - tail), full = head > 0.95 && tail < 0.9 ? 1 : 0;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="br" x1="0" x2="1"><stop offset="0" stopColor="#ffcf86" /><stop offset="0.5" stopColor="#d98341" /><stop offset="1" stopColor="#8b4420" /></linearGradient>
          <linearGradient id="bd" x1="0" x2="1"><stop offset="0" stopColor="#e79a52" /><stop offset="0.28" stopColor="#ffd796" /><stop offset="0.6" stopColor="#d27a3a" /><stop offset="1" stopColor="#74361a" /></linearGradient>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b4a52" /><stop offset="1" stopColor="#062b33" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9fe9e6" /><stop offset="0.45" stopColor="#ffffff" /><stop offset="1" stopColor="#5fc6cc" /></linearGradient>
          <linearGradient id="ray" gradientUnits="userSpaceOnUse" x1={1250} y1={900} x2={1250} y2={0}><stop offset="0" stopColor="#e9b861" stopOpacity={0.05} /><stop offset="1" stopColor="#e9b861" stopOpacity={0.34} /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 24}, (_, i) => { const q = -Math.PI + (i + 0.5) * (Math.PI / 24), w = Math.PI / 56, br = 0.55 + 0.45 * wave(t, 1, -i / 24); return <path key={i} opacity={br} fill="url(#ray)" d={`M1250 880L${1250 + Math.cos(q - w) * 1700} ${880 + Math.sin(q - w) * 1700}L${1250 + Math.cos(q + w) * 1700} ${880 + Math.sin(q + w) * 1700}Z`} />; })}
        {[340, 420, 436, 560].map((r, i) => <circle key={r} cx={1250} cy={880} r={r + 120} fill="none" stroke="#e9b861" strokeWidth={[3, 8, 2, 3][i]} opacity={0.55} />)}
        {/* tangga deco */}
        <path d={`M0 ${H}V960H560V930H700V905H1840V930H${W}V${H}Z`} fill="#04202a" /><path d="M0 960H560V930H700V905H1840V930H1920" stroke="#e9b861" strokeWidth={5} fill="none" />
        <path d={Array.from({length: 46}, (_, i) => `M${20 + i * 42} 990l21 -14l21 14l-21 14Z`).join('')} fill="none" stroke="#c5893f" strokeWidth={3} opacity={0.8} />
        {[40, 54, 76].map((m, i) => <rect key={m} x={m} y={m} width={W - 2 * m} height={H - 2 * m} fill="none" stroke="#e9b861" strokeWidth={[6, 2, 2][i]} opacity={0.9} />)}
        {[[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]].map(([x, y, q, w], i) => <g key={i} transform={`translate(${x} ${y}) scale(${q} ${w})`}><path d="M36 36H190L36 190Z" fill="#062b33" stroke="#e9b861" strokeWidth={5} />{[60, 85, 110].map((k) => <path key={k} d={`M46 ${k + 36}A${k} ${k} 0 0 0 ${k + 36} 46`} fill="none" stroke="#e9b861" strokeWidth={4} />)}</g>)}
        {/* besen belakang */}
        <ellipse cx={BX} cy={905} rx={310} ry={20} fill="#010f14" opacity={0.6} />
        <ellipse cx={BX} cy={BY - 30} rx={290} ry={58} fill="#7c3b1c" stroke="#ffd892" strokeWidth={7} />
        <ellipse cx={BX} cy={BY - 18} rx={262} ry={44} fill="#2f9fa8" />
        {Array.from({length: 5}, (_, i) => { const p = (t * 5 + i / 5) % 1; return <ellipse key={i} cx={ex} cy={BY - 16} rx={18 + p * 220} ry={4 + p * 36} fill="none" stroke="#d9fffb" strokeWidth={5 * (1 - p)} opacity={(1 - p) * Math.min(1, flow * 1.5 + 0.15)} />; })}
        {head > 0.01 && tail < 0.99 && <g><path d={seg(0, 13, 7)} fill="url(#wt)" /><path d={seg(-3, 3, 1.6)} fill="#fff" opacity={0.8} /></g>}
        {full > 0 && Array.from({length: 12}, (_, i) => { const p = (t * 10 + i * 0.618) % 1, d = (i % 2 ? 1 : -1) * (20 + (i * 37) % 70); return <circle key={i} cx={ex + d * p} cy={BY - 18 - 150 * p * (1 - p) * (0.6 + (i % 4) * 0.2)} r={7 * (1 - p) + 1} fill="#e4fffd" />; })}
        {/* besen depan */}
        <path d={`M${BX - 290} ${BY - 30}C${BX - 280} ${BY + 40} ${BX - 170} ${BY + 56} ${BX - 120} ${BY + 56}H${BX + 120}C${BX + 170} ${BY + 56} ${BX + 280} ${BY + 40} ${BX + 290} ${BY - 30}A290 58 0 0 1 ${BX - 290} ${BY - 30}Z`} fill="url(#bd)" stroke="#6d3016" strokeWidth={4} />
        <path d={Array.from({length: 15}, (_, i) => { const x = BX - 225 + i * 30, k = 58 * Math.sqrt(1 - ((x + 15 - BX) / 290) ** 2) - 30 + 10; return `M${x + 2} ${BY + k}h26l-13 17Z`; }).join('')} fill="#7c3b1c" />
        <ellipse cx={PX} cy={908} rx={150 + 40 * tilt} ry={13} fill="#010f14" opacity={0.55} />
        <g transform={`translate(${PX} ${PY + (1 - ss(tilt * 1.5)) * 205 - 0}) rotate(${(a * 180) / Math.PI})`}><Ibrik /></g>
      </svg>
    </AbsoluteFill>
  );
};
