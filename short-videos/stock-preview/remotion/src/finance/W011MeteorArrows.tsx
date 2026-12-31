import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Art deco: hujan meteor anak panah merah menghentam menara yang berbentuk bar carta. */
const r = mulberry32(29), GR = 1000;
const TW = [[60, 200], [190, 290], [320, 250], [450, 400], [585, 340], [715, 520], [850, 430], [985, 610], [1120, 520], [1255, 700], [1390, 590], [1525, 760], [1660, 640], [1795, 480]].map(([x, h], i) => ({x, h, w: 116, k: i % 3, s: r()}));
const topAt = (x: number) => { const b = TW.find((q) => Math.abs(q.x - x) < 60); return b ? GR - b.h - 40 : GR; };
const A = 2.18; // arah jatuh (radian): ke kiri bawah
const MT = [[715, 0, 1.5], [1255, 0.18, 1.9], [320, 0.33, 1.15], [985, 0.52, 1.5], [1660, 0.68, 1.3], [450, 0.82, 1.2], [1525, 0.4, 1.4], [190, 0.6, 1], [1120, 0.88, 1.2]].map(([x, p, s]) => ({x, p, s, y: topAt(x)}));
const STAR = Array.from({length: 90}, () => ({x: r() * W, y: r() * 620, s: 1.2 + r() * 2.6, k: 1 + Math.floor(r() * 3), p: r()}));
export const W011MeteorArrows: React.FC = () => {
  const t = useT(), dx = Math.cos(A), dy = Math.sin(A);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#04211f 0%, #0a3a35 55%, #15584c 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w11g" x1="0" x2="1"><stop offset="0" stopColor="#8f6a26" /><stop offset=".3" stopColor="#f3d98f" /><stop offset=".55" stopColor="#c99a3f" /><stop offset="1" stopColor="#6f4d17" /></linearGradient>
          <linearGradient id="w11b" x1="0" x2="1"><stop offset="0" stopColor="#0c3c38" /><stop offset=".5" stopColor="#0f4d46" /><stop offset="1" stopColor="#04201e" /></linearGradient>
          <linearGradient id="w11t" x1="0" x2="1"><stop offset="0" stopColor="#ff5a36" stopOpacity="0" /><stop offset=".7" stopColor="#ff7a3a" stopOpacity=".6" /><stop offset="1" stopColor="#ffe2a0" /></linearGradient>
          <radialGradient id="w11f"><stop offset="0" stopColor="#fff3c9" /><stop offset=".3" stopColor="#ffa14a" stopOpacity=".8" /><stop offset="1" stopColor="#ff5a36" stopOpacity="0" /></radialGradient>
        </defs>
        {Array.from({length: 30}, (_, i) => { const a = Math.PI + (i / 29) * Math.PI; return <path key={i} d={`M960 1080L${960 + 1700 * Math.cos(a)} ${1080 + 1700 * Math.sin(a)}`} stroke="#d9b45c" strokeWidth={i % 2 ? 2 : 4} opacity={0.1 + 0.07 * wave(t, 2, i / 15)} />; })}
        {[520, 760, 1000].map((q) => <circle key={q} cx={960} cy={1080} r={q} fill="none" stroke="#d9b45c" strokeWidth={3} opacity={0.18} />)}
        {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s * (0.8 + 0.4 * wave(t, s.k, s.p))} fill="#f3e2b0" opacity={0.6} />)}
        {TW.map((b, i) => { const y = GR - b.h, x = b.x - b.w / 2, hit = MT.filter((m) => m.x === b.x).reduce((a, m) => { const u = (t + m.p) % 1; return a + (u > 0.36 ? Math.exp(-(u - 0.36) * 26) : 0); }, 0), sh = hit * wave(t, 60) * 5; return (
          <g key={i} transform={`translate(${sh} 0)`}>
            <rect x={x} y={y} width={b.w} height={b.h + 90} fill="url(#w11b)" /><path d={`M${x} ${y}H${x + b.w}V${GR + 90}M${x} ${y}V${GR + 90}`} fill="none" stroke="url(#w11g)" strokeWidth={6} />
            <path d={b.k === 0 ? `M${x + 14} ${y}V${y - 22}H${x + 32}V${y - 40}H${x + b.w - 32}V${y - 22}H${x + b.w - 14}V${y}` : b.k === 1 ? `M${x} ${y}Q${b.x} ${y - 80} ${x + b.w} ${y}` : `M${x + 6} ${y}L${b.x} ${y - 40}L${x + b.w - 6} ${y}`} fill="#0f4d46" stroke="url(#w11g)" strokeWidth={6} />
            {Array.from({length: Math.floor(b.h / 42)}, (_, j) => <g key={j}>{[0, 1, 2].map((k) => <rect key={k} x={x + 20 + k * 29} y={y + 22 + j * 42} width={18} height={28} fill="#f6d57e" opacity={((i * 7 + j * 3 + k * 5) % 5 ? 0.8 : 0.15) * (1 - Math.min(0.85, hit))} />)}</g>)}
          </g>); })}
        <path d={`M0 ${GR + 34}H${W}V${H}H0Z`} fill="#031614" /><path d={`M0 ${GR + 34}H${W}`} stroke="url(#w11g)" strokeWidth={8} />
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 80} 1080a40 40 0 0 1 80 0M${i * 80 + 16} 1080a24 24 0 0 1 48 0`} fill="none" stroke="#c99a3f" strokeWidth={3.5} />)}
        {MT.map((m, i) => {
          const u = (t + m.p) % 1, f = u / 0.36, dist = (1 - f) * 1650, x = m.x - dx * dist, y = m.y - dy * dist, e = u - 0.36;
          return u < 0.36 ? (
            <g key={i} transform={`translate(${x} ${y}) rotate(${A * 57.296}) scale(${m.s})`}>
              <path d="M-520 0L-70 -30V30Z" fill="url(#w11t)" /><path d="M-400 0L-70 -14V14Z" fill="#ffe9b8" opacity={0.55} />
              <path d="M-120 -21H-46V-50L10 0L-46 50V21H-120Z" fill="#e23a2c" stroke="#ffcf85" strokeWidth={5} strokeLinejoin="round" />
              {[0, 1, 2, 3].map((k) => { const q = (t * 30 + k / 4) % 1; return <circle key={k} cx={-100 - q * 260} cy={Math.sin(k * 4 + i) * 34 * (0.4 + q)} r={7 * (1 - q)} fill="#ffd27a" />; })}
            </g>
          ) : e < 0.34 ? (
            <g key={i} transform={`translate(${m.x} ${m.y})`}>
              <circle r={(90 + e * 700) * m.s} fill="url(#w11f)" opacity={Math.max(0, 1 - e / 0.2) ** 1.5} />
              {[0, 1].map((k) => <circle key={k} r={Math.max(1, (e * 900 - k * 40)) * m.s} fill="none" stroke="#f3d98f" strokeWidth={6 * Math.max(0, 1 - e / 0.3)} opacity={Math.max(0, 1 - e / 0.3)} />)}
              {Array.from({length: 11}, (_, k) => { const a = -Math.PI * (0.08 + 0.084 * k), v = (320 + (k * 97 % 160)) * m.s, q = e / 0.34; return <rect key={k} x={-9} y={-9} width={18} height={18} transform={`translate(${Math.cos(a) * v * q} ${Math.sin(a) * v * q + 420 * q * q}) rotate(${q * 500 + k * 40}) scale(${1 - q})`} fill={k % 2 ? '#e23a2c' : '#f3d98f'} />; })}
            </g>
          ) : null;
        })}
      </svg>
    </AbsoluteFill>
  );
};
