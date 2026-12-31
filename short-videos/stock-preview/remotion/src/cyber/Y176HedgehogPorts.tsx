import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Storybook: landak yang durinya kabel rangkaian; duri mengembang bila bernafas dan lampu palam merambat dari kepala ke ekor. */
const r0 = mulberry32(176);
const CX = 1290, CY = 720;
const COL = ['#e8743b', '#f0b545', '#4fb3a5', '#6f8fe0', '#d9577a'];
// duri: tiga lapis, dari belakang ke depan
const SP = [0, 1, 2].flatMap((l) => { const n = [23, 19, 14][l]; return Array.from({length: n}, (_, i) => { const u = i / (n - 1); return {l, u, a: -172 + u * 168 + (r0() - 0.5) * 6, len: [330, 262, 190][l] * (0.92 + r0() * 0.16), c: COL[(i * 2 + l) % 5], b: (r0() - 0.5) * 26}; }); });
const STAR = Array.from({length: 70}, () => ({x: r0() * W, y: r0() * 560, r: 1.2 + r0() * 2.4, p: r0(), k: 1 + Math.floor(r0() * 3)}));
const LEAF = Array.from({length: 20}, () => ({x: r0() * W, p: r0(), s: 0.7 + r0() * 0.7, c: ['#d8683a', '#e9a53c', '#a8483c'][Math.floor(r0() * 3)], d: r0(), q: r0() > 0.5 ? 1 : -1}));
const GL = Array.from({length: 60}, (_, i) => ({x: (i / 59) * 1960 - 20 + r0() * 20, y: 900 + r0() * 150, a: r0() * 360, s: 0.8 + r0() * 0.8, c: ['#b8502f', '#d98a35', '#8a3b34', '#c96a35'][i % 4]}));
const TR = [60, 330, 560, 1010, 1640, 1850].map((x, i) => ({x, w: 46 + (i * 37) % 40}));
const LF = 'M0 -20C14 -12 16 6 0 22C-16 6 -14 -12 0 -20Z';

