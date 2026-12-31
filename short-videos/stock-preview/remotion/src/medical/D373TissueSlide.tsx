import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mozek sel: tisu H&E (kelenjar bulat) meluncur di bawah medan pandangan mikroskop; jubin 1100 px berulang sempurna. */
const r = mulberry32(373), TX = 1100, TY = 1100, CX = 1230, CY = 540, R = 470;
const wrap = (d: number, L: number) => d - L * Math.round(d / L);
const GL = [[230, 220, 150], [640, 170, 118], [930, 430, 160], [420, 560, 178], [780, 800, 140], [150, 850, 132], [470, 960, 96]];
type C = {x: number; y: number; s: number; a: number; k: number; h: number; p: number; e: number};
const CE: C[] = [];
GL.forEach(([x, y, R0], gi) => { const n = Math.round((TAU * R0) / 25); for (let i = 0; i < n; i++) { const a = (i / n) * TAU + r() * 0.05, R1 = R0 * (1 + 0.1 * Math.sin(a * 3 + gi * 2) + 0.05 * Math.sin(a * 5 + gi)); CE.push({x: x + Math.cos(a) * R1, y: y + Math.sin(a) * R1, s: 27, a, k: 1, h: r(), p: r(), e: gi}); } });
for (let i = 0; i < 6000 && CE.length < 720; i++) { const x = r() * TX, y = r() * TY; if (GL.some(([gx, gy, g]) => Math.hypot(wrap(x - gx, TX), wrap(y - gy, TY)) < g + 30) || CE.some((c) => c.k === 0 && Math.hypot(wrap(x - c.x, TX), wrap(y - c.y, TY)) < 30)) continue; CE.push({x, y, s: 12 + r() * 7, a: r() * TAU, k: 0, h: r(), p: r(), e: 0}); }
const FI = Array.from({length: 90}, () => [r() * TX, r() * TY, r() * 160, r() * 360]);

