import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Makro papan litar: jejak kuprum bertukar merah merebak dari cip pusat, kemudian gelombang hijau memulihkannya. */
const CX = 1210, CY = 540, HS = 190;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
type Tr = {d: string; len: number; end: [number, number]; side: number};
const TR: Tr[] = (() => {
  const r = mulberry32(88), o: Tr[] = [];
  for (let s = 0; s < 4; s++) for (let i = 0; i < 15; i++) {
    const off = (i - 7) * 23, fan = (i - 7) * (17 + r() * 5), a = 60 + Math.abs(i - 7) * 13 + r() * 8, tail = 70 + r() * (s === 2 ? 760 : 400);
    const pt = (u: number, v: number): [number, number] => (s === 0 ? [CX + v, CY - u] : s === 1 ? [CX + u, CY + v] : s === 2 ? [CX - u, CY + v] : [CX + v, CY + u]);
    const u0 = HS + 22, u1 = u0 + a, u2 = u1 + Math.abs(fan), u3 = u2 + tail, p = [pt(u0, off), pt(u1, off), pt(u2, off + fan), pt(u3, off + fan)];
    o.push({d: 'M' + p.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L'), len: a + Math.abs(fan) * 1.414 + tail, end: p[3], side: s});
  }
  return o;
})();
const PARTS = (() => { const r = mulberry32(12); return Array.from({length: 26}, () => ({x: r() * W, y: r() * H, v: r() > 0.5, k: r()})).filter((p) => Math.hypot(p.x - CX, p.y - CY) > 560 || (Math.abs(p.x - CX) > 380 && Math.abs(p.y - CY) > 330)); })();
const VIAS = (() => { const r = mulberry32(5); return Array.from({length: 120}, () => [r() * W, r() * H]).filter(([x, y]) => Math.abs(x - CX) > 260 || Math.abs(y - CY) > 260); })();

export const Y326CircuitInfection: React.FC = () => {
  const t = useT(), g = ss(0.04, 0.5, t), heal = ss(0.6, 0.93, t), core = ss(0.0, 0.07, t) * (1 - ss(0.56, 0.64, t)), beat = 0.7 + 0.3 * wave(t, 8);
  return (
    <AbsoluteFill style={{background: '#0b3a2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.63" cy="0.45" r="0.8"><stop offset="0" stopColor="#1b6a4e" /><stop offset="0.6" stopColor="#0f4735" /><stop offset="1" stopColor="#072a20" /></radialGradient>
          <linearGradient id="au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe7a3" /><stop offset="0.5" stopColor="#d8a441" /><stop offset="1" stopColor="#8a5f1c" /></linearGradient>
          <linearGradient id="ch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4c5563" /><stop offset="0.5" stopColor="#262c36" /><stop offset="1" stopColor="#12161c" /></linearGradient>
          <linearGradient id="hs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2f5f8" /><stop offset="0.5" stopColor="#a5afba" /><stop offset="1" stopColor="#e3e8ee" /></linearGradient>
          <radialGradient id="rg"><stop offset="0" stopColor="#ff2a40" stopOpacity="0.85" /><stop offset="0.4" stopColor="#ff2a40" stopOpacity="0.3" /><stop offset="1" stopColor="#ff2a40" stopOpacity="0" /></radialGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.2" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {VIAS.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={6} fill="#c08a35" opacity={0.75} /><circle cx={x} cy={y} r={2.6} fill="#04150f" /></g>)}
        <g fill="none" strokeLinejoin="round">
          {TR.map((q, i) => <path key={i} d={q.d} stroke="#052219" strokeWidth={13} opacity={0.6} transform="translate(3 5)" />)}
          {TR.map((q, i) => <path key={i} d={q.d} stroke="#3c9a70" strokeWidth={11} />)}{TR.map((q, i) => <path key={i} d={q.d} stroke="#63c594" strokeWidth={3} transform="translate(-2 -2)" opacity={0.7} />)}
          {TR.map((q, i) => { const L = 900 * g, front = Math.min(q.len, L), back = Math.min(q.len, 900 * heal), l = Math.max(0, front - back); return l > 0.5 ? <g key={i}><path d={q.d} stroke="#ff2a40" strokeWidth={26} opacity={0.2} strokeDasharray={`${l} 3000`} strokeDashoffset={-back} /><path d={q.d} stroke="#ff2a40" strokeWidth={12} strokeDasharray={`${l} 3000`} strokeDashoffset={-back} /><path d={q.d} stroke="#ffc2c8" strokeWidth={4} strokeDasharray={`${l} 3000`} strokeDashoffset={-back} opacity={0.65 + 0.35 * wave(t, 9, i * 0.13)} /></g> : null; })}
          {heal > 0.005 && heal < 0.995 && TR.map((q, i) => { const b = 900 * heal; return b < q.len ? <path key={i} d={q.d} stroke="#a8ffd6" strokeWidth={14} strokeLinecap="round" strokeDasharray="34 3000" strokeDashoffset={-b + 17} /> : null; })}
        </g>
        {TR.map((q, i) => { const on = 900 * g > q.len && 900 * heal < q.len; return <g key={i} transform={`translate(${q.end[0]} ${q.end[1]})`}>{on && <circle r={42} fill="url(#rg)" opacity={beat} />}<circle r={13} fill={on ? '#ff2a40' : 'url(#au)'} /><circle r={5.5} fill="#04150f" /></g>; })}
        {PARTS.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.v ? 90 : 0})`}><rect x={-34} y={-14} width={76} height={38} rx={4} fill="#03130d" opacity={0.45} />{p.k > 0.6 ? <><rect x={-38} y={-18} width={76} height={36} rx={4} fill="url(#hs)" /><rect x={-22} y={-18} width={44} height={36} fill="#2b323c" /></> : p.k > 0.25 ? <><rect x={-38} y={-18} width={76} height={36} rx={4} fill="url(#hs)" /><rect x={-22} y={-19} width={44} height={38} fill="#b98a54" /></> : <><circle r={34} fill="#1a1f27" /><circle r={30} fill="url(#hs)" /><path d="M-30 0A30 30 0 0 1 -10 -28L-10 28A30 30 0 0 1 -30 0Z" fill="#2b323c" /></>}</g>)}
        {/* cip */}
        <circle cx={CX} cy={CY} r={520} fill="url(#rg)" opacity={core * beat * 0.8} />
        <rect x={CX - HS + 14} y={CY - HS + 22} width={HS * 2 + 10} height={HS * 2 + 10} rx={14} fill="#03130d" opacity={0.6} />
        {Array.from({length: 15}, (_, i) => { const o = (i - 7) * 23; return <g key={i} fill="url(#hs)"><rect x={CX + o - 6} y={CY - HS - 26} width={12} height={34} /><rect x={CX + o - 6} y={CY + HS - 8} width={12} height={34} /><rect x={CX - HS - 26} y={CY + o - 6} width={34} height={12} /><rect x={CX + HS - 8} y={CY + o - 6} width={34} height={12} /></g>; })}
        <rect x={CX - HS} y={CY - HS} width={HS * 2} height={HS * 2} rx={12} fill="url(#ch)" /><rect x={CX - HS + 3} y={CY - HS + 3} width={HS * 2 - 6} height={HS * 2 - 6} rx={10} fill="none" stroke="#8a97a8" strokeWidth={3} opacity={0.6} /><circle cx={CX - HS + 34} cy={CY - HS + 34} r={11} fill="#0b0e12" />
        <rect x={CX - 118} y={CY - 118} width={236} height={236} rx={16} fill="#0c1015" stroke={core > 0.5 ? '#ff2a40' : '#4fe0a0'} strokeWidth={5} />
        <g transform={`translate(${CX} ${CY})`} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={12}>
          <g opacity={1 - core} stroke="#4fe0a0"><path d="M0 -76L62 -50V0C62 44 34 68 0 82C-34 68 -62 44 -62 0V-50Z" /><path d="M-28 2L-6 26L32 -20" /></g>
          <g opacity={core} stroke="#ff2a40" transform={`rotate(${7 * wave(t, 6)}) scale(${0.96 + 0.05 * wave(t, 8)})`}><path d="M-34 -10L-72 -32M-36 14H-80M-32 38L-70 64M34 -10L72 -32M36 14H80M32 38L70 64M-14 -48L-30 -76M14 -48L30 -76" /><ellipse cy={18} rx={34} ry={48} fill="#ff2a40" /><circle cy={-38} r={20} fill="#ff2a40" /><path d="M0 -14V60" stroke="#0c1015" strokeWidth={8} /></g>
        </g>
        <path d={`M${CX - HS} ${CY - HS}h260L${CX - HS} ${CY + 70}Z`} fill="url(#lt)" />
        <rect width={W} height={H} fill="url(#lt)" opacity={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
