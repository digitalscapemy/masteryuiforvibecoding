import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache pandangan atas: ikan sebelah atas dasar berpetak; kulit pikselnya bertukar ikut tiga corak dasar, sirip beralun. */
const r0 = mulberry32(27), PB = Array.from({length: 210}, () => ({x: r0() * W, y: r0() * H, a: 14 + r0() * 34, b: 0.6 + r0() * 0.3, q: r0() * 180, c: Math.floor(r0() * 5), k: r0()}));
const PAL = [['#d9b98a', '#c49a68', '#efdcb4', '#a87c50', '#8a6240'], ['#8f6fb8', '#6a4c98', '#c0a4dc', '#4f3a7a', '#e0b8d8'], ['#4fb0a8', '#2f8288', '#a4e0cc', '#1f5f6c', '#f0d890']];
const CX = 1180, CY = 560, L = 440, B = 262, PXS = 30, CEL = (() => { const o: {x: number; y: number; e: number; v: number[]; d: number}[] = []; for (let x = -L; x < L; x += PXS) for (let y = -B; y < B; y += PXS) { const u = (x + PXS / 2) / L, v = (y + PXS / 2) / B; if (u * u + v * v < 0.93) o.push({x, y, e: r0(), v: [r0(), r0(), r0()], d: Math.hypot(u, v)}); } return o; })();
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k))})`; };
const pat = (n: number, x: number, y: number, v: number) => { const p = PAL[n]; if (n === 0) return p[v > 0.8 ? 3 : v > 0.5 ? 1 : v > 0.2 ? 0 : 2]; if (n === 1) return (Math.floor((x + 600) / 90) + Math.floor((y + 600) / 90)) % 2 ? p[v > 0.6 ? 0 : 1] : p[v > 0.75 ? 4 : 2]; return Math.sin(x / 48 + Math.sin(y / 60) * 1.6) > 0 ? p[v > 0.7 ? 4 : 2] : p[v > 0.5 ? 0 : 1]; };
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
export const Y467CamoFlatfish: React.FC = () => {
  const t = (useT() + 0.16) % 1, e = t * 3, n = Math.floor(e) % 3, m = (n + 1) % 3, f = e - Math.floor(e), sway = 3 * wave(t, 1), gi = 1 + 0.012 * wave(t, 6);
  const fin = (s: number) => { let d = '', b = ''; for (let i = 0; i <= 40; i++) { const u = -0.86 + (i / 40) * 1.74, x = u * L, y0 = s * B * Math.sqrt(Math.max(0, 1 - u * u)) * 0.98, h = 74 * Math.sin(Math.PI * (i / 40)) ** 0.7 * (1 + 0.24 * wave(t, 4, i * 0.055)), dx = 13 * wave(t, 4, i * 0.055 + 0.2); d += `${i ? 'L' : 'M'}${(x + dx).toFixed(1)} ${(y0 + s * h).toFixed(1)}`; b = `L${x.toFixed(1)} ${(y0 * 0.94).toFixed(1)}` + b; } return d + b + 'Z'; };
  const c0 = (k: number) => mix(PAL[n][k], PAL[m][k], sm((f - 0.4) / 0.45));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#c9a874'}}>
      <defs><radialGradient id="lt" cx="0.35" cy="0.3" r="0.95"><stop offset="0" stopColor="#eafff6" stopOpacity="0.4" /><stop offset="0.5" stopColor="#eafff6" stopOpacity="0" /><stop offset="1" stopColor="#08303c" stopOpacity="0.6" /></radialGradient><clipPath id="bd"><ellipse rx={L} ry={B} /></clipPath></defs>
      <rect width={W} height={H} fill={mix(['#c9a874', '#7a5fa4', '#3a9698'][n], ['#7a5fa4', '#3a9698', '#c9a874'][n], sm((f - 0.06) / 0.4))} />
      {/* petak dasar */}
      {Array.from({length: 22}, (_, i) => Array.from({length: 13}, (_, j) => { const x = i * 90, y = j * 90, v = Math.abs(Math.sin(i * 12.9 + j * 78.2) * 437.5) % 1, d = Math.hypot(x - 200, y - 200) / 2100; return v > 0.35 && <rect key={`${i}-${j}`} x={x + 3} y={y + 3} width={84} height={84} rx={10} fill={mix(PAL[n][Math.floor(v * 4.99)], PAL[m][Math.floor(v * 4.99)], sm((f - 0.02 - d * 0.32) / 0.2))} opacity={0.6} />; }))}
      {PB.map((p, i) => { const d = Math.hypot(p.x - 200, p.y - 200) / 2100; return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.q})`}><ellipse cx={4} cy={6} rx={p.a} ry={p.a * p.b} fill="#10303a" opacity={0.2} /><ellipse rx={p.a} ry={p.a * p.b} fill={mix(PAL[n][p.c], PAL[m][p.c], sm((f - 0.02 - d * 0.32) / 0.2))} /><ellipse cx={-p.a * 0.25} cy={-p.a * 0.2} rx={p.a * 0.45} ry={p.a * 0.2} fill="#fff" opacity={0.25} /></g>; })}
      {/* kaustik */}
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M-40 ${60 + i * 130}q120 ${-46 + 26 * wave(t, 1, i * 0.17)} 240 0t240 0t240 0t240 0t240 0t240 0t240 0t240 0t240 0`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.13} transform={`translate(${30 * wave(t, 1, i * 0.23)} 0)`} />)}
      {/* ikan */}
      <g transform={`translate(${CX} ${CY}) rotate(${-16 + sway})`}>
        <g transform="translate(26 40)" opacity={0.32} fill="#08202a"><ellipse rx={L + 6} ry={B + 40} /><path d="M400 -34L620 -150V150L400 34Z" /></g>
        {/* ekor */}
        <g transform={`translate(${L - 24} 0) rotate(${11 * wave(t, 2, 0.1)})`}><path d="M-20 -52C70 -46 130 -110 216 -146C236 -60 236 60 216 146C130 110 70 46 -20 52Z" fill={c0(1)} />{[-0.8, -0.45, -0.1, 0.25, 0.6, 0.9].map((k) => <path key={k} d={`M10 ${k * 40}Q110 ${k * 70} 212 ${k * 138}`} stroke={c0(3)} strokeWidth={6} fill="none" opacity={0.7} />)}</g>
        {[-1, 1].map((s) => <g key={s}><path d={fin(s)} fill={c0(0)} opacity={0.94} />{Array.from({length: 26}, (_, i) => { const u = -0.8 + (i / 25) * 1.6, x = u * L, y0 = s * B * Math.sqrt(1 - u * u) * 0.96, h = 66 * Math.sin(Math.PI * ((u + 0.86) / 1.74)) ** 0.7 * (1 + 0.24 * wave(t, 4, ((u + 0.86) / 1.74) * 2.2)); return <path key={i} d={`M${x} ${y0}L${x + 13 * wave(t, 4, ((u + 0.86) / 1.74) * 2.2 + 0.2)} ${y0 + s * h}`} stroke={c0(3)} strokeWidth={5} opacity={0.6} />; })}</g>)}
        <g transform={`scale(1 ${gi})`}><ellipse rx={L} ry={B} fill={c0(1)} /><g clipPath="url(#bd)">{CEL.map((q, i) => { const k = sm((f - 0.4 - ((q.x + L) / (2 * L)) * 0.3 - q.e * 0.1) / 0.09), z = 1 - 0.5 * Math.sin(Math.PI * k), s = PXS * z; return <rect key={i} x={q.x + (PXS - s) / 2} y={q.y + (PXS - s) / 2} width={s + 0.4} height={s + 0.4} fill={k < 0.5 ? pat(n, q.x, q.y, q.v[n]) : pat(m, q.x, q.y, q.v[m])} />; })}</g>
          <path d={`M${-L + 90} -40C${-200} -116 ${60} -20 ${L - 30} 0`} stroke={c0(3)} strokeWidth={9} fill="none" opacity={0.7} /><path d="M-262 -150C-200 -80 -200 60 -262 140" stroke={c0(3)} strokeWidth={12} fill="none" opacity={0.75} /><path d={`M${-L + 6} 26C${-L + 60} 46 ${-L + 90} 44 ${-L + 112} 30`} stroke="#3a2430" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
        <g transform={`translate(-196 60) rotate(${14 + 12 * wave(t, 2, 0.4)})`}><path d="M0 0C50 -40 130 -40 168 0C130 34 50 34 0 0Z" fill={c0(2)} stroke={c0(3)} strokeWidth={6} /></g>
        {[[-330, -62], [-312, 34]].map(([x, y], i) => { const lx = 9 * Math.cos(TAU * (t + i * 0.3)), ly = 7 * Math.sin(TAU * (t + i * 0.3)); return <g key={i} transform={`translate(${x} ${y})`}><circle r={46} fill={c0(3)} /><circle r={35} fill="#fff4d4" /><circle cx={lx} cy={ly} r={18} fill="#1d1420" /><circle cx={lx - 6} cy={ly - 7} r={6} fill="#fff" /></g>; })}
      </g>
      {Array.from({length: 12}, (_, i) => { const q = (t * (1 + (i % 2)) + i / 12) % 1; return <circle key={i} cx={760 + ((i * 41) % 90) + 20 * wave(t, 2, i * 0.2) - 120 * q} cy={640 - 560 * q} r={(5 + (i % 4) * 4) * Math.min(1, q * 5, (1 - q) * 5)} fill="#eafff6" fillOpacity={0.35} stroke="#fff" strokeWidth={3} />; })}
      <rect width={W} height={H} fill="url(#lt)" />
    </svg>
  );
};
