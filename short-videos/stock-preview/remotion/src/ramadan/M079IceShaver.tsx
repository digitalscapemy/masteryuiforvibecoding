import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mainan pastel: mesin kisar ais, bongkah berputar, salji jatuh ke mangkuk air batu campur. */
const CX = 1240;
const FALL = (() => { const r = mulberry32(3); return Array.from({length: 90}, () => ({x: (r() - 0.5) * 150, dx: (r() - 0.5) * 250, ph: r(), k: 2 + Math.floor(r() * 3), s: 5 + r() * 9})); })();
const PUFF = (() => { const r = mulberry32(13); return Array.from({length: 74}, () => { const f = r(), w = (1 - f) * 205; return {x: (r() - 0.5) * 2 * w, y: 820 - f * 205, s: 30 + r() * 24 * (1 - f * 0.5), ph: r()}; }).sort((a, b) => a.y - b.y); })();
const TOP = [[-160, 806, 'j'], [-100, 830, 'r'], [-36, 838, 'j'], [30, 836, 'c'], [98, 828, 'g'], [158, 806, 'r'], [-128, 770, 'g'], [128, 772, 'j'], [66, 800, 'r'], [-66, 804, 'c']] as const;

export const M079IceShaver: React.FC = () => {
  const t = useT(), a = TAU * 0.25 * 6 * t, crank = TAU * 3 * t;
  const cor = [0, 1, 2, 3].map((i) => { const q = a % (TAU / 4) + (i * TAU) / 4 + 0.3; return [Math.cos(q) * 128, Math.sin(q) * 34]; });
  const faces = [0, 1, 2, 3].map((i) => { const p = cor[i], q = cor[(i + 1) % 4], nx = (p[0] + q[0]) / 2, nz = (p[1] + q[1]) / 2; return {p, q, nx, nz}; }).filter((f) => f.nz > 0);
  return (
    <AbsoluteFill style={{background: '#ffd9e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6ee" /><stop offset="1" stopColor="#ffc6d8" /></linearGradient>
          <linearGradient id="mint" x1="0" x2="1"><stop offset="0" stopColor="#6fcdb6" /><stop offset="0.25" stopColor="#c9f5e6" /><stop offset="0.6" stopColor="#8fe0ca" /><stop offset="1" stopColor="#4fae98" /></linearGradient>
          <linearGradient id="yel" x1="0" x2="1"><stop offset="0" stopColor="#f2b63c" /><stop offset="0.3" stopColor="#fff0b0" /><stop offset="1" stopColor="#e89c22" /></linearGradient>
          <radialGradient id="snow" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#eef6ff" /><stop offset="1" stopColor="#bcd3ee" /></radialGradient>
          <linearGradient id="bowl" x1="0" x2="1"><stop offset="0" stopColor="#7f9df0" /><stop offset="0.28" stopColor="#dbe6ff" /><stop offset="0.65" stopColor="#9fb8f8" /><stop offset="1" stopColor="#6482da" /></linearGradient>
          <radialGradient id="cor" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffb0a0" /><stop offset="1" stopColor="#e8503c" /></radialGradient>
          <radialGradient id="sh"><stop offset="0.3" stopColor="#c25a86" stopOpacity="0.5" /><stop offset="1" stopColor="#c25a86" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={960} cy={1120} rx={1500} ry={260} fill="#fff0f5" />
        {[[260, 250, 74], [560, 150, 46], [1700, 210, 60]].map((c, i) => <g key={i} transform={`translate(${c[0] + wave(t, 1, i * 0.3) * 18} ${c[1]})`} opacity={0.75}><circle r={c[2]} fill="url(#snow)" /><circle cx={-c[2] * 1.05} cy={c[2] * 0.3} r={c[2] * 0.7} fill="url(#snow)" /><circle cx={c[2] * 1.1} cy={c[2] * 0.26} r={c[2] * 0.76} fill="url(#snow)" /></g>)}
        <ellipse cx={CX + 40} cy={1000} rx={470} ry={52} fill="url(#sh)" />
        {/* badan mesin */}
        <rect x={CX - 330} y={940} width={660} height={62} rx={31} fill="url(#mint)" />
        <path d={`M${CX + 190} 960V320Q${CX + 190} 170 ${CX + 40} 170H${CX - 60}Q${CX - 130} 170 ${CX - 130} 240H${CX + 20}Q${CX + 90} 240 ${CX + 90} 330V960Z`} fill="url(#mint)" /><path d={`M${CX + 120} 900V330Q${CX + 116} 226 ${CX + 30} 206`} stroke="#e9fff8" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.75} />
        {[420, 520, 620].map((y, i) => <circle key={i} cx={CX + 150} cy={y} r={13} fill="#ff8fb0" />)}
        {/* engkol */}
        <g transform={`translate(${CX + 196} 330)`}><rect x={-10} y={-20} width={70} height={40} rx={12} fill="url(#yel)" /><g transform="translate(66 0) scale(0.34 1)"><circle r={132} fill="none" stroke="#e8503c" strokeWidth={34} /><circle r={132} fill="none" stroke="#ff9c86" strokeWidth={13} />{[0, 1, 2].map((i) => <rect key={i} x={-10} y={-128} width={20} height={256} rx={8} fill="#e8503c" transform={`rotate(${(crank * 180) / Math.PI + i * 60})`} />)}<circle r={32} fill="url(#yel)" /></g><g transform={`translate(${66 + Math.cos(crank) * 45} ${Math.sin(crank) * 132})`}><rect x={-6} y={-15} width={84} height={30} rx={15} fill="url(#yel)" /></g></g>
        {/* skru tekan */}
        <rect x={CX - 34} y={96} width={28} height={250} rx={8} fill="#cfd8e6" />{Array.from({length: 13}, (_, i) => { const y = 100 + ((i * 20 + 20 * 6 * t) % 240); return <path key={i} d={`M${CX - 38} ${y + 6}L${CX - 2} ${y - 6}`} stroke="#93a2bb" strokeWidth={6} strokeLinecap="round" />; })}<circle cx={CX - 20} cy={86} r={31} fill="url(#cor)" />
        <ellipse cx={CX - 20} cy={352} rx={118} ry={30} fill="#e89c22" /><ellipse cx={CX - 20} cy={340} rx={118} ry={30} fill="url(#yel)" />
        {/* bongkah ais */}
        <g transform={`translate(${CX - 20} 0)`}>{faces.map((f, i) => { const l = 0.5 - f.nx / 200; return <g key={i}><path d={`M${f.p[0]} ${362 + f.p[1]}L${f.q[0]} ${362 + f.q[1]}V${540 + f.q[1]}L${f.p[0]} ${540 + f.p[1]}Z`} fill={`rgb(${Math.round(150 + l * 80)},${Math.round(205 + l * 40)},250)`} stroke="#fff" strokeWidth={7} strokeLinejoin="round" /><path d={`M${f.p[0] * 0.7 + f.q[0] * 0.3} ${396 + f.p[1] * 0.7 + f.q[1] * 0.3}V${470}M${f.p[0] * 0.5 + f.q[0] * 0.5} ${410 + f.nz}V${440 + f.nz}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} /></g>; })}<path d={`M${cor.map((c) => `${c[0]} ${362 + c[1]}`).join('L')}Z`} fill="#e6f7ff" stroke="#fff" strokeWidth={6} strokeLinejoin="round" /></g>
        <ellipse cx={CX - 20} cy={572} rx={172} ry={38} fill="#4fae98" /><ellipse cx={CX - 20} cy={558} rx={172} ry={38} fill="url(#mint)" /><path d={`M${CX - 110} 590H${CX + 70}L${CX + 42} 626H${CX - 82}Z`} fill="#4fae98" /><rect x={CX + 80} y={540} width={60} height={44} fill="#8fe0ca" />
        {/* salji jatuh */}
        {FALL.map((f, i) => { const p = (t * f.k + f.ph) % 1; const x = CX - 20 + f.x * 0.7 + f.dx * p * p, land = 640 + Math.abs(x - CX + 20) * 0.86; return <circle key={i} cx={x} cy={606 + p * (land - 590)} r={f.s * Math.min(1, p * 8) * Math.min(1, (1 - p) * 6)} fill="#fff" stroke="#c6dcf4" strokeWidth={1.5} />; })}
        {/* bukit salji */}
        {PUFF.map((p, i) => <circle key={i} cx={CX - 20 + p.x} cy={p.y} r={p.s * (1 + 0.05 * wave(t, 2, p.ph))} fill="url(#snow)" />)}
        {/* sirap */}
        {[[-1, '#ff5f8f', '#ffb0c8', 0], [1, '#5ec26a', '#c0efb6', 0.4]].map(([s, c, c2, ph], i) => { const d = `M${CX - 20} 626C${CX - 20 + +s * 50} 640 ${CX - 20 + +s * 92} 690 ${CX - 20 + +s * 122} ${742 + wave(t, 1, +ph) * 10}C${CX - 20 + +s * 126} ${778 + wave(t, 1, +ph) * 12} ${CX - 20 + +s * 90} ${776 + wave(t, 1, +ph) * 12} ${CX - 20 + +s * 80} 742C${CX - 20 + +s * 66} 720 ${CX - 20 + +s * 58} 736 ${CX - 20 + +s * 50} ${760 + wave(t, 1, +ph + 0.3) * 14}C${CX - 20 + +s * 34} ${786 + wave(t, 1, +ph + 0.3) * 14} ${CX - 20 + +s * 10} 770 ${CX - 20 + +s * 14} 726Z`; return <g key={i}><path d={d} fill={c as string} /><path d={`M${CX - 20 + +s * 40} 658Q${CX - 20 + +s * 74} 690 ${CX - 20 + +s * 96} 728`} stroke={c2 as string} strokeWidth={11} fill="none" strokeLinecap="round" /></g>; })}
        {TOP.map((q, i) => <g key={i} transform={`translate(${CX - 20 + q[0]} ${q[1] + wave(t, 2, i * 0.13) * 2})`}>{q[2] === 'j' ? <><rect x={-25} y={-22} width={50} height={44} rx={10} fill="#5a3466" /><rect x={-18} y={-17} width={22} height={11} rx={5} fill="#a884b8" /></> : q[2] === 'r' ? <><circle r={24} fill="url(#cor)" /><ellipse cx={-8} cy={-9} rx={7} ry={5} fill="#fff" opacity={0.8} /></> : q[2] === 'c' ? <><circle r={22} fill="url(#yel)" /><ellipse cx={-7} cy={-8} rx={6} ry={4} fill="#fff" opacity={0.9} /></> : <><path d="M-30 6Q-10 -24 0 0T30 -6" stroke="#3f9f52" strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M-28 1Q-10 -26 1 -5" stroke="#a5e2a0" strokeWidth={5} fill="none" strokeLinecap="round" /></>}</g>)}
        {/* mangkuk */}
        <path d={`M${CX - 260} 812C${CX - 250} 900 ${CX - 160} 946 ${CX - 20} 946C${CX + 120} 946 ${CX + 210} 900 ${CX + 220} 812Q${CX - 20} 884 ${CX - 260} 812Z`} fill="url(#bowl)" /><path d={`M${CX - 260} 812Q${CX - 20} 884 ${CX + 220} 812`} stroke="#f1f5ff" strokeWidth={14} fill="none" strokeLinecap="round" />
        {[-150, -76, 0, 76, 150].map((x, i) => <circle key={i} cx={CX - 20 + x} cy={902 - Math.abs(x) * 0.12} r={15} fill="#fff" opacity={0.8} />)}
        <path d={`M${CX - 222} 846Q${CX - 200} 892 ${CX - 150} 912`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.85} />
      </svg>
    </AbsoluteFill>
  );
};
