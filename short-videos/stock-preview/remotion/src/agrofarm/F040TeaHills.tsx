import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Minimal: bukit teh seperti kain; barisan teh beralun perlahan dari kanan ke kiri, kabus mengalir antara lapisan. */
type Hill = {y: number; f: (x: number) => number; n: number; gap: number; c: [number[], number[]]; w: number; k: number};
const g = (x: number, c: number, w: number, h: number) => h * Math.exp(-(((x - c) / w) ** 2));
const HILLS: Hill[] = [
  {y: 560, f: (x) => -g(x, 1500, 420, 190) - g(x, 780, 330, 70), n: 7, gap: 15, c: [[196, 218, 206], [170, 200, 186]], w: 3, k: 0},
  {y: 650, f: (x) => -g(x, 420, 460, 150) - g(x, 1750, 380, 100), n: 10, gap: 19, c: [[160, 200, 170], [122, 172, 138]], w: 4, k: 1},
  {y: 770, f: (x) => -g(x, 1330, 520, 230) - g(x, 80, 300, 60), n: 15, gap: 25, c: [[118, 178, 122], [70, 136, 88]], w: 6, k: 2},
  {y: 960, f: (x) => -g(x, 330, 620, 230) - g(x, 1700, 420, 40), n: 14, gap: 33, c: [[76, 148, 86], [36, 98, 62]], w: 9, k: 3}];
const rgb = (a: number[]) => `rgb(${a.map(Math.round).join(',')})`, mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);

