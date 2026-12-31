import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas otot gaya gula-gula: berkas bulat dalam berkas, setiap gentian membesar ikut gelombang kontraksi. */
const r = mulberry32(91);
type C = {x: number; y: number; r: number};
const pack = (R: number, rad: number, gap: number, out: number): C[] => {const o: C[] = []; const s = rad * 2 + gap; for (let j = -20; j <= 20; j++) for (let i = -20; i <= 20; i++) {const x = i * s + (j & 1 ? s / 2 : 0), y = j * s * 0.866; if (Math.hypot(x, y) + rad < R - out) o.push({x, y, r: rad});} return o;};
const BUN = [{x: 0, y: 0, R: 172}, ...Array.from({length: 6}, (_, i) => ({x: Math.cos((i / 6) * TAU + 0.3) * 318, y: Math.sin((i / 6) * TAU + 0.3) * 318, R: 140 + (i % 3) * 7}))].map((b, i) => ({...b, f: pack(b.R, 23, 5, 11).map((c) => ({...c, h: r(), k: Math.floor(r() * 3)})), rot: r() * 60, i}));
const PK = [['#ff8fab', '#ffd0dc', '#e0557c'], ['#ff6f91', '#ffb7c8', '#cf3f68'], ['#ffa7bd', '#ffe1e9', '#e76d90']];
const SPR = Array.from({length: 46}, () => ({x: r() * W, y: r() * H, a: r() * 180, c: ['#ff8fab', '#ffd166', '#8bd3dd', '#fff'][Math.floor(r() * 4)], p: r()}));

export const D241FascicleCandy: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fde4ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1f5" /><stop offset="1" stopColor="#fbc6d6" /></linearGradient>
          <radialGradient id="ep" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#fffaf3" /><stop offset="1" stopColor="#ffe3cf" /></radialGradient>
          <radialGradient id="bn" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#d9466f" /><stop offset="1" stopColor="#a02550" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.7" stopColor="#c4597c" stopOpacity="0.45" /><stop offset="1" stopColor="#c4597c" stopOpacity="0" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {SPR.map((s, i) => <rect key={i} x={-17} y={-5} width={34} height={10} rx={5} fill={s.c} opacity={0.75} transform={`translate(${s.x} ${s.y + wave(t, 1, s.p) * 18}) rotate(${s.a + wave(t, 1, s.p) * 40})`} />)}
        <ellipse cx={716} cy={578} rx={560} ry={548} fill="url(#sh)" />
        <g transform="translate(690 540)">
          {/* fasia luar */}
          <circle r={500 + wave(t, 3) * 5} fill="#ff9db6" /><g transform={`rotate(${t * 20})`}>{Array.from({length: 36}, (_, i) => <path key={i} d={`M0 ${-505}A505 505 0 0 1 ${Math.sin(0.0873) * 505} ${-Math.cos(0.0873) * 505}L${Math.sin(0.0873) * 470} ${-Math.cos(0.0873) * 470}A470 470 0 0 0 0 -470Z`} transform={`rotate(${i * 10})`} fill="#fff" />)}</g>
          <circle r={472} fill="url(#ep)" /><path d="M-330 -290A440 440 0 0 1 -40 -438" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" />
          {/* salur antara berkas */}
          {Array.from({length: 6}, (_, i) => {const a = (i / 6) * TAU + 0.3 + TAU / 12, x = Math.cos(a) * 402, y = Math.sin(a) * 402, p = 1 + 0.12 * wave(t, 6, i / 6); return <g key={i} transform={`translate(${x} ${y})`}><circle cx={-14} r={24 * p} fill="#ef476f" /><circle cx={-14} r={12} fill="#ffc2d1" /><circle cx={24} cy={8} r={20} fill="#5aa9e6" /><circle cx={24} cy={8} r={10} fill="#cfe8fb" /><circle cx={4} cy={30} r={12} fill="#ffd166" /></g>;})}
          {BUN.map((b) => {
            const ph = Math.hypot(b.x, b.y) / 900, bp = 1 + 0.035 * wave(t, 3, -ph);
            return (
              <g key={b.i} transform={`translate(${b.x} ${b.y}) rotate(${b.rot + wave(t, 1, b.i / 7) * 5}) scale(${bp})`}>
                <circle r={b.R + 7} fill="#ffb8a0" /><circle r={b.R} fill="url(#bn)" />
                {b.f.map((f, i) => {
                  const e = 0.5 + 0.5 * wave(t, 3, -(Math.hypot(b.x + f.x, b.y + f.y) / 620)), s = 0.86 + e * 0.2, k = PK[f.k];
                  return <g key={i} transform={`translate(${f.x} ${f.y}) scale(${s})`}><circle r={f.r} fill={k[2]} /><circle r={f.r - 3} fill={k[0]} /><circle r={f.r * 0.62} fill={k[1]} /><path d={`M0 ${-f.r * 0.36}V${f.r * 0.36}M${-f.r * 0.36} 0H${f.r * 0.36}`} stroke={k[2]} strokeWidth={4} strokeLinecap="round" transform={`rotate(${f.h * 90 + t * 90})`} /><ellipse cx={-f.r * 0.3} cy={-f.r * 0.42} rx={f.r * 0.3} ry={f.r * 0.17} fill="#fff" opacity={0.85} transform={`rotate(-34 ${-f.r * 0.3} ${-f.r * 0.42})`} /></g>;
                })}
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
