import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Xilofon kayu dari atas: dua pemukul bergilir memukul bilah berwarna, gelang bunyi dan bintang terbit. */
const NB = 8, X0 = 480, DX = 137, CY = 610;
const COL = [['#e8574c', '#a82f2a'], ['#f08a3c', '#b0581a'], ['#f6c144', '#b88316'], ['#8cc152', '#568a26'], ['#3fb39b', '#1f7a68'], ['#4a94d8', '#28609a'], ['#6f6bd0', '#423f94'], ['#d870b0', '#9a3f7a']];
const SEQ = [0, 2, 4, 2, 5, 4, 7, 5, 6, 4, 3, 5, 2, 4, 1, 3], S = SEQ.length;
const bh = (i: number) => 292 - i * 19;
const st = (R: number, q: number, n: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU - Math.PI / 2, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const TUFT = (() => { const r = mulberry32(8); return Array.from({length: 900}, () => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}q${(r() * 10 - 5).toFixed(1)} ${(-r() * 9).toFixed(1)} ${(r() * 16 - 8).toFixed(1)} ${(-4 - r() * 9).toFixed(1)}`).join(''); })();

export const M459ToyXylophone: React.FC = () => {
  const t = useT(), u = t * S + 0.5;
  const mallet = (m: number) => { const v = u - m, k = Math.floor(v / 2), f = v / 2 - k, a = SEQ[(((k * 2 + m) % S) + S) % S], b = SEQ[(((k * 2 + 2 + m) % S) + S) % S], e = sm(f), bar = a + (b - a) * e, z = Math.sin(Math.PI * Math.min(1, f)) ** 0.8; return {x: X0 + bar * DX, y: CY + (m ? 60 : -30) + 8 * Math.sin(bar), z}; };
  const age = (i: number) => { let best = 99; for (let k = 0; k < S; k++) if (SEQ[k] === i) { const d = (((u - k) % S) + S) % S; if (d < best) best = d; } return best; };
  const ms = [mallet(0), mallet(1)];
  return (
    <AbsoluteFill style={{background: '#f2e2cc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".25" cy=".15" r="1.05"><stop offset="0" stopColor="#fffaf0" /><stop offset=".55" stopColor="#f3e2ca" /><stop offset="1" stopColor="#d3b590" /></radialGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9c08c" /><stop offset=".5" stopColor="#c98f56" /><stop offset="1" stopColor="#8f5c2f" /></linearGradient><linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".3" stopColor="#fff" stopOpacity=".08" /><stop offset="1" stopColor="#000" stopOpacity=".22" /></linearGradient><radialGradient id="bl" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#ffb0a0" /><stop offset=".45" stopColor="#e4483e" /><stop offset="1" stopColor="#8a1a1c" /></radialGradient><radialGradient id="sd"><stop offset="0" stopColor="#4a2510" stopOpacity=".5" /><stop offset="1" stopColor="#4a2510" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d={TUFT} stroke="#b9956a" strokeWidth={2} fill="none" opacity={0.3} />
        <g fill="none" stroke="#c98f6a" strokeWidth={7} opacity={0.24} strokeLinejoin="round">{Array.from({length: 24}, (_, i) => <path key={i} d={st(84, 0.76, 8)} transform={`translate(${(i % 8) * 270 + (Math.floor(i / 8) % 2) * 135} ${60 + Math.floor(i / 8) * 480})`} />)}</g>
        {/* rangka */}
        <g transform="translate(20 28)" opacity={0.3} fill="#4a2510"><path d={`M${X0 - 110} ${CY - 232}L${X0 + 7 * DX + 110} ${CY - 116}V${CY + 116}L${X0 - 110} ${CY + 232}Z`} /></g>
        <path d={`M${X0 - 112} ${CY - 198}L${X0 + 7 * DX + 112} ${CY - 92}V${CY - 46}L${X0 - 112} ${CY - 142}Z`} fill="url(#wd)" /><path d={`M${X0 - 112} ${CY + 142}L${X0 + 7 * DX + 112} ${CY + 46}V${CY + 92}L${X0 - 112} ${CY + 198}Z`} fill="url(#wd)" /><rect x={X0 - 136} y={CY - 226} width={50} height={452} rx={22} fill="url(#wd)" /><rect x={X0 + 7 * DX + 86} y={CY - 124} width={46} height={248} rx={20} fill="url(#wd)" />
        {COL.map(([a, d], i) => { const x = X0 + i * DX, h = bh(i), g = age(i), hit = Math.exp(-g * 1.7), vib = 5 * hit * Math.sin(g * 34), dn = 9 * Math.exp(-g * 7); return (
          <g key={i} transform={`translate(${x} ${CY + dn})`}>
            <rect x={-52} y={-h + 14} width={112} height={h * 2 - 6} rx={20} fill="#4a2510" opacity={0.28} transform="translate(8 10)" /><g transform={`rotate(${vib * 0.35})`}><rect x={-54} y={-h + 7} width={108} height={h * 2} rx={20} fill={d} /><rect x={-54} y={-h} width={108} height={h * 2} rx={20} fill={a} /><rect x={-54} y={-h} width={108} height={h * 2} rx={20} fill="url(#sh)" /><rect x={-54} y={-h} width={108} height={h * 2} rx={20} fill="#fff" opacity={0.42 * hit} />{[-1, 1].map((s) => <g key={s} transform={`translate(0 ${s * (h - 62 - (7 - i) * 5)})`}><circle r={15} fill={d} /><circle r={11} fill="#dfe4e8" /><circle cx={-3} cy={-3} r={4} fill="#fff" /></g>)}{i % 2 ? <path d="M8 -26A27 27 0 1 0 26 14A21.500 21.500 0 1 1 8 -26Z" fill="#fff" opacity={0.85} /> : <path d={st(28, 0.46, 8)} fill="#fff" opacity={0.85} />}</g>
          </g>); })}
        {/* gelang bunyi + bintang */}
        {SEQ.map((b, k) => { const g = (((u - k) % S) + S) % S; if (g > 2.6) return null; const q = g / 2.6, x = X0 + b * DX, y = CY + (k % 2 ? 60 : -30); return <g key={k}><circle cx={x} cy={y} r={40 + 150 * q} fill="none" stroke={COL[b][0]} strokeWidth={9 * (1 - q)} opacity={(1 - q) * 0.8} />{[0, 1, 2].map((j) => { const a = -Math.PI / 2 + (j - 1) * 0.55, d = 90 + 330 * (1 - (1 - q) ** 2); return <path key={j} d={st(20, 0.46, 5)} transform={`translate(${x + Math.cos(a) * d * 0.7} ${y + Math.sin(a) * d}) rotate(${q * 220 * (j - 1)}) scale(${Math.sin(Math.PI * Math.min(1, q * 1.05)) * 1.3})`} fill={COL[b][0]} stroke="#fff" strokeWidth={3} />; })}</g>; })}
        {ms.map((m, i) => <g key={i}><ellipse cx={m.x + 16 + m.z * 60} cy={m.y + 20 + m.z * 90} rx={46 + m.z * 14} ry={42 + m.z * 12} fill="url(#sd)" /><path d={`M${m.x + 16 + m.z * 60} ${m.y + 20 + m.z * 90}L${m.x + (i ? 250 : 70) + m.z * 50} 1160`} stroke="#4a2510" strokeWidth={15} opacity={0.14} /></g>)}
        {ms.map((m, i) => { const s = 1 + m.z * 0.24, y = m.y - m.z * 34, ex = m.x + (i ? 210 : 40), rot = (Math.atan2(1180 - y, ex - m.x) * 180) / Math.PI - 90; return <g key={i} transform={`translate(${m.x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-7 0H7L10 640H-10Z" fill="url(#wd)" /><path d="M-3 30V600" stroke="#ffe7c2" strokeWidth={3} opacity={0.7} /><circle r={37} fill="url(#bl)" /><ellipse cx={-12} cy={-13} rx={11} ry={7} transform="rotate(-40 -12 -13)" fill="#fff" opacity={0.75} /></g>; })}
        <rect width={W} height={H} fill="#fff" opacity={0.03 + 0.02 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
