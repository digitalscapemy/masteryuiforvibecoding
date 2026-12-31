import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Teleskop angkasa bercermin heksagon emas: sayap melipat dan membuka, segmen menjongket bergelombang memantulkan bintang. */
const CX = 1250, CY = 480, R = 98;
const HEX: {q: number; r: number; x: number; y: number}[] = [];
for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) if (Math.abs(q + r) <= 2 && (q || r)) HEX.push({q, r, x: R * 1.5 * q, y: R * Math.sqrt(3) * (r + q / 2)});
const rn = mulberry32(202);
const ST = Array.from({length: 320}, () => ({x: rn() * W, y: rn() * H, s: 0.5 + rn() ** 4 * 2.6, p: rn(), k: 1 + Math.floor(rn() * 3), c: rn()}));
const NEB = Array.from({length: 12}, () => ({x: rn() * W, y: rn() * H, r: 200 + rn() * 380, c: Math.floor(rn() * 3), p: rn(), o: 0.1 + rn() * 0.18}));
const ss = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };

export const M295HexMirror: React.FC = () => {
  const t = useT();
  const fold = ss((t - 0.66) / 0.14) * (1 - ss((t - 0.84) / 0.15)), fa = fold * 1.32; // sayap q=±2 melipat ke belakang
  const hx = (k: number) => Array.from({length: 6}, (_, i) => [k * R * Math.cos((i * TAU) / 6), k * R * Math.sin((i * TAU) / 6)]);
  const pr = (x: number, y: number, q: number): [number, number, number] => { let z = 0; const e = R * 1.5 + R * 0.5; if (Math.abs(q) === 2) { const s = Math.sign(q), d = Math.abs(x) - e; x = s * (e + d * Math.cos(fa)); z = -d * Math.sin(fa); } const p = 1400 / (1400 - z); return [CX + x * p, CY + y * p, z]; };
  const poly = (h: {x: number; y: number; q: number}, k: number) => 'M' + hx(k).map(([a, b]) => pr(h.x + a, h.y + b, h.q).slice(0, 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
  return (
    <AbsoluteFill style={{background: '#04050d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.65" cy="0.45" r="0.85"><stop offset="0" stopColor="#1a1c40" /><stop offset="1" stopColor="#04050d" /></radialGradient>
          {['#6a3fc4', '#c44a6a', '#2a7ab8'].map((c, i) => <radialGradient key={i} id={`n${i}`}><stop offset="0" stopColor={c} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6f6a86" /><stop offset="0.35" stopColor="#e6d3e8" /><stop offset="0.65" stopColor="#a48fb8" /><stop offset="1" stopColor="#4a4464" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9dfe8" /><stop offset="0.5" stopColor="#6b7484" /><stop offset="1" stopColor="#262b36" /></linearGradient>
          {HEX.map((h, i) => { const w = wave(t, 2, (h.q * 0.09 + h.r * 0.13)), g = 0.5 + 0.34 * w; return <linearGradient key={i} id={`g${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6b3a08" /><stop offset={Math.max(0.02, g - 0.3)} stopColor="#c98018" /><stop offset={g} stopColor="#fff3b8" /><stop offset={Math.min(0.98, g + 0.24)} stopColor="#e8a52e" /><stop offset="1" stopColor="#8a4f0c" /></linearGradient>; })}
          <radialGradient id="fl"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.2" stopColor="#ffe6a0" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe6a0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{NEB.map((n, i) => <circle key={i} cx={n.x + wave(t, 1, n.p) * 26} cy={n.y} r={n.r} fill={`url(#n${n.c})`} opacity={n.o} />)}
        {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.c > 0.8 ? '#ffd9a8' : '#e6ecff'} opacity={0.55 + 0.4 * wave(t, s.k, s.p)} />)}
        {/* tiga bintang bersinar enam sudu */}
        {[[300, 260, 1], [620, 800, 0.7], [180, 900, 0.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s * (0.9 + 0.14 * wave(t, 2, i * 0.3))})`}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -120L4 0L0 120L-4 0Z" fill="#fff1cf" />)}<circle r={44} fill="url(#fl)" /></g>)}
        <g transform={`translate(0 ${wave(t, 1) * 9}) rotate(${wave(t, 1, 0.2) * 1.4} ${CX} ${CY})`}>
          {/* pelindung haba berlapis */}
          {[4, 3, 2, 1, 0].map((i) => <path key={i} d={`M${CX - 610 + i * 22} ${880 + i * 19}L${CX - 210} ${824 + i * 15}H${CX + 210}L${CX + 610 - i * 22} ${880 + i * 19}L${CX + 230} ${942 + i * 17}H${CX - 230}Z`} fill="url(#sh)" stroke="#2f2b44" strokeWidth={2.4} opacity={0.96} />)}
          <path d={`M${CX - 30} 700H${CX + 30}L${CX + 54} 850H${CX - 54}Z`} fill="url(#mt)" stroke="#12141c" strokeWidth={3} />
          {/* segmen */}
          {HEX.map((h, i) => { const tl = 1 - 0.018 * (1 + wave(t, 2, h.q * 0.09 + h.r * 0.13)), dk = Math.abs(h.q) === 2 ? fold : 0; return <g key={i}><path d={poly(h, 0.985)} fill="#0b0c12" /><path d={poly(h, 0.95 * tl)} fill={`url(#g${i})`} stroke="#ffe9a8" strokeWidth={2} strokeOpacity={0.65} />{dk > 0.01 && <path d={poly(h, 0.95 * tl)} fill="#0b0514" opacity={dk * 0.62} />}
            {[0, 1, 2].map((j) => { const a = (i * 2.4 + j * 2.1), rr = R * (0.2 + ((i * 7 + j * 5) % 10) / 22), p = pr(h.x + rr * Math.cos(a) + wave(t, 1, i * 0.05) * 14, h.y + rr * Math.sin(a), h.q); return <circle key={j} cx={p[0]} cy={p[1]} r={2 + (j % 2) * 1.6} fill="#fffdf0" opacity={0.7 * (1 - dk)} />; })}</g>; })}
          <path d={'M' + hx(0.95).map(([a, b]) => `${CX + a} ${CY + b}`).join('L') + 'Z'} fill="#08090e" stroke="#7a5a20" strokeWidth={4} /><circle cx={CX} cy={CY} r={46} fill="#14161f" stroke="#e8a52e" strokeWidth={5} /><circle cx={CX} cy={CY} r={26} fill="#2a1c50" /><circle cx={CX - 8} cy={CY - 9} r={7} fill="#cbb8ff" />
          {/* kaki tiga dan cermin kedua */}
          {[[0, -2.2], [-1.62, 1.75], [1.62, 1.75]].map(([a, b], i) => <g key={i}><path d={`M${CX + a * R * 1.45} ${CY + b * R * 1.6}L${CX} ${CY}`} stroke="#0d0f16" strokeWidth={15} /><path d={`M${CX + a * R * 1.45 - 2} ${CY + b * R * 1.6}L${CX - 2} ${CY}`} stroke="#aab2c0" strokeWidth={5} /></g>)}
          <circle cx={CX} cy={CY} r={56} fill="#0d0f16" /><circle cx={CX} cy={CY} r={48} fill="url(#mt)" /><circle cx={CX} cy={CY} r={31} fill="#1b1e29" /><path d={`M${CX + 8} ${CY - 20}A21 21 0 1 0 ${CX + 8} ${CY + 20}A17 17 0 1 1 ${CX + 8} ${CY - 20}Z`} fill="#ffd873" />
          <circle cx={CX - 120 + 240 * (0.5 + 0.5 * wave(t, 1))} cy={CY - 170} r={120} fill="url(#fl)" opacity={0.5 * (1 - fold)} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
