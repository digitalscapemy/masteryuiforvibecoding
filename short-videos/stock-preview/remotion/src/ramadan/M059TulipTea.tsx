import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Teh Turki dalam gelas tulip: sudu mengacau, gula larut. */
const CX = 620;
const BOK = (() => { const r = mulberry32(17); return Array.from({length: 26}, () => ({x: 80 + r() * 1800, y: 40 + r() * 620, r: 24 + r() * 80, c: ['#ffd7a0', '#ffffff', '#bfe0ea', '#f7c4b0'][Math.floor(r() * 4)], ph: r(), k: 1 + Math.floor(r() * 2)})); })();
const GL = (o: number) => `M${CX - 176 + o} 260C${CX - 172 + o} 390 ${CX - 108 + o} 440 ${CX - 108 + o} 540C${CX - 108 + o} 630 ${CX - 156 + o} 650 ${CX - 152 + o} 730C${CX - 148 + o} 800 ${CX - 100 + o} ${824 - o * 1.4} ${CX} ${824 - o * 1.4}C${CX + 100 - o} ${824 - o * 1.4} ${CX + 148 - o} 800 ${CX + 152 - o} 730C${CX + 156 - o} 650 ${CX + 108 - o} 630 ${CX + 108 - o} 540C${CX + 108 - o} 440 ${CX + 172 - o} 390 ${CX + 176 - o} 260Z`;
const MO = (() => { const r = mulberry32(29); return Array.from({length: 70}, () => ({y: 350 + r() * 440, a: r(), d: 0.3 + r() * 0.65, k: r() > 0.5 ? 3 : 2, s: 1.5 + r() * 3})); })();
const half = (y: number) => { const p = [[340, 150], [440, 112], [540, 96], [640, 118], [730, 138], [800, 104]]; for (let i = 0; i < 5; i++) if (y <= p[i + 1][0]) { const f = Math.max(0, (y - p[i][0]) / (p[i + 1][0] - p[i][0])); return p[i][1] + (p[i + 1][1] - p[i][1]) * (f * f * (3 - 2 * f)); } return 90; };

