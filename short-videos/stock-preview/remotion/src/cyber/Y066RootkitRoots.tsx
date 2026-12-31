import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(166), CX = 960, GY = 400, KX = 960, KY = 790;
const ROOT: {d: string; L: number; w: number; p: number}[] = [];
const mk = (pts: number[][], w: number) => { let d = `M${pts[0].join(' ')}`, L = 0; for (let i = 1; i < pts.length; i++) { const p0 = pts[Math.max(0, i - 2)], a = pts[i - 1], b = pts[i], n = pts[Math.min(pts.length - 1, i + 1)]; d += `C${(a[0] + (b[0] - p0[0]) / 5).toFixed(0)} ${(a[1] + (b[1] - p0[1]) / 5).toFixed(0)} ${(b[0] - (n[0] - a[0]) / 5).toFixed(0)} ${(b[1] - (n[1] - a[1]) / 5).toFixed(0)} ${b[0].toFixed(0)} ${b[1].toFixed(0)}`; L += Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.05; } ROOT.push({d, L, w, p: r()}); };
[-330, -250, -150, -60, 50, 140, 240, 330].forEach((x, i) => { const s = Math.sign(x), out = Math.abs(x) > 200; mk([[CX + x * 0.08, GY + 10], [CX + x * 0.5, GY + 110], [CX + x * (out ? 1.15 : 0.95), GY + 220], [KX + s * (out ? 250 : Math.abs(x) * 0.8), out ? KY - 60 + (i % 3) * 60 : KY - 150], out ? [KX + s * 158, KY - 20 + (i % 3) * 60] : [KX + x * 0.6, KY - 128]], out ? 24 : 20); mk([[CX + x * 0.5, GY + 110], [CX + x * 1.5 + s * 60, GY + 190], [CX + x * 2 + s * 130, GY + 250 + r() * 120], [CX + x * 2.3 + s * 160, GY + 390 + r() * 160]], 12); });
[[-1, 1], [1, 1]].forEach(([s]) => mk([[KX + s * 250, KY + 60], [KX + s * 230, KY + 170], [KX + s * 120, KY + 190], [KX + s * 60, KY + 128]], 18));
const STONE = Array.from({length: 46}, () => ({x: r() * W, y: GY + 60 + r() * 600, q: 12 + r() * 40, c: r()})).filter((s) => Math.abs(s.x - KX) > 300 || s.y < GY + 40);
/** Keratan tanah: tumbuhan comel di atas, akar merah rootkit di bawah mencengkam cip dan menyedot data ke atas. */
export const Y066RootkitRoots: React.FC = () => {
  const t = useT(), g = 0.5 + 0.5 * wave(t, 2), gr = 1 + 0.012 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#4b2d20'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe9f5" /><stop offset="1" stopColor="#fdf3cf" /></linearGradient><linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a30" /><stop offset="0.45" stopColor="#4d2c1f" /><stop offset="1" stopColor="#22120f" /></linearGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff3a4a" stopOpacity="0.65" /><stop offset="1" stopColor="#ff3a4a" stopOpacity="0" /></radialGradient><linearGradient id="cp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a5560" /><stop offset="1" stopColor="#11161b" /></linearGradient></defs>
        <rect width={W} height={GY + 20} fill="url(#sk)" />{[[300, 130, 1], [1560, 90, 1.2], [1250, 210, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${s})`} d="M-130 26C-140 -6 -96 -14 -76 -2C-64 -44 0 -48 16 -14C50 -36 92 -16 92 8C130 0 156 14 148 26Z" fill="#fff" opacity={0.85} />)}
        <path d="M0 360C300 300 520 350 760 320C1100 290 1500 350 1920 300V430H0Z" fill="#a9d48a" opacity={0.7} />
        <rect y={GY} width={W} height={H - GY} fill="url(#so)" />
        {[500, 620, 760, 910].map((y, i) => <path key={y} d={`M0 ${y}C400 ${y - 30 + i * 12} 800 ${y + 36} 1200 ${y}S1700 ${y - 26} 1920 ${y + 12}`} stroke="#1c0e0a" strokeWidth={26} opacity={0.16} fill="none" />)}
        {STONE.map((s, i) => <g key={i}><path d={`M${s.x - s.q} ${s.y}Q${s.x - s.q * 0.8} ${s.y - s.q * 0.8} ${s.x} ${s.y - s.q * 0.7}Q${s.x + s.q} ${s.y - s.q * 0.6} ${s.x + s.q} ${s.y + s.q * 0.1}Q${s.x + s.q * 0.5} ${s.y + s.q * 0.7} ${s.x - s.q * 0.3} ${s.y + s.q * 0.6}Z`} fill={s.c > 0.5 ? '#8a6a55' : '#6b4d3d'} /><path d={`M${s.x - s.q * 0.7} ${s.y - s.q * 0.25}Q${s.x - s.q * 0.3} ${s.y - s.q * 0.62} ${s.x + s.q * 0.2} ${s.y - s.q * 0.56}`} stroke="#c9a88e" strokeWidth={3.5} fill="none" opacity={0.6} strokeLinecap="round" /></g>)}
        <circle cx={KX} cy={KY} r={430} fill="url(#rg)" opacity={0.5 + 0.3 * g} />
        {/* cip */}
        {[0, 1, 2, 3].map((s) => <g key={s} transform={`rotate(${s * 90} ${KX} ${KY})`}>{Array.from({length: 7}, (_, i) => <rect key={i} x={KX - 108 + i * 34 - 8} y={KY - 166} width={18} height={44} rx={4} fill="#e6b45a" />)}</g>)}<rect x={KX - 138} y={KY - 134} width={284} height={284} rx={24} fill="#0c0605" opacity={0.5} /><rect x={KX - 142} y={KY - 142} width={284} height={284} rx={24} fill="url(#cp)" stroke="#7d8b96" strokeWidth={4} /><rect x={KX - 84} y={KY - 84} width={168} height={168} rx={16} fill="#1c242b" stroke="#ff5a5a" strokeWidth={5} opacity={0.95} /><path d={`M${KX - 50} ${KY + 20 * wave(t, 6)}h26l14 -40l22 76l16 -36h26`} stroke="#ff5a5a" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {/* akar */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${KX} ${KY}) scale(${gr}) translate(${-KX} ${-KY})`}>
          {ROOT.map((q, i) => <path key={i} d={q.d} stroke="#1c0a08" strokeWidth={q.w + 10} opacity={0.6} />)}{ROOT.map((q, i) => <path key={i} d={q.d} stroke="#8f1f2a" strokeWidth={q.w} />)}{ROOT.map((q, i) => <path key={i} d={q.d} stroke="#e8505a" strokeWidth={q.w * 0.36} opacity={0.85} transform="translate(-3 -3)" />)}
          {ROOT.map((q, i) => [0, 0.5].map((o) => <path key={`${i}${o}`} d={q.d} stroke="#ffe0a0" strokeWidth={q.w * 0.5} strokeDasharray={`26 ${q.L + 200}`} strokeDashoffset={-(1 - ((t * 2 + q.p + o) % 1)) * (q.L + 60) + 30} />))}
        </g>
        {/* rumput dan tumbuhan */}
        <path d={`M0 ${GY - 4}C300 ${GY - 10} 700 ${GY + 16} 960 ${GY}C1300 ${GY - 10} 1600 ${GY + 16} 1920 ${GY - 2}V${GY + 30}C1500 ${GY + 60} 400 ${GY + 60} 0 ${GY + 50}Z`} fill="#6fb04a" />{Array.from({length: 90}, (_, i) => { const x = i * 21.6 + 6, h = 26 + ((i * 37) % 34), s = wave(t, 2, i * 0.031) * 8; return <path key={i} d={`M${x - 6} ${GY + 14}Q${x} ${GY - h * 0.5} ${x + s} ${GY - h}Q${x + 6} ${GY - h * 0.5} ${x + 7} ${GY + 14}Z`} fill={i % 3 ? '#7fc255' : '#5a9a3c'} />; })}
        <g transform={`rotate(${wave(t, 1) * 2.4} ${CX} ${GY})`}><path d={`M${CX - 14} ${GY + 20}C${CX - 12} 330 ${CX - 8} 260 ${CX} 196C${CX + 10} 260 ${CX + 12} 330 ${CX + 16} ${GY + 20}Z`} fill="#4f8f38" />
          {[[330, -1, 1], [300, 1, 1], [256, -1, 0.8], [232, 1, 0.76]].map(([y, s, k], i) => <g key={i} transform={`translate(${CX} ${y}) scale(${s * k} ${k}) rotate(${-16 + wave(t, 2, i * 0.13) * 5})`}><path d="M0 0C40 -70 130 -78 176 -30C130 20 50 26 0 0Z" fill="#7fc255" /><path d="M0 0C50 26 130 20 176 -30C110 -20 50 -10 0 0Z" fill="#5a9a3c" /></g>)}
          <g transform={`translate(${CX} 176) rotate(${wave(t, 2) * 4})`}>{Array.from({length: 10}, (_, i) => <ellipse key={i} cy={-52} rx={21} ry={38} fill={i % 2 ? '#fff' : '#ffe9f0'} stroke="#f3b9cc" strokeWidth={2.5} transform={`rotate(${i * 36})`} />)}<circle r={34} fill="#ffc83d" /><circle cx={-8} cy={-8} r={12} fill="#ffe48a" /></g></g>
        {[[340, 0.8], [1500, 0.9], [1690, 0.7]].map(([x, s], i) => <g key={x} transform={`translate(${x} ${GY + 6}) scale(${s}) rotate(${wave(t, 2, i * 0.3) * 4})`}><path d="M0 0Q-4 -50 0 -96" stroke="#4f8f38" strokeWidth={8} fill="none" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-19} rx={12} ry={18} fill="#8fb4ff" transform={`translate(0 -106) rotate(${a})`} />)}<circle cy={-106} r={10} fill="#fff3b0" /></g>)}
        {[0, 1].map((k) => { const x = CX + (k ? 210 : -190) + 120 * Math.cos(TAU * (t + k * 0.4)), y = 180 + 50 * Math.sin(TAU * (t * 2 + k * 0.3)), f = Math.abs(wave(t, 14, k * 0.2)); return <g key={k} transform={`translate(${x} ${y})`}>{[-1, 1].map((s) => <g key={s} transform={`scale(${s * (0.25 + 0.75 * f)} 1)`}><path d="M2 0C20 -40 58 -36 50 -8C46 6 20 8 2 0Z" fill={k ? '#ffb347' : '#ff8aa6'} /><path d="M2 2C22 4 40 14 30 30C20 38 6 20 2 2Z" fill={k ? '#ffd48a' : '#ffc0d0'} /></g>)}<rect x={-3} y={-14} width={6} height={32} rx={3} fill="#3a2418" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
