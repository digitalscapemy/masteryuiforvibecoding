import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(44), CX = 660, CY = 540;
type T = {d: string; L: number; p: number; k: number; c: number; e: [number, number]; o: number};
const TR: T[] = [];
[[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { for (let i = -5; i <= 5; i++) {
  const off = i * 34, s = Math.sign(i) || 1, x0 = CX + dx * 226 + (dx ? 0 : off), y0 = CY + dy * 226 + (dy ? 0 : off);
  const a = 26 + (5 - Math.abs(i)) * 30, b = Math.abs(i) * 30 + r() * 26, c = (dx > 0 ? 340 + r() * 620 : dx < 0 ? 60 + r() * 220 : 40 + r() * 110);
  const p1 = [x0 + dx * a, y0 + dy * a], p2 = [p1[0] + (dx ? dx * b : s * b), p1[1] + (dy ? dy * b : s * b)], p3 = [p2[0] + dx * c, p2[1] + dy * c];
  TR.push({d: `M${x0} ${y0}L${p1.join(' ')}L${p2.join(' ')}L${p3.join(' ')}`, L: a + b * 1.414 + c, p: r(), k: 1 + Math.floor(r() * 2), c: Math.floor(r() * 3), e: p3 as [number, number], o: r()});
} });
const PARTS = Array.from({length: 40}, () => ({x: 1080 + r() * 820, y: r() * H, a: r() > 0.5 ? 90 : 0, k: Math.floor(r() * 3), q: r()})).filter((p) => TR.every((t) => Math.hypot(t.e[0] - p.x, t.e[1] - p.y) > 60)).slice(0, 18);
const VIA = Array.from({length: 120}, () => [r() * W, r() * H, 3 + r() * 4]);

/** Mangga sebagai cip di tengah papan litar: denyut data mengalir masuk melalui jejak tembaga. */
export const Y023CircuitLock: React.FC = () => {
  const t = useT(), b = 0.6 + 0.4 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#06382c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.34" cy="0.5" r="0.85"><stop offset="0" stopColor="#12705a" /><stop offset="0.5" stopColor="#0a4d3d" /><stop offset="1" stopColor="#032219" /></radialGradient>
          <linearGradient id="cp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a4146" /><stop offset="0.5" stopColor="#1b2023" /><stop offset="1" stopColor="#0a0d0f" /></linearGradient>
          <linearGradient id="au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffedb5" /><stop offset="0.5" stopColor="#dea33f" /><stop offset="1" stopColor="#8d5a17" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#7dffd0" stopOpacity="0.85" /><stop offset="1" stopColor="#3affb5" stopOpacity="0" /></radialGradient>
          <radialGradient id="dt"><stop offset="0" stopColor="#fff" /><stop offset="0.35" stopColor="#ffe08a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb63a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 90 - 40} 0V${300 + ((i * 137) % 600)}l40 40V${H}`} stroke="#1c8a6d" strokeWidth={5} fill="none" opacity={0.18} />)}
        {VIA.map(([x, y, q], i) => <g key={i}><circle cx={x} cy={y} r={q + 3} fill="#c98f35" opacity={0.55} /><circle cx={x} cy={y} r={q * 0.6} fill="#052a20" /></g>)}
        {TR.map((a, i) => <g key={i} fill="none" strokeLinejoin="round"><path d={a.d} stroke="#03241b" strokeWidth={15} opacity={0.7} transform="translate(3 5)" /><path d={a.d} stroke="#c78a34" strokeWidth={10} /><path d={a.d} stroke="#ffdf9a" strokeWidth={2.5} opacity={0.6} transform="translate(-2 -2)" /></g>)}
        {TR.map((a, i) => <path key={i} d={a.d} fill="none" stroke="#a8ffdf" strokeWidth={6} strokeLinecap="round" strokeDasharray={`60 ${a.L + 60}`} strokeDashoffset={-a.L - 60 + ((t * a.k + a.p) % 1) * (a.L + 120)} />)}
        {TR.map((a, i) => { const g = Math.max(0, Math.cos(TAU * (t * a.k + a.p))) ** 6; return <g key={i}><circle cx={a.e[0]} cy={a.e[1]} r={16} fill="url(#au)" /><circle cx={a.e[0]} cy={a.e[1]} r={7} fill="#052a20" /><circle cx={a.e[0]} cy={a.e[1]} r={46} fill="url(#dt)" opacity={g} /></g>; })}
        {PARTS.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}><rect x={-34} y={-14} width={76} height={36} rx={4} fill="#021a13" opacity={0.55} />{p.k < 2 ? <><rect x={-38} y={-18} width={76} height={36} rx={3} fill="url(#au)" /><rect x={-22} y={-19} width={44} height={38} fill={p.k ? '#6b4a34' : '#16191b'} /><path d="M-20 -14H20" stroke="#fff" strokeWidth={3} opacity={0.35} /></> : <><circle r={34} fill="#0f1416" /><circle r={30} fill="#aab7bd" /><path d="M-30 0A30 30 0 0 0 0 30L-18 24Z" fill="#26333a" /><path d="M-12 0H12M0 -12V12" stroke="#7d8b91" strokeWidth={4} /></>}</g>)}
        {/* cip */}
        <circle cx={CX} cy={CY} r={520} fill="url(#gl)" opacity={0.16 + 0.14 * b} />
        {[0, 1, 2, 3].map((s) => <g key={s} transform={`rotate(${s * 90} ${CX} ${CY})`}>{Array.from({length: 11}, (_, i) => <rect key={i} x={CX - 170 + i * 34 - 9} y={CY - 236} width={18} height={44} rx={3} fill="url(#au)" />)}</g>)}
        <rect x={CX - 190} y={CY - 186} width={400} height={400} rx={26} fill="#011510" opacity={0.6} /><rect x={CX - 204} y={CY - 204} width={408} height={408} rx={24} fill="url(#cp)" /><rect x={CX - 198} y={CY - 198} width={396} height={396} rx={20} fill="none" stroke="#7d8b92" strokeWidth={2.5} opacity={0.7} /><circle cx={CX - 168} cy={CY + 168} r={10} fill="#0a0d0f" stroke="#59666c" strokeWidth={2} />
        <circle cx={CX} cy={CY} r={230} fill="url(#gl)" opacity={0.35 * b} />
        <g transform={`translate(${CX} ${CY + 6})`}><path d="M-62 -10V-62A62 62 0 0 1 62 -62V-10" fill="none" stroke="#5d3a0d" strokeWidth={34} /><path d="M-62 -10V-62A62 62 0 0 1 62 -62V-10" fill="none" stroke="url(#au)" strokeWidth={26} /><path d="M-66 -20V-62A66 66 0 0 1 20 -124" fill="none" stroke="#fff6d8" strokeWidth={5} opacity={0.8} strokeLinecap="round" />
          <rect x={-104} y={-16} width={208} height={150} rx={22} fill="url(#au)" /><rect x={-104} y={-16} width={208} height={150} rx={22} fill="none" stroke="#fff3cd" strokeWidth={4} opacity={0.7} />{[14, 40, 78, 104].map((y) => <path key={y} d={`M-104 ${y}h40l12 ${y < 60 ? 12 : -12}M104 ${y}h-40l-12 ${y < 60 ? 12 : -12}`} stroke="#7a4d12" strokeWidth={5} fill="none" />)}
          <circle cy={48} r={86} fill="url(#gl)" opacity={b} /><circle cy={44} r={21} fill="#08231b" /><path d="M-9 48L-15 92H15L9 48Z" fill="#08231b" /><circle cy={44} r={11} fill="#b8ffe6" opacity={0.5 + 0.5 * b} /></g>
      </svg>
    </AbsoluteFill>
  );
};
