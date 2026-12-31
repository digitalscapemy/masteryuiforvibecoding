import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dinding panel heksagon mutiara: setiap hentaman bola jingga membuat panel terbalik ke sisi ungu, gelombang merebak. */
const R0 = 64, DX = R0 * Math.sqrt(3), DY = R0 * 1.5, R = mulberry32(296);
const HX = Array.from({length: 7 * 19}, (_, k) => { const j = Math.floor(k / 19), i = k % 19; return {x: i * DX + (j % 2 ? DX / 2 : 0) - 20, y: 432 + j * DY, q: R()}; });
const HIT = [{x: 1000, y: 700, h: 0.05, a: -62}, {x: 470, y: 620, h: 0.3, a: -118}, {x: 1480, y: 640, h: 0.55, a: -58}, {x: 760, y: 840, h: 0.8, a: -108}];
const hex = (r: number, k: number) => 'M' + [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * TAU + Math.PI / 6; return `${(Math.cos(a) * r * k).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z';
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;

export const Y296ForceHex: React.FC = () => {
  const t = (useT() + 0.148) % 1;
  return (
    <AbsoluteFill style={{background: '#ebe8f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="b" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fbfaff" /><stop offset="0.4" stopColor="#ebe8f6" /><stop offset="1" stopColor="#c9c3e2" /></linearGradient><radialGradient id="o" cx="0.36" cy="0.3"><stop offset="0" stopColor="#ffd9a0" /><stop offset="0.45" stopColor="#ff8a2b" /><stop offset="1" stopColor="#d64c0c" /></radialGradient><radialGradient id="og"><stop offset="0" stopColor="#ff8a2b" stopOpacity="0.6" /><stop offset="1" stopColor="#ff8a2b" stopOpacity="0" /></radialGradient><linearGradient id="fd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f4f2fb" /><stop offset="1" stopColor="#f4f2fb" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#b)" />
        {HX.map((h, i) => { let ph = 0, gl = 0, push = 0; for (const s of HIT) { const d = Math.hypot(h.x - s.x, h.y - s.y), tt = (((t - s.h) % 1) + 1) % 1, u = (tt - d / 5200) / 0.19; if (d < 430 && u > 0 && u < 1) { const k = u * u * (3 - 2 * u); ph += Math.PI * 2 * k; gl = Math.max(gl, Math.sin(Math.PI * u) * (1 - d / 470)); push = Math.max(push, Math.exp(-u * 6) * Math.exp(-((d / 120) ** 2))); } } const c = Math.cos(ph), ab = Math.max(0.045, Math.abs(c)), back = c < 0, li = 0.5 + 0.5 * Math.sin(ph + 0.4), sh = 0.06 * Math.sin(TAU * t + h.x * 0.004 + h.y * 0.005), f = back ? mix([92, 52, 214], [170, 128, 255], li) : mix([226, 222, 240], [255, 255, 255], 0.55 + sh * 4 + h.q * 0.2 - 0.5 * (1 - ab)), sc = 1 - 0.13 * push; return <g key={i} transform={`translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) scale(${sc.toFixed(3)})`}><path d={hex(R0 - 2, 1)} fill="#a79fcb" />{gl > 0.02 ? <path d={hex(R0 - 2, 1)} fill="#7a45f0" opacity={0.75 * gl} /> : null}<g transform={`translate(${(8 * (1 - ab)).toFixed(1)} 0)`}><path d={hex(R0 - 5, ab)} fill={back ? '#3d1fa0' : '#b9b2d6'} transform="translate(3 5)" /><path d={hex(R0 - 6, ab)} fill={f} /><path d={hex(R0 - 17, ab)} fill="none" stroke={back ? '#d7c4ff' : '#d3cde8'} strokeWidth={2.4} />{back && ab > 0.3 ? <path transform={`scale(${ab.toFixed(3)} 1)`} d="M0 -24L19 -17V2Q17 17 0 25Q-17 17 -19 2V-17Z" fill="#fff" /> : <circle r={5 * ab} fill="#c5bee0" />}</g></g>; })}
        <rect y={330} width={W} height={150} fill="url(#fd)" />
        {/* bola */}
        {HIT.map((s, i) => { let d = t - s.h; d -= Math.round(d); if (d < -0.13 || d > 0.2) return null; const a = (s.a * Math.PI) / 180, k = d < 0 ? -d / 0.13 : d / 0.2, L = d < 0 ? 1050 * k : 900 * k, a2 = d < 0 ? a : Math.PI - a > Math.PI ? -Math.PI - a : Math.PI - a, x = s.x + Math.cos(d < 0 ? a : -Math.PI - a) * L * 0.75, y = s.y + Math.sin(a) * L - (d < 0 ? 0 : 0), z = 1 + 0.75 * k, sq = Math.exp(-((d / 0.012) ** 2)), op = d > 0.14 ? (0.2 - d) / 0.06 : d < -0.11 ? (0.13 + d) / 0.02 : 1; return <g key={i} opacity={op}><ellipse cx={s.x + (x - s.x) * 0.55} cy={Math.min(1040, s.y + 40 + L * 0.03)} rx={46 + 40 * k} ry={(46 + 40 * k) * 0.8} fill="#4a3a90" opacity={0.26 * (1 - k)} />{d < 0 ? [1, 2, 3, 4, 5].map((j) => <circle key={j} cx={x + Math.cos(a) * j * 34} cy={y + Math.sin(a) * j * 34} r={(44 - j * 6) * z} fill="#ff8a2b" opacity={0.17 - j * 0.025} />) : null}<g transform={`translate(${x} ${y}) rotate(${(a2 * 180) / Math.PI}) scale(${z * (1 - 0.26 * sq)} ${z * (1 + 0.2 * sq)})`}><circle r={92} fill="url(#og)" /><circle r={44} fill="url(#o)" /></g><ellipse cx={x - 14 * z} cy={y - 17 * z} rx={11 * z} ry={7 * z} fill="#fff" opacity={0.75} />{d > 0 && d < 0.07 ? <g transform={`translate(${s.x} ${s.y})`} opacity={1 - d / 0.07}>{Array.from({length: 12}, (_, j) => <path key={j} transform={`rotate(${j * 30 + 9})`} d={`M0 ${-64 - 1500 * d}v-${34 * (1 - d / 0.07) + 5}`} stroke={j % 2 ? '#ff8a2b' : '#7a45f0'} strokeWidth={8} strokeLinecap="round" />)}</g> : null}</g>; })}
        <path d="M0 0H1920V260H0Z" fill="#fff" opacity={0.06 + 0.02 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
