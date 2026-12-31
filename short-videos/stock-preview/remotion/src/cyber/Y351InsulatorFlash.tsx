import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Makro rentetan penebat seramik voltan tinggi: arka elektrik merambat dari cakera ke cakera di bawah langit ribut. */
const N = 8, GAP = 118;
const RAIN = (() => { const r = mulberry32(3); return Array.from({length: 110}, () => ({x: r() * (W + 300), p: r(), k: 3 + Math.floor(r() * 3), l: 50 + r() * 90, o: 0.1 + r() * 0.25})); })();
const CL = (() => { const r = mulberry32(12); return Array.from({length: 24}, () => ({x: r() * W, y: r() * 420 - 60, rx: 170 + r() * 280, ry: 60 + r() * 90, p: r(), k: r()})); })();
const bolt = (s: number, x1: number, y1: number, x2: number, y2: number, j: number, n = 9) => { const r = mulberry32(s); let d = `M${x1} ${y1}`; const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L; for (let i = 1; i < n; i++) { const k = i / n, o = (r() - 0.5) * 2 * j * Math.sin(Math.PI * k); d += `L${(x1 + (x2 - x1) * k + nx * o).toFixed(1)} ${(y1 + (y2 - y1) * k + ny * o).toFixed(1)}`; } return `${d}L${x2} ${y2}`; };

