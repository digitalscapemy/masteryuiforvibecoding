import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ladang rumpai laut dari udara: baris tali berombak, bot kecil melintas dengan kocakan panjang. */
const ROW = 108;
const rows = (() => { const r = mulberry32(17); return Array.from({length: 9}, (_, j) => ({y: 330 + j * ROW + (j > 3 ? 84 : 0), tuft: Array.from({length: 92}, () => ({d: (r() - 0.5) * 6, s: 0.75 + r() * 0.6, c: Math.floor(r() * 4), a: r() * 40 - 20}))})); })();
const COL = ['#8e2f3c', '#a8433f', '#6e2437', '#bd6a45'];
export const F305SeaweedLines: React.FC = () => {
  const t = useT();
  const dy = (x: number, y: number) => 6 * Math.sin(TAU * (x / 900 - 2 * t + y / 700)) + 3.5 * Math.sin(TAU * (x / 380 - 3 * t));
  const bx = -420 + t * 2900, by = 330 + 3 * ROW + 96, r = mulberry32(3);
  const sand = Array.from({length: 26}, () => ({x: r() * 2300 - 200, y: r() * 1300 - 100, rx: 90 + r() * 260, ry: 30 + r() * 70, o: 0.1 + r() * 0.2}));
  const gl = Array.from({length: 130}, () => ({x: r() * W, y: r() * H, w: 10 + r() * 34, ph: r(), k: 1 + Math.floor(r() * 3)}));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#3cc4bd'}}>
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#0f7f9b" /><stop offset="0.28" stopColor="#25a9b4" /><stop offset="0.65" stopColor="#5fd4c4" /><stop offset="1" stopColor="#a9ead0" /></linearGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#f4efc6" stopOpacity="1" /><stop offset="1" stopColor="#f4efc6" stopOpacity="0" /></radialGradient>
        <radialGradient id="dk"><stop offset="0" stopColor="#0b6f86" stopOpacity="0.7" /><stop offset="1" stopColor="#0b6f86" stopOpacity="0" /></radialGradient>
        <linearGradient id="wk" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="-900" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <g id="tf"><path d="M0 0C-14 6 -20 16 -16 26C-10 18 -6 20 -6 30C0 20 4 20 8 28C10 16 18 16 22 20C20 8 10 2 0 0Z" /><path d="M0 0C-10 -6 -16 -12 -12 -20C-6 -14 -2 -14 0 -20C6 -12 12 -14 16 -12C14 -4 8 0 0 0Z" /></g>
      </defs>
      <rect width={W} height={H} fill="url(#sea)" />
      {sand.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill={i % 3 ? 'url(#sd)' : 'url(#dk)'} opacity={i % 3 ? s.o : s.o * 2} transform={`rotate(-16 ${s.x} ${s.y})`} />)}
      <g transform="rotate(-14 960 540) translate(-60 40)">
        {/* bayang di dasar */}
        <g opacity={0.2} transform="translate(26 34)">{rows.map((q, j) => <path key={j} d={`M-120 ${q.y}` + Array.from({length: 60}, (_, i) => `L${-120 + i * 40} ${(q.y + dy(-120 + i * 40, q.y)).toFixed(1)}`).join('')} fill="none" stroke="#064b5c" strokeWidth={20} strokeDasharray="16 10" />)}</g>
        {rows.map((q, j) => (
          <g key={j}>
            <path d={`M-120 ${q.y + dy(-120, q.y)}` + Array.from({length: 60}, (_, i) => `L${-120 + i * 40} ${(q.y + dy(-120 + i * 40, q.y)).toFixed(1)}`).join('')} fill="none" stroke="#f6f2d8" strokeWidth={3} opacity={0.85} />
            {q.tuft.map((f, i) => { const x = -110 + i * 25; return Math.sin(i * 1.3 + j * 5) < -0.86 ? null : <use key={i} href="#tf" fill={COL[f.c]} transform={`translate(${x} ${(q.y + dy(x, q.y) + f.d).toFixed(1)}) rotate(${(f.a + 16 * Math.sin(TAU * (x / 900 - 2 * t + q.y / 700 + 0.2))).toFixed(1)}) scale(${f.s})`} />; })}
            {Array.from({length: 9}, (_, i) => { const x = -60 + i * 288 + (j % 2) * 70; return <g key={i} transform={`translate(${x} ${(q.y + dy(x, q.y)).toFixed(1)})`}><ellipse cx={5} cy={6} rx={12} ry={10} fill="#075466" opacity={0.4} /><circle r={11} fill={i % 3 ? '#fffdf2' : '#ffb52e'} /><circle cx={-3} cy={-3} r={4} fill="#fff" /></g>; })}
          </g>
        ))}
        {/* laluan bot */}
        <g transform={`translate(${bx} ${by + wave(t, 6) * 2})`}>
          <path d="M-40 0C-300 -16 -640 -46 -940 -90L-940 -60C-600 -22 -300 -4 -40 6Z" fill="url(#wk)" opacity={0.5} /><path d="M-40 0C-300 16 -640 46 -940 90L-940 60C-600 22 -300 4 -40 -6Z" fill="url(#wk)" opacity={0.5} />
          <path d="M-60 -12C-300 -10 -500 -14 -760 -6V8C-500 14 -300 10 -60 12Z" fill="url(#wk)" />
          {Array.from({length: 14}, (_, i) => { const u = (t * 5 + i / 14) % 1; return <ellipse key={i} cx={-70 - u * 420} cy={Math.sin(i * 2.4) * (8 + u * 14)} rx={9 + u * 14} ry={5 + u * 5} fill="#fff" opacity={(1 - u) * 0.6 * Math.min(1, u * 9)} />; })}
          <path d="M-86 -22C-30 -32 60 -28 112 0C60 28 -30 32 -86 22Z" fill="#064b5c" opacity={0.35} transform="translate(14 24)" />
          <path d="M120 0C100 -36 40 -44 20 -34L60 0L20 34C40 44 100 36 120 0Z" fill="#fff" opacity={0.75} />
          <path d="M-90 -22C-30 -34 60 -30 112 0C60 30 -30 34 -90 22Z" fill="#fffaf0" /><path d="M-78 -14C-30 -22 40 -20 86 0C40 20 -30 22 -78 14Z" fill="#d06a3a" />
          <path d="M-40 -19V19M0 -20V20M36 -15V15" stroke="#fff3dc" strokeWidth={7} />
          <circle cx={-20} cy={0} r={15} fill="#6e2437" /><circle cx={-14} cy={-4} r={9} fill="#a8433f" /><circle cx={18} cy={1} r={13} fill="#8e2f3c" />
          <rect x={-104} y={-9} width={22} height={18} rx={4} fill="#28424d" />
        </g>
      </g>
      {gl.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${g.w / 2} -6 ${g.w} 0`} stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" opacity={Math.max(0, wave(t, g.k, g.ph)) * 0.6} />)}
      <path d="M0 0H1920V210C1500 120 700 140 0 330Z" fill="#0f7f9b" opacity={0.16} />
    </svg>
  );
};
