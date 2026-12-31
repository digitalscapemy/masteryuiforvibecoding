import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Segmentasi: lantai heksagon putih; jangkitan merah merebak di satu sel lalu dinding toska naik mengurungnya. */
const R = mulberry32(274), S = 74, Q3 = Math.sqrt(3), ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const CEN = {q: 0, r: 0};
const CELL = Array.from({length: 27}, (_, i) => Array.from({length: 13}, (_, j) => { const q = i - 7, r = j - 6 - Math.floor((i - 7) / 2), x = 700 + S * 1.5 * q, y = 540 + S * Q3 * (r + q / 2); const a = q - CEN.q, b = r - CEN.r, d = (Math.abs(a) + Math.abs(b) + Math.abs(a + b)) / 2; return {x, y, d, k: R(), ic: Math.floor(R() * 4), s: R()}; })).flat().filter((c) => c.x > -90 && c.x < 2010 && c.y > -90 && c.y < 1170);
const hex = (r: number) => 'M' + Array.from({length: 6}, (_, k) => `${(Math.cos((k * TAU) / 6) * r).toFixed(1)} ${(Math.sin((k * TAU) / 6) * r).toFixed(1)}`).join('L') + 'Z';
const HX = hex(S - 5), HI = hex(S * 0.62);
const ICO = ['M-20 -18H20V10H-20ZM0 10V20M-12 21H12', 'M-17 -16C-17 -26 17 -26 17 -16V16C17 26 -17 26 -17 16ZM-17 -16C-17 -6 17 -6 17 -16M-17 0C-17 10 17 10 17 0', 'M-18 12C-32 10 -28 -8 -14 -6C-10 -22 14 -20 14 -4C30 -6 30 12 18 12Z', 'M-14 -22H8L16 -14V22H-14ZM-6 -2H8M-6 10H8'];

export const Y274HexSegments: React.FC = () => {
  const t = (useT() + 0.42) % 1;
  // 0-.3 merebak (d<=2), .22-.36 dinding naik di d=3, .5-.8 dibersihkan ke dalam, .84-.94 dinding turun
  const wall = ss((t - 0.2) / 0.12) - ss((t - 0.84) / 0.1);
  const inf = (d: number, k: number) => ss((t - 0.03 - d * 0.075 - k * 0.03) / 0.05) - ss((t - 0.52 - (2 - d) * 0.075 - k * 0.03) / 0.07);
  return (
    <AbsoluteFill style={{background: '#dfe8ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#eef3f5" /><stop offset="1" stopColor="#b9cad2" /></linearGradient><linearGradient id="hx" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e3ebef" /></linearGradient><linearGradient id="rt" x1="0" x2="1"><stop offset="0.56" stopColor="#e6edf0" stopOpacity="0" /><stop offset="0.86" stopColor="#dfe8ec" stopOpacity="0.92" /></linearGradient><radialGradient id="rd"><stop offset="0" stopColor="#ff5a4d" stopOpacity="0.4" /><stop offset="1" stopColor="#ff5a4d" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {CELL.map((c, i) => {
          const f = c.d <= 2 ? Math.max(0, inf(c.d, c.k)) : 0, w = c.d === 3 ? wall : 0, try3 = c.d === 3 ? 0 : 0, lift = 10 * f * Math.max(0, wave(t, 6, c.k)) + w * 16 + 2.4 * wave(t, 1, -(c.x + c.y) / 2400), pu = Math.max(0, wave(t, 2, -Math.hypot(c.x - 700, c.y - 540) / 900)) ** 4;
          return (
            <g key={i} transform={`translate(${c.x} ${c.y})`}>
              <path d={HX} fill="#7d97a5" opacity={0.35} transform={`translate(${6 + lift * 0.7} ${9 + lift})`} />
              <g transform={`translate(0 ${-lift * 0.6})`}>
                {w > 0.02 ? <path d={HX} fill="#0f7f7a" transform={`translate(0 ${lift * 0.8})`} /> : f > 0.02 ? <path d={HX} fill="#a3201f" transform={`translate(0 ${6 + lift * 0.5})`} opacity={f} /> : <path d={HX} fill="#b4c5ce" transform="translate(0 6)" />}
                <path d={HX} fill="url(#hx)" />{f > 0.01 ? <path d={HX} fill="#f0453d" opacity={f} /> : null}{w > 0.01 ? <path d={HX} fill="#2ab7ac" opacity={w} /> : null}{pu > 0.03 && !f && !w && c.d > 3 ? <path d={HX} fill="#2ab7ac" opacity={pu * 0.16} /> : null}
                <path d={HX} fill="none" stroke="#fff" strokeWidth={3} opacity={0.85} />
                {w > 0.3 ? <path d="M0 -28C10 -22 18 -21 26 -22C27 0 19 18 0 28C-19 18 -27 0 -26 -22C-18 -21 -10 -22 0 -28Z" fill="#fff" opacity={w} transform={`scale(${0.7 + 0.3 * w})`} /> : f > 0.35 ? <g opacity={f} transform={`rotate(${10 * wave(t, 6, c.k)})`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none"><ellipse rx={13} ry={18} fill="#fff" stroke="none" /><path d="M-13 -8L-25 -14M-14 2H-28M-13 10L-24 18M13 -8L25 -14M14 2H28M13 10L24 18" /></g>
                  : c.s > 0.42 ? <g opacity={0.85}><path d={HI} fill={c.d < 3 ? '#e3f3f2' : '#eaf0f3'} /><path d={ICO[c.ic]} stroke={c.d < 3 ? '#2ab7ac' : '#8aa3b0'} strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g> : <circle r={5} fill="#a9bdc8" />}
              </g>
            </g>
          );
        })}
        {(() => { const c = CELL.find((q) => q.d === 0)!; const g = Math.max(0, inf(1, 0)); return <circle cx={c.x} cy={c.y} r={430} fill="url(#rd)" opacity={g * (0.7 + 0.3 * wave(t, 4))} />; })()}
        <rect width={W} height={H} fill="url(#rt)" />
      </svg>
    </AbsoluteFill>
  );
};