export const M059TulipTea: React.FC = () => {
  const t = useT(), a = TAU * 3 * t, sx = Math.cos(a) * 62, sf = Math.sin(a);
  const cube = (ph: number) => (t + ph) % 1;
  return (
    <AbsoluteFill style={{background: '#cfe3e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbeedd" /><stop offset="0.5" stopColor="#cfe5ea" /><stop offset="1" stopColor="#9cc3d0" /></linearGradient>
          <linearGradient id="tea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0561c" /><stop offset="0.45" stopColor="#b52a0e" /><stop offset="1" stopColor="#7d1408" /></linearGradient>
          <linearGradient id="side" x1="0" x2="1"><stop offset="0" stopColor="#3b0502" stopOpacity="0.55" /><stop offset="0.25" stopColor="#ff9a4a" stopOpacity="0.5" /><stop offset="0.55" stopColor="#ff7a30" stopOpacity="0" /><stop offset="0.86" stopColor="#ffb066" stopOpacity="0.45" /><stop offset="1" stopColor="#3b0502" stopOpacity="0.5" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6fbfa" /><stop offset="1" stopColor="#c3d8dc" /></linearGradient>
          <linearGradient id="ag" x1="0" x2="1"><stop offset="0" stopColor="#8c98a0" /><stop offset="0.4" stopColor="#ffffff" /><stop offset="1" stopColor="#7d8890" /></linearGradient>
          <radialGradient id="bk"><stop offset="0.6" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.92" stopColor="#fff" stopOpacity="0.8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="ca"><stop offset="0" stopColor="#ff6a2a" stopOpacity="0.65" /><stop offset="1" stopColor="#ff6a2a" stopOpacity="0" /></radialGradient>
          <radialGradient id="st"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <clipPath id="in"><path d={GL(12)} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOK.map((b, i) => <circle key={i} cx={b.x} cy={b.y + wave(t, 1, b.ph) * 12} r={b.r} fill={b.c} opacity={0.24 + 0.14 * wave(t, b.k, b.ph)} />)}
        <path d="M1120 0H1160V770H1120ZM0 330H1920V352H0Z" fill="#fff" opacity={0.28} />
        <rect y={770} width={W} height={310} fill="url(#tb)" /><rect y={770} width={W} height={6} fill="#fff" />
        {/* piring */}
        <ellipse cx={CX + 70} cy={930} rx={440} ry={66} fill="#5f8794" opacity={0.35} /><ellipse cx={CX + 210} cy={925} rx={330} ry={44} fill="url(#ca)" />
        <ellipse cx={CX} cy={890} rx={352} ry={82} fill="#b3202a" /><ellipse cx={CX} cy={880} rx={352} ry={80} fill="#fffaf4" />
        {Array.from({length: 28}, (_, i) => { const q = (i / 28) * TAU; return <ellipse key={i} cx={CX + Math.cos(q) * 312} cy={880 + Math.sin(q) * 68} rx={15} ry={7} fill={i % 2 ? '#c5222d' : '#e0b04a'} transform={`rotate(${Math.cos(q) * Math.sin(q) * 26} ${CX + Math.cos(q) * 312} ${880 + Math.sin(q) * 68})`} />; })}
        <ellipse cx={CX} cy={872} rx={238} ry={48} fill="#e9dfd8" /><ellipse cx={CX} cy={866} rx={226} ry={43} fill="#fffaf4" /><ellipse cx={CX + 8} cy={862} rx={130} ry={24} fill="#8f2a18" opacity={0.45} />
        {/* gelas */}
        <path d={GL(0)} fill="#fff" opacity={0.32} />
        <g clipPath="url(#in)">
          <rect x={CX - 200} y={340} width={400} height={500} fill="url(#tea)" /><rect x={CX - 180} y={340} width={360} height={500} fill="url(#side)" />
          {Array.from({length: 9}, (_, i) => { const y = 390 + i * 46, h = half(y) - 8, q = (3 * t + i * 0.17) % 1; return <path key={i} d={`M${CX - h} ${y}A${h} ${h * 0.2} 0 0 0 ${CX + h} ${y}`} pathLength={1} stroke="#ffc07a" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="0.26 0.74" strokeDashoffset={-q} opacity={0.38} />; })}
          {/* sudu bawah air */}
          <g transform={`translate(${CX + sx} 0)`}><path d={`M${-sx * 0.2} 340L${sx * 0.35 - 5} 700H${sx * 0.35 + 6}L${-sx * 0.2 + 10} 340Z`} fill="#e9b48a" opacity={0.55 + 0.25 * sf} /><ellipse cx={sx * 0.35} cy={734} rx={18 + 8 * Math.abs(sf)} ry={40} fill="#efc09a" opacity={0.6 + 0.25 * sf} /></g>
          {MO.map((m, i) => { const q = TAU * (m.k * t + m.a), h = (half(m.y) - 12) * m.d; return <circle key={i} cx={CX + Math.cos(q) * h} cy={m.y + Math.sin(q) * h * 0.16} r={m.s} fill="#ffe0b0" opacity={0.35 + 0.3 * Math.sin(q)} />; })}
          {[0, 0.5].map((ph) => { const c = cube(ph); if (c < 0.12) return null; const f = Math.min(1, (c - 0.12) / 0.2), dis = Math.max(0, 1 - Math.max(0, c - 0.25) / 0.6), y = 350 + (1 - (1 - f) ** 2) * 408; const s = 26 * dis; return <g key={ph} transform={`translate(${CX - 42 + (ph ? 74 : 0) + Math.cos(a + ph) * 12 * f} ${y}) rotate(${f * 80 + ph * 40})`}><rect x={-s} y={-s} width={s * 2} height={s * 2} rx={6} fill="#ffe9d2" opacity={0.9} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} transform={`rotate(${-f * 80 - ph * 40})`} d={`M${-20 + k * 8} -10C${-30 + k * 12 + wave(t, 3, k * 0.2) * 10} -40 ${-10 + k * 6} -60 ${-22 + k * 10 + wave(t, 3, k * 0.3) * 14} -96`} stroke="#fff0dc" strokeWidth={4} fill="none" opacity={0.4 * dis * f} strokeLinecap="round" />)}</g>; })}
          <ellipse cx={CX} cy={342} rx={160} ry={25} fill="#f2803a" /><ellipse cx={CX} cy={345} rx={148} ry={20} fill="#c43c14" />
          {[0.9, 0.62, 0.34].map((k, i) => <ellipse key={i} cx={CX} cy={346 + i * 3} rx={148 * k} ry={19 * k} fill="none" stroke="#ffb878" strokeWidth={4} pathLength={1} strokeDasharray="0.3 0.2" strokeDashoffset={-((3 * t) % 1) - i * 0.2} opacity={0.75} />)}
        </g>
        {/* kiub gula di udara */}
        {[0, 0.5].map((ph) => { const c = cube(ph); return c < 0.12 ? <g key={ph} transform={`translate(${CX - 42 + (ph ? 74 : 0)} ${-60 + (c / 0.12) ** 2 * 410}) rotate(${c * 500 + ph * 40 - 60})`}><rect x={-26} y={-26} width={52} height={52} rx={6} fill="#fff" stroke="#cfd9dc" strokeWidth={3} /><path d="M-26 14H26V26H-26Z" fill="#dfe8ea" /></g> : null; })}
        {/* sudu atas */}
        <path d={`M${CX + sx - sx * 0.2 - 1} 346L${CX + sx * 0.3 + 128} 40Q${CX + sx * 0.3 + 142} 6 ${CX + sx * 0.3 + 160} 18Q${CX + sx * 0.3 + 172} 34 ${CX + sx * 0.3 + 148} 60L${CX + sx - sx * 0.2 + 11} 348Z`} fill="url(#ag)" stroke="#6f7b84" strokeWidth={1.5} />
        <path d={GL(0)} fill="none" stroke="#fff" strokeWidth={6} opacity={0.85} /><path d={GL(7)} fill="none" stroke="#7fa4b0" strokeWidth={2} opacity={0.6} />
        <ellipse cx={CX} cy={260} rx={176} ry={27} fill="none" stroke="#fff" strokeWidth={6} /><path d={`M${CX - 176} 260A176 27 0 0 0 ${CX + 176} 260`} stroke="#d9ad3c" strokeWidth={6} fill="none" />
        <path d={`M${CX - 146} 300C${CX - 140} 400 ${CX - 84} 450 ${CX - 84} 540C${CX - 84} 620 ${CX - 128} 660 ${CX - 124} 730`} stroke="#fff" strokeWidth={13} opacity={0.6} fill="none" strokeLinecap="round" /><path d={`M${CX + 128} 690Q${CX + 134} 750 ${CX + 98} 782`} stroke="#fff" strokeWidth={9} opacity={0.6} fill="none" strokeLinecap="round" />
        {Array.from({length: 7}, (_, i) => { const p = (t * 2 + i / 7) % 1; return <ellipse key={i} cx={CX - 20 + Math.sin(p * 5 + i) * 50 * p} cy={300 - p * 300} rx={36 + p * 80} ry={60 + p * 60} fill="url(#st)" opacity={Math.sin(p * Math.PI) * 0.7} />; })}
        {/* gula di piring */}
        {[[250, 850, 12], [318, 872, -16]].map((c, i) => <g key={i} transform={`translate(${CX + c[0]} ${c[1]})`}><path d="M-28 -34L4 -44L34 -30V6L2 18L-28 4Z" fill="#fff" /><path d="M-28 -34L2 -22L34 -30M2 -22V18" stroke="#c9d5d9" strokeWidth={3} fill="none" /><path d="M2 -22L34 -30V6L2 18Z" fill="#dbe5e8" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
