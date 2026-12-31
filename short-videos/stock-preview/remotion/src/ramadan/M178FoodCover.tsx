import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Tudung saji berputar 1/6 pusingan dan terangkat sedikit, menampakkan ketupat serta wap di bawahnya. */
const CX = 1270, CY = 720, R = 470, HT = 385, E = 0.42, A = 36, B = 9;
const sm = (v: number) => v * v * (3 - 2 * v);
const PAL = ['#d9372f', '#f6c445', '#2f8f4e', '#fff1cc', '#1f5f3a', '#ee7a34'];
const col = (i: number, j: number) => { const k = (((i + j) % 6) + 6) % 6, l = (((i - j) % 6) + 6) % 6; return j === 0 ? PAL[2] : k === 0 ? PAL[0] : k === 1 ? PAL[1] : l === 3 ? PAL[4] : l === 0 ? PAL[2] : l === 1 ? PAL[5] : PAL[3]; };

export const M178FoodCover: React.FC = () => {
  const t = useT(), lift = sm(0.5 - 0.5 * Math.cos(TAU * t)) * 262, tilt = 0, rot = (t * TAU) / 6;
  const P = (h: number, a: number) => { const r = R * (1 - h) * (1 + 0.05 * Math.sin(h * Math.PI)); return [CX + Math.cos(a) * r, CY - lift - h * HT + Math.sin(a) * r * E + tilt]; };
  const f = (h: number, a: number) => P(h, a).map((v) => v.toFixed(1)).join(' ');
  const tri: {k: string; d: string; c: string; z: number; s: number}[] = [];
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) {
    const a0 = ((i + j * 0.5) / A) * TAU + rot, a1 = a0 + TAU / A, h0 = j / B * 0.96, h1 = (j + 1) / B * 0.96, mid = (a0 + a1) / 2;
    const s = 0.5 + 0.5 * Math.cos(mid - 3.9);
    tri.push({k: `u${i}_${j}`, d: `M${f(h0, a0)}L${f(h0, a1)}L${f(h1, mid)}Z`, c: col(i, j), z: Math.sin(mid), s}); tri.push({k: `d${i}_${j}`, d: `M${f(h1, mid)}L${f(h0, a1)}L${f(h1, mid + TAU / A)}Z`, c: col(i + 3, j + 1), z: Math.sin(mid + TAU / A / 2), s});
  }
  tri.sort((a, b) => a.z - b.z);
  const rim = CY - lift;
  return (
    <AbsoluteFill style={{background: '#1f7a86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9fdcd6" /><stop offset="1" stopColor="#3f9ca4" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c97a45" /><stop offset="1" stopColor="#7e4220" /></linearGradient>
          <radialGradient id="sh"><stop offset="0.3" stopColor="#2a0f04" stopOpacity="0.65" /><stop offset="1" stopColor="#2a0f04" stopOpacity="0" /></radialGradient>
          <linearGradient id="kt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8ec8c" /><stop offset="1" stopColor="#5f9a35" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* dinding papan + tingkap bulat */}
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160} 0V560`} stroke="#2c7f88" strokeWidth={5} opacity={0.35} />)}
        <path d={`M0 540H${W}V1080H0Z`} fill="url(#tb)" /><path d={`M0 540H${W}`} stroke="#ffd09a" strokeWidth={9} />{[620, 730, 870, 1030].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#4d2410" strokeWidth={4} opacity={0.4} />)}{[640, 780, 920].map((y, i) => <path key={y} d={`M${60 + i * 260} ${y}q160 -14 330 0`} stroke="#ffc890" strokeWidth={5} opacity={0.25} fill="none" />)}
        <ellipse cx={CX} cy={CY + 26} rx={620 - lift * 0.5} ry={230 - lift * 0.2} fill="url(#sh)" />
        {/* pinggan + ketupat */}
        <ellipse cx={CX} cy={CY + 26} rx={330} ry={132} fill="#c7d5d8" /><ellipse cx={CX} cy={CY + 14} rx={330} ry={130} fill="#fbf7ec" /><ellipse cx={CX} cy={CY + 14} rx={292} ry={112} fill="none" stroke="#2a63a8" strokeWidth={8} strokeDasharray="22 12" /><ellipse cx={CX} cy={CY + 16} rx={250} ry={94} fill="#e6ebe4" />
        {[[-150, -14, -14], [0, -48, 6], [150, -12, 16], [-78, 30, 4], [84, 34, -8]].map(([x, y, r], i) => <g key={i} transform={`translate(${CX + x} ${CY + y - 40}) rotate(${r})`}><path d="M-84 0L0 -62L84 0L0 62Z" fill="#2f5a1c" transform="translate(0 9)" /><path d="M-84 0L0 -62L84 0L0 62Z" fill="url(#kt)" />{[-2, -1, 0, 1, 2].map((k) => <g key={k}><path d={`M${-42 + k * 17} ${-31 - k * 12.4 + 0}L${42 + k * 17} ${31 - k * 12.4}`} stroke="#3f7526" strokeWidth={3.5} /><path d={`M${-42 + k * 17} ${31 + k * 12.4}L${42 + k * 17} ${-31 + k * 12.4}`} stroke="#3f7526" strokeWidth={3.5} /></g>)}<path d="M84 0q26 -14 44 4M-84 0q-24 10 -40 -6" stroke="#8fc04e" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
        {Array.from({length: 12}, (_, i) => { const p = (t * 2 + i / 12) % 1; return <ellipse key={i} cx={CX - 220 + ((i * 97) % 440) + Math.sin(p * 6 + i) * 22} cy={CY - 30 - p * (90 + lift)} rx={26 + p * 40} ry={18 + p * 30} fill="#fff" opacity={0.3 * Math.sin(Math.PI * p) * Math.min(1, lift / 70)} />; })}
        {/* dalam tudung (nampak bila terangkat) */}
        <ellipse cx={CX} cy={rim} rx={R} ry={R * E} fill="#5a3414" /><ellipse cx={CX} cy={rim + 6} rx={R - 26} ry={(R - 26) * E} fill="#7d4c20" opacity={0} />
        {tri.map((q) => <g key={q.k}><path d={q.d} fill={q.c} stroke="#5a2a10" strokeOpacity={0.35} strokeWidth={1.6} strokeLinejoin="round" /><path d={q.d} fill="#1c0a02" opacity={0.42 * (1 - q.s)} /></g>)}
        {/* bibir */}
        {Array.from({length: 72}, (_, i) => { const a = (i / 72) * TAU + rot, s = Math.sin(a); if (s < -0.05) return null; const [x, y] = P(0, a); return <ellipse key={i} cx={x} cy={y + 4} rx={13 + 12 * s} ry={11} transform={`rotate(${-Math.cos(a) * 18} ${x} ${y})`} fill={i % 2 ? '#d9372f' : '#f6c445'} stroke="#5a2a10" strokeWidth={2} />; })}
        <g transform={`translate(${CX} ${CY - lift - HT * 0.97})`}><ellipse cy={6} rx={34} ry={15} fill="#1f5f3a" /><path d="M-16 4C-20 -20 -12 -34 0 -38C12 -34 20 -20 16 4Z" fill="#d9372f" /><circle cy={-44} r={15} fill="#f6c445" /><circle cx={-5} cy={-49} r={4} fill="#fff" opacity={0.8} /></g>
        <path d={`M0 0H${W}`} stroke="none" opacity={wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
