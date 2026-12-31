import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph dua dakwat: sel sabit biru hanyut antara sel bulat merah jambu, cetakan tersasar dan titik halftone. */
const R = mulberry32(144);
type C = {x: number; y: number; s: number; r: number; k: number; sk: boolean; p: number; v: number};
const CE: C[] = []; { let g = 0; while (CE.length < 34 && g++ < 9000) { const s = 58 + R() * 40, x = R() * (W + 300), y = -20 + R() * (H + 40), sk = CE.length % 4 === 1; if (Math.abs(y - 540) < 150 + s && x > 480 && x < 1580) continue; if (CE.every((c) => { const d = Math.abs(c.x - x), dx = Math.min(d, W + 300 - d); return Math.hypot(dx, c.y - y) > (c.s + s) * 1.02; })) CE.push({x, y, s, r: R() * 360, k: R() > 0.5 ? 1 : -1, sk, p: R(), v: 1}); } }
const GRN = Array.from({length: 700}, () => [R() * W, R() * H, 0.8 + R() * 2.2, R()]);
const SICK = 'M-90 -40C-52 6 52 6 90 -40C97 -48 108 -40 104 -28C74 92 -74 92 -104 -28C-108 -40 -97 -48 -90 -40Z';
export const D144SickleRiso: React.FC = () => {
  const t = useT(), WW = W + 300, mx = 7 + 1.5 * wave(t, 1), my = -5 + 1.5 * wave(t, 1, 0.25);
  const pos = (c: C) => ({x: ((c.x + t * WW) % WW) - 150, y: c.y + wave(t, 1, c.p) * 22, r: c.r + c.k * 360 * t});
  return (
    <AbsoluteFill style={{background: '#f6efe0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="dp" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx={7.5} cy={7.5} r={4.6} fill="#ff5c7a" /></pattern>
          <pattern id="db" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx={6.5} cy={6.5} r={3.4} fill="#2746a8" /></pattern>
          <pattern id="ds" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx={6.5} cy={6.5} r={1.7} fill="#2746a8" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#f6efe0" />
        {/* arus latar: jalur gelombang halftone */}
        {[0, 1, 2, 3].map((i) => { const y = 120 + i * 280; let d = ''; for (let x = -20; x <= W + 20; x += 40) d += `${x < 0 ? 'M' : 'L'}${x} ${y + 40 * Math.sin((x / 960) * TAU - TAU * t + i * 1.3)}`; let e = ''; for (let x = W + 20; x >= -20; x -= 40) e += `L${x} ${y + 92 + 40 * Math.sin((x / 960) * TAU - TAU * t + i * 1.3 + 0.5)}`; return <path key={i} d={`${d}${e}Z`} fill={i % 2 ? 'url(#ds)' : 'url(#dp)'} opacity={i % 2 ? 0.55 : 0.22} />; })}
        {/* dakwat merah jambu */}
        {CE.filter((c) => !c.sk).map((c, i) => { const p = pos(c); return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}><ellipse rx={c.s} ry={c.s * 0.92} fill="#ff5c7a" /><ellipse rx={c.s * 0.5} ry={c.s * 0.44} fill="#ff97a6" /></g>; })}
        {CE.filter((c) => c.sk).map((c, i) => { const p = pos(c), s = c.s / 70; return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${s})`}><path d={SICK} fill="#ff97a6" /></g>; })}
        {/* dakwat biru, tersasar sedikit */}
        <g transform={`translate(${mx} ${my})`}>
          {CE.filter((c) => !c.sk).map((c, i) => { const p = pos(c), s = c.s; return <g key={i} transform={`translate(${p.x} ${p.y})`}><path d={`M${-s * 0.2} ${s * 0.9}A${s} ${s * 0.94} 0 0 0 ${s * 0.96} ${-s * 0.22}A${s * 1.2} ${s * 1.1} 0 0 1 ${-s * 0.2} ${s * 0.9}Z`} fill="url(#db)" /><g transform={`rotate(${p.r})`}><path d={`M${-s * 0.42} ${-s * 0.1}A${s * 0.46} ${s * 0.4} 0 0 1 ${s * 0.3} ${-s * 0.28}`} stroke="#2746a8" strokeWidth={5} fill="none" strokeLinecap="round" /></g><path d={`M${-s * 0.72} ${-s * 0.3}A${s * 0.78} ${s * 0.72} 0 0 1 ${-s * 0.2} ${-s * 0.72}`} stroke="#f6efe0" strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })}
          {CE.filter((c) => c.sk).map((c, i) => { const p = pos(c), s = c.s / 70; return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${s})`}><path d={SICK} fill="#2746a8" opacity={0.9} /><path d="M-70 6C-34 42 34 42 70 6" stroke="#f6efe0" strokeWidth={5} strokeDasharray="14 10" fill="none" strokeLinecap="round" opacity={0.8} /></g>; })}
        </g>
        {GRN.map((g, i) => <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} fill={g[3] > 0.4 ? '#f6efe0' : '#2746a8'} opacity={g[3] > 0.4 ? 0.7 : 0.16} />)}
        {[[60, 60], [W - 60, 60], [60, H - 60], [W - 60, H - 60]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} fill="none" strokeWidth={3}><circle r={15} stroke="#ff5c7a" /><path d="M-26 0H26M0 -26V26" stroke="#2746a8" transform={`translate(${mx * 0.3} ${my * 0.3})`} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
