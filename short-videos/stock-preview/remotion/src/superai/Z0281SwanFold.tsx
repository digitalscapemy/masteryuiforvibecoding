// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const mix = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const SH = (c, d) => mix(c, '#7d8fb8', d);
/** Angsa robot kertas membuka dan melipat sayap di tasik minimal. */
export const Z0281SwanFold: React.FC = () => {
  const t = useT();
  const w = 0.5 + 0.5 * wave(t, 2), y = 620 + 8 * wave(t, 3), nk = 5 * wave(t, 2, 0.2), k = 0.25 + 0.75 * w;
  const wing = (b) => { const S = [[-150, -10], [70, -30]], T1 = [-330 * k - 40 + b * 50, -330 * w - 30 + b * 20], T2 = [-190 + b * 40, -390 * w - 10 + b * 20], T3 = [-30 + b * 30, -330 * w - 6], M = [-60, 30]; return [[[S[0], M, T1], 0.1], [[M, T1, T2], 0.34], [[M, T2, T3], 0.04], [[M, T3, S[1]], 0.26]]; };
  const F = (p, d, c = '#ffffff', i) => <path key={i} d={P(p)} fill={SH(c, d)} stroke={SH(c, Math.max(0, d - 0.12))} strokeWidth={2} strokeLinejoin="round" />;
  const Swan = ({o = 1}) => { const nx = nk, N = [[110, 10], [180, -20], [250 + nx, -190], [196 + nx * 1.3, -330], [140 + nx, -210]]; return <g opacity={o}>{wing(1).map(([p, d], i) => F(p, d + 0.2, '#ffffff', i))}{F([[-300, -60], [-150, -10], [-170, 70]], 0.2)}{F([[-300, -60], [-170, 70], [-240, 40]], 0.42)}{F([[-170, 70], [-150, -10], [60, 100]], 0.12)}{F([[-150, -10], [180, -20], [60, 100]], 0.02)}{F([[180, -20], [210, 50], [60, 100]], 0.3)}{F([[-170, 70], [60, 100], [-60, 120]], 0.42)}{F([[60, 100], [210, 50], [120, 118]], 0.48)}{F([[60, 100], [120, 118], [-60, 120]], 0.56)}{F([[100, -10], [180, -20], [150 + nx, -200]], 0.08)}{F([[180, -20], [232 + nx, -190], [150 + nx, -200]], 0.34)}{F([[150 + nx, -200], [232 + nx, -190], [196 + nx * 1.3, -330]], 0.16)}{F([[150 + nx, -200], [196 + nx * 1.3, -330], [172 + nx, -340]], 0.02)}{F([[172 + nx, -340], [196 + nx * 1.3, -330], [284 + nx * 1.5, -300]], 0.2)}{F([[172 + nx, -340], [230 + nx * 1.3, -366], [284 + nx * 1.5, -300]], 0.0)}{F([[284 + nx * 1.5, -300], [246 + nx * 1.5, -344], [340 + nx * 1.6, -286]], 0, '#ff8f6b')}{F([[284 + nx * 1.5, -300], [340 + nx * 1.6, -286], [276 + nx * 1.5, -306]], 0.3, '#ff8f6b')}<circle cx={226 + nx * 1.3} cy={-334} r={8} fill="#33406a" />{wing(0).map(([p, d], i) => F(p, d, '#ffffff', i))}<circle cx={-60} cy={30} r={13} fill="#ffc46b" /><circle cx={-60} cy={30} r={5} fill="#33406a" /><path d="M-60 30L70 62L120 40" stroke="#ffc46b" strokeWidth={4} fill="none" /><circle cx={120} cy={40} r={6} fill="#ffc46b" opacity={0.6 + 0.4 * wave(t, 4)} /></g>; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe3e6" /><stop offset="0.62" stopColor="#fff3ec" /></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9dff2" /><stop offset="1" stopColor="#8db2dc" /></linearGradient><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#8db2dc" stopOpacity="0.9" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={1400} cy={300} r={150} fill="#ffb9a8" opacity={0.6} />
{[[-60, 690, 330, '#f3cdd6'], [420, 690, 250, '#eab9c8'], [1240, 690, 210, '#f3cdd6'], [1560, 690, 330, '#eab9c8']].map(([x, yy, h, c], i) => <g key={i}>{F([[x, yy], [x + h * 0.8, yy - h], [x + h * 0.95, yy]], 0, c)}{F([[x + h * 0.8, yy - h], [x + h * 1.8, yy], [x + h * 0.95, yy]], 0.22, c)}</g>)}
<rect y={690} width={W} height={390} fill="url(#wt)" />{Array.from({length: 9}, (_, i) => { const v = (t * 2 + i / 9) % 1, q = 130 + v * 640; return <ellipse key={i} cx={760} cy={738} rx={q} ry={q * 0.16} fill="none" stroke="#fff" strokeWidth={4 * (1 - v) + 1} opacity={(1 - v) * 0.75} />; })}
<g transform={`translate(760 ${860 - (y - 620)}) scale(1 -0.62)`}><Swan o={0.32} /></g><g transform={`translate(760 ${y})`}><Swan /></g><path d={`M500 ${738}Q760 ${752 + 3 * wave(t, 4)} 1010 738Q760 ${774 + 3 * wave(t, 4)} 500 738Z`} fill="#fff" opacity={0.55} />
{[[1300, 850, 1, 0], [1500, 920, 0.8, 0.3], [260, 960, 0.9, 0.6], [1690, 800, 0.6, 0.8]].map(([x, yy, s, p], i) => <g key={i} transform={`translate(${x + 24 * wave(t, 1, p)} ${yy + 4 * wave(t, 2, p)}) scale(${s}) rotate(${3 * wave(t, 2, p)})`}>{F([[-80, -10], [0, 26], [0, -2]], 0.1, '#ffb0bf')}{F([[80, -10], [0, 26], [0, -2]], 0.34, '#ffb0bf')}{F([[-34, -40], [0, 20], [0, -62]], 0, '#ffb0bf')}{F([[34, -40], [0, 20], [0, -62]], 0.22, '#ffb0bf')}</g>)}
{Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1; return <g key={i} transform={`translate(${200 + i * 200 + 60 * wave(u, 1, i * 0.2)} ${-40 + u * 760}) rotate(${u * 360 + i * 40}) scale(${0.5 + (i % 3) * 0.2})`} opacity={Math.min(1, (1 - u) * 6)}><path d="M0 -24L18 0L0 24Z" fill="#f59fb0" /><path d="M0 -24L-18 0L0 24Z" fill="#ffc9d2" /></g>; })}
    </svg></AbsoluteFill>
  );
};
