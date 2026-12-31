import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rantai manik data putus atas baldu ungu: manik tergelincir keluar satu demi satu dan bergolek. */
const R = mulberry32(223);
const CX = 1290, CY = 470;
// lengkung kalung: elips terbuka di bawah kiri
const N = 40;
const loop = (q: number) => { const a = 2.35 - q * 5.05; return [CX + 400 * Math.cos(a) * (1 + 0.05 * Math.sin(3 * a)), CY + 350 * Math.sin(a) * (1 + 0.04 * Math.cos(2 * a))]; };
const KIND = Array.from({length: N}, (_, i) => (i % 5 === 2 ? 2 : i % 5 === 0 ? 1 : 0));
const OUT = Array.from({length: 13}, (_, i) => ({a: 2.35 + (R() - 0.5) * 1.05, d: 380 + R() * 520, p: i / 13, k: i % 5 === 2 ? 2 : i % 3 === 0 ? 1 : 0, sp: 1 + Math.floor(R() * 3)}));
const REST = Array.from({length: 24}, () => { const a = 2.5 + (R() - 0.5) * 1.3, d = 130 + R() * 780; return {x: 1000 + Math.cos(a) * d, y: 710 + Math.sin(a) * d * 0.45, k: Math.floor(R() * 3), r: R() * 360, s: 0.7 + R() * 0.35}; }).filter((b) => b.y < 1050 && b.x > 330).sort((a, b) => a.y - b.y);
const FOLD = Array.from({length: 9}, (_, i) => { const y = 60 + i * 130 + R() * 40; return `M-40 ${y}C${400 + R() * 200} ${y - 90 - R() * 60} ${900 + R() * 200} ${y + 120} 1960 ${y - 40 + R() * 90}`; });
const NAP = Array.from({length: 520}, () => ({x: R() * W, y: R() * H, l: 5 + R() * 9, o: 0.05 + R() * 0.1}));

const Bead: React.FC<{k: number; r?: number}> = ({k, r = 0}) => (
  <g>
    <ellipse cx={9} cy={16} rx={36} ry={30} fill="#16052b" opacity={0.5} />
    {k === 2 ? (
      <g transform={`rotate(${r})`}><rect x={-29} y={-29} width={58} height={58} rx={11} fill="url(#cb)" /><rect x={-29} y={-29} width={58} height={58} rx={11} fill="none" stroke="#c9fbff" strokeWidth={3} opacity={0.8} /><rect x={-15} y={-15} width={12} height={12} fill="#fff" /><rect x={3} y={-15} width={12} height={12} fill="#0b6f86" /><rect x={-15} y={3} width={12} height={12} fill="#0b6f86" /><rect x={3} y={3} width={12} height={12} fill="#fff" /></g>
    ) : (
      <g><circle r={32} fill={k ? 'url(#gd)' : 'url(#pl)'} /><g transform={`rotate(${r})`} opacity={0.32}><path d="M-31 0A31 11 0 0 0 31 0" stroke={k ? '#7a4207' : '#8a6fa8'} strokeWidth={3} fill="none" /></g><ellipse cx={-11} cy={-13} rx={10} ry={7} transform="rotate(-38 -11 -13)" fill="#fff" opacity={0.92} /><path d="M10 24A26 26 0 0 0 25 8" stroke={k ? '#ffe9b0' : '#ffd9f4'} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} /></g>
    )}
  </g>
);

