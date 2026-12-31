import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papan neon anak panah ke bawah: mentol mengalir turun, tiub merah jambu berdengung, pantulan pada bata. */
const r = mulberry32(61);
const BK = Array.from({length: 19}, (_, j) => Array.from({length: 15}, (_, i) => ({x: i * 140 - (j % 2) * 70, y: j * 60, h: 226 + r() * 26, l: 9 + r() * 7}))).flat();
const A: number[][] = [[-120, -400], [120, -400], [120, 40], [270, 40], [0, 400], [-270, 40], [-120, 40]];
const S = (() => { const o: number[][] = []; for (let i = 0; i < 7; i++) { const [a, b] = [A[i], A[(i + 1) % 7]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 48); for (let k = 0; k < n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return o; })();
const path = (s: number) => 'M' + A.map(([x, y]) => `${x * s} ${(y + 20) * s - 20}`).join('L') + 'Z';
const dist = (x: number, y: number) => Math.hypot(x - 1290, (y - 520) * 0.85);
export const W027NeonDown: React.FC = () => {
  const t = useT(), buzz = 0.86 + 0.08 * wave(t, 30) + 0.06 * wave(t, 47, 0.2), dead = t > 0.62 && t < 0.655 ? 0.15 : t > 0.67 && t < 0.68 ? 0.3 : 1, on = buzz * dead;
  const Tube: React.FC<{d: string; c: string; o: number; w?: number}> = ({d, c, o, w = 12}) => <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={c} strokeWidth={w * 5.4} opacity={0.1 * o} /><path d={d} stroke={c} strokeWidth={w * 3} opacity={0.2 * o} /><path d={d} stroke={c} strokeWidth={w * 1.6} opacity={0.25 + 0.6 * o} /><path d={d} stroke="#fff" strokeWidth={w * 0.55} opacity={0.25 + 0.7 * o} /></g>;
  return (
    <AbsoluteFill style={{background: '#090714'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w27g" gradientUnits="userSpaceOnUse" cx="1290" cy="520" r="900"><stop offset="0" stopColor="#ff2f5e" stopOpacity=".6" /><stop offset=".45" stopColor="#ff2f5e" stopOpacity=".2" /><stop offset="1" stopColor="#ff2f5e" stopOpacity="0" /></radialGradient>
          <radialGradient id="w27b"><stop offset="0" stopColor="#fffbe6" /><stop offset=".3" stopColor="#ffd98a" /><stop offset=".45" stopColor="#ff9a4a" stopOpacity=".5" /><stop offset="1" stopColor="#ff7a3a" stopOpacity="0" /></radialGradient>
          <linearGradient id="w27m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a1524" /><stop offset="1" stopColor="#1c0710" /></linearGradient>
          <linearGradient id="w27w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1430" /><stop offset="1" stopColor="#05040b" /></linearGradient>
        </defs>
        {BK.map((b, i) => { const q = Math.max(0, 1 - dist(b.x + 68, b.y + 28) / 950); return <g key={i}><rect x={b.x + 3} y={b.y + 3} width={134} height={54} rx={4} fill={`hsl(${b.h} 30% ${b.l + 4 * q}%)`} /><path d={`M${b.x + 6} ${b.y + 6}h128`} stroke="#ff8aa5" strokeWidth={3} opacity={q * q * 0.35} /></g>; })}
        <rect width={W} height={H} fill="url(#w27g)" opacity={on} />
        <path d="M1290 -10V120M1130 -10L1170 130M1450 -10L1410 130" stroke="#0b0912" strokeWidth={12} /><path d="M1190 -10C1180 60 1240 40 1230 130" stroke="#0b0912" strokeWidth={9} fill="none" />
        <g transform="translate(1290 520) skewY(-5)">
          <path d={path(1.16)} fill="#05030a" opacity={0.6} transform="translate(26 34)" /><path d={path(1.16)} fill="url(#w27m)" stroke="#7a2338" strokeWidth={8} strokeLinejoin="round" /><path d={path(0.86)} fill="#2a0a16" />
          <Tube d={path(0.74)} c="#ff3f7a" o={on} />
          {[-250, -130, -10].map((y, i) => { const p = (t * 10 - i / 3 + 10) % 1; return <Tube key={i} d={`M-52 ${y}L0 ${y + 52}L52 ${y}`} c="#ffb03a" o={Math.exp(-(((p - 0.3) / 0.25) ** 2))} w={13} />; })}
          {S.map(([x, y], i) => { const side = x >= 0 ? 1 : -1, ph = ((y + 400) / 800) * 5, p = (((ph - t * 20) % 1) + 1) % 1, b = 0.18 + 0.82 * Math.exp(-(((p - 0.5) / 0.22) ** 2)); return <g key={i} transform={`translate(${x} ${y})`}><circle r={12} fill="#6a3a22" /><circle r={36 * (0.6 + 0.4 * b)} fill="url(#w27b)" opacity={b} /><circle r={9} fill={b > 0.5 ? '#fff6d8' : '#c98a4a'} opacity={side ? 0.55 + 0.45 * b : 1} /></g>; })}
        </g>
        <rect y={985} width={W} height={95} fill="url(#w27w)" />{Array.from({length: 9}, (_, i) => <ellipse key={i} cx={1290 + 18 * wave(t, 2, i * 0.13)} cy={1000 + i * 9} rx={(150 - i * 9) * (1 + 0.07 * wave(t, 3, i * 0.21))} ry={3.4} fill={i % 2 ? '#ffb27a' : '#ff4f80'} opacity={(0.6 - i * 0.05) * on} />)}
        {Array.from({length: 44}, (_, i) => { const u = (t * (6 + (i % 3)) + i * 0.273) % 1, x = (i * 197) % W; return <path key={i} d={`M${x - u * 40} ${-60 + u * 1100}l-3 46`} stroke="#c9b8ff" strokeWidth={2.4} opacity={0.2 + 0.3 * Math.max(0, 1 - Math.abs(x - 1290) / 700)} strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
