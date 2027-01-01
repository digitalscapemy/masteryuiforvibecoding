// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const sh = (c, k) => { const n = parseInt(c.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k < 0 ? v * (1 + k) : v + (255 - v) * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };

/** Satelit membuka panel berlipat seperti kelopak, origami. */
export const Z0346PetalSatellite: React.FC = () => {
  const t = (useT() + 0.3) % 1;
  const op = 0.5 - 0.5 * Math.cos(TAU * t), e = op * op * (3 - 2 * op), ring = (n, L, wd, off, c, dl) => Array.from({length: n}, (_, i) => { const o = 0.16 + 0.84 * Math.max(0, Math.min(1, e * 1.25 - dl)), l = L * o, w = wd * (0.5 + 0.5 * o), a = (i * 360) / n + off + (1 - o) * 46, lit = 0.5 + 0.5 * Math.cos(((a - 325) * Math.PI) / 180), m = l * 0.56, f = (k) => sh(c[(i + (c.length > 2 ? 0 : 0)) % c.length], k - 1); return <g key={i} transform={`rotate(${a})`}><path d={`M0 -96L${-w} ${-96 - m}L0 ${-96 - l}Z`} fill={f(0.74 + 0.4 * lit)} /><path d={`M0 -96L${w} ${-96 - m}L0 ${-96 - l}Z`} fill={f(0.98 + 0.3 * lit)} /><path d={`M0 -96L${-w * 0.5} ${-96 - m * 0.5 - l * 0.1}L0 ${-96 - m * 1.05}Z`} fill={f(0.6 + 0.3 * lit)} opacity={0.8} /><path d={`M0 -96L${w * 0.5} ${-96 - m * 0.5 - l * 0.1}L0 ${-96 - m * 1.05}Z`} fill={f(1.14 + 0.26 * lit)} opacity={0.8} /></g>; });
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.64" cy="0.5" r="0.85"><stop offset="0" stopColor="#31548c" /><stop offset="0.55" stopColor="#1a2f5e" /><stop offset="1" stopColor="#0d1838" /></radialGradient><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={16} /></filter></defs><rect width={W} height={H} fill="url(#bg)" />
{[[180, 210, 1.1], [420, 860, 1.6], [620, 170, 0.8], [240, 560, 0.7], [1780, 200, 1], [1760, 900, 1.3], [700, 620, 0.6], [560, 420, 0.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + 10 * wave(t, 1, i * 0.2)}) rotate(${t * 360 * (i % 2 ? -1 : 1)}) scale(${s})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 0L0 -44L11 -11Z" fill="#f4d68a" /><path d="M0 0L11 -11L44 0Z" fill="#c99a3c" /></g>)}</g>)}
<g transform={`translate(1230 ${550 + 12 * wave(t, 1)}) rotate(${10 * wave(t, 1, 0.2)})`}><circle r={130 + 290 * e} fill="#050b1e" opacity={0.5} filter="url(#s)" transform="translate(18 34)" />{ring(12, 350, 74, 15, ['#c6d0de'], 0)}{ring(12, 290, 62, 0, ['#e9bd58'], 0.08)}{ring(6, 190, 62, 15, ['#7c9fd6'], 0.16)}
<g>{Array.from({length: 6}, (_, i) => { const a = (i * Math.PI) / 3, b = a + Math.PI / 3, l = 0.72 + 0.42 * (0.5 + 0.5 * Math.cos(a + 2.1)); return <g key={i}><path d={`M${Math.cos(a) * 122} ${Math.sin(a) * 122}L${Math.cos(b) * 122} ${Math.sin(b) * 122}L${Math.cos(b) * 70} ${Math.sin(b) * 70}L${Math.cos(a) * 70} ${Math.sin(a) * 70}Z`} fill={sh('#dfe6ef', l - 1)} /><path d={`M0 0L${Math.cos(a) * 70} ${Math.sin(a) * 70}L${Math.cos(b) * 70} ${Math.sin(b) * 70}Z`} fill={sh('#f0c35e', l - 0.92)} /></g>; })}<circle r={19} fill="#1a2f5e" /><circle r={11} fill="#8ff0ff" opacity={0.6 + 0.4 * wave(t, 4)} /></g>
{[0, 1].map((i) => { const u = (t * 2 + i / 2) % 1; return <circle key={i} r={150 + u * 420} fill="none" stroke="#f4d68a" strokeWidth={4} strokeDasharray="10 14" opacity={Math.sin(Math.PI * u) * 0.45 * e} />; })}</g>
    </svg></AbsoluteFill>
  );
};
