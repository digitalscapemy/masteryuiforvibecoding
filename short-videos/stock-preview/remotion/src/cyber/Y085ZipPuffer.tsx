import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const IN = '#12304a', r = mulberry32(185), CX = 760, CY = 520;
const SPK = Array.from({length: 74}, () => { const a = r() * TAU, q = Math.sqrt(r()) * 0.95; return {x: Math.cos(a) * q, y: Math.sin(a) * q}; }), RIM = Array.from({length: 34}, (_, i) => (i / 34) * TAU);
const FI = Array.from({length: 26}, () => ({a: r() * TAU, q: 0.75 + r() * 0.6, p: r() * 0.12, k: Math.floor(r() * 3), s: 0.6 + r() * 0.5}));
const LN = Array.from({length: 150}, () => ({x: r() * W, y: r() * 900, l: 60 + r() * 220}));
/** Ikan buntal berzip (bom zip) gaya ukiran berwarna: mengembang jadi bebola berduri memuntahkan banjir fail, kemudian kempis. */
export const Y085ZipPuffer: React.FC = () => {
  const t = useT(), u = (t + 0.45) % 1, p = ss(0.12, 0.34, u) - ss(0.72, 0.94, u), pf = p + 0.03 * wave(t, 8) * p, RX = 170 + 200 * pf, RY = 112 + 238 * pf, by = CY + wave(t, 2) * 12, out = u < 0.3 ? 0 : (u - 0.3) / 0.5;
  const fin = wave(t, 10) * 18;
  return (
    <AbsoluteFill style={{background: '#bfe0e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e4f3ee" /><stop offset="0.5" stopColor="#a9d6e0" /><stop offset="1" stopColor="#4f93b0" /></linearGradient><radialGradient id="bd" cx="0.42" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff2b0" /><stop offset="0.45" stopColor="#ffcf3f" /><stop offset="1" stopColor="#d98a1e" /></radialGradient><clipPath id="bc"><ellipse cx={0} cy={0} rx={RX} ry={RY} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#bg)" />{LN.map((l, i) => <path key={i} d={`M${l.x} ${l.y}q${l.l / 4} ${-7 + 4 * wave(t, 1, l.x / 900)} ${l.l / 2} 0t${l.l / 2} 0`} stroke={IN} strokeWidth={2} fill="none" opacity={0.2} />)}
        {/* karang ukiran */}
        <path d="M0 930C260 880 520 950 860 920C1240 890 1560 950 1920 900V1080H0Z" fill="#e8d3a0" stroke={IN} strokeWidth={6} />{Array.from({length: 90}, (_, i) => <path key={i} d={`M${(i * 71) % 1920} ${960 + ((i * 37) % 110)}q10 -5 22 0`} stroke={IN} strokeWidth={3} fill="none" opacity={0.5} />)}
        {[[180, 940, '#e8745c', 1], [1500, 930, '#e8745c', 1.15], [1740, 945, '#d95f86', 0.9], [420, 950, '#d95f86', 0.7]].map(([x, y, c, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.2) * 1.6})`} strokeLinecap="round" fill="none">{[IN, c as string].map((q, k) => <path key={k} d="M0 10V-150M0 -40Q-60 -60 -66 -140M0 -80Q54 -90 60 -190M-50 -90Q-96 -96 -100 -150M40 -130Q86 -130 92 -180" stroke={q} strokeWidth={k ? 24 : 36} />)}<path d="M-6 0V-146M-7 -44Q-60 -66 -72 -138M-4 -84Q46 -96 54 -186" stroke="#fff" strokeWidth={4} strokeDasharray="9 12" opacity={0.7} /></g>)}
        {[620, 1180, 1330].map((x, i) => <path key={x} d={`M${x - 10} 960C${x - 34 + 20 * wave(t, 2, i * 0.3)} 860 ${x + 34 + 26 * wave(t, 2, i * 0.3 + 0.1)} 780 ${x + 34 * wave(t, 2, i * 0.3 + 0.2)} 680C${x + 46 + 26 * wave(t, 2, i * 0.3 + 0.1)} 790 ${x + 6 + 20 * wave(t, 2, i * 0.3)} 870 ${x + 14} 960Z`} fill="#4f9a78" stroke={IN} strokeWidth={5} />)}
        {/* fail keluar */}
        {out > 0 && FI.map((f, i) => { const v = (out - f.p) / 0.88; if (v <= 0 || v >= 1) return null; const d = 330 + 1150 * (1 - (1 - v) ** 1.7) * f.q, x = CX + 260 + Math.cos(f.a * 0.24 - 0.75) * d * 0.95 - 300, y = by + Math.sin(f.a * 0.24 - 0.75) * d * 0.7 + 60 * v, s = f.s * Math.min(1, v * 8) * (1 - v ** 6); return <g key={i} transform={`translate(${x} ${y}) rotate(${v * 240 * (i % 2 ? 1 : -1) + i * 30}) scale(${s})`} strokeLinejoin="round">{f.k ? <><path d="M-44 -56H20L44 -32V56H-44Z" fill="#fffaf0" stroke={IN} strokeWidth={6} /><path d="M20 -56V-32H44" fill="#a9d6e0" stroke={IN} strokeWidth={5} /><path d="M-28 -24H8M-28 -4H28M-28 16H28M-28 36H10" stroke={IN} strokeWidth={5} opacity={0.6} /></> : <><path d="M-54 -40H-16L-2 -24H54V40H-54Z" fill="#ffcf3f" stroke={IN} strokeWidth={6} /><path d="M-54 -10H54" stroke={IN} strokeWidth={5} /><path d="M-40 6L-30 26M-20 6L-10 26M0 6L10 26M20 6L30 26" stroke={IN} strokeWidth={3} opacity={0.5} /></>}</g>; })}
        {/* ikan */}
        <g transform={`translate(${CX} ${by}) rotate(${wave(t, 2, 0.15) * 4})`} strokeLinejoin="round" strokeLinecap="round">
          <path d={`M${-RX + 24} -10L${-RX - 110} ${-70 + fin}Q${-RX - 76} ${fin * 0.5} ${-RX - 110} ${70 + fin}L${-RX + 24} 24Z`} fill="#e8745c" stroke={IN} strokeWidth={8} />{[-40, -14, 14, 40].map((y) => <path key={y} d={`M${-RX + 8} ${y * 0.3 + 4}L${-RX - 88} ${y + fin * 0.8}`} stroke={IN} strokeWidth={3.5} />)}
          <path d={`M-60 ${-RY + 14}Q-40 ${-RY - 80} 40 ${-RY - 66 + fin * 0.5}Q50 ${-RY - 20} 60 ${-RY + 16}Z`} fill="#e8745c" stroke={IN} strokeWidth={8} />
          {RIM.map((a, i) => { const x = Math.cos(a) * RX, y = Math.sin(a) * RY, L = 6 + 60 * p, nx = Math.cos(a) / RX, ny = Math.sin(a) / RY, m = Math.hypot(nx, ny), q = 13; return <path key={i} d={`M${x + (ny / m) * q} ${y - (nx / m) * q}L${x + (nx / m) * L} ${y + (ny / m) * L}L${x - (ny / m) * q} ${y + (nx / m) * q}Z`} fill="#fff2b0" stroke={IN} strokeWidth={5} />; })}
          <ellipse rx={RX} ry={RY} fill="url(#bd)" stroke={IN} strokeWidth={9} />
          <g clipPath="url(#bc)"><path d={`M${-RX} ${RY * 0.28}Q0 ${RY * 0.62} ${RX} ${RY * 0.2}V${RY}H${-RX}Z`} fill="#fffaf0" opacity={0.92} />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${-RX + i * RX * 0.08} ${RY * 0.5 + (i % 3) * 9}q${RX * 0.13} ${RY * 0.26} ${RX * 0.32} ${RY * 0.36}`} stroke={IN} strokeWidth={2.4} fill="none" opacity={0.42} />)}{Array.from({length: 12}, (_, i) => <path key={i} d={`M${-RX * 0.96 + i * RX * 0.05} ${-RY * 0.1 - i * RY * 0.06}q${RX * 0.05} ${-RY * 0.12} ${RX * 0.12} ${-RY * 0.18}`} stroke={IN} strokeWidth={2.6} fill="none" opacity={0.5} />)}
            {SPK.map((s, i) => { const L = 5 + 24 * p; return s.y < 0.24 || p > 0.2 ? <path key={i} d={`M${s.x * RX - 7} ${s.y * RY + 3}L${s.x * RX * (1 + 0.05 * p) + s.x * L} ${s.y * RY + s.y * L - 9 * (0.4 + p)}L${s.x * RX + 7} ${s.y * RY + 3}Z`} fill={s.y > 0.3 ? '#fff' : '#e09a2a'} stroke={IN} strokeWidth={2.8} /> : null; })}</g>
          {/* zip */}
          <path d={`M${-RX * 0.8} ${RY * 0.3}Q0 ${RY * 0.64} ${RX * 0.84} ${RY * 0.22}`} stroke={IN} strokeWidth={26} fill="none" /><path d={`M${-RX * 0.8} ${RY * 0.3}Q0 ${RY * 0.64} ${RX * 0.84} ${RY * 0.22}`} stroke="#dfe9ee" strokeWidth={16} fill="none" strokeDasharray="9 8" strokeLinecap="butt" />{(() => { const k = 0.12 + 0.62 * p, X = -RX * 0.8 + 1.64 * RX * k, Y = (1 - k) ** 2 * RY * 0.3 + 2 * k * (1 - k) * RY * 0.64 + k * k * RY * 0.22; return <g transform={`translate(${X} ${Y}) rotate(${wave(t, 4) * 8})`}><rect x={-20} y={-22} width={40} height={44} rx={9} fill="#e8745c" stroke={IN} strokeWidth={6} /><rect x={-9} y={16} width={18} height={54} rx={8} fill="#dfe9ee" stroke={IN} strokeWidth={6} /></g>; })()}
          {/* muka */}
          <g transform={`translate(${RX * 0.62} ${-RY * 0.3})`}><circle r={37 + 10 * p} fill="#fff" stroke={IN} strokeWidth={8} /><circle cx={8} cy={2} r={(17 - 6 * p)} fill={IN} /><circle cx={13} cy={-4} r={5} fill="#fff" /><path d={`M-34 ${-40 - 8 * p}L30 ${-50 + 20 * p}`} stroke={IN} strokeWidth={9} /></g><path d={`M${RX * 0.95} ${RY * 0.02}q34 -6 36 14q0 22 -36 18Z`} fill="#e8745c" stroke={IN} strokeWidth={7} />
          <g transform={`translate(${RX * 0.1} ${RY * 0.02}) scale(${1 + 0.9 * p}) rotate(${fin * 0.6})`}><path d="M0 0Q-70 -40 -104 -14Q-86 4 -108 26Q-84 34 -92 60Q-40 66 0 34Z" fill="#e8745c" stroke={IN} strokeWidth={6} /><path d="M-14 6L-86 -6M-14 16L-88 24M-14 24L-76 48" stroke={IN} strokeWidth={3.5} /></g>
        </g>
        {Array.from({length: 20}, (_, i) => { const v = (i * 0.0713 + t * (1 + (i % 2))) % 1; return <circle key={i} cx={(i * 157) % 1900 + wave(v, 2, i * 0.2) * 14} cy={960 - v * 940} r={6 + (i % 4) * 5} fill="#fff" fillOpacity={0.3} stroke={IN} strokeWidth={3} opacity={0.7 * Math.sin(Math.PI * v)} />; })}
        <rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={IN} strokeWidth={7} />
      </svg>
    </AbsoluteFill>
  );
};
