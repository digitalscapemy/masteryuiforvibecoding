// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const mix = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const LX = Array.from({length: 5}, (_, j) => Array.from({length: 7}, (_, i) => ({i, j, x: 40 + i * 320 + (j % 2) * 160 - 60, y: 0 + j * 268, R: 128 + ((i * 7 + j * 5) % 4) * 7, a: (i * 97 + j * 53) % 360}))).flat();
/** Daun teratai gergasi tersusun sebagai tatasusunan pengira; menyala berturut dengan riak. */
export const Z0351LilypadArray: React.FC = () => {
  const t = useT();
  const act = (p) => pulse((t * 2) % 1, ((p.i * 0.11 + p.j * 0.09) % 1), 0.16);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="wt" cx="0.5" cy="0.5" r="0.8"><stop offset="0" stopColor="#0f5a5e" /><stop offset="1" stopColor="#04262e" /></radialGradient><radialGradient id="pd"><stop offset="0" stopColor="#8fd36a" /><stop offset="0.6" stopColor="#4a9e48" /><stop offset="1" stopColor="#2c7038" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#f6ffb0" stopOpacity="0.95" /><stop offset="1" stopColor="#b8ff70" stopOpacity="0" /></radialGradient></defs><rect width={W} height={H} fill="url(#wt)" />
<g fill="none" stroke="#3fa3a0" opacity={0.28}>{LX.map((p, k) => [0, 1].map((h) => { const u = (t * 2 + h / 2 + k * 0.137) % 1; return <circle key={k + '-' + h} cx={p.x} cy={p.y} r={p.R + 6 + u * 70} strokeWidth={4 * (1 - u) + 0.5} opacity={Math.min(1, u * 6) * (1 - u)} />; }))}</g><g stroke="#57d6c4" strokeWidth={5} fill="none" opacity={0.35}>{LX.map((p, k) => { const q = LX.find((z) => z.j === p.j && z.i === p.i + 1); return q && <path key={k} d={`M${p.x} ${p.y}L${q.x} ${q.y}`} strokeDasharray="4 18" strokeLinecap="round" strokeDashoffset={-t * 22 * 12} />; })}</g>
{LX.map((p, k) => { const w = act(p), ro = p.a + 5 * wave(t, 1, k * 0.13), s = 1 + 0.03 * wave(t, 2, k * 0.19), fl = k % 9 === 4; return <g key={k} transform={`translate(${p.x + 6 * wave(t, 1, k * 0.21)} ${p.y + 6 * wave(t, 1, k * 0.37)}) rotate(${ro}) scale(${s})`}><path d={`M0 0L${p.R * 0.97} ${-p.R * 0.2}A${p.R} ${p.R} 0 1 0 ${p.R * 0.97} ${p.R * 0.2}Z`} fill="#021a20" opacity={0.45} transform="translate(10 14)" /><path d={`M0 0L${p.R * 0.97} ${-p.R * 0.2}A${p.R} ${p.R} 0 1 0 ${p.R * 0.97} ${p.R * 0.2}Z`} fill="#b04a6a" /><path d={`M0 0L${p.R * 0.91} ${-p.R * 0.19}A${p.R * 0.94} ${p.R * 0.94} 0 1 0 ${p.R * 0.91} ${p.R * 0.19}Z`} fill="url(#pd)" />{Array.from({length: 13}, (_, i) => { const a = ((i + 1) * 320) / 14 + 20, c = Math.cos((a * Math.PI) / 180), q = Math.sin((a * Math.PI) / 180), R = p.R * 0.88; return <g key={i} stroke={w > 0.02 ? mix('#2c7038', '#f6ffb0', w) : '#2c7038'} fill="none" strokeWidth={4} strokeLinecap="round"><path d={`M${c * 12} ${q * 12}L${c * R * 0.6} ${q * R * 0.6}L${c * R * 0.96 - q * 13} ${q * R * 0.96 + c * 13}M${c * R * 0.6} ${q * R * 0.6}L${c * R * 0.96 + q * 13} ${q * R * 0.96 - c * 13}`} /></g>; })}<circle r={p.R} fill="url(#gl)" opacity={w * 0.75} /><circle r={11} fill={mix('#2c7038', '#ffffe0', w)} />{fl && <g>{[0, 1, 2].map((l) => Array.from({length: 8}, (_, i) => <path key={l + '-' + i} d={`M0 0C${20 - l * 4} ${-24 + l * 4} ${16 - l * 4} ${-60 + l * 14} 0 ${-74 + l * 17}C${-16 + l * 4} ${-60 + l * 14} ${-20 + l * 4} ${-24 + l * 4} 0 0Z`} fill={['#e85a92', '#f58ab4', '#ffc3d9'][l]} transform={`rotate(${i * 45 + l * 22})`} />))}<circle r={14} fill="#ffd95a" /></g>}</g>; })}
{Array.from({length: 9}, (_, i) => { const a = TAU * (t + i / 9), x = 960 + Math.cos(a) * (420 + i * 50), y = 540 + Math.sin(a * 2 + i) * 300; return <g key={i} transform={`translate(${x} ${y})`}><circle r={22} fill="url(#gl)" opacity={0.6} /><circle r={4.5} fill="#ffffe0" /></g>; })}
    </svg></AbsoluteFill>
  );
};
