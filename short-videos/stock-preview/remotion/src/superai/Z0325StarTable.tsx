// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const iso = (x, y, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];
/** Kotak isometrik: tiga muka nampak. */
const Ib = ({x, y, z = 0, w, d, h, c}) => { const p = (...a) => iso(...a).map((v) => v.toFixed(1)).join(' '); return <g strokeLinejoin="round" strokeWidth={0.8}><path d={`M${p(x, y, z + h)}L${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x, y + d, z + h)}Z`} fill={c[0]} stroke={c[0]} /><path d={`M${p(x, y + d, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x, y + d, z)}Z`} fill={c[1]} stroke={c[1]} /><path d={`M${p(x + w, y, z + h)}L${p(x + w, y + d, z + h)}L${p(x + w, y + d, z)}L${p(x + w, y, z)}Z`} fill={c[2]} stroke={c[2]} /></g>; };
const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };

/** Meja peta bintang holografik di bilik kawalan; peta berputar dan kon cahaya. */
export const Z0325StarTable: React.FC = () => {
  const t = useT();
  const Q = (a, q, z) => iso(Math.cos(a) * q, Math.sin(a) * q, z), a0 = TAU * t, el = (q, z) => { const c = iso(0, 0, z); return {cx: c[0], cy: c[1], rx: q * 1.2247, ry: q * 0.7071}; };
  const S = Array.from({length: 264}, (_, i) => { const arm = i % 3, u = (i / 264), q = 24 + u * 250, a = arm * TAU / 3 + u * 4.4 + Math.sin(i * 12.9) * 0.28 + a0, z = 150 + Math.sin(i * 7.7) * 26 * (1 - u) + 16 * Math.sin(a * 2 + u * 3); return {p: Q(a, q, z), b: Q(a, q, 56), u, i, a}; });
  const PN = [[0, 100, 180, 14, '#ffd27a', 3], [1, 170, 210, 20, '#ff8ac2', 2], [2, 245, 178, 16, '#8affe0', 1]].map(([i, q, z, r0, c, k]) => ({p: Q(a0 * k + i * 2.1, q, z), b: Q(a0 * k + i * 2.1, q, 56), r0, c, q, z}));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.5" cy="0.6" r="0.8"><stop offset="0" stopColor="#2a1f66" /><stop offset="0.6" stopColor="#140f3a" /><stop offset="1" stopColor="#0a0722" /></radialGradient><linearGradient id="cn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#3ff0ff" stopOpacity="0.5" /><stop offset="1" stopColor="#3ff0ff" stopOpacity="0" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#bffcff" stopOpacity="0.95" /><stop offset="0.3" stopColor="#4ae8ff" stopOpacity="0.5" /><stop offset="1" stopColor="#3ff0ff" stopOpacity="0" /></radialGradient></defs><rect width={W} height={H} fill="url(#bg)" />
<g transform="translate(960 690)"><g stroke="#4b3fa8" strokeWidth={2} opacity={0.5} fill="none">{Array.from({length: 17}, (_, i) => { const v = (i - 8) * 100, A = iso(v, -800, -130), B = iso(v, 800, -130), C = iso(-800, v, -130), D = iso(800, v, -130); return <path key={i} d={`M${A}L${B}M${C}L${D}`} />; })}</g>
{[[-430, -430], [-430, 300], [300, -430]].map(([x, y], i) => <g key={i}><Ib x={x} y={y} z={-130} w={130} d={130} h={150} c={['#4a3f9e', '#2f2775', '#231c5c']} />{[0, 1, 2].map((j) => { const A = iso(x + 18, y + 130, -20 - j * 34), B = iso(x + 18 + 94 * (0.45 + 0.45 * (0.5 + 0.5 * wave(t, 1 + j, i * 0.3 + j * 0.2))), y + 130, -20 - j * 34); return <path key={j} d={`M${A}L${B}`} stroke={['#3ff0ff', '#ff8ac2', '#ffd27a'][j]} strokeWidth={9} strokeLinecap="round" />; })}</g>)}
{(() => { const a = el(350, -130), b = el(350, 20), c = el(310, 44); return <g><ellipse {...el(400, -130)} fill="#0a0722" opacity={0.6} /><path d={`M${-a.rx} ${a.cy}A${a.rx} ${a.ry} 0 0 0 ${a.rx} ${a.cy}V${b.cy}H${-a.rx}Z`} fill="#2b2370" />{Array.from({length: 13}, (_, i) => { const an = Math.PI * (i + 1) / 14, x = Math.cos(an) * a.rx, y = Math.sin(an) * a.ry; return <path key={i} d={`M${x} ${a.cy + y - 10}V${b.cy + y + 44}`} stroke="#3ff0ff" strokeWidth={7} strokeLinecap="round" opacity={0.25 + 0.7 * pulse((t * 2) % 1, i / 13, 0.2)} />; })}<ellipse {...b} fill="#5a4fbe" /><ellipse {...b} fill="none" stroke="#8f84ea" strokeWidth={6} /><path d={`M${-c.rx} ${c.cy}A${c.rx} ${c.ry} 0 0 0 ${c.rx} ${c.cy}V${c.cy + 22}A${c.rx} ${c.ry} 0 0 1 ${-c.rx} ${c.cy + 22}Z`} fill="#3a308c" /><ellipse {...c} fill="#0e1440" stroke="#3ff0ff" strokeWidth={5} /></g>; })()}
<g fill="none" stroke="#3ff0ff">{[90, 165, 240].map((q, i) => <ellipse key={q} {...el(q, 46)} strokeWidth={2.4} opacity={0.5} strokeDasharray={i % 2 ? '5 11' : '24 12'} pathLength={960} strokeDashoffset={(i % 2 ? 1 : -1) * t * (i % 2 ? 160 : 180)} />)}{Array.from({length: 24}, (_, i) => { const A = Q(i * TAU / 24, 276, 46), B = Q(i * TAU / 24, 294, 46); return <path key={i} d={`M${A}L${B}`} strokeWidth={4} />; })}</g>
<path d={`M${-90 * 1.2247} -46L${-340} -420H340L${90 * 1.2247} -46A110 64 0 0 1 ${-90 * 1.2247} -46Z`} fill="url(#cn)" opacity={0.5 + 0.1 * wave(t, 3)} /><ellipse {...el(60, 46)} fill="url(#gl)" opacity={0.8} />
{[0, 1].map((i) => { const u = (t * 2 + i / 2) % 1; return <ellipse key={i} {...el(280, 50 + u * 190)} fill="none" stroke="#7af6ff" strokeWidth={3} opacity={Math.sin(Math.PI * u) * 0.5} />; })}
{S.map(({p, b, u, i}) => <g key={i}>{i % 6 === 0 && <path d={`M${b}L${p}`} stroke="#3ff0ff" strokeWidth={1.3} opacity={0.3} />}<circle cx={p[0]} cy={p[1]} r={2.8 + (i % 4) * 1.4} fill={i % 7 === 0 ? '#ffd27a' : i % 5 === 0 ? '#ff9fd0' : '#c8fbff'} opacity={0.6 + 0.4 * wave(t, 2, i * 0.17)} /></g>)}<circle cx={iso(0, 0, 165)[0]} cy={iso(0, 0, 165)[1]} r={90} fill="url(#gl)" />
{PN.map(({p, b, r0, c, q, z}, i) => <g key={i}><ellipse {...el(q, z)} fill="none" stroke={c} strokeWidth={2} opacity={0.45} /><path d={`M${b}L${p}`} stroke={c} strokeWidth={2} strokeDasharray="5 6" opacity={0.6} /><circle cx={p[0]} cy={p[1]} r={r0 * 2} fill={c} opacity={0.18} /><circle cx={p[0]} cy={p[1]} r={r0} fill={c} /><circle cx={p[0] - r0 * 0.3} cy={p[1] - r0 * 0.35} r={r0 * 0.35} fill="#fff" opacity={0.7} /></g>)}</g>
    </svg></AbsoluteFill>
  );
};
