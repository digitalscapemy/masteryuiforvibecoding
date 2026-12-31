import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Corak jubin belimbing: hirisan bintang berputar seperlima pusingan bergilir, gelombang dari tepi ke tengah. Ruang teks tengah. */
const C = 192;
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * u * (u * (u * 6 - 15) + 10); };
const p = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
const star = (R: number, q: number, f: number) => {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU - TAU / 4, n = a + TAU / 5, m = a + TAU / 10;
    d += `${i ? 'L' : 'M'}${p(R * 0.96, a - f)}Q${p(R * 1.04, a)} ${p(R * 0.96, a + f)}C${p(R * 0.72, a + f * 1.7)} ${p(R * q * 1.12, m - 0.16)} ${p(R * q, m)}C${p(R * q * 1.12, m + 0.16)} ${p(R * 0.72, n - f * 1.7)} ${p(R * 0.96, n - f)}`;
  }
  return d + 'Z';
};
const OUT = star(90, 0.56, 0.2), MID = star(81, 0.55, 0.19), INN = star(68, 0.5, 0.16);
const PAL = [['#0f6b52', '#f7c531', '#ffe074', '#fff0a6'], ['#f6efcf', '#c7d63a', '#e4ec74', '#f8f9bd'], ['#f7b72b', '#fff3b8', '#ffe06a', '#fffbe4'], ['#8dbb3c', '#ffd640', '#ffe884', '#fff6be']];
const Star: React.FC<{k: number}> = ({k}) => {
  const c = PAL[k];
  return (
    <g>
      <path d={OUT} fill={c[1]} /><path d={MID} fill={c[2]} /><path d={INN} fill={c[3]} opacity={0.85} />
      {Array.from({length: 5}, (_, i) => (
        <g key={i} transform={`rotate(${i * 72})`}>
          <path d="M0 -8V-74" stroke={c[1]} strokeWidth={2} opacity={0.75} />
          <path d="M0 -20C10 -30 9 -44 0 -52C-9 -44 -10 -30 0 -20Z" fill={c[2]} stroke={c[1]} strokeWidth={1.6} />
          <path d="M0 -26C4.6 -32 4.4 -42 0 -47C-4.4 -42 -4.6 -32 0 -26Z" fill="#6b4a1a" /><path d="M-1.4 -31C-2.4 -35 -2 -39 -0.6 -42" stroke="#e0b567" strokeWidth={1.4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <circle r={7} fill={c[1]} /><circle r={3.4} fill={c[3]} />
    </g>
  );
};

export const F106StarfruitPattern: React.FC = () => {
  const t = useT();
  const cells: React.ReactNode[] = [];
  for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) {
    const x = i * C + C / 2, y = j * C + C / 2 - 36, dx = i - 4.5, dy = j - 2.5, dist = Math.hypot(dx, dy) / 5.2;
    const mid = Math.abs(dx) < 3 && Math.abs(dy) < 1.2;
    if (mid) continue;
    const k = (i + j * 2) % 4, dir = (i + j) % 2 ? 1 : -1;
    // dua gerakan 72° setiap loop, bermula ikut jarak dari tengah
    let r = 0; for (const s of [-0.98, -0.48, 0.02, 0.52, 1.02]) r += ease((t + 0.17 - s - (1 - dist) * 0.2) / 0.22) * 72;
    const mv = [-0.98, -0.48, 0.02, 0.52, 1.02].reduce((m, s) => { const u = (t + 0.17 - s - (1 - dist) * 0.2) / 0.22; return m + (u > 0 && u < 1 ? Math.sin(Math.PI * u) ** 2 : 0); }, 0);
    cells.push(
      <g key={`${i}-${j}`} transform={`translate(${x} ${y})`}>
        <rect x={-C / 2} y={-C / 2} width={C + 1} height={C + 1} fill={PAL[k][0]} />
        <path d={`M${-C / 2} ${-C / 2}h34a34 34 0 0 1 -34 34ZM${C / 2} ${C / 2}h-34a34 34 0 0 1 34 -34Z`} fill={PAL[k][1]} opacity={0.55} />
        <path d={`M${C / 2} ${-C / 2}v34a34 34 0 0 1 -34 -34ZM${-C / 2} ${C / 2}v-34a34 34 0 0 1 34 34Z`} fill="#0b4f3e" opacity={0.18} />
        <g transform={`translate(${5 + mv * 5} ${7 + mv * 7}) rotate(${r * dir}) scale(${1 + mv * 0.05})`}><path d={OUT} fill="#07382c" opacity={0.26} /></g>
        <g transform={`rotate(${r * dir}) scale(${1 + mv * 0.09 + 0.02 * wave(t, 1, dist * 0.6)})`}><Star k={k} /></g>
      </g>,
    );
  }
  const hx = 2 * C, hy = 2 * C - 36, pw = 6 * C, ph = 2 * C;
  return (
    <AbsoluteFill style={{background: '#f6efcf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="pn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffbe6" /><stop offset="1" stopColor="#f3e9bd" /></linearGradient>
          <linearGradient id="li" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#053d30" stopOpacity="0.28" /></linearGradient>
          <pattern id="gr" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.8" fill="#6a5a1e" opacity="0.13" /></pattern>
        </defs>
        {cells}
        <rect x={hx} y={hy} width={pw} height={ph} fill="url(#pn)" />
        <rect x={hx + 20} y={hy + 20} width={pw - 40} height={ph - 40} fill="none" stroke="#0f6b52" strokeWidth={3} strokeDasharray="1152 10" strokeDashoffset={-1162 * t * 2} opacity={0.8} />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${hx + 20 + (i % 2) * (pw - 40)} ${hy + 20 + Math.floor(i / 2) * (ph - 40)}) rotate(${72 * 2 * t * (i % 2 ? 1 : -1)}) scale(${0.36 + 0.02 * wave(t, 2, i / 4)})`}><circle r={98} fill="#fffbe6" /><Star k={0} /></g>)}
        <rect width={W} height={H} fill="url(#gr)" /><rect width={W} height={H} fill="url(#li)" />
      </svg>
    </AbsoluteFill>
  );
};