export const F040TeaHills: React.FC = () => {
  const t = useT();
  const line = (h: Hill, row: number, dy = 0) => { const o: string[] = []; for (let x = -40; x <= W + 40; x += 20) { const q = row / h.n, rip = (6 + 9 * h.k) * (0.35 + q) * Math.sin(TAU * (x / 760 + 2 * t + q * 0.7 + h.k * 0.3)) + (3 + 4 * h.k) * q * Math.sin(TAU * (x / 340 + 3 * t - q * 1.3)), bend = h.f(x) * (1 - q * 0.55) + row * h.gap * (1 + q * 0.7); o.push(`${x} ${(h.y + bend + rip * q ** 0.5 + dy).toFixed(1)}`); } return o; };
  return (
    <AbsoluteFill style={{background: '#eef3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f40s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbe9e6" /><stop offset="0.6" stopColor="#f7f3e6" /><stop offset="1" stopColor="#fdf0dc" /></linearGradient>
          <linearGradient id="f40m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbfaf2" stopOpacity="0" /><stop offset="0.55" stopColor="#fbfaf2" stopOpacity="0.8" /><stop offset="1" stopColor="#fbfaf2" stopOpacity="0" /></linearGradient>
          <radialGradient id="f40e"><stop offset="0" stopColor="#fffdf4" stopOpacity="0.9" /><stop offset="1" stopColor="#fffdf4" stopOpacity="0" /></radialGradient>
          <linearGradient id="f40h"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.34" /><stop offset="0.5" stopColor="#fff6d8" stopOpacity="0" /><stop offset="1" stopColor="#0f3a30" stopOpacity="0.2" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f40s)" />
        <circle cx={470} cy={330} r={74} fill="#fffaf0" opacity={0.95} /><circle cx={470} cy={330} r={240} fill="url(#f40e)" />
        <path d="M0 560C240 480 400 500 600 450C780 400 900 470 1100 440C1300 400 1480 330 1660 380C1780 410 1860 440 1920 430V700H0Z" fill="#dbe6e0" />
        {[0, 1].map((i) => <ellipse key={i} cx={500 + i * 900 + 120 * wave(t, 1, i * 0.4)} cy={520} rx={700} ry={90} fill="url(#f40e)" opacity={0.8} />)}
        {HILLS.map((h, k) => { const top = line(h, 0), d0 = `M-40 1200L${top.join('L')}L${W + 40} 1200Z`; return <g key={k}>
          <path d={d0} fill={rgb(h.c[0])} />
          {Array.from({length: h.n}, (_, r) => { const L = line(h, r), nx = line(h, r + 1), q = r / h.n; return <g key={r}><path d={`M${L.join('L')}L${[...nx].reverse().join('L')}Z`} fill={rgb(mix(h.c[0], h.c[1], (r % 2 ? 0.55 : 0.28) + q * 0.35))} /><path d={`M${L.join('L')}`} stroke={rgb(mix(h.c[0], [255, 255, 236], 0.42))} strokeWidth={h.w * (0.6 + q * 0.7)} fill="none" opacity={0.85} strokeLinecap="round" /><path d={`M${line(h, r, h.gap * 0.86 * (1 + q)).join('L')}`} stroke={rgb(mix(h.c[1], [10, 50, 44], 0.3))} strokeWidth={h.w * (0.8 + q)} fill="none" opacity={0.42} strokeLinecap="round" />{k > 1 ? <path d={`M${line(h, r, h.gap * 0.4 * (1 + q)).join('L')}`} stroke={rgb(mix(h.c[0], [230, 245, 170], 0.3))} strokeWidth={h.gap * 0.3 * (1 + q * 0.6)} strokeDasharray={`${3 + k} ${9 + k * 3}`} fill="none" opacity={0.5} strokeLinecap="round" /> : null}</g>; })}
          <path d={d0} fill="url(#f40h)" />
          {/* pokok pelindung */}
          {k === 2 ? [[1210, 0], [1290, 0.3], [1440, 0.6]].map(([x, p], i) => { const y = h.y + h.f(x) + 6 + 5 * Math.sin(TAU * (x / 760 + 2 * t + 0.6)) * 0; return <g key={i} transform={`translate(${x} ${y}) scale(${1 - i * 0.14}) rotate(${1.500 * wave(t, 1, p)})`}><path d="M-3 8L-2 -96H2L4 8Z" fill="#3f5a4a" /><path d="M-2 -50L-20 -78M2 -40L22 -70" stroke="#3f5a4a" strokeWidth={3} /><ellipse cy={-112} rx={44} ry={28} fill="#4f8468" /><ellipse cx={-14} cy={-122} rx={26} ry={15} fill="#86b594" /><ellipse cx={-24} cy={-84} rx={20} ry={11} fill="#4f8468" /><ellipse cx={26} cy={-76} rx={19} ry={10} fill="#5f9478" /></g>; }) : null}
          {k === 1 ? <g transform={`translate(400 ${h.y + h.f(400) + 8})`}><path d="M-30 4V-26H34V4Z" fill="#f7efdd" /><path d="M-42 -22L2 -52L46 -22Z" fill="#c9795a" /><rect x={-6} y={-16} width={13} height={20} fill="#7a5a48" /></g> : null}
          {/* kabus lapisan */}
          {k < 3 ? [0, 1].map((i) => { const x = ((i * 1300 + 0) % 2600) - 300 + 210 * wave(t, 1, k * 0.27 + i * 0.5); return <ellipse key={i} cx={x + 400} cy={HILLS[k + 1].y - 60 + 14 * wave(t, 1, i * 0.3)} rx={820} ry={100 - k * 12} fill="url(#f40e)" opacity={0.88 - k * 0.16} />; }) : null}
        </g>; })}
        <rect x={-200 + 100 * wave(t, 1, 0.6)} y={940} width={W + 400} height={200} fill="url(#f40m)" opacity={0.45} />
        {/* burung */}
        {Array.from({length: 5}, (_, i) => { const f = 9 * wave(t, 7, i * 0.21), a = TAU * (t + i * 0.022), x = 960 + 560 * Math.sin(a), y = 260 + 60 * Math.sin(2 * a) + (i % 2) * 26; return <path key={i} d={`M${x - 19} ${y - f}Q${x - 7} ${y - 7 - f * 0.3} ${x} ${y}Q${x + 7} ${y - 7 - f * 0.3} ${x + 19} ${y - f}`} stroke="#4f6f66" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
