import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat sumi-e: bunga soba putih bertangkai merah di depan gunung berkabus. */
const ridge = (seed: number, y: number, amp: number, f: number) => { const r = mulberry32(seed), p = [r() * 9, r() * 9, r() * 9]; let d = `M-20 ${H}`; for (let x = -20; x <= W + 20; x += 20) d += `L${x} ${(y - amp * (0.55 * Math.sin(x / f + p[0]) + 0.3 * Math.sin(x / f * 2.3 + p[1]) + 0.13 * Math.sin(x / f * 6.1 + p[2]) + (r() - 0.5) * 0.05)).toFixed(1)}`; return d + `L${W + 20} ${H}Z`; };
const RID = [ridge(3, 430, 170, 330), ridge(8, 520, 130, 260), ridge(15, 640, 110, 300), ridge(21, 760, 60, 210)];
const petal = 'M0 0C-13 -8 -16 -26 0 -34C16 -26 13 -8 0 0Z';
const Bloom: React.FC<{x: number; y: number; s: number; r: number; o?: number; wob: number}> = ({x, y, s, r, o = 1, wob}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r + wob}) scale(${s} ${s * 0.86})`} opacity={o}>
    {[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><path d={petal} fill="#fffdf6" stroke="#6d6a66" strokeWidth={1.3} /><path d="M0 -4V-22" stroke="#e8b6ae" strokeWidth={3} opacity={0.7} strokeLinecap="round" /></g>)}
    {Array.from({length: 8}, (_, i) => { const a = i / 8 * TAU; return <g key={i}><path d={`M0 0L${Math.cos(a) * 13} ${Math.sin(a) * 13}`} stroke="#9c8f86" strokeWidth={1} /><circle cx={Math.cos(a) * 14} cy={Math.sin(a) * 14} r={2.7} fill="#b8372e" /></g>; })}
    <circle r={4.6} fill="#a9b26a" />
  </g>
);
const CL = (() => { const r = mulberry32(50); return Array.from({length: 26}, () => Array.from({length: 11}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: Math.cos(a) * q * 74, y: Math.sin(a) * q * 44, s: 0.72 + r() * 0.5, r: r() * 72, b: r() > 0.76, p: r()}; }).sort((a, b) => a.y - b.y)); })();
const heart = 'M0 0C-14 -26 -66 -30 -70 6C-72 42 -26 62 4 96C22 56 66 38 60 0C54 -32 12 -26 0 0Z';
const PLANTS = [{x: 240, h: 380, s: 1.1, p: 0}, {x: 480, h: 250, s: 0.9, p: 0.3}, {x: 1330, h: 300, s: 0.95, p: 0.55}, {x: 1590, h: 430, s: 1.18, p: 0.16}, {x: 1820, h: 290, s: 1, p: 0.8}, {x: 40, h: 240, s: 0.95, p: 0.65}, {x: 1090, h: 200, s: 0.8, p: 0.42}, {x: 760, h: 190, s: 0.8, p: 0.9}];

export const F219BuckwheatInk: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f4f0e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {[['#8d949a', 0.62], ['#6b747b', 0.72], ['#4b5459', 0.8], ['#3b4442', 0.88]].map(([c, o], i) => <linearGradient key={i} id={`m${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={[250, 390, 530, 690][i]} x2="0" y2={[620, 690, 800, 960][i]}><stop offset="0" stopColor={c as string} stopOpacity={o as number} /><stop offset="0.45" stopColor={c as string} stopOpacity={(o as number) * 0.45} /><stop offset="1" stopColor={c as string} stopOpacity="0" /></linearGradient>)}
          <radialGradient id="fog"><stop offset="0" stopColor="#f7f4ec" stopOpacity="0.95" /><stop offset="1" stopColor="#f7f4ec" stopOpacity="0" /></radialGradient>
          <radialGradient id="wash"><stop offset="0" stopColor="#9aa0a0" stopOpacity="0.3" /><stop offset="1" stopColor="#9aa0a0" stopOpacity="0" /></radialGradient>
          <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b312e" stopOpacity="0.92" /><stop offset="0.6" stopColor="#59645c" stopOpacity="0.78" /><stop offset="1" stopColor="#97a096" stopOpacity="0.55" /></linearGradient>
          <pattern id="pp" width="140" height="140" patternUnits="userSpaceOnUse">{Array.from({length: 34}, (_, i) => { const r = mulberry32(i + 4); return <path key={i} d={`M${r() * 140} ${r() * 140}q${(r() - 0.5) * 20} ${(r() - 0.5) * 20} ${(r() - 0.5) * 34} ${(r() - 0.5) * 34}`} stroke="#b7ab90" strokeWidth={0.9} fill="none" opacity={0.26} />; })}</pattern>
        </defs>
        <rect width={W} height={H} fill="#f4f0e6" />
        <ellipse cx={1340} cy={260} rx={620} ry={250} fill="url(#wash)" /><circle cx={1400} cy={236} r={74} fill="#cf4a37" opacity={0.86} /><circle cx={1394} cy={230} r={66} fill="#dd6a52" opacity={0.4} />
        {RID.map((d, i) => (
          <g key={i}>
            <g transform={`translate(${wave(t, 1, i * 0.2) * (2 + i * 1.5)} 0)`}><path d={d} fill={`url(#m${i})`} />
              {i > 0 && Array.from({length: 26}, (_, j) => { const r = mulberry32(j + i * 100), x = r() * W, pts = d.match(/L-?\d+ [\d.]+/g)!, y = +pts[Math.max(0, Math.min(pts.length - 2, Math.round((x + 20) / 20)))].split(' ')[1], h = 18 + i * 9 + r() * 18; return <g key={j} opacity={0.35 + i * 0.13}><path d={`M${x} ${y + 6}V${y - h}`} stroke="#2c3331" strokeWidth={2} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - (5 + k * 3.4)} ${y - h + 9 + k * h * 0.22}Q${x} ${y - h - 2 + k * h * 0.22} ${x + 5 + k * 3.4} ${y - h + 9 + k * h * 0.22}`} stroke="#2c3331" strokeWidth={3.6} fill="none" strokeLinecap="round" />)}</g>; })}
            </g>
            {[0, 1, 2].map((k) => { const u = (t + k / 3 + i * 0.17) % 1; return <ellipse key={k} cx={-500 + u * 2900} cy={[560, 650, 770, 880][i]} rx={560} ry={62 + i * 8} fill="url(#fog)" opacity={Math.sin(Math.PI * u)} />; })}
          </g>
        ))}
        {/* burung jauh */}
        {[0, 1, 2, 3, 4].map((i) => { const x = 470 + i * 46 + wave(t, 1, 0.1) * 90, y = 210 + Math.abs(i - 2) * 22 + wave(t, 1, 0.35) * 20, f = 10 * wave(t, 8, i * 0.13); return <path key={i} d={`M${x - 20} ${y - f}Q${x - 8} ${y - 8 - f * 0.4} ${x} ${y}Q${x + 8} ${y - 8 - f * 0.4} ${x + 20} ${y - f}`} stroke="#33393a" strokeWidth={3.4} fill="none" strokeLinecap="round" />; })}
        {/* lautan bunga tengah: titik basah */}
        {Array.from({length: 340}, (_, i) => { const r = mulberry32(i + 1000), d = r(), y = 835 + d * d * 190, x = r() * W + wave(t, 1, -x0(r()) + d) * (3 + d * 6), s = 5 + d * 9; return <g key={i}><circle cx={x} cy={y} r={s} fill="#fffef9" opacity={0.9} /><circle cx={x + s * 0.3} cy={y + s * 0.3} r={s} fill="none" stroke="#8c8c86" strokeWidth={1.4} opacity={0.5} />{i % 3 === 0 && <circle cx={x} cy={y} r={2.4} fill="#c2473c" opacity={0.8} />}</g>; })}
        {PLANTS.map((p, i) => {
          const sw = wave(t, 1, p.p) * 15 + wave(t, 2, p.p + 0.3) * 4, top = [p.x + sw + (i % 2 ? 26 : -26), 1040 - p.h];
          const tip = (dx: number, dy: number, k: number) => [top[0] + dx * p.s + wave(t, 2, p.p + k * 0.21) * 5, top[1] + dy * p.s];
          const hs = [tip(0, -40, 0), tip(-104, 26, 1), tip(98, 44, 2)];
          return (
            <g key={i}>
              <path d={`M${p.x} 1100C${p.x + 16} ${1040 - p.h * 0.4} ${top[0] - 12} ${1040 - p.h * 0.7} ${top[0]} ${top[1]}`} stroke="#a8392f" strokeWidth={9 * p.s} fill="none" strokeLinecap="round" opacity={0.85} /><path d={`M${p.x + 3} 1100C${p.x + 19} ${1040 - p.h * 0.4} ${top[0] - 9} ${1040 - p.h * 0.7} ${top[0] + 2} ${top[1]}`} stroke="#5a1a18" strokeWidth={2.4} fill="none" opacity={0.6} />
              {[[0.34, 1, 1.15], [0.55, -1, 1], [0.8, 1, 0.78]].map(([u, d, z], k) => { const x = p.x + (top[0] - p.x) * u + 8, y = 1060 - (p.h + 10) * u; return <g key={k} transform={`translate(${x} ${y}) rotate(${d * (58 + wave(t, 1, p.p + k * 0.2) * 6) - 60}) scale(${z * p.s})`}><path d="M0 0L0 14" stroke="#a8392f" strokeWidth={6} /><g transform="translate(0 14)"><path d={heart} fill="url(#lf)" /><path d="M0 2C-2 30 -2 60 4 90M-2 20C-20 14 -40 14 -54 22M0 20C16 12 34 8 48 14M-2 44C-16 42 -26 44 -36 50M2 44C14 38 26 34 36 36" stroke="#f4f0e6" strokeWidth={2.4} fill="none" opacity={0.55} /></g></g>; })}
              {hs.map((h, k) => <g key={k}><path d={`M${top[0]} ${top[1] + 20}Q${(top[0] + h[0]) / 2} ${top[1] + 6} ${h[0]} ${h[1]}`} stroke="#a8392f" strokeWidth={5 * p.s} fill="none" strokeLinecap="round" />{CL[(i * 3 + k) % 26].map((b, j) => b.b ? <ellipse key={j} cx={h[0] + b.x * p.s} cy={h[1] + b.y * p.s} rx={7} ry={9} fill="#f0c9c0" stroke="#a8392f" strokeWidth={1.6} /> : <Bloom key={j} x={h[0] + b.x * p.s} y={h[1] + b.y * p.s} s={b.s * p.s} r={b.r} wob={wave(t, 2, b.p) * 7} />)}</g>)}
            </g>
          );
        })}
        {/* kelopak terapung */}
        {Array.from({length: 14}, (_, i) => { const r = mulberry32(i + 70), u = (t + r()) % 1; return <path key={i} transform={`translate(${r() * 1700 + u * 330} ${520 + r() * 300 + wave(u, 1, r()) * 40 + u * 90}) rotate(${u * 360 * (i % 2 ? 1 : -1)}) scale(${0.55 * Math.sin(Math.PI * u) ** 0.5} 0.4)`} d={petal} fill="#fffdf6" stroke="#8c8c86" strokeWidth={1.6} opacity={Math.sin(Math.PI * u)} />; })}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
const x0 = (v: number) => v * 0.6;