export const Y223BrokenNecklace: React.FC = () => {
  const t = useT();
  // manik pada tali bergerak ke arah hujung putus, satu jarak manik setiap 1/13 loop, jenis berulang setiap 5... guna 10 langkah = 2 corak
  const steps = 10, adv = t * steps, str = Array.from({length: 60}, (_, i) => { const q = 1 - i / 59 + 0.0; const [x, y] = loop(q); return `${x + 5 * wave(t, 2, q)} ${y + 5 * wave(t, 2, q + 0.25)}`; }).join('L');
  const beads = Array.from({length: N - 4}, (_, i) => { const q = (i + 1 + (1 - (adv % 1))) / N, kind = KIND[(((i + Math.floor(adv)) % 5) + 5) % 5 + 5], [x, y] = loop(q); return {q, kind, x: x + 5 * wave(t, 2, q), y: y + 5 * wave(t, 2, q + 0.25), o: i === N - 5 ? 1 - (1 - (adv % 1)) : 1}; });
  const end = loop(0);
  return (
    <AbsoluteFill style={{background: '#43156b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.3" r="0.9"><stop offset="0" stopColor="#7d35ad" /><stop offset="0.5" stopColor="#4c1a78" /><stop offset="1" stopColor="#1c0738" /></radialGradient>
          <radialGradient id="pl" cx="0.36" cy="0.32" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#f4e4f3" /><stop offset="0.8" stopColor="#b896c4" /><stop offset="1" stopColor="#6f4d8c" /></radialGradient>
          <radialGradient id="gd" cx="0.36" cy="0.32" r="0.75"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.45" stopColor="#f2bd4b" /><stop offset="0.82" stopColor="#a8650f" /><stop offset="1" stopColor="#5a2f05" /></radialGradient>
          <linearGradient id="cb" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#a8f7ff" /><stop offset="0.5" stopColor="#22bcd4" /><stop offset="1" stopColor="#0b5f78" /></linearGradient>
          <linearGradient id="fo" x1="0" x2="1"><stop offset="0" stopColor="#c07af0" stopOpacity="0" /><stop offset="0.6" stopColor="#c988f5" stopOpacity="0.5" /><stop offset="1" stopColor="#c07af0" stopOpacity="0" /></linearGradient>
          <radialGradient id="vg" cx="0.6" cy="0.45" r="0.8"><stop offset="0.5" stopColor="#120326" stopOpacity="0" /><stop offset="1" stopColor="#120326" stopOpacity="0.75" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {FOLD.map((d, i) => <g key={i}><path d={d} stroke="#1d0739" strokeWidth={70} fill="none" opacity={0.16} transform="translate(0 36)" /><path d={d} stroke="#1d0739" strokeWidth={32} fill="none" opacity={0.2} transform="translate(0 26)" /><path d={d} stroke="url(#fo)" strokeWidth={20} fill="none" opacity={0.4} /><path d={d} stroke="url(#fo)" strokeWidth={7} fill="none" opacity={0.6} /></g>)}
        {NAP.map((n, i) => <path key={i} d={`M${n.x} ${n.y}l${n.l * 0.4} ${n.l}`} stroke="#e2b8ff" strokeWidth={1.6} opacity={n.o} />)}
        {REST.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}><Bead k={b.k} r={b.r} /></g>)}
        {/* tali */}
        <path d={`M${str}`} stroke="#16052b" strokeWidth={8} fill="none" opacity={0.5} transform="translate(8 14)" /><path d={`M${str}`} stroke="#e8c98b" strokeWidth={6} fill="none" />
        {[-0.5, -0.15, 0.2, 0.5].map((a, i) => <path key={i} d={`M${end[0]} ${end[1]}q${-18 + 10 * wave(t, 3, i * 0.2)} ${26 + a * 20} ${-52 + a * 34 + 12 * wave(t, 3, i * 0.2)} ${46 + a * 46}`} stroke="#e8c98b" strokeWidth={3} fill="none" strokeLinecap="round" />)}
        {[...beads].reverse().map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y})`} opacity={b.o}><Bead k={b.kind} r={b.q * 720} /></g>)}
        {OUT.map((b, i) => { const u = (b.p + t) % 1, v = 1 - (1 - Math.min(1, u * 1.35)) ** 2.4, x = end[0] + Math.cos(b.a) * b.d * v, y = end[1] + Math.sin(b.a) * b.d * 0.55 * v - 60 * Math.abs(Math.sin(v * 9)) * (1 - v), s = Math.min(1, u * 14) * Math.min(1, (1 - u) * 6); return <g key={i} transform={`translate(${x} ${y}) scale(${s * 0.94})`}><Bead k={b.k} r={360 * b.sp * v} /></g>; })}
        {Array.from({length: 11}, (_, i) => { const [x, y] = loop((i * 0.087 + 0.05) % 0.95), o = Math.max(0, wave(t, 2, i * 0.37)); return <path key={i} transform={`translate(${x - 11} ${y - 14}) scale(${o * 1.1}) rotate(${45 * o})`} d="M0 -32Q3 -3 32 0Q3 3 0 32Q-3 3 -32 0Q-3 -3 0 -32Z" fill="#fff" opacity={0.95} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
        <circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
