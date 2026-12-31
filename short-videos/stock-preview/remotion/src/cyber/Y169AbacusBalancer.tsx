import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Mainan kayu: sempoa yang mengagih beban sama rata; manik berpindah dari satu baris ke baris lain. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
// bilangan manik di kiri bagi setiap baris pada 4 fasa; jumlah setiap fasa sama (18)
const ST = [[9, 3, 2, 4], [6, 6, 2, 4], [6, 4, 4, 4], [2, 4, 4, 8]], N = 10, BW = 78, X0 = 420, X1 = 1500, RY = [330, 480, 630, 780];
const COL = ['#ef8a74', '#f3c667', '#86c5a0', '#7fb0d8'];

export const Y169AbacusBalancer: React.FC = () => {
  const t = useT();
  const ph = Math.floor(t * 4) % 4, f = t * 4 - Math.floor(t * 4), A = ST[ph], B = ST[(ph + 1) % 4];
  const bead = (r: number, k: number) => { const L = (n: number) => k < n, a = L(A[r]), b = L(B[r]), xl = X0 + 60 + k * BW, xr = X1 - 60 - (N - 1 - k) * BW; if (a === b) return {x: a ? xl : xr, v: 0}; const o = Math.abs(a ? k - B[r] : k - A[r]) * 0.06, dl = (a ? k - B[r] : A[r] + (Math.abs(B[r] - A[r]) - 1) - k) * 0.05; void o; const u = ss(0.12 + Math.max(0, dl), 0.5 + Math.max(0, dl), f); return {x: (a ? xl : xr) + ((b ? xl : xr) - (a ? xl : xr)) * u, v: Math.sin(Math.PI * u) * (b ? -1 : 1)}; };
  return (
    <AbsoluteFill style={{background: '#f2dfc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbeedb" /><stop offset="1" stopColor="#e3c49e" /></linearGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cf9a63" /><stop offset="1" stopColor="#9a6536" /></linearGradient>
          <linearGradient id="fv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f5a2c" /><stop offset=".3" stopColor="#e2b27a" /><stop offset=".7" stopColor="#c48d52" /><stop offset="1" stopColor="#7d4b22" /></linearGradient><linearGradient id="fh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ecc08a" /><stop offset=".4" stopColor="#cf9a5e" /><stop offset="1" stopColor="#8a5528" /></linearGradient>
          <linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f1e6" /><stop offset=".5" stopColor="#c9bda6" /><stop offset="1" stopColor="#857759" /></linearGradient>
          {COL.map((c, i) => <linearGradient key={i} id={`b${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset=".35" stopColor={c} stopOpacity="0" /><stop offset=".6" stopColor="#3a1c08" stopOpacity="0" /><stop offset="1" stopColor="#3a1c08" stopOpacity=".5" /></linearGradient>)}
          <radialGradient id="sh"><stop offset="0" stopColor="#4a2810" stopOpacity=".55" /><stop offset="1" stopColor="#4a2810" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={120 + i * 220} cy={120 + (i % 2) * 40} r={26} fill={COL[i % 4]} opacity={0.18} />)}
        <path d="M0 900H1920V1080H0Z" fill="url(#tb)" /><path d="M0 900H1920" stroke="#f0c896" strokeWidth={6} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${(i * 331) % 1700} ${930 + (i * 37) % 130}q140 ${i % 2 ? 10 : -10} 320 0`} stroke="#7d4b22" strokeWidth={3} fill="none" opacity={0.4} />)}
        <ellipse cx={980} cy={958} rx={760} ry={46} fill="url(#sh)" />
        <path d={`M${X0 - 40} 270H${X1 + 40}V900H${X0 - 40}Z`} fill="#b98a5c" opacity={0.16} transform="translate(26 20)" />
        {/* rod */}
        {RY.map((y, r) => <g key={r}><rect x={X0 - 20} y={y + 30} width={X1 - X0 + 40} height={14} rx={7} fill="#4a2810" opacity={0.18} /><rect x={X0 - 20} y={y - 8} width={X1 - X0 + 40} height={16} rx={8} fill="url(#rd)" /></g>)}
        {RY.map((y, r) => Array.from({length: N}, (_, k) => { const {x, v} = bead(r, k); return <g key={`${r}${k}`} transform={`translate(${x} ${y}) skewX(${v * -7})`}><ellipse cx={8} cy={62} rx={35} ry={9} fill="#4a2810" opacity={0.2} /><path d="M-30 -52C-38 -52 -38 -30 -38 0C-38 30 -38 52 -30 52H30C38 52 38 30 38 0C38 -30 38 -52 30 -52Z" fill={COL[(k + r) % 4]} /><path d="M-30 -52C-38 -52 -38 -30 -38 0C-38 30 -38 52 -30 52H30C38 52 38 30 38 0C38 -30 38 -52 30 -52Z" fill={`url(#b${(k + r) % 4})`} /><path d="M-14 -50C-20 -20 -20 20 -14 50M14 -50C20 -20 20 20 14 50" stroke="#3a1c08" strokeWidth={2.4} fill="none" opacity={0.22} /><path d="M-22 -38H16" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.7} /></g>; }))}
        {/* bingkai */}
        <rect x={X0 - 90} y={216} width={X1 - X0 + 180} height={54} rx={20} fill="url(#fh)" /><rect x={X0 - 90} y={868} width={X1 - X0 + 180} height={62} rx={20} fill="url(#fh)" /><rect x={X0 - 74} y={200} width={60} height={740} rx={24} fill="url(#fv)" /><rect x={X1 + 14} y={200} width={60} height={740} rx={24} fill="url(#fv)" />{[X0 - 44, X1 + 44].map((x) => <g key={x}><circle cx={x} cy={184} r={34} fill="#ef8a74" /><circle cx={x - 10} cy={173} r={10} fill="#fff" opacity={0.6} /></g>)}
        {/* penunjuk beban di sisi: bar tiga pelayan mainan */}
        {RY.map((y, r) => { const l = A[r] + (B[r] - A[r]) * ss(0.12, 0.75, f), ok = Math.abs(l - 4.5) < 1.8; return <g key={r} transform={`translate(1690 ${y})`}><rect x={-78} y={-56} width={172} height={112} rx={18} fill="#4a2810" opacity={0.2} transform="translate(8 12)" /><rect x={-78} y={-56} width={172} height={112} rx={18} fill="#fff6e6" /><rect x={-78} y={-56} width={172} height={14} rx={7} fill="#fff" />{Array.from({length: 5}, (_, i) => <rect key={i} x={-58 + i * 28} y={26 - 58} width={18} height={58} rx={5} fill={i < l / 2 ? (ok ? '#86c5a0' : l > 5 ? '#ef8a74' : '#f3c667') : '#eadbc2'} />)}<circle cx={78 - 6} cy={38} r={8} fill={ok ? '#86c5a0' : '#ef8a74'} opacity={0.5 + 0.5 * wave(t, 6, r * 0.2)} /></g>; })}
        <path d="M1530 330H1612M1530 480H1612M1530 630H1612M1530 780H1612" stroke="#a87443" strokeWidth={9} strokeDasharray="2 18" strokeLinecap="round" strokeDashoffset={-t * 200} />
      </svg>
    </AbsoluteFill>
  );
};
