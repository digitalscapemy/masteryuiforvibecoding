import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Wau bulan di langit pantai: berlegar, ekor dan rambu beralun. */
const flower = (n: number, R: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, c = Math.cos(a), s = Math.sin(a); return `M0 0Q${(c - s * 0.6) * R * 0.7} ${(s + c * 0.6) * R * 0.7} ${c * R} ${s * R}Q${(c + s * 0.6) * R * 0.7} ${(s - c * 0.6) * R * 0.7} 0 0Z`; }).join('');
const vine = (sx: number) => `M0 0C${sx * 60} -34 ${sx * 120} -14 ${sx * 168} -40M${sx * 62} -24q${sx * 6} -30 ${sx * 32} -30M${sx * 108} -22q${sx * 14} 24 ${sx * 40} 16`;
const tail = (x0: number, y0: number, len: number, t: number, ph: number, amp: number, w: number) => {
  const L: string[] = [], Rr: string[] = [];
  for (let i = 0; i <= 14; i++) { const q = i / 14, x = x0 + amp * q * wave(t, 3, ph - q * 1.1), y = y0 + len * q, ww = w * (1 - q * 0.55); L.push(`${(x - ww).toFixed(1)} ${y.toFixed(1)}`); Rr.unshift(`${(x + ww).toFixed(1)} ${y.toFixed(1)}`); }
  return `M${L.join('L')}L${Rr.join('L')}Z`;
};
const Wau: React.FC<{t: number; ph: number; c: string[]}> = ({t, ph, c}) => (
  <g>
    {[-1, 1].map((d) => <g key={d} fill={d < 0 ? c[1] : c[2]}>{[0, 1, 2].map((k) => <path key={k} d={tail(d * (196 - k * 13), -46 + k * 8, 150 - k * 16, t, ph + k * 0.07, 34, 6)} />)}</g>)}
    <path d={tail(-26, 232, 330, t, ph + 0.2, 70, 11)} fill={c[1]} /><path d={tail(26, 232, 300, t, ph + 0.32, 70, 11)} fill={c[2]} />
    {/* sayap atas */}
    <path d="M0 -92C70 -150 176 -146 232 -74C176 -40 78 -26 0 0C-78 -26 -176 -40 -232 -74C-176 -146 -70 -150 0 -92Z" fill={c[0]} stroke={c[3]} strokeWidth={6} strokeLinejoin="round" />
    <path d="M0 -78C66 -130 158 -128 206 -76C158 -52 74 -38 0 -14C-74 -38 -158 -52 -206 -76C-158 -128 -66 -130 0 -78Z" fill="none" stroke={c[1]} strokeWidth={5} />
    <g transform="translate(0 -46)" stroke={c[2]} strokeWidth={6} fill="none" strokeLinecap="round"><path d={vine(1)} /><path d={vine(-1)} /></g>
    {[-150, -92, 92, 150].map((x, i) => <g key={i} transform={`translate(${x} ${Math.abs(x) > 100 ? -84 : -78})`}><path d={flower(6, i % 3 ? 27 : 21)} fill={i % 3 ? c[2] : c[1]} /><circle r={6} fill={c[3]} /></g>)}
    {/* badan */}
    <path d="M0 -196C26 -150 26 -40 13 236L-13 236C-26 -40 -26 -150 0 -196Z" fill={c[3]} /><path d="M0 -172C14 -130 14 -40 6 226H-6C-14 -40 -14 -130 0 -172Z" fill={c[1]} />
    {/* bulan sabit bawah */}
    <path d="M-150 60C-168 190 -84 262 0 262C84 262 168 190 150 60C124 138 66 168 0 168C-66 168 -124 138 -150 60Z" fill={c[0]} stroke={c[3]} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-140 108C-128 202 -62 244 0 244C62 244 128 202 140 108C110 164 60 186 0 186C-60 186 -110 164 -140 108Z" fill="none" stroke={c[1]} strokeWidth={5} />
    {[-96, -50, 0, 50, 96].map((x, i) => <g key={i} transform={`translate(${x} ${214 - Math.abs(x) * Math.abs(x) * 0.0046})`}><path d={flower(i % 2 ? 5 : 8, i % 2 ? 15 : 23)} fill={i % 2 ? c[1] : c[2]} /><circle r={5} fill={c[3]} /></g>)}
    <circle cy={-6} r={15} fill={c[2]} stroke={c[3]} strokeWidth={5} />
    {/* busur (dengung) */}
    <path d="M-74 -186Q0 -224 74 -186" stroke={c[3]} strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-74 -186H74" stroke={c[3]} strokeWidth={2.5} />
  </g>
);
const K = [
  {x: 1290, y: 320, s: 1.12, rx: 46, ry: 26, k: 1, ph: 0, r: 14, c: ['#c8262c', '#ffd34d', '#fff3d9', '#4a1016'], gx: 1010},
  {x: 520, y: 260, s: 0.62, rx: 60, ry: 34, k: 1, ph: 0.4, r: -12, c: ['#1b5f8c', '#ffe08a', '#ff8a4a', '#0b2f4c'], gx: 830},
  {x: 1700, y: 540, s: 0.36, rx: 44, ry: 26, k: 2, ph: 0.7, r: 18, c: ['#177a57', '#ffe08a', '#ffffff', '#0a3d2d'], gx: 1130},
];
const SAND = (() => { const r = mulberry32(6); return Array.from({length: 160}, () => ({x: r() * W, y: 968 + r() * 110, r: 1 + r() * 2.4, o: 0.1 + r() * 0.25})); })();

