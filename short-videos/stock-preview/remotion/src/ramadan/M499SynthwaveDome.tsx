import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Synthwave: grid neon meluncur di gurun digital, kubah berjalur gradient menjadi matahari di ufuk. */
const HZ = 640, CX = 960;
const STAR = (() => { const r = mulberry32(21); return Array.from({length: 170}, () => ({x: r() * W, y: r() * 560, s: 0.8 + r() * 2, p: r(), c: r() > 0.75 ? '#7ff3ff' : '#ffe6fb'})); })();
const RIDGE = (seed: number, side: number, n: number, w: number, h: number) => { const r = mulberry32(seed), P: [number, number, number][][] = []; for (let j = 0; j < 5; j++) P.push(Array.from({length: n + 1}, (_, i): [number, number, number] => { const q = i / n, x = side < 0 ? -40 + q * w : W + 40 - q * w, base = (1 - q) ** 0.8, y = HZ + 2 - (j === 0 ? 0 : (j / 4) * h * base * (0.55 + r() * 0.75)); return [x + (j && j < 4 ? (r() - 0.5) * 40 : 0), y, r()]; })); return P; };
const M = [RIDGE(4, -1, 9, 620, 290), RIDGE(9, 1, 9, 620, 320)];
const DOME = 'M-300 0V-34C-392 -190 -150 -276 0 -470C150 -276 392 -190 300 -34V0Z';