export const Y351InsulatorFlash: React.FC = () => {
  const t = useT(), st = Math.floor(t * 150), arc = (i: number) => Math.min(1, pulse(t, 0.08 + i * 0.05, 0.045) + pulse(t, 0.56 + i * 0.03, 0.035)), all = Math.max(...Array.from({length: N - 1}, (_, i) => arc(i))), sky = Math.max(pulse(t, 0.3, 0.012), pulse(t, 0.33, 0.01) * 0.7, pulse(t, 0.82, 0.014)), sw = 1.3 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#223245'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141d2b" /><stop offset="0.6" stopColor="#38506a" /><stop offset="1" stopColor="#8399a8" /></linearGradient><radialGradient id="c"><stop offset="0" stopColor="#5b7189" stopOpacity="0.6" /><stop offset="1" stopColor="#5b7189" stopOpacity="0" /></radialGradient><radialGradient id="cd"><stop offset="0" stopColor="#0c131e" stopOpacity="0.7" /><stop offset="1" stopColor="#0c131e" stopOpacity="0" /></radialGradient>
          <linearGradient id="cer" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2c120a" /><stop offset="0.18" stopColor="#8f4a2c" /><stop offset="0.3" stopColor="#e3a07a" /><stop offset="0.42" stopColor="#a4552f" /><stop offset="0.75" stopColor="#5f2a17" /><stop offset="1" stopColor="#1f0b06" /></linearGradient><linearGradient id="und" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#170805" /><stop offset="0.35" stopColor="#6b3320" /><stop offset="1" stopColor="#120604" /></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#343b44" /><stop offset="0.3" stopColor="#d8e0e8" /><stop offset="0.55" stopColor="#7d8894" /><stop offset="1" stopColor="#20262d" /></linearGradient><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c6d0da" /><stop offset="0.5" stopColor="#67727e" /><stop offset="1" stopColor="#1f252c" /></linearGradient>
          <radialGradient id="bl"><stop offset="0" stopColor="#d9ecff" stopOpacity="0.95" /><stop offset="0.25" stopColor="#7fb6ff" stopOpacity="0.45" /><stop offset="1" stopColor="#5a8cff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#s)" />{CL.map((q, i) => <ellipse key={i} cx={q.x + 50 * wave(t, 1, q.p)} cy={q.y} rx={q.rx} ry={q.ry} fill={q.k > 0.45 ? 'url(#cd)' : 'url(#c)'} />)}
        <rect width={W} height={H} fill="#cfe2ff" opacity={0.42 * sky} />{sky > 0.12 && <g><path d={bolt(5, 420, -10, 300, 700, 90, 14)} stroke="#fff" strokeWidth={6} fill="none" opacity={sky} /><path d={bolt(5, 420, -10, 300, 700, 90, 14)} stroke="#a9caff" strokeWidth={22} fill="none" opacity={sky * 0.3} /><path d={bolt(8, 360, 320, 170, 560, 40, 8)} stroke="#fff" strokeWidth={3.5} fill="none" opacity={sky} /></g>}
        {/* menara jauh */}
        <g stroke="#1a2635" fill="none" strokeWidth={7} opacity={0.8}><path d="M150 1090L240 620L330 1090M180 940H300M204 810H276M170 700H310M196 640H284M180 940L276 810M300 940L204 810M204 810L268 700M276 810L212 700" /><path d="M170 700Q-60 760 -220 640M310 700Q900 900 1960 780M284 640Q900 820 1960 690" strokeWidth={3} /></g>
        {/* rasuk keluli */}
        <g transform="translate(1290 0)"><path d="M-330 -10H330V44H-330Z" fill="#46525f" /><path d="M-330 44H330V56H-330Z" fill="#1a2027" />{[-280, -180, 180, 280].map((x) => <g key={x}><circle cx={x} cy={18} r={13} fill="#7d8894" /><circle cx={x - 3} cy={14} r={5} fill="#d8e0e8" /></g>)}</g>
        <g transform={`translate(1290 50) rotate(${sw + 0.12 * all * wave(t, 30)})`}>
          <circle cy={620} r={560} fill="url(#bl)" opacity={0.3 * all} />
          <path d="M-16 -10H16V70H-16Z" fill="url(#mt)" />
          {Array.from({length: N - 1}, (_, i) => {
            const y = 60 + i * GAP, a = Math.max(arc(i), i ? arc(i - 1) : 0);
            return <g key={i} transform={`translate(0 ${y})`}><path d="M-15 0H15V44H-15Z" fill="url(#mt)" /><path d="M-52 32Q-52 14 -34 12H34Q52 14 52 32V56H-52Z" fill="url(#mt)" />
              <path d="M-58 54C-110 60 -196 74 -206 94Q-206 108 -190 110H190Q206 108 206 94C196 74 110 60 58 54Z" fill="url(#cer)" /><path d="M-206 94Q-206 108 -190 110C-120 122 120 122 190 110Q206 108 206 94C150 108 -150 108 -206 94Z" fill="url(#und)" /><path d="M-160 78C-120 66 -90 62 -64 60" stroke="#ffe3cf" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.85} /><path d="M-140 113Q0 128 140 113" stroke="#120604" strokeWidth={9} fill="none" opacity={0.7} />
              <path d="M-206 94C-196 74 -110 60 -58 54H58C110 60 196 74 206 94Z" fill="#cfe4ff" opacity={0.5 * a} />{[-120, 40, 150].map((x, k) => { const q = (t * 3 + i * 0.17 + k * 0.3) % 1; return <ellipse key={x} cx={x} cy={112 + q * q * 90} rx={4} ry={8} fill="#d6e8f7" opacity={(1 - q) * 0.8} />; })}</g>;
          })}
          {/* arka */}
          {Array.from({length: N - 1}, (_, i) => { const a = arc(i), y = 60 + i * GAP + 88; if (a < 0.08 || i > N - 3) return null; return [-1, 1].map((s) => <g key={`${i}${s}`} opacity={a} fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx={s * 206} cy={y + GAP / 2} r={150} fill="url(#bl)" opacity={0.8} />{[0, 1].map((k) => { const d = bolt(st * 17 + i * 5 + k * 3 + (s > 0 ? 100 : 0), s * 204, y, s * 204, y + GAP, 46 + k * 26); return <g key={k}><path d={d} stroke="#6ea6ff" strokeWidth={k ? 12 : 20} opacity={0.4} /><path d={d} stroke="#fff" strokeWidth={k ? 3 : 6} /></g>; })}</g>); })}
          {/* pengapit dan kabel */}
          <g transform={`translate(0 ${60 + (N - 1) * GAP - 18})`}><path d="M-18 0H18V34H-18Z" fill="url(#mt)" /><path d="M-90 30H90Q104 30 100 52L84 84H-84L-100 52Q-104 30 -90 30Z" fill="url(#mt)" />{[-52, 52].map((x) => <circle key={x} cx={x} cy={56} r={12} fill="#20262d" stroke="#d8e0e8" strokeWidth={3} />)}</g>
        </g>
        <path d={`M-40 950Q700 ${1000 + 5 * wave(t, 2)} ${1290 - sw * 17} 976Q1660 ${985 + 5 * wave(t, 2, 0.3)} 1960 930`} stroke="url(#cb)" strokeWidth={34} fill="none" /><path d={`M-40 950Q700 ${1000 + 5 * wave(t, 2)} ${1290 - sw * 17} 976Q1660 ${985 + 5 * wave(t, 2, 0.3)} 1960 930`} stroke="#11161c" strokeWidth={34} strokeDasharray="3 15" fill="none" opacity={0.5} />
        {RAIN.map((q, i) => { const k = (t * q.k + q.p) % 1, y = -120 + k * 1300; return <path key={i} d={`M${q.x - k * 190} ${y}l${-q.l * 0.15} ${q.l}`} stroke="#d3e4f2" strokeWidth={2.6} opacity={q.o + 0.25 * sky} strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
