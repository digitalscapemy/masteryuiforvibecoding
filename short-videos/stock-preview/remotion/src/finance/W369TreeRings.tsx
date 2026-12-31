import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air makro: gelang tunggul pokok tumbuh keluar satu demi satu; tahun gemuk berwarna madu, tahun kurus nipis dan gelap. */
const r = mulberry32(369), CX = 1240, CY = 550, N = 26;
// lebar gelang: tempoh makmur dan tempoh kurus bersilih ganti
const WD = Array.from({length: N}, (_, i) => (i % 9 > 5 ? 7 + r() * 4 : 20 + 12 * Math.sin((i % 9) * 0.55) + r() * 6)), CUM = WD.reduce<number[]>((a, w) => [...a, a[a.length - 1] + w], [20]), RT = CUM[N];
const ph = [r() * 6, r() * 6, r() * 6], wob = (a: number, R: number) => R * (1 + 0.035 * Math.sin(3 * a + ph[0]) + 0.022 * Math.sin(5 * a + ph[1]) + 0.01 * Math.sin(11 * a + ph[2] + R * 0.02)) - 0.12 * R * Math.exp(-(((a - 0.9) / 0.09) ** 2)) * (R > 150 ? 1 : 0.3);
const ring = (R: number) => { const n = 96; return Array.from({length: n}, (_, i) => { const a = (i / n) * TAU; return `${(CX + Math.cos(a) * wob(a, R)).toFixed(1)} ${(CY + Math.sin(a) * wob(a, R) * 0.95).toFixed(1)}`; }).join('L'); };
const PATH = CUM.map((R) => ring(R));
const WASH = Array.from({length: 40}, () => ({x: r() * W, y: r() * H, a: 120 + r() * 260, b: 60 + r() * 160, q: r() * 180, c: ['#dfe6cf', '#c9d6b4', '#eef0dc', '#b7c9a8', '#f0e4c8'][Math.floor(r() * 5)], o: 0.16 + r() * 0.22}));
const LEAF = Array.from({length: 9}, () => ({p: r(), x: r() * 900, s: 0.7 + r() * 0.8, k: 1, c: ['#d98a3a', '#c9612c', '#a9a050', '#e2b04a'][Math.floor(r() * 4)], w: r()}));
const SPL = Array.from({length: 80}, () => ({x: r() * W, y: r() * H, s: 1.4 + r() * 6}));
export const W369TreeRings: React.FC = () => {
  const t = useT(), z = (t + 0.62) % 1, g = z < 0.86 ? 1 - (1 - z / 0.86) ** 1.25 : 1, fade = z > 0.86 ? 1 - Math.sin(((z - 0.86) / 0.14) * Math.PI * 0.5) : 1, vis = 5 + g * (N - 5);
  return (
    <AbsoluteFill style={{background: '#f6f3e6'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill="#f6f3e6" />{WASH.map((q, i) => <ellipse key={i} cx={q.x} cy={q.y} rx={q.a} ry={q.b} fill={q.c} opacity={q.o} transform={`rotate(${q.q} ${q.x} ${q.y})`} />)}
      {/* lumut dan paku-pakis di belakang */}{[[1000, 1040, -40], [1620, 180, 130], [840, 860, -70], [1690, 880, 60], [1480, 1050, 10]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 1, i * 0.2)})`} opacity={0.75}><path d="M0 0Q20 -140 0 -290" stroke="#5f7f4a" strokeWidth={7} fill="none" />{Array.from({length: 10}, (_, k) => [-1, 1].map((s) => <path key={`${k}${s}`} transform={`translate(${8 * Math.sin(k / 3)} ${-30 - k * 26}) rotate(${s * (62 - k * 2)})`} d={`M0 0C-12 ${-30 + k * 1.6} -7 ${-64 + k * 5} 0 ${-82 + k * 6.4}C7 ${-64 + k * 5} 12 ${-30 + k * 1.6} 0 0Z`} fill={(k + i) % 2 ? '#7f9f5c' : '#5f8a55'} opacity={0.8} />))}</g>)}
      {/* kulit kayu */}
      <path d={`M${ring(RT + 74)}Z`} fill="#4b3a2c" opacity={0.28} transform="translate(20 26)" /><path d={`M${ring(RT + 66)}Z`} fill="#7a5a42" /><path d={`M${ring(RT + 48)}Z`} fill="#94704f" opacity={0.9} />{Array.from({length: 74}, (_, i) => { const a = (i / 74) * TAU, R0 = wob(a, RT + 22 + (i % 3) * 8), R1 = wob(a, RT + 60 + (i % 4) * 3); return <path key={i} d={`M${CX + Math.cos(a) * R0} ${CY + Math.sin(a) * R0 * 0.95}L${CX + Math.cos(a + 0.02) * R1} ${CY + Math.sin(a + 0.02) * R1 * 0.95}`} stroke="#4b3223" strokeWidth={5 + (i % 3) * 3} strokeLinecap="round" opacity={0.65} />; })}
      <path d={`M${ring(RT + 12)}Z`} fill="#f3e0ba" /><path d={`M${ring(RT + 12)}Z`} fill="none" stroke="#c99f66" strokeWidth={6} opacity={0.6} />
      {/* gelang tumbuh */}
      {Array.from({length: N}, (_, j) => { const i = N - 1 - j, lean = i % 9 > 5, k = i < 5 ? 1 : Math.min(1, Math.max(0, vis - i)) * fade; if (k <= 0) return null; const c = lean ? '#a4613a' : ['#f2c47c', '#eab268', '#f6d296'][i % 3]; return <g key={i} opacity={k}><path d={`M${PATH[i + 1]}Z`} fill={c} opacity={0.92} /><path d={`M${PATH[i + 1]}Z`} fill="none" stroke={lean ? '#6d3420' : '#b9793e'} strokeWidth={lean ? 5 : 3.4} opacity={0.75} /><path d={`M${PATH[i + 1]}Z`} fill="none" stroke="#fff3d6" strokeWidth={7} opacity={0.24} transform={`translate(${(CX * 0.012).toFixed(1)} 6) scale(.988)`} /></g>; })}
      <path d={`M${ring(18)}Z`} fill="#8a4a2a" />
      {/* cahaya tepi gelang terkini */}{g < 1 && z < 0.86 && (() => { const i = Math.min(N - 1, Math.floor(vis)), u = vis - i, R = CUM[i] + (CUM[i + 1] - CUM[i]) * u; return <path d={`M${ring(R + 3)}Z`} fill="none" stroke="#fff8e0" strokeWidth={9} opacity={0.75 * Math.min(1, z * 12, (0.86 - z) * 12)} />; })()}
      {/* rekahan jejari */}{[0.93, 2.5, 4.1, 5.4].map((a, i) => { const L = [1, 0.55, 0.7, 0.4][i]; return <path key={a} d={`M${CX + Math.cos(a) * 26} ${CY + Math.sin(a) * 26}L${CX + Math.cos(a + 0.03) * wob(a, RT * L * 0.5)} ${CY + Math.sin(a + 0.03) * wob(a, RT * L * 0.5) * 0.95}L${CX + Math.cos(a) * wob(a, RT * L)} ${CY + Math.sin(a) * wob(a, RT * L) * 0.95}L${CX + Math.cos(a + 0.012) * wob(a, RT * L * 0.6)} ${CY + Math.sin(a + 0.012) * wob(a, RT * L * 0.6) * 0.95}Z`} fill="#5a2f1c" stroke="#5a2f1c" strokeWidth={5} strokeLinejoin="round" opacity={0.7} />; })}
      {LEAF.map((l, i) => { const q = (t * l.k + l.p) % 1; return <g key={i} transform={`translate(${l.x + 90 * Math.sin(TAU * q + l.w * 6) + q * 160} ${-90 + q * (H + 180)}) rotate(${q * 360 + 60 * Math.sin(TAU * q * 2)}) scale(${l.s})`}><path d="M0 48C-44 20 -40 -30 0 -62C40 -30 44 20 0 48Z" fill={l.c} opacity={0.75} /><path d="M0 48C-20 10 -14 -30 0 -62C-44 -30 -44 20 0 48Z" fill="#7a3d1e" opacity={0.26} /><path d="M0 66V-46M0 10L-22 -8M0 -10L20 -26" stroke="#7a4a24" strokeWidth={3} opacity={0.7} /></g>; })}
      {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 2 ? '#a9793e' : '#7f9f5c'} opacity={0.18} />)}
    </svg></AbsoluteFill>
  );
};