export const Y176HedgehogPorts: React.FC = () => {
  const t = useT(), br = wave(t, 2), puff = 1 + 0.045 * br, sniff = wave(t, 4) * 3, bl = Math.exp(-(((((t * 2 + 0.3) % 1) - 0.5) / 0.03) ** 2));
  return (
    <AbsoluteFill style={{background: '#1d2350'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#151a42" /><stop offset=".6" stopColor="#343a7c" /><stop offset="1" stopColor="#6b568f" /></linearGradient>
          <radialGradient id="mo"><stop offset=".3" stopColor="#ffeec2" stopOpacity=".5" /><stop offset="1" stopColor="#ffeec2" stopOpacity="0" /></radialGradient>
          <radialGradient id="bd" cx=".4" cy=".25" r=".9"><stop offset="0" stopColor="#6b4a4a" /><stop offset="1" stopColor="#35233a" /></radialGradient>
          <linearGradient id="fc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d2a4" /><stop offset="1" stopColor="#d79c6c" /></linearGradient>
          <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3550" /><stop offset="1" stopColor="#2a1c3a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff3d6" opacity={0.5 + 0.4 * wave(t, s.k, s.p)} />)}
        <circle cx={470} cy={270} r={330} fill="url(#mo)" /><circle cx={470} cy={270} r={104} fill="#ffeec2" /><circle cx={440} cy={245} r={20} fill="#f1d79c" opacity={0.7} /><circle cx={505} cy={305} r={28} fill="#f1d79c" opacity={0.6} /><circle cx={500} cy={225} r={11} fill="#f1d79c" opacity={0.7} />
        <path d="M0 760C260 640 480 700 760 690C1080 670 1400 600 1920 720V1080H0Z" fill="#3a3a74" />
        {TR.map((q, i) => <g key={i}><path d={`M${q.x - q.w / 2} 900C${q.x - q.w * 0.3} 600 ${q.x - q.w * 0.36} 300 ${q.x - q.w * 0.3} -10H${q.x + q.w * 0.3}C${q.x + q.w * 0.36} 300 ${q.x + q.w * 0.3} 600 ${q.x + q.w / 2} 900Z`} fill="#262a5c" /><path d={`M${q.x} ${230 + i * 30}q${i % 2 ? 80 : -80} -40 ${i % 2 ? 130 : -130} -130`} stroke="#262a5c" strokeWidth={15} fill="none" strokeLinecap="round" /></g>)}
        <path d="M0 860C300 800 640 870 960 850C1300 820 1620 850 1920 830V1080H0Z" fill="url(#gr)" />
        {GL.slice(0, 26).map((g, i) => <path key={i} d={LF} transform={`translate(${g.x * 2.2 - 40} ${g.y - 30}) rotate(${g.a}) scale(${g.s})`} fill={g.c} />)}
        {/* cendawan */}
        {[[830, 905, 1], [905, 930, 0.66], [1770, 910, 0.95]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-15 0C-10 -40 -12 -50 -12 -66H12C12 -50 10 -40 15 0Z" fill="#f2dfc0" /><path d="M-62 -58C-56 -122 56 -122 62 -58Q0 -44 -62 -58Z" fill="#cf4b43" /><circle cx={-24} cy={-82} r={9} fill="#ffe9cf" /><circle cx={12} cy={-94} r={7} fill="#ffe9cf" /><circle cx={34} cy={-72} r={8} fill="#ffe9cf" /></g>)}
        <ellipse cx={CX + 10} cy={932} rx={410} ry={34} fill="#17112b" opacity={0.55} />
        {/* duri kabel */}
        {SP.map((s, i) => {
          const a = ((s.a + wave(t, 2, s.u * 0.5) * 2.2) * Math.PI) / 180, L = s.len * puff, bx = CX + 20 + Math.cos(a) * 150, by = CY + 60 + Math.sin(a) * 100, ex = CX + 20 + Math.cos(a) * (150 + L), ey = CY + 60 + Math.sin(a) * (92 + L), nx = -Math.sin(a) * s.b, ny = Math.cos(a) * s.b, mx = (bx + ex) / 2 + nx, my = (by + ey) / 2 + ny, g = (Math.atan2(ey - my, ex - mx) * 180) / Math.PI, on = Math.max(0, Math.cos(TAU * (t * 3 - s.u * 1.2 - s.l * 0.12))) ** 4;
          const d = `M${bx.toFixed(1)} ${by.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
          return <g key={i}><path d={d} stroke="#22162f" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={d} stroke={s.c} strokeWidth={14} fill="none" /><path d={d} stroke="#fff" strokeWidth={3} fill="none" opacity={0.3} transform="translate(-2 -3)" /><g transform={`translate(${ex} ${ey}) rotate(${g})`}><circle cx={20} r={44} fill="#8dffd0" opacity={on * 0.28} /><rect x={-10} y={-12} width={18} height={24} rx={4} fill={s.c} stroke="#22162f" strokeWidth={3.5} /><rect x={6} y={-15} width={36} height={30} rx={4} fill="#eef3f6" stroke="#22162f" strokeWidth={3.5} />{[-8, -2.7, 2.7, 8].map((y) => <path key={y} d={`M26 ${y}H40`} stroke="#d9a02c" strokeWidth={2.8} />)}<circle cx={16} r={4.6} fill={on > 0.25 ? '#2fe6a0' : '#5d6f78'} /></g></g>;
        })}
        {/* badan + muka menghadap kiri */}
        <g transform={`translate(0 ${-br * 3})`}>
          <path d={`M${CX - 250} ${CY + 90}C${CX - 240} ${CY - 80} ${CX - 60} ${CY - 120} ${CX + 60} ${CY - 100}C${CX + 220} ${CY - 70} ${CX + 290} ${CY + 60} ${CX + 262} ${CY + 170}C${CX + 220} ${CY + 220} ${CX - 180} ${CY + 220} ${CX - 230} ${CY + 170}Z`} fill="url(#bd)" stroke="#22162f" strokeWidth={6} />
          {Array.from({length: 34}, (_, i) => { const x = CX - 60 + (i % 9) * 34 + (Math.floor(i / 9) % 2) * 16, y = CY - 60 + Math.floor(i / 9) * 50; return <path key={i} d={`M${x} ${y}l15 -23`} stroke={COL[i % 5]} strokeWidth={7} strokeLinecap="round" opacity={0.75} />; })}
        </g>
        {[[CX - 130, 0], [CX + 150, 1]].map(([x], i) => <path key={i} d={`M${x - 46} 925C${x - 50} 890 ${x - 20} 872 ${x + 12} 876C${x + 44} 880 ${x + 50} 910 ${x + 44} 925Z`} fill="#d79c6c" stroke="#22162f" strokeWidth={6} />)}
        <g transform={`translate(${sniff * 0.6} ${-br * 3 + sniff * 0.5})`}>
          <path d={`M${CX - 130} ${CY - 40}C${CX - 60} ${CY + 30} ${CX - 60} ${CY + 130} ${CX - 130} ${CY + 180}C${CX - 220} ${CY + 200} ${CX - 330} ${CY + 170} ${CX - 420} ${CY + 122}C${CX - 440} ${CY + 104} ${CX - 420} ${CY + 82} ${CX - 396} ${CY + 82}C${CX - 320} ${CY + 60} ${CX - 280} ${CY - 60} ${CX - 130} ${CY - 40}Z`} fill="url(#fc)" stroke="#22162f" strokeWidth={6} />
          <path d={`M${CX - 160} ${CY - 34}C${CX - 180} ${CY - 90} ${CX - 100} ${CY - 100} ${CX - 100} ${CY - 34}C${CX - 104} ${CY - 6} ${CX - 146} ${CY - 6} ${CX - 160} ${CY - 34}Z`} fill="#d79c6c" stroke="#22162f" strokeWidth={6} /><path d={`M${CX - 146} ${CY - 38}C${CX - 150} ${CY - 70} ${CX - 116} ${CY - 72} ${CX - 116} ${CY - 38}Z`} fill="#c9705f" />
          <ellipse cx={CX - 422} cy={CY + 96} rx={25} ry={21} fill="#22162f" /><ellipse cx={CX - 429} cy={CY + 88} rx={8} ry={5} fill="#fff" opacity={0.8} />
          <g transform={`translate(${CX - 256} ${CY + 48}) scale(1 ${1 - bl * 0.92})`}><circle r={21} fill="#22162f" /><circle cx={-7} cy={-8} r={7} fill="#fff" /></g>
          <circle cx={CX - 200} cy={CY + 110} r={30} fill="#e8743b" opacity={0.35} /><path d={`M${CX - 370} ${CY + 146}Q${CX - 320} ${CY + 172} ${CX - 280} ${CY + 142}`} stroke="#22162f" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        {GL.map((g, i) => <path key={i} d={LF} transform={`translate(${g.x} ${g.y + 60}) rotate(${g.a}) scale(${g.s * 1.35})`} fill={g.c} />)}
        {LEAF.map((l, i) => { const u = (t + l.p) % 1; return <g key={i} transform={`translate(${l.x + Math.sin(TAU * (u * 2 + l.d)) * 70} ${u * 1180 - 50}) rotate(${l.q * u * 720 + l.d * 360}) scale(${l.s} ${l.s * (0.45 + 0.55 * Math.abs(Math.cos(TAU * (u * 2 + l.d))))})`}><path d={LF} fill={l.c} /><path d="M0 -16V28" stroke="#5a2a24" strokeWidth={2.4} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
