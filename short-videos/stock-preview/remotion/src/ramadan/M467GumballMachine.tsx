import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mesin gula-gula retro: bola menuruni pilin dalam kebuk kaca dan bergolek keluar di landasan. */
const CX = 620, GY = 350, GR = 262, BR = 27;
const COL = ['#e8443a', '#ffc83d', '#25a18e', '#ff8fb1', '#3f7fd6', '#fff3dc', '#8f5bd0', '#ff8a3c'];
const Ball: React.FC<{x: number; y: number; r: number; c: string; a: number; k: number}> = ({x, y, r, c, a, k}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${r / 27})`}><circle r={27} fill={c} /><g transform={`rotate(${a})`} fill={c === '#fff3dc' ? '#e8443a' : '#fff'} opacity={0.88}>{k % 2 ? <path d="M3 -13A14 14 0 1 0 13 8A11 11 0 1 1 3 -13Z" /> : <path d="M0 -14L4 -5L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -5Z" />}</g><circle r={27} fill="url(#bs)" /></g>
);
const HEAP = (() => {
  const r = mulberry32(29), o: {x: number; y: number; c: string; p: number; k: number}[] = [], g = BR * 1.86; let row = 0;
  for (let y = GY + GR - BR - 6; y > GY - 20; y -= g * 0.86) { row++; for (let x = CX - GR; x <= CX + GR; x += g) { const xx = x + (row % 2 ? g / 2 : 0) + (r() - 0.5) * 5, yy = y + (r() - 0.5) * 5, top = GY + 34 + 26 * Math.sin((xx - CX) / 60); if (Math.hypot(xx - CX, yy - GY) < GR - BR - 2 && yy > top) o.push({x: xx, y: yy, c: COL[Math.floor(r() * 8)], p: r(), k: Math.floor(r() * 9)}); } }
  return o;
})();
const NB = 8, SY0 = 640, SY1 = 850, TURNS = 2.5;

export const M467GumballMachine: React.FC = () => {
  const t = useT();
  const sp = (q: number) => { const a = Math.PI + q * TAU * TURNS; return {x: CX + Math.cos(a) * 96, y: SY0 + q * (SY1 - SY0) + Math.sin(a) * 20, z: Math.sin(a)}; };
  const S1 = sp(1), balls = Array.from({length: NB}, (_, i) => {
    const u = (t + i / NB) % 1; let x: number, y: number, z = 1, r = BR, a = 0;
    if (u < 0.05) { const q = u / 0.05; x = CX + (sp(0).x - CX) * q; y = GY + GR - 10 + (SY0 - GY - GR + 10) * q; z = -1; }
    else if (u < 0.56) { const p = sp((u - 0.05) / 0.51); x = p.x; y = p.y; z = p.z; a = u * 1500; }
    else if (u < 0.63) { const q = (u - 0.56) / 0.07; x = S1.x + (CX + 240 - S1.x) * q; y = S1.y + (905 - S1.y) * q * q; a = 840 + q * 90; }
    else { const q = (u - 0.63) / 0.37, d = q * 0.55 + q * q * 0.45; x = CX + 240 + d * 1160; y = 905 + 7 * Math.min(1, q * 8) + d * 1160 * 0.0591; a = 930 + d * 2460; }
    return {i, x, y, z, r, a};
  });
  const helix = (front: boolean) => { let d = ''; for (let i = 0; i < 100; i++) { const p = sp(i / 100), n = sp((i + 1) / 100); if ((p.z + n.z > 0) === front) d += `M${p.x.toFixed(1)} ${(p.y + BR).toFixed(1)}L${n.x.toFixed(1)} ${(n.y + BR).toFixed(1)}`; } return d; };
  const H2 = (f: boolean) => <g fill="none" strokeLinecap="round"><path d={helix(f)} stroke="#a3242a" strokeWidth={17} /><path d={helix(f)} stroke={f ? '#ffd766' : '#d9a23c'} strokeWidth={11} /></g>;
  return (
    <AbsoluteFill style={{background: '#8fdcc9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bs" cx=".34" cy=".3" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".22" stopColor="#fff" stopOpacity=".18" /><stop offset=".65" stopColor="#000" stopOpacity=".02" /><stop offset="1" stopColor="#2a0c22" stopOpacity=".42" /></radialGradient>
          <linearGradient id="rd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d1420" /><stop offset=".25" stopColor="#ff6a5a" /><stop offset=".45" stopColor="#dd2f34" /><stop offset="1" stopColor="#7d0f1c" /></linearGradient>
          <linearGradient id="ch" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d8a93" /><stop offset=".28" stopColor="#ffffff" /><stop offset=".55" stopColor="#b9c4ca" /><stop offset="1" stopColor="#66737c" /></linearGradient>
          <radialGradient id="gl" cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#d6f7ef" stopOpacity=".28" /></radialGradient>
          <radialGradient id="rm"><stop offset=".86" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".8" /></radialGradient>
          <linearGradient id="rp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset="1" stopColor="#e09a2e" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#93dfcc" /><g transform={`rotate(${20 * t} ${CX} 500)`}>{Array.from({length: 36}, (_, i) => i % 2 ? <path key={i} transform={`rotate(${i * 10} ${CX} 500)`} d={`M${CX} 500L${CX - 140} -1100H${CX + 140}Z`} fill="#b5ecdc" opacity={0.6} /> : null)}</g>
        <rect y={985} width={W} height={95} fill="#f7f1e1" /><g fill="#2a8f80">{Array.from({length: 25}, (_, i) => <rect key={i} x={i * 80 - 20} y={985 + (i % 2) * 48} width={80} height={48} opacity={0.75} />)}{Array.from({length: 25}, (_, i) => i % 2 ? null : <rect key={'b' + i} x={i * 80 + 60} y={1033} width={0} height={48} />)}</g>
        <ellipse cx={CX} cy={1006} rx={330} ry={20} fill="#0d4a44" opacity={0.35} />
        {/* landasan keluar */}
        <path d={`M${CX + 170} 938H${CX + 240}L${W + 40} 1003V1027L${CX + 240} 962H${CX + 170}Z`} fill="url(#rp)" stroke="#a8641a" strokeWidth={3} />{[1180, 1600].map((x) => <path key={x} d={`M${x} ${962 + (x - CX - 240) * 0.05}V1034M${x - 30} 1034H${x + 30}`} stroke="#c23a35" strokeWidth={14} strokeLinecap="round" />)}
        {/* badan bawah */}
        <path d={`M${CX - 150} 636H${CX + 150}V880H${CX - 150}Z`} fill="#fff7e2" /><path d={`M${CX - 150} 636H${CX + 150}V880H${CX - 150}Z`} fill="#2a8f80" opacity={0.28} />
        {H2(false)}{balls.filter((b) => b.z < 0).map((b) => <Ball key={b.i} x={b.x} y={b.y} r={b.r} a={b.a} c={COL[b.i]} k={b.i} />)}
        <rect x={CX - 20} y={620} width={40} height={270} fill="url(#ch)" />
        {H2(true)}{balls.filter((b) => b.z >= 0 && b.x < CX + 160).map((b) => <Ball key={b.i} x={b.x} y={b.y} r={b.r} a={b.a} c={COL[b.i]} k={b.i} />)}
        <path d={`M${CX - 120} 650V866`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.55} /><path d={`M${CX - 92} 650V790`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
        {[-1, 1].map((d) => <rect key={d} x={CX + d * 158 - 17} y={626} width={34} height={262} rx={8} fill="url(#rd)" />)}
        <path d={`M${CX - 206} 880H${CX + 206}L${CX + 236} 1004H${CX - 236}Z`} fill="url(#rd)" /><path d={`M${CX - 206} 872H${CX + 206}V892H${CX - 206}Z`} fill="url(#ch)" /><path d={`M${CX - 236} 1000H${CX + 236}V1014H${CX - 236}Z`} fill="url(#ch)" />
        <path d={`M${CX + 128} 992V936Q${CX + 128} 904 ${CX + 164} 904H${CX + 214}L${CX + 230} 972V992Z`} fill="#4a0a14" /><g transform={`translate(${CX - 40} 946)`}><circle r={40} fill="url(#ch)" /><g transform={`rotate(${360 * t * 2})`}><rect x={-48} y={-9} width={96} height={18} rx={9} fill="url(#ch)" stroke="#66737c" strokeWidth={2} /><circle r={13} fill="#ffc83d" /></g></g>
        {balls.filter((b) => b.z >= 0 && b.x >= CX + 160).map((b) => <g key={b.i}><ellipse cx={b.x + 6} cy={b.y + 31} rx={22} ry={5} fill="#7a3f0c" opacity={0.35} /><Ball x={b.x} y={b.y} r={b.r} a={b.a} c={COL[b.i]} k={b.i} /></g>)}
        {/* kebuk kaca */}
        <circle cx={CX} cy={GY} r={GR} fill="url(#gl)" />{HEAP.map((b, i) => { const k = 1 + (i % 2), am = 3 + 4 * Math.max(0, 1 - Math.abs(b.x - CX) / 180); return <Ball key={i} x={b.x + am * wave(t, 4 * k, b.p)} y={b.y + am * 0.7 * wave(t, 4 * k, b.p + 0.3)} r={BR} c={b.c} k={b.k} a={b.p * 360 + 24 * wave(t, 2, b.p)} />; })}
        <circle cx={CX} cy={GY} r={GR} fill="url(#rm)" /><circle cx={CX} cy={GY} r={GR} fill="none" stroke="#fff" strokeWidth={4} opacity={0.8} /><path d={`M${CX - 206} ${GY - 78}A222 222 0 0 1 ${CX - 60} ${GY - 212}`} stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.8} /><circle cx={CX - 214} cy={GY - 30} r={11} fill="#fff" opacity={0.8} />
        <path d={`M${CX - 172} 586H${CX + 172}L${CX + 196} 640H${CX - 196}Z`} fill="url(#rd)" /><rect x={CX - 198} y={630} width={396} height={14} fill="url(#ch)" /><path d={`M${CX - 128} 128Q${CX} 78 ${CX + 128} 128L${CX + 146} 158Q${CX} 108 ${CX - 146} 158Z`} fill="url(#ch)" /><path d={`M${CX - 126} 126C${CX - 128} 74 ${CX - 40} 68 ${CX} 34C${CX + 40} 68 ${CX + 128} 74 ${CX + 126} 126Q${CX} 78 ${CX - 126} 126Z`} fill="url(#rd)" /><circle cx={CX} cy={30} r={12} fill="#ffc83d" />
      </svg>
    </AbsoluteFill>
  );
};