export const M499SynthwaveDome: React.FC = () => {
  const t = useT();
  const glow = (d: string, c: string, w: number, k?: string, o = 1) => <g key={k} fill="none" stroke={c} strokeLinejoin="round" strokeLinecap="round" opacity={o}><path d={d} strokeWidth={w * 6} opacity={0.1} /><path d={d} strokeWidth={w * 3} opacity={0.22} /><path d={d} strokeWidth={w} /></g>;
  const rows = 22, hl = Array.from({length: rows}, (_, i) => { const z = (i + 1 - ((t * 12) % 1)) , y = HZ + 520 / (z * 0.62 + 0.3) * 0.5; return {y, o: Math.min(1, 6 / (z + 1)) * 0.95, w: Math.max(1, 5.5 / (z * 0.5 + 0.7))}; }).filter((r) => r.y < H + 40);
  const vl = Array.from({length: 45}, (_, i) => i - 22), shoot = (p: number, y: number, x: number) => { const u = ((t * 2 + p) % 1) / 0.16; return u < 1 ? <path key={p} d={`M${x + u * 620} ${y + u * 200}l${-150 * Math.sin(Math.PI * u)} ${-48 * Math.sin(Math.PI * u)}`} stroke="url(#sh)" strokeWidth={4.5} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} /> : null; };
  const cut = Array.from({length: 9}, (_, i) => { const u = (i + ((t * 5) % 1)) / 9, y = -285 + 285 * u; return <rect key={i} x={-420} y={y} width={840} height={3 + 19 * u} fill="#000" />; });
  return (
    <AbsoluteFill style={{background: '#12062e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0524" /><stop offset=".55" stopColor="#371058" /><stop offset=".85" stopColor="#a3207e" /><stop offset="1" stopColor="#ff5fa0" /></linearGradient>
          <linearGradient id="dm" gradientUnits="userSpaceOnUse" x1="0" y1="-470" x2="0" y2="0"><stop offset="0" stopColor="#fff27a" /><stop offset=".4" stopColor="#ffa24a" /><stop offset=".75" stopColor="#ff3f8f" /><stop offset="1" stopColor="#c21fb0" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a1a86" /><stop offset=".2" stopColor="#2a0c56" /><stop offset="1" stopColor="#0a0424" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ff7ab0" stopOpacity=".75" /><stop offset=".5" stopColor="#ff3f8f" stopOpacity=".25" /><stop offset="1" stopColor="#ff3f8f" stopOpacity="0" /></radialGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7ff3ff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient>
          <mask id="ct" maskUnits="userSpaceOnUse" x={-460} y={-500} width={920} height={520}><path d={DOME} fill="#fff" />{cut}</mask><clipPath id="gd"><rect y={HZ} width={W} height={H - HZ} /></clipPath>
          <linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9fd0" stopOpacity=".85" /><stop offset="1" stopColor="#ff9fd0" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={HZ + 2} fill="url(#sk)" />{STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c} opacity={0.5 + 0.45 * wave(t, 2, s.p)} />)}
        {shoot(0.1, 60, 180)}{shoot(0.62, 110, 1180)}
        <circle cx={CX} cy={HZ - 170} r={620} fill="url(#gl)" opacity={0.85 + 0.08 * wave(t, 2)} />
        {[-1, 1].map((d) => <g key={d} transform={`translate(${CX + d * 468} ${HZ})`}><path d="M-26 0V-330H26V0ZM-38 -250H38V-232H-38ZM-38 -338H38V-320H-38ZM-26 -338C-34 -388 0 -404 0 -452C0 -404 34 -388 26 -338Z" fill="#1c0a44" />{glow('M-26 0V-330M26 0V-330M-38 -250H38V-232H-38ZM-38 -338H38V-320H-38ZM-26 -338C-34 -388 0 -404 0 -452C0 -404 34 -388 26 -338', '#4df0ff', 3.4)}<path d={`M-10 ${-60}V-110Q-10 -124 0 -134Q10 -124 10 -110V-60ZM-10 ${-160}V-200Q-10 -212 0 -220Q10 -212 10 -200V-160Z`} fill="#ff9a4a" opacity={0.8 + 0.2 * wave(t, 4, d * 0.2)} /></g>)}
        <g transform={`translate(${CX} ${HZ})`}><rect x={-440} y={-490} width={880} height={492} fill="url(#dm)" mask="url(#ct)" />{glow('M0 -470V-508', '#fff27a', 4)}<path transform="translate(0 -540)" d="M10 -30A32 32 0 1 0 30 17A26 26 0 1 1 10 -30Z" fill="#fff6b0" /></g>
        {M.map((P, k) => <g key={k}><path d={'M' + P[4].map((p) => `${p[0]} ${p[1]}`).join('L') + `L${P[0][P[0].length - 1][0]} ${HZ + 2}L${P[0][0][0]} ${HZ + 2}Z`} fill="#170838" />{glow(P.map((row) => 'M' + row.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('') + P[0].map((_, i) => 'M' + P.map((row) => `${row[i][0].toFixed(1)} ${row[i][1].toFixed(1)}`).join('L')).join('') + P[0].slice(0, -1).map((_, i) => P.slice(0, -1).map((row, j) => `M${row[i][0].toFixed(1)} ${row[i][1].toFixed(1)}L${P[j + 1][i + 1][0].toFixed(1)} ${P[j + 1][i + 1][1].toFixed(1)}`).join('')).join(''), '#c04dff', 1.8, 'm', 0.85)}</g>)}
        <rect y={HZ} width={W} height={H - HZ} fill="url(#fl)" />
        <g clipPath="url(#gd)">
          <g opacity={0.3} transform={`translate(${CX} ${HZ}) scale(1 -.72)`}><rect x={-440} y={-490} width={880} height={492} fill="url(#dm)" mask="url(#ct)" /></g>
          {glow(vl.map((i) => `M${CX + i * 34} ${HZ}L${CX + i * 420} ${H + 60}`).join(''), '#ff4fd0', 2.4)}
          {hl.map((r, i) => <g key={i} opacity={r.o}><path d={`M0 ${r.y}H${W}`} stroke="#4df0ff" strokeWidth={r.w * 6} opacity={0.13} /><path d={`M0 ${r.y}H${W}`} stroke="#4df0ff" strokeWidth={r.w * 2.6} opacity={0.25} /><path d={`M0 ${r.y}H${W}`} stroke="#b8fbff" strokeWidth={r.w} /></g>)}
          <rect y={HZ} width={W} height={64} fill="url(#hz)" opacity={0.6} />
        </g>
        <path d={`M0 ${HZ}H${W}`} stroke="#fff" strokeWidth={3} opacity={0.9} />
        <g fill="#000" opacity={0.07}>{Array.from({length: 180}, (_, i) => <rect key={i} y={i * 6} width={W} height={2} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
