// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';


const SP = [[-430, 30], [-360, -70], [-230, -130], [-70, -150], [90, -130], [230, -80], [340, -20], [430, 10], [500, -50], [590, -120], [520, 0], [600, 70], [430, 40], [300, 70], [150, 120], [-20, 140], [-190, 130], [-330, 100]], EX = [[-300, 10, 9], [-120, 60, 5], [60, 40, 5], [-60, -40, 4], [180, 10, 4], [-60, 230, 6], [40, 260, 5]], LN = [[1, 18], [18, 17], [2, 21], [21, 19], [3, 21], [19, 15], [20, 14], [5, 22], [22, 13], [20, 22], [16, 23], [23, 24], [24, 14], [18, 19], [4, 20]];
/** Buruj membentuk paus; garis menyambung bintang dan paus berenang di carta langit. */
export const Z0319WhaleConstellation: React.FC = () => {
  const t = useT();
  const px = 970 + 46 * wave(t, 1), py = 500 + 30 * wave(t, 2, 0.1), P = [...SP, ...EX].map(([x, y], i) => { const u = (x + 430) / 1030, s = Math.max(0, u - 0.25) ** 1.4; return [px + x * 1.18, py + y * 1.18 + 96 * s * Math.sin(TAU * (t * 2 - u * 0.5)) + (i > 22 ? 18 * wave(t, 2, 0.3) : 0), EX[i - 18] ? EX[i - 18][2] : 6 + (i % 3) * 2]; }), N = SP.length, grow = (i, n) => { const d = ((t * 1.0 - i / n * 0.45) % 1 + 1) % 1; return 1; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.5" cy="0.45" r="0.85"><stop offset="0" stopColor="#24346e" /><stop offset="1" stopColor="#0b1235" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff3c9" stopOpacity="0.9" /><stop offset="1" stopColor="#f0cf86" stopOpacity="0" /></radialGradient></defs><rect width={W} height={H} fill="url(#bg)" />
<g fill="none" stroke="#e6cd92" transform={`rotate(${t * 15} 960 1400)`}>{[500, 760, 1020, 1280, 1540].map((q, i) => <circle key={q} cx={960} cy={1400} r={q} strokeWidth={i === 2 ? 3 : 1.6} opacity={0.32} strokeDasharray={i === 2 ? '2 12' : undefined} pathLength={i === 2 ? 3360 : undefined} />)}{Array.from({length: 24}, (_, i) => <path key={i} d="M960 900V-240" strokeWidth={1.4} opacity={0.22} transform={`rotate(${i * 15} 960 1400)`} />)}</g>
{Array.from({length: 150}, (_, i) => <circle key={i} cx={(i * 389) % 1920} cy={(i * 247) % 1080} r={1 + (i % 4) * 0.7} fill="#f5e6be" opacity={0.25 + 0.55 * (0.5 + 0.5 * wave(t, 1 + (i % 3), i * 0.17))} />)}
<path d={'M' + P.slice(0, N).map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z'} fill="#f0cf86" opacity={0.09} />
<g stroke="#f0cf86" strokeWidth={4} strokeLinecap="round">{Array.from({length: N}, (_, i) => [i, (i + 1) % N]).concat(LN.map(([a, b]) => [a, b])).map(([a, b], i) => { const A = P[a], B = P[b], w = pulse(t * 2 % 1, ((A[0] - px) / 1300 + 1) % 1, 0.13), l = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / l, uy = (B[1] - A[1]) / l; return <g key={i}><path d={`M${A[0] + ux * 15} ${A[1] + uy * 15}L${B[0] - ux * 15} ${B[1] - uy * 15}`} opacity={i < N ? 0.8 : 0.34} strokeWidth={i < N ? 4 : 2.6} />{w > 0.15 && <path d={`M${A[0] + ux * 15} ${A[1] + uy * 15}L${B[0] - ux * 15} ${B[1] - uy * 15}`} stroke="#fff8dc" strokeWidth={9} opacity={w * 0.45} />}</g>; })}</g>
{P.map(([x, y, q], i) => { const k = 1 + 0.25 * wave(t, 3, i * 0.19); return <g key={i}><circle cx={x} cy={y} r={q * 4.4 * k} fill="url(#gl)" opacity={0.55} /><path d={`M0 ${-q * 2.1}Q${q * 0.24} ${-q * 0.24} ${q * 2.1} 0Q${q * 0.24} ${q * 0.24} 0 ${q * 2.1}Q${-q * 0.24} ${q * 0.24} ${-q * 2.1} 0Q${-q * 0.24} ${-q * 0.24} 0 ${-q * 2.1}Z`} transform={`translate(${x} ${y}) scale(${k})`} fill="#fffbe8" /></g>; })}
{Array.from({length: 11}, (_, i) => { const u = (t * 2 + i / 11) % 1, x = P[2][0] + 30, y = P[2][1] - 20, s = i % 2 ? 1 : -1; return <circle key={i} cx={x + s * u * 90} cy={y - 190 * Math.sin(Math.PI * u * 0.72)} r={3 + (i % 3) * 1.6} fill="#fff3c9" opacity={1 - u} />; })}
{[0, 1, 2].map((j) => <path key={j} d={'M0 ' + (900 + j * 52) + Array.from({length: 48}, (_, i) => `L${(i + 1) * 40} ${(900 + j * 52 + 15 * Math.sin(TAU * ((i + 1) / 16 + t * (j % 2 ? -1 : 1) + j * 0.3))).toFixed(1)}`).join('')} fill="none" stroke="#e6cd92" strokeWidth={3} strokeDasharray="3 13" strokeLinecap="round" opacity={0.6} />)}
    </svg></AbsoluteFill>
  );
};
