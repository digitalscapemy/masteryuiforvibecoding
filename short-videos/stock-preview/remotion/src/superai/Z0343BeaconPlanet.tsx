// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const mix = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const DT = Array.from({length: 34}, (_, k) => 70 + k * 36).flatMap((q, k) => { const n = Math.round((TAU * q) / 38); return Array.from({length: n}, (_, i) => [q, ((i + (k % 2) * 0.5) / n) * TAU, k]); }).map(([q, a]) => [960 + Math.cos(a) * q, 540 + Math.sin(a) * q, q, a]).filter(([x, y]) => x > -20 && x < 1940 && y > -20 && y < 1100);
/** Suar planet memancar pusaran isyarat; titik halftone berputar keluar, pop art. */
export const Z0343BeaconPlanet: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#1d3fd0" />{DT.map(([x, y, q, a], i) => { const w = 0.5 + 0.5 * Math.cos(3 * a - q / 62 + TAU * t * 3), w2 = 0.5 + 0.5 * Math.cos(3 * a - q / 62 + TAU * t * 3 + 2.1), r = 3 + 16.5 * w * w; return <circle key={i} cx={x} cy={y} r={r} fill={w2 > 0.55 ? '#ff5fa2' : '#ffd92e'} />; })}
<circle cx={960} cy={540} r={250} fill="#12123a" /><g transform="translate(960 540)">{[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <circle key={i} r={205 + u * 42} fill="none" stroke="#fff" strokeWidth={9 * (1 - u) + 1} opacity={Math.min(1, u * 8) * (1 - u)} />; })}<circle r={196} fill="#fff" /><circle r={186} fill="#ffd92e" /><g>{Array.from({length: 17}, (_, j) => Array.from({length: 17}, (_, i) => { const x = (i - 8) * 22 + (j % 2) * 11, y = (j - 8) * 20, d = Math.hypot(x, y); if (d > 176) return null; const s = Math.max(0, Math.min(1, (x * 0.6 + y * 0.75 + 90) / 260)); return <circle key={i + '-' + j} cx={x} cy={y} r={1 + s * 10} fill="#ff5fa2" />; }))}</g><path d="M-186 0A186 186 0 0 1 186 0" fill="none" /><g transform={`rotate(${t * 360})`}>{[0, 120, 240].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M-34 -60L-62 -176A186 186 0 0 1 62 -176L34 -60Z" fill="#1d3fd0" stroke="#12123a" strokeWidth={8} /><path d="M0 -84V-164" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>)}</g><circle r={70} fill="#fff" stroke="#12123a" strokeWidth={9} /><circle r={42 + 7 * wave(t, 6)} fill="#ff5fa2" /><circle r={19} fill="#12123a" /><circle r={190} fill="none" stroke="#12123a" strokeWidth={9} /></g>
    </svg></AbsoluteFill>
  );
};
