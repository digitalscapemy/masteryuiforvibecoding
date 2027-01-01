// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const mix = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u); return `rgb(${f(16)},${f(8)},${f(0)})`; };
const BO = 'M-26 -250H26V-190Q26 -160 62 -130Q78 -112 78 -86V150Q78 172 56 172H-56Q-78 172 -78 150V-86Q-78 -112 -62 -130Q-26 -160 -26 -190Z', BC = [['#1f8a5a', '#35b277', '#0e5a3a'], ['#e08a1e', '#f7b547', '#a85a0c'], ['#2f7fd0', '#66b0f2', '#1a4f90'], ['#1f8a5a', '#35b277', '#0e5a3a'], ['#b8405e', '#e87891', '#7c2038'], ['#e08a1e', '#f7b547', '#a85a0c']];
const r = mulberry32(246), PX = []; for (let i = 0; i < 13; i++) for (let j = 0; j < 5; j++) { const q = (a, b) => [a * 168 - 60 + ((a * 71 + b * 47) % 70), b * 190 - 60 + ((a * 43 + b * 83) % 80)]; const s = r(); PX.push([P([q(i, j), q(i + 1, j), q(i + 1, j + 1)]), s, i, j]); PX.push([P([q(i, j), q(i + 1, j + 1), q(i, j + 1)]), (s + 0.4) % 1, i, j]); }
const L = '#15141a';
/** Kamera cincin memeriksa botol kaca; satu botol retak ditolak, gaya kaca warna berbingkai plumbum. */
export const Z0246BottleInspector: React.FC = () => {
  const t = (useT() + 0.04) % 1;
  const N = 6, GAP = 360, T = t * N, k = Math.floor(T), u = T - k, mv = ez((u - 0.55) / 0.45), sc = u < 0.5 ? u / 0.5 : -1, n0 = ((k % N) + N) % N, bad = n0 === 4, gl = u < 0.5 ? Math.min(1, u / 0.07, (0.5 - u) / 0.07) : 0, col = mix('#ffe9a0', bad ? '#ff5a4a' : '#8dffb8', gl);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs>{BC.map((c, i) => <linearGradient key={i} id={`b${i}`} x1="0" x2="1"><stop offset="0" stopColor={c[1]} /><stop offset="0.5" stopColor={c[0]} /><stop offset="1" stopColor={c[2]} /></linearGradient>)}<radialGradient id="gw"><stop offset="0" stopColor="#fff8d8" stopOpacity="0.9" /><stop offset="1" stopColor="#fff8d8" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill={L} />{PX.map(([d, s, i, j], q) => <path key={q} d={d} fill={['#f4d58a', '#f7e3b0', '#eec06a', '#9fd0d6', '#c7e3e0'][Math.floor(s * 5)]} opacity={0.72 + 0.26 * wave(t, 1, i * 0.08 + j * 0.05)} stroke={L} strokeWidth={8} strokeLinejoin="round" />)}
<g stroke={L} strokeWidth={10} strokeLinejoin="round"><path d="M-20 760H1940V850H-20Z" fill="#6a4a9c" />{Array.from({length: 14}, (_, i) => { const x = ((i * 180 + (k + mv) * GAP) % 2520) - 260; return <path key={i} d={`M${x} 760l60 90`} />; })}<path d="M-20 850H1940V910H-20Z" fill="#3d2b66" />{Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${i * 190 + 20} 930)`}><circle r={52} fill={i % 2 ? '#b79be0' : '#8f6fc4'} /><path d="M-52 0H52M0 -52V52" strokeWidth={8} transform={`rotate(${(k + mv) * 360 * 0.5 + 20})`} /></g>)}<path d="M-20 982H1940V1100H-20Z" fill="#2d6a78" />{[200, 600, 1000, 1400, 1800].map((x) => <path key={x} d={`M${x} 982V1100`} />)}</g>
<circle cx={960} cy={520} r={430} fill="url(#gw)" opacity={0.5 + 0.4 * gl} />
{[-3, -2, -1, 0, 1, 2, 3].map((i) => { const x = 960 + (i + mv) * GAP, n = (((k - i) % N) + N) % N; if (x < -140 || x > 2060) return null; const rej = n === 4 && i >= 1, f = rej ? (i === 1 ? Math.min(1, u / 0.5) : 1) : 0; if (f >= 1) return null; return <g key={i} transform={`translate(${x + f * 60} ${590 + f * f * 620}) rotate(${f * 110})`} stroke={L} strokeWidth={9} strokeLinejoin="round"><path d={BO} fill={`url(#b${n})`} /><path d="M-78 -60Q0 -30 78 -66M-78 60Q0 30 78 66M-26 -190H26M0 -150L14 -44M-20 44L-34 172M30 50L22 172" fill="none" strokeWidth={7} /><path d="M-60 -84Q-58 -106 -40 -122V-66L-60 -62Z" fill="#fff" opacity={0.55} stroke="none" /><rect x={-34} y={-280} width={68} height={38} rx={6} fill={n === 4 ? '#8d8d98' : '#ffd24a'} />{n === 4 && <path d="M78 -20L44 -6L58 22L20 40L36 66" fill="none" stroke="#fff" strokeWidth={6} />}</g>; })}
<g stroke={L} strokeWidth={11} strokeLinejoin="round"><path d="M900 -20H1020V150H900Z" fill="#c94f3a" /><path d="M960 -20V150" /><path d={`M716 520A244 244 0 1 1 1204 520A244 244 0 1 1 716 520ZM766 520A194 194 0 1 0 1154 520A194 194 0 1 0 766 520Z`} fill={L} fillRule="evenodd" />{Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, b = ((i + 0.86) / 24) * TAU, p = (R, q) => `${960 + Math.cos(q) * R} ${520 + Math.sin(q) * R}`, on = 0.15 + 0.85 * gl * pulse(Math.max(0, sc), i / 24, 0.18); return <path key={i} d={`M${p(206, a)}L${p(234, a)}A234 234 0 0 1 ${p(234, b)}L${p(206, b)}A206 206 0 0 0 ${p(206, a)}Z`} fill={col} opacity={0.45 + 0.55 * on} strokeWidth={4} />; })}<path d="M880 130H1040L1080 200L1040 276H880L840 200Z" fill="#e7a53a" /><path d="M960 130V276M840 200H1080" strokeWidth={7} /><circle cx={960} cy={202} r={44} fill="#2f7fd0" /><circle cx={960} cy={202} r={20} fill="#c7f0ff" /></g>
{sc >= 0 && <rect x={790} y={330 + sc * 380} width={340} height={9} fill={col} opacity={0.95 * gl} />}
    </svg></AbsoluteFill>
  );
};