export const D373TissueSlide: React.FC = () => {
  const t = useT(), ox = t * TX, oy = 60 * wave(t, 1);
  const vis = (x: number, y: number, m: number) => Math.hypot(x - CX, y - CY) < R + m;
  const pos = (x: number, y: number) => { const X = ((x - ox) % TX + TX * 2) % TX, Y = ((y + oy) % TY + TY) % TY; return [CX - TX / 2 + X, CY - TY / 2 + Y]; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="f"><circle cx={CX} cy={CY} r={R} /></clipPath><radialGradient id="bg" cx="0.64" cy="0.5" r="0.75"><stop offset="0" stopColor="#4a2f58" /><stop offset="1" stopColor="#140c1c" /></radialGradient><radialGradient id="v"><stop offset="0.72" stopColor="#1a0c20" stopOpacity="0" /><stop offset="0.96" stopColor="#1a0c20" stopOpacity="0.6" /><stop offset="1" stopColor="#1a0c20" stopOpacity="0.95" /></radialGradient><radialGradient id="rim"><stop offset="0.86" stopColor="#0a0610" /><stop offset="0.93" stopColor="#6a5a78" /><stop offset="1" stopColor="#0a0610" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX} cy={CY} r={R + 62} fill="url(#rim)" />
      <g clipPath="url(#f)"><rect x={CX - R} y={CY - R} width={2 * R} height={2 * R} fill="#f9cfdc" />
        {FI.map(([x, y, l, a], i) => { const [X, Y] = pos(x, y); return vis(X, Y, 160) ? <path key={i} d={`M${-l / 2 - 40} 0Q0 ${18 * Math.sin(i)} ${l / 2 + 40} 0`} transform={`translate(${X} ${Y}) rotate(${a})`} stroke={i % 2 ? '#f2a3ba' : '#fde4ea'} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /> : null; })}
        {GL.map(([x, y, g], i) => { const [X, Y] = pos(x, y); const d = Array.from({length: 40}, (_, k) => { const a = (k / 40) * TAU, q = (g + 14) * (1 + 0.1 * Math.sin(a * 3 + i * 2) + 0.05 * Math.sin(a * 5 + i)); return `${k ? 'L' : 'M'}${(X + Math.cos(a) * q).toFixed(1)} ${(Y + Math.sin(a) * q).toFixed(1)}`; }).join('') + 'Z', d2 = Array.from({length: 40}, (_, k) => { const a = (k / 40) * TAU, q = (g - 46) * (1 + 0.12 * Math.sin(a * 3 + i * 2) + 0.08 * Math.sin(a * 7 + i + TAU * t * 2)); return `${k ? 'L' : 'M'}${(X + Math.cos(a) * q).toFixed(1)} ${(Y + Math.sin(a) * q).toFixed(1)}`; }).join('') + 'Z'; return [-TX, 0, TX].map((s) => [-TY, 0, TY].map((v) => vis(X + s, Y + v, g + 40) ? <g key={`${i}${s}${v}`} transform={`translate(${s} ${v})`}><path d={d} fill="#e88fb0" /><path d={d2} fill="#fffaf5" /><path d={d2} fill="none" stroke="#c96f98" strokeWidth={5} /></g> : null)); })}
        {CE.map((c, i) => { const [X, Y] = pos(c.x, c.y); if (!vis(X, Y, 40)) return null; const pu = 1 + 0.06 * wave(t, 2, c.p); return c.k ? <g key={i} transform={`translate(${X} ${Y}) rotate(${(c.a * 180) / Math.PI})`}><path d="M-38 -10L12 -13V13L-38 10Z" fill={['#f0a5c0', '#eb97b6', '#f5b4ca'][i % 3]} stroke="#fbd9e4" strokeWidth={2} /><ellipse cx={-4} rx={12 * pu} ry={8.5 * pu} fill={['#5a2f96', '#6a3aa6', '#4a2584'][i % 3]} /><circle cx={-7} cy={-2} r={2.6} fill="#c9a8ec" /></g> : <g key={i} transform={`translate(${X} ${Y}) rotate(${(c.a * 180) / Math.PI})`}><ellipse rx={c.s * 1.35} ry={c.s} fill={c.h < 0.12 ? '#e2476a' : '#f3b3c8'} opacity={0.75} />{c.h >= 0.12 && <ellipse rx={c.s * 0.72 * pu} ry={c.s * 0.42 * pu} fill={c.h < 0.6 ? '#53298c' : '#7a4ab4'} />}</g>; })}
        <circle cx={CX} cy={CY} r={R} fill="url(#v)" />
        <path d={`M${CX - 40} ${CY}H${CX + 40}M${CX} ${CY - 40}V${CY + 40}`} stroke="#2a1238" strokeWidth={3} opacity={0.65} />{Array.from({length: 21}, (_, i) => <path key={i} d={`M${CX - 200 + i * 20} ${CY + 380}v${i % 5 ? 12 : 24}`} stroke="#2a1238" strokeWidth={3} opacity={0.7} />)}
      </g>
      <path d={`M${CX - 440} ${CY - 220}A492 492 0 0 1 ${CX - 220} ${CY - 440}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.4} />
      {/* slaid kecil: tetingkap lokasi */}
      <g transform="translate(130 850) rotate(-6)"><rect width={400} height={120} rx={8} fill="#dff0f5" opacity={0.28} stroke="#eafaff" strokeWidth={3} /><rect x={0} width={90} height={120} rx={8} fill="#fff" opacity={0.8} /><path d="M150 60C160 20 230 16 280 34C330 40 360 60 340 84C300 108 190 110 162 96C146 86 146 74 150 60Z" fill="#ef9ab6" opacity={0.95} /><circle cx={250 + 60 * wave(t, 1)} cy={60 + 8 * wave(t, 1, 0.25)} r={24} fill="none" stroke="#ffe08a" strokeWidth={5} /></g>
    </svg>
  );
};