export const M454WauKites: React.FC = () => {
  const t = useT();
  const foam = (y: number, a: number, ph: number) => `M0 ${y}` + Array.from({length: 13}, (_, i) => { const x = i * 160; return `Q${x + 80} ${y + a * wave(t, 1, ph + i * 0.17) + (i % 2 ? 9 : -9)} ${x + 160} ${y + (a / 2) * wave(t, 1, ph + 0.1 + i * 0.17)}`; }).join('');
  return (
    <AbsoluteFill style={{background: '#66c8cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2aa6b8" /><stop offset=".5" stopColor="#7fd3cf" /><stop offset=".85" stopColor="#ffe9bd" /><stop offset="1" stopColor="#ffd296" /></linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b8fa3" /><stop offset="1" stopColor="#5fcbc4" /></linearGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7d9a0" /><stop offset="1" stopColor="#e2b26c" /></linearGradient>
          <linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity=".15" /></linearGradient>
        </defs>
        <rect width={W} height={860} fill="url(#s)" />
        {[[210, 610, 1.1, 0], [900, 690, 0.8, 0.3], [1560, 700, 1.25, 0.6], [960, 130, 0.7, 0.8]].map(([x, y, s, p], i) => <path key={i} transform={`translate(${x + 34 * wave(t, 1, p)} ${y}) scale(${s})`} d="M-190 26C-206 -4 -150 -26 -118 -12C-104 -58 -30 -66 -8 -26C24 -54 92 -44 98 -6C136 -20 184 0 176 26Z" fill="url(#cl)" opacity={0.75} />)}
        <path d="M0 850Q110 790 250 822T470 850ZM1500 850Q1660 770 1920 810V850Z" fill="#3b8f8c" opacity={0.75} />
        <rect y={846} width={W} height={130} fill="url(#sea)" />
        <g stroke="#fff" fill="none" strokeLinecap="round" opacity={0.6}>{Array.from({length: 26}, (_, i) => <path key={i} d={`M${(i * 311) % 1880 + 20 * wave(t, 1, i * 0.21)} ${858 + ((i * 37) % 70)}h${20 + ((i * 53) % 70)}`} strokeWidth={2.4} opacity={0.25 + 0.3 * wave(t, 2, i * 0.3)} />)}</g>
        <path d={`${foam(944, 14, 0)}V1080H0Z`} fill="#fff" opacity={0.9} /><path d={`${foam(956, 14, 0.04)}V1080H0Z`} fill="#c9a062" opacity={0.6} /><path d={`${foam(964, 12, 0.08)}V1080H0Z`} fill="url(#sd)" />
        {SAND.map((p, i) => <circle key={i} cx={p.x} cy={p.y + 14} r={p.r} fill="#8d5d28" opacity={p.o} />)}
        {K.slice().reverse().map((k, i) => {
          const x = k.x + k.rx * wave(t, k.k, k.ph), y = k.y + k.ry * wave(t, k.k * 2, k.ph), a = k.r + 11 * wave(t, k.k, k.ph + 0.22) + 2 * wave(t, 5, k.ph);
          return <g key={i}><path d={`M${x} ${y}Q${(x + k.gx) / 2 - 60 + 14 * wave(t, 2, k.ph)} ${(y + 1010) / 2 + 160} ${k.gx} 1012`} stroke="#5b3a22" strokeWidth={2.4} fill="none" opacity={0.7} /><g transform={`translate(${x} ${y}) rotate(${a}) scale(${k.s} ${k.s * (1 + 0.035 * wave(t, 2, k.ph + 0.1))})`}><Wau t={t} ph={k.ph} c={k.c} /></g></g>;
        })}
        {[830, 1010, 1130].map((x, i) => <g key={i} transform={`translate(${x} 1012)`}><ellipse cx={16} cy={26} rx={44} ry={8} fill="#8a5a28" opacity={0.35} /><path d="M-5 -26L4 26" stroke="#6b3f1e" strokeWidth={9} strokeLinecap="round" /><rect x={-17} y={-16} width={30} height={22} rx={6} fill={K[[1, 0, 2][i]].c[0]} /><path d="M-17 -10h30M-17 -4h30M-17 2h30" stroke="#fff3d9" strokeWidth={2} opacity={0.7} /></g>)}
        <g transform="translate(70 1010)">
          <path d="M-60 60C-20 -160 20 -330 116 -486L138 -476C60 -320 30 -160 14 60Z" fill="#7a4a27" /><path d={Array.from({length: 15}, (_, i) => `M${-34 + i * 11} ${10 - i * 33}q18 8 36 0`).join('')} stroke="#4e2c14" strokeWidth={4} fill="none" opacity={0.6} />
          {[-196, -168, -138, -104, -70, -38, -12, 14, 38].map((a, i) => <path key={i} transform={`translate(126 -482) rotate(${a + 4 * wave(t, 2, i * 0.11)})`} d="M0 -6C70 -52 180 -40 250 44L226 32L212 54L194 24L176 46L158 14L138 38L120 6L98 30L82 2L58 22L40 0L0 10Z" fill={i % 2 ? '#1f7a4b' : '#2f9a58'} />)}
          {[[104, -462], [130, -452], [150, -474]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill={i % 2 ? '#c98a35' : '#a86a24'} />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
