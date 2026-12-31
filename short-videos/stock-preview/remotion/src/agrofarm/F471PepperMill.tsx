import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Still life gelap: pengisar lada kayu dengan engkol loyang berputar, serbuk lada jatuh ke mangkuk seramik. */
const CX = 1230;
const CORN = (() => { const r = mulberry32(71); return Array.from({length: 46}, () => ({x: 420 + r() * 1440, y: 930 + r() * 120, s: 11 + r() * 7, a: r() * 360, c: r()})).filter((p) => Math.abs(p.x - CX) > 250 || p.y > 1010).sort((a, b) => a.y - b.y); })();
const DUST = (() => { const r = mulberry32(72); return Array.from({length: 150}, () => ({x: (r() - 0.5) * 2, p: r(), k: 7 + Math.floor(r() * 4), s: 1.4 + r() * 3.4, a: r() * 180, c: r()})); })();
const Pc: React.FC<{x: number; y: number; s: number; a: number; c: number}> = ({x, y, s, a, c}) => (
  <g transform={`translate(${x} ${y})`}><ellipse cx={s * 0.5} cy={s * 0.75} rx={s * 1.25} ry={s * 0.45} fill="#000" opacity={0.55} /><circle r={s} fill={c > 0.85 ? '#8a3526' : c > 0.75 ? '#c9b48a' : '#2b211c'} /><g transform={`rotate(${a}) scale(${s / 14})`}><path d="M-10 -3Q-5 -9 0 -4T9 -6M-11 4Q-4 -1 1 4T11 3M-6 11Q0 6 6 10" stroke={c > 0.75 ? '#f0d8ae' : '#7d685a'} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.85} /></g><circle cx={-s * 0.35} cy={-s * 0.4} r={s * 0.22} fill="#ffe6c4" opacity={0.55} /></g>
);

