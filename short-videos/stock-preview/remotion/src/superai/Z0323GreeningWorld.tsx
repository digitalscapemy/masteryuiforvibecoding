// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';


const PX = 20, N1 = (x, y) => Math.sin(x * 2 + Math.sin(y * 3) * 1.3) + Math.sin(x * 3 - y * 4 + 1) * 0.7 + Math.cos(x * 5 + y * 6) * 0.45, N2 = (x, y) => Math.sin(x * 3 + y * 5) + Math.sin(x * 5 - y * 7 + 2) * 0.8;
const DK = ['#5c1f1a', '#7e2f20', '#a8452b', '#c9633a', '#e08a52'], GR = ['#123f7a', '#1d62ad', '#2f8a4a', '#57b552', '#a5d966'];
/** Planet gersang bertukar hijau; sempadan hijau menyapu permukaan dengan awan, pixel art. */
export const Z0323GreeningWorld: React.FC = () => {
  const t = useT();
  const CX = 62, CY = 27, R = 21.5, out = [], ck = {}; const put = (c, x, y, w = 1) => { (ck[c] = ck[c] || []).push(`M${x} ${y}h${w}v1h-${w}z`); };
  const ST = Math.round(t * 120) / 120;
  for (let y = 4; y < 50; y++) for (let x = 38; x < 86; x++) { const dx = (x + 0.5 - CX) / R, dy = (y + 0.5 - CY) / R, q = dx * dx + dy * dy; if (q > 1) continue; const z = Math.sqrt(1 - q), lo = Math.atan2(dx, z) + TAU * ST, la = Math.asin(dy), n = N1(lo, la), lit = -dx * 0.55 - dy * 0.45 + z * 0.7;
    const fr = Math.cos(lo - TAU * ST * 2 + 0.25 * Math.sin(la * 7)), g = fr > -0.1, dth = ((x * 7 + y * 13) % 4) / 10; let c; if (g) c = GR[n < -0.25 ? 0 : n < 0.1 ? 1 : n < 0.7 ? 2 : n < 1.3 ? 3 : 4]; else c = DK[n < -0.7 ? 0 : n < -0.2 ? 1 : n < 0.45 ? 2 : n < 1.1 ? 3 : 4]; if (Math.abs(fr + 0.1) < 0.07) c = '#d6ff8a'; const cl = N2(lo + 1.5 - TAU * ST * 2 * 0, la); if (g && cl > 1.22) c = '#f4fbff'; put(c, x, y); if (lit < 0.06 + dth * 0.6) put(lit < -0.3 + dth * 0.5 ? 'rgba(6,8,30,.72)' : 'rgba(8,10,40,.42)', x, y); }
  const mo = TAU * t, mx = Math.round(CX + Math.cos(mo) * 31), my = Math.round(CY - 2 + Math.sin(mo) * 7), moon = <g fill="#c9c4dd">{[[1, 0, 3], [0, 1, 5], [0, 2, 5], [0, 3, 5], [1, 4, 3]].map(([a, b, w]) => <rect key={b} x={mx - 2 + a} y={my - 2 + b} width={w} height={1} />)}<path d={`M${mx + 1} ${my}h2v1h-1v1h-2v-1h1z`} fill="#8d86ad" /></g>;
  const sx = ((t * 2) % 1) * 150 - 25;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill="#0c0b26" /><g transform={`scale(${PX})`} shapeRendering="crispEdges">{Array.from({length: 90}, (_, i) => { const x = (i * 37 + (i * i) % 11) % 96, y = (i * 23 + (i * i * 3) % 7) % 54, b = Math.round((0.5 + 0.5 * wave(t, 1 + (i % 3), i * 0.13)) * 4) / 4; return <rect key={i} x={x} y={y} width={i % 9 ? 0.5 : 1} height={i % 9 ? 0.5 : 1} fill={['#fff', '#ffd9a0', '#a8d4ff'][i % 3]} opacity={0.25 + 0.7 * b} />; })}
{Array.from({length: 26}, (_, i) => <rect key={i} x={(i * 4) % 96} y={46 + ((i * 5) % 7)} width={7} height={1} fill="#2a1a52" opacity={0.6} />)}{Math.sin(mo) < 0 && moon}
{[24.5, 23.2].map((q, k) => Array.from({length: 54}, (_, y) => { const w = Math.round(Math.sqrt(Math.max(0, q * q - (y + 0.5 - CY) ** 2))); return w ? <rect key={k + '-' + y} x={CX - w} y={y} width={w * 2} height={1} fill={k ? '#2a5ea8' : '#1b2f6e'} opacity={0.55} /> : null; }))}{Object.entries(ck).map(([c, d]) => <path key={c} d={d.join('')} fill={c} />)}{Math.sin(mo) >= 0 && moon}
<g transform={`translate(${Math.round(sx)} ${Math.round(40 - sx * 0.22)})`}><rect x={0} y={0} width={5} height={2} fill="#e8ecff" /><rect x={5} y={0} width={1} height={1} fill="#ff7a5a" /><rect x={1} y={-2} width={1} height={6} fill="#4aa3e8" /><rect x={3} y={-2} width={1} height={6} fill="#4aa3e8" />{[1, 2, 3, 4].map((j) => <rect key={j} x={-j * 2} y={j % 2} width={1} height={1} fill="#a5d966" opacity={1 - j * 0.2} />)}</g></g>
    </svg></AbsoluteFill>
  );
};
