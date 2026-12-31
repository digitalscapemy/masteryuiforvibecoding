import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dari bawah payung cendawan: insang memancar bercahaya, spora gugur berpusar dalam sinar hutan senja. */
const CX = 1230, CY = 330, RX = 690, RY = 250, N = 120;
const r = mulberry32(434);
const gill = Array.from({length: N}, (_, i) => ({a: (i / N) * TAU, j: r(), s: i % 4 === 1 ? 0.5 : i % 2 ? 0.34 : 0.17}));
const bok = Array.from({length: 40}, () => ({x: r() * W, y: 260 + r() * 760, s: 20 + r() * 90, p: r(), o: 0.1 + r() * 0.4, c: r() > 0.5}));
const sp = Array.from({length: 210}, (_, i) => ({a: r() * TAU, d: 0.24 + 0.7 * Math.sqrt(r()), p: r(), s: 1.6 + r() * r() * 7, k: 1 + (i % 2), w: r(), dr: (r() - 0.62) * 420}));
const trunk = [[90, 90], [300, 54], [520, 70], [1690, 100], [1880, 70], [820, 36]];

export const F434GillSpores: React.FC = () => {
  const t = useT();
  const P = (a: number, k: number) => [CX + Math.cos(a) * RX * k, CY + Math.sin(a) * RY * k + (1 - k) * -46];
  return (
    <AbsoluteFill style={{background: '#1c1110'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a100f" /><stop offset="0.45" stopColor="#53301c" /><stop offset="0.72" stopColor="#b3692a" /><stop offset="1" stopColor="#2b1710" /></linearGradient>
          <radialGradient id="sun" cx="0.5" cy="0.62" r="0.55"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.9" /><stop offset="0.3" stopColor="#f7ae4c" stopOpacity="0.5" /><stop offset="1" stopColor="#f7ae4c" stopOpacity="0" /></radialGradient>
          <radialGradient id="b1"><stop offset="0" stopColor="#ffdf94" stopOpacity="0.75" /><stop offset="0.85" stopColor="#ffc864" stopOpacity="0.5" /><stop offset="1" stopColor="#ffc864" stopOpacity="0" /></radialGradient><radialGradient id="b2"><stop offset="0" stopColor="#c7d870" stopOpacity="0.5" /><stop offset="0.85" stopColor="#93ad48" stopOpacity="0.4" /><stop offset="1" stopColor="#93ad48" stopOpacity="0" /></radialGradient>
          <radialGradient id="un" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform={`translate(${CX} ${CY + 40}) scale(${RX} ${RY})`}><stop offset="0" stopColor="#6d3420" /><stop offset="0.35" stopColor="#c9843f" /><stop offset="0.8" stopColor="#ffd890" /><stop offset="1" stopColor="#fff0bf" /></radialGradient>
          <linearGradient id="cap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3c0c12" /><stop offset="0.6" stopColor="#a31f22" /><stop offset="1" stopColor="#ff7a3c" /></linearGradient>
          <linearGradient id="stm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe2ae" /><stop offset="0.16" stopColor="#d9a468" /><stop offset="0.6" stopColor="#7d4a2c" /><stop offset="0.9" stopColor="#4a2618" /><stop offset="1" stopColor="#d98b48" /></linearGradient>
          <linearGradient id="ssh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b120c" stopOpacity="0.75" /><stop offset="0.35" stopColor="#2b120c" stopOpacity="0" /></linearGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe5a4" stopOpacity="0" /><stop offset="0.5" stopColor="#ffe5a4" stopOpacity="0.22" /><stop offset="1" stopColor="#ffe5a4" stopOpacity="0" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#120a0a" stopOpacity="0.72" /><stop offset="0.36" stopColor="#120a0a" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {trunk.map(([x, w], i) => <path key={i} d={`M${x - w * 0.4} -10C${x - w * 0.3} 400 ${x - w * 0.5} 800 ${x - w * 0.9} 1090H${x + w * 0.9}C${x + w * 0.5} 800 ${x + w * 0.3} 400 ${x + w * 0.4} -10Z`} fill="#24120e" opacity={0.62} />)}
        <rect width={W} height={H} fill="url(#sun)" />
        {bok.map((b, i) => <circle key={i} cx={b.x + 16 * wave(t, 1, b.p)} cy={b.y + 12 * wave(t, 1, b.p + 0.3)} r={b.s} fill={`url(#${b.c ? 'b1' : 'b2'})`} opacity={b.o * (1 + 0.35 * wave(t, 2, b.p)) * (b.x < 620 ? 0.5 : 1)} />)}
        <rect width={W} height={H} fill="url(#lt)" />
        {/* topi */}
        <path d={`M${CX - RX - 16} ${CY + 6}C${CX - RX - 10} ${CY - 330} ${CX - 330} ${CY - 520} ${CX} ${CY - 530}C${CX + 330} ${CY - 520} ${CX + RX + 10} ${CY - 330} ${CX + RX + 16} ${CY + 6}C${CX + RX} ${CY + 290} ${CX - RX} ${CY + 290} ${CX - RX - 16} ${CY + 6}Z`} fill="url(#cap)" />
        {[[-560, -120, 40, 26], [-420, -230, 56, 36], [430, -210, 60, 38], [590, -90, 36, 26], [-640, -20, 26, 18], [660, -4, 24, 18]].map(([x, y, a, b], i) => <ellipse key={i} cx={CX + x} cy={CY + y} rx={a} ry={b} fill="#ffd9a4" opacity={0.75} transform={`rotate(${x * 0.05} ${CX + x} ${CY + y})`} />)}
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="url(#un)" />
        {gill.map((g, i) => { const w = (TAU / N) * 0.36, a = g.a + 0.004 * wave(t, 1, g.j), o1 = P(a - w, 0.985), o2 = P(a + w, 0.985), i1 = P(a, g.s), sh = 0.5 + 0.5 * Math.cos(a - 2.3), gl = Math.max(0, wave(t, 2, -a / TAU * 2)); return <g key={i}><path d={`M${o1}L${i1}L${o2}Z`} fill={`rgb(${92 + 70 * sh},${40 + 42 * sh},${22 + 22 * sh})`} opacity={0.85} /><path d={`M${o1}L${i1}`} stroke="#fff2c4" strokeWidth={2.6} opacity={0.35 + 0.35 * (1 - sh) + 0.3 * gl} /></g>; })}
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#fff0c0" strokeWidth={6} opacity={0.75} /><ellipse cx={CX} cy={CY + 3} rx={RX + 11} ry={RY + 9} fill="none" stroke="#ff9a4c" strokeWidth={8} opacity={0.65} />
        {/* spora belakang tangkai + tangkai */}
        {[0, 1].map((front) => <g key={front}>
          {front === 1 && <g><path d={`M${CX - 86} ${CY - 26}C${CX - 74} ${CY + 200} ${CX - 78} ${CY + 480} ${CX - 122} 1090H${CX + 128}C${CX + 84} ${CY + 480} ${CX + 76} ${CY + 200} ${CX + 88} ${CY - 26}C${CX + 40} ${CY - 56} ${CX - 40} ${CY - 56} ${CX - 86} ${CY - 26}Z`} fill="url(#stm)" />{Array.from({length: 15}, (_, i) => <path key={i} d={`M${CX - 74 + i * 10.6} ${CY + 40}C${CX - 68 + i * 10} ${CY + 300} ${CX - 74 + i * 10.4} ${CY + 520} ${CX - 104 + i * 15} 1090`} stroke={i % 2 ? '#ffdca4' : '#3f2015'} strokeOpacity={0.22} strokeWidth={4} fill="none" />)}
            <path d={`M${CX - 84} ${CY + 190}C${CX - 150} ${CY + 210} ${CX - 164} ${CY + 270} ${CX - 146} ${CY + 296}C${CX - 110} ${CY + 270} ${CX - 80} ${CY + 306} ${CX - 40} ${CY + 290}C${CX} ${CY + 316} ${CX + 50} ${CY + 280} ${CX + 86} ${CY + 306}C${CX + 116} ${CY + 280} ${CX + 140} ${CY + 296} ${CX + 156} ${CY + 280}C${CX + 160} ${CY + 230} ${CX + 126} ${CY + 200} ${CX + 82} ${CY + 190}C${CX + 30} ${CY + 210} ${CX - 30} ${CY + 210} ${CX - 84} ${CY + 190}Z`} fill="#f2c98c" /><path d={Array.from({length: 17}, (_, i) => `M${CX - 78 + i * 10} ${CY + 200}L${CX - 138 + i * 17} ${CY + 284}`).join('')} stroke="#8a4f2c" strokeOpacity={0.5} strokeWidth={3} /><path d={`M${CX - 86} ${CY - 26}C${CX - 74} ${CY + 200} ${CX - 78} ${CY + 480} ${CX - 122} 1090H${CX + 128}C${CX + 84} ${CY + 480} ${CX + 76} ${CY + 200} ${CX + 88} ${CY - 26}C${CX + 40} ${CY - 56} ${CX - 40} ${CY - 56} ${CX - 86} ${CY - 26}Z`} fill="url(#ssh)" /></g>}
          {sp.map((s, i) => { const z = Math.sin(s.a); if ((z > -0.1 ? 1 : 0) !== front) return null; const p = (t * s.k + s.p) % 1, x = CX + Math.cos(s.a) * RX * s.d + s.dr * p * p + 34 * Math.sin(p * 9 + s.w * 6) * p, y = CY + z * RY * s.d + p * (560 + 260 * s.w) + 20 * p * Math.sin(p * 14 + i), o = Math.min(1, p * 6) * Math.min(1, (1 - p) * 3), q = s.s * (0.75 + 0.35 * z); return <g key={i} opacity={o}><circle cx={x} cy={y} r={q * 2.6} fill="#ffd27a" opacity={0.22} /><circle cx={x} cy={y} r={q} fill={i % 3 ? '#ffe9b4' : '#fff8e2'} /></g>; })}
        </g>)}
        {[0, 1, 2].map((i) => <path key={i} transform={`translate(${980 + i * 190 + 30 * wave(t, 1, i * 0.3)} 380) rotate(${22 - i * 16})`} d="M-40 0H40L120 900H-120Z" fill="url(#ray)" opacity={0.7 + 0.3 * wave(t, 2, i * 0.3)} />)}
        {/* lumut depan */}
        <path d="M0 1080V1000C120 960 240 990 360 976C520 950 700 1010 900 1000C1100 990 1300 1020 1500 990C1660 970 1800 1000 1920 976V1080Z" fill="#160d0a" />{Array.from({length: 70}, (_, i) => { const x = i * 28, h = 26 + ((i * 47) % 60), b = 6 * wave(t, 2, i * 0.06); return <path key={i} d={`M${x} 1040Q${x + 2} ${1010 - h * 0.4} ${x + b} ${1000 - h}`} stroke={i % 4 ? '#160d0a' : '#3a3116'} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