export const F471PepperMill: React.FC = () => {
  const t = useT(), a = TAU * t * 5, ex = Math.cos(a), ez = Math.sin(a), hx = CX + ex * 215, hy = 150 + ez * 46, sh = 2 * wave(t, 10);
  const knob = (<g transform={`translate(${hx} ${hy})`}><path d="M-7 -8V-46H7V-8Z" fill="#8a6326" /><path d="M-22 -40C-26 -84 -14 -108 0 -108C14 -108 26 -84 22 -40C12 -32 -12 -32 -22 -40Z" fill="url(#wood)" /><path d="M-12 -52C-14 -78 -10 -92 -4 -98" stroke="#ffd9a4" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.7} /></g>);
  const arm = (<g><path d={`M${CX} 138L${hx} ${hy - 6}`} stroke="#5b3d12" strokeWidth={24} strokeLinecap="round" /><path d={`M${CX} 134L${hx} ${hy - 10}`} stroke="url(#br)" strokeWidth={17} strokeLinecap="round" /><path d={`M${CX} 129L${hx} ${hy - 15}`} stroke="#fff0b8" strokeWidth={4} strokeLinecap="round" opacity={0.8} /></g>);
  return (
    <AbsoluteFill style={{background: '#14100f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.36" r="0.75"><stop offset="0" stopColor="#5d4b40" /><stop offset="0.45" stopColor="#2e2521" /><stop offset="1" stopColor="#0e0b0a" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3b29" /><stop offset="1" stopColor="#1c110c" /></linearGradient>
          <linearGradient id="wood"><stop offset="0" stopColor="#3a1a0c" /><stop offset="0.2" stopColor="#b26a38" /><stop offset="0.34" stopColor="#e6a468" /><stop offset="0.55" stopColor="#8d4a24" /><stop offset="0.85" stopColor="#4a2411" /><stop offset="1" stopColor="#7a4526" /></linearGradient>
          <linearGradient id="br"><stop offset="0" stopColor="#6b4915" /><stop offset="0.3" stopColor="#ffe9a0" /><stop offset="0.6" stopColor="#c08e34" /><stop offset="1" stopColor="#5b3d12" /></linearGradient>
          <linearGradient id="bowl"><stop offset="0" stopColor="#7e8c86" /><stop offset="0.28" stopColor="#f2f4ec" /><stop offset="0.6" stopColor="#c3cbc2" /><stop offset="1" stopColor="#59655f" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#000" stopOpacity="0.8" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd9a4" stopOpacity="0.2" /><stop offset="1" stopColor="#ffd9a4" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d="M520 -40L1120 -40L1720 900H900Z" fill="url(#ray)" opacity={0.24 + 0.08 * wave(t, 1)} />
        <rect y={860} width={W} height={220} fill="url(#tb)" /><path d="M0 860H1920" stroke="#a8754e" strokeWidth={3} opacity={0.5} />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M0 ${880 + i * 17}C500 ${874 + i * 17 + (i % 3) * 6} 1200 ${890 + i * 16} 1920 ${878 + i * 17}`} stroke="#0e0705" strokeWidth={2} fill="none" opacity={0.35} />)}
        {/* engkol belakang */}
        {ez < 0 && <g>{knob}{arm}</g>}
        <ellipse cx={CX + 70} cy={948} rx={430} ry={50} fill="url(#sh)" />
        {/* dudukan besi tiga kaki */}
        <path d={`M${CX - 128} 640L${CX - 232} 930M${CX + 128} 640L${CX + 232} 930`} stroke="#120d0b" strokeWidth={22} strokeLinecap="round" /><path d={`M${CX - 132} 640L${CX - 237} 926M${CX + 124} 640L${CX + 227} 926`} stroke="#8a6a4e" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        {/* mangkuk dan timbunan */}
        <path d={`M${CX - 172} 838C${CX - 166} 920 ${CX - 100} 950 ${CX} 950C${CX + 100} 950 ${CX + 166} 920 ${CX + 172} 838Z`} fill="url(#bowl)" /><ellipse cx={CX} cy={838} rx={172} ry={38} fill="#eef1e8" /><ellipse cx={CX} cy={841} rx={158} ry={32} fill="#4b544f" />
        <path d={`M${CX - 146} 848C${CX - 90} 840 ${CX - 50} ${792 + sh} ${CX} ${784 + sh}C${CX + 50} ${792 + sh} ${CX + 90} 840 ${CX + 146} 848C${CX + 90} 878 ${CX - 90} 878 ${CX - 146} 848Z`} fill="#3a2d26" />
        {Array.from({length: 120}, (_, i) => { const u = ((i * 61) % 240) / 120 - 1, x = CX + u * 132, y0 = 848 - 60 * Math.max(0, 1 - Math.abs(u) * 1.15), y = y0 + ((i * 37) % 30) * (1 - Math.abs(u)) + 4 + sh * (1 - Math.abs(u)); return <rect key={i} x={x} y={y} width={4 + (i % 4)} height={3 + (i % 3)} transform={`rotate(${i * 47} ${x} ${y})`} fill={['#7d6756', '#1c1512', '#a98f74', '#57473c', '#d9c39c'][i % 5]} />; })}
        <path d={`M${CX - 172} 842C${CX - 166} 920 ${CX - 100} 950 ${CX} 950C${CX + 100} 950 ${CX + 166} 920 ${CX + 172} 842C${CX + 120} 886 ${CX - 120} 886 ${CX - 172} 842Z`} fill="url(#bowl)" /><path d={`M${CX - 150} 892C${CX - 90} 922 ${CX + 90} 922 ${CX + 150} 892`} stroke="#3d6c74" strokeWidth={9} fill="none" /><path d={`M${CX - 138} 912C${CX - 80} 936 ${CX + 80} 936 ${CX + 138} 912`} stroke="#3d6c74" strokeWidth={4} fill="none" />
        {/* serbuk jatuh */}
        {DUST.map((d, i) => { const q = (d.p + t * d.k) % 1, y = 684 + 116 * (q * 0.5 + q * q * 0.5), x = CX + d.x * (26 + 40 * q); return <rect key={i} x={x} y={y} width={d.s * 1.4} height={d.s} transform={`rotate(${d.a + 360 * q} ${x} ${y})`} fill={d.c > 0.7 ? '#d9c39c' : d.c > 0.4 ? '#8d7560' : '#1d1613'} opacity={Math.min(1, q * 8) * Math.min(1, (1 - q) * 6)} />; })}
        {/* badan pengisar */}
        <path d={`M${CX - 150} 624H${CX + 150}L${CX + 138} 664H${CX - 138}Z`} fill="url(#br)" /><path d={`M${CX - 60} 664H${CX + 60}L${CX + 40} 690H${CX - 40}Z`} fill="url(#br)" /><ellipse cx={CX} cy={690} rx={40} ry={7} fill="#1a0f07" />
        <path d={`M${CX - 142} 626C${CX - 150} 560 ${CX - 88} 520 ${CX - 84} 460C${CX - 82} 410 ${CX - 132} 390 ${CX - 128} 330C${CX - 124} 290 ${CX - 90} 270 ${CX - 84} 250H${CX + 84}C${CX + 90} 270 ${CX + 124} 290 ${CX + 128} 330C${CX + 132} 390 ${CX + 82} 410 ${CX + 84} 460C${CX + 88} 520 ${CX + 150} 560 ${CX + 142} 626Z`} fill="url(#wood)" />
        {[-70, -28, 26, 74].map((x, i) => <path key={i} d={`M${CX + x * 1.5} 616C${CX + x * 1.4} 550 ${CX + x * 0.8} 520 ${CX + x * 0.8} 460C${CX + x * 0.8} 400 ${CX + x * 1.3} 380 ${CX + x * 1.2} 320C${CX + x * 1.1} 290 ${CX + x * 0.8} 270 ${CX + x * 0.8} 256`} stroke="#3a1a0c" strokeWidth={3} fill="none" opacity={0.35} />)}
        {[[462, 86], [330, 130], [600, 146]].map(([y, r]) => <path key={y} d={`M${CX - r} ${y}A${r} ${r * 0.13} 0 0 0 ${CX + r} ${y}`} stroke="#2d1408" strokeWidth={8} fill="none" opacity={0.7} />)}
        <path d={`M${CX - 112} 340C${CX - 116} 380 ${CX - 66} 410 ${CX - 66} 462C${CX - 68} 520 ${CX - 120} 560 ${CX - 122} 604`} stroke="#ffe0b4" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.42} />
        {/* kubah loyang */}
        <path d={`M${CX - 96} 252C${CX - 96} 190 ${CX - 52} 166 ${CX} 166C${CX + 52} 166 ${CX + 96} 190 ${CX + 96} 252C${CX + 50} 268 ${CX - 50} 268 ${CX - 96} 252Z`} fill="url(#br)" /><path d={`M${CX - 98} 250C${CX - 50} 266 ${CX + 50} 266 ${CX + 98} 250`} stroke="#5b3d12" strokeWidth={7} fill="none" /><rect x={CX - 14} y={126} width={28} height={46} fill="url(#br)" /><ellipse cx={CX} cy={130} rx={26} ry={12} fill="#ffe9a0" /><ellipse cx={CX} cy={128} rx={15} ry={6} fill="#a87a2a" />
        {ez >= 0 && <g>{arm}{knob}</g>}
        {CORN.map((c, i) => <Pc key={i} {...c} />)}
        {/* daun rosemary */}
        <g transform="translate(330 1010) rotate(-14)">{Array.from({length: 17}, (_, i) => [-1, 1].map((d) => <path key={`${i}${d}`} d={`M${i * 20} 0Q${i * 20 + 18} ${d * 12} ${i * 20 + 34} ${d * 34}Q${i * 20 + 8} ${d * 24} ${i * 20} 0Z`} fill={d > 0 ? '#3f5f3d' : '#6f9360'} />))}<path d="M-20 0H370" stroke="#6b4a2c" strokeWidth={6} strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
