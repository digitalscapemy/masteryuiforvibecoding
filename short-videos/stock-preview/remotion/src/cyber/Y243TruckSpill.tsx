import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Lori bergerak di lebuh raya senja, pintu belakang terbuka dan kotak fail tercicir di jalan. */
const R = mulberry32(243);
const hill = (seed: number, y: number, a: number) => { const r = mulberry32(seed), k = [1, 2, 3, 5].map((n) => [n, (r() * 0.7 + 0.3) * a / n, r() * 6.28]); return 'M0 1080' + Array.from({length: 97}, (_, i) => { const u = i / 48; return `L${i * 40} ${(y + k.reduce((s, [n, m, p]) => s + m * Math.sin(u * 6.2832 * n + p), 0)).toFixed(1)}`; }).join('') + 'L3840 1080Z'; };
const H1 = hill(1, 560, 60), H2 = hill(2, 640, 46), H3 = hill(3, 716, 26);
const TR = Array.from({length: 14}, (_, i) => ({x: i * 137 + R() * 50, s: 0.7 + R() * 0.7, k: i % 3}));
const BX = Array.from({length: 8}, (_, i) => ({p: i / 8, c: i % 3, r: (R() - 0.5) * 60, v: 0.8 + R() * 0.5}));
const COL = [['#f0b36a', '#d58f45', '#ffd49a'], ['#e59a55', '#c4763a', '#ffc48a'], ['#f6c57e', '#dba257', '#ffe2b0']];
const Box: React.FC<{c: number}> = ({c}) => <g><path d="M-50 -34l10 -24h30l6 12h50l6 12z" fill="#fff4de" /><path d="M-34 -36l6 -16h42l6 16z" fill="#ffe08a" /><rect x={-56} y={-36} width={112} height={76} fill={COL[c][0]} /><rect x={24} y={-36} width={32} height={76} fill={COL[c][1]} /><rect x={-62} y={-42} width={124} height={20} fill={COL[c][2]} /><rect x={-20} y={-8} width={40} height={12} rx={6} fill="#6b3a4a" /></g>;

export const Y243TruckSpill: React.FC = () => {
  const t = useT(), bob = 4 * wave(t, 12) + 2 * wave(t, 19), rot = 360 * 12 * t, TX = 1240;
  const door = 8 * wave(t, 6);
  return (
    <AbsoluteFill style={{background: '#f58a5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5b3a8c" /><stop offset="0.35" stopColor="#c0508e" /><stop offset="0.62" stopColor="#ff8f5e" /><stop offset="0.8" stopColor="#ffd07a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#s)" />
        <circle cx={620} cy={540} r={150} fill="#ffe9a8" /><circle cx={620} cy={540} r={200} fill="#ffe9a8" opacity={0.25} />
        {[[160, 170, 260], [420, 214, 180], [980, 120, 300], [1500, 230, 340], [1760, 190, 160]].map(([x, y, w], i) => <rect key={i} x={x + 40 * wave(t, 1, i * 0.2)} y={y} width={w} height={26} rx={13} fill="#ffb59a" opacity={0.5} />)}
        <g transform={`translate(${-W * t} 0)`}><path d={H1} fill="#a04a86" /></g><g transform={`translate(${-W * t} 0)`}><path d={H2} fill="#7a3a7c" /></g>
        <g transform={`translate(${-W * 2 * t % W} 0)`}><path d={H3} fill="#54306a" />{[0, W].map((o) => TR.map((q, i) => <g key={`${o}${i}`} transform={`translate(${q.x + o} 742) scale(${q.s})`}>{q.k ? <path d="M-6 0V-24H-30L0 -110L30 -24H6V0Z" fill="#3f2458" /> : <path d="M-6 0V-40C-46 -50 -40 -110 0 -112C40 -110 46 -50 6 -40V0Z" fill="#3f2458" />}</g>))}</g>
        {/* tiang elektrik */}
        <g transform={`translate(${-((W * 3 * t) % 960)} 0)`}>{[0, 960, 1920].map((x) => <g key={x}><path d={`M${x + 300} 780V380M${x + 246} 412H${x + 354}`} stroke="#2e1a47" strokeWidth={12} /><path d={`M${x + 252} 408Q${x + 780} 500 ${x + 1212} 408M${x + 348} 408Q${x + 830} 510 ${x + 1308} 408`} stroke="#2e1a47" strokeWidth={3} fill="none" /></g>)}</g>
        {/* jalan */}
        <path d="M0 770H1920V1080H0Z" fill="#3a2a55" /><path d="M0 770H1920V786H0Z" fill="#ffb27a" opacity={0.7} /><path d="M0 1010H1920V1022H0Z" fill="#ffd9a0" />
        <g transform={`translate(${-((W * 5 * t) % 320)} 0)`}>{Array.from({length: 8}, (_, i) => <path key={i} d={`M${i * 320} 896h170l-10 14h-170z`} fill="#ffe9c4" />)}</g>
        {Array.from({length: 16}, (_, i) => { const u = (i / 16 + t * 6) % 1; return <rect key={i} x={W + 100 - u * (W + 300)} y={800 + ((i * 53) % 200)} width={90 + (i % 4) * 30} height={5} rx={2} fill="#6a5488" opacity={0.7} />; })}
        {/* kotak tercicir */}
        {BX.map((b, i) => {
          const u = (b.p + t * 2) % 1, g = 0.28, x = 850 - u * 1130 * b.v; let y, r;
          if (u < g) { const q = u / g; y = 690 + (946 - 690) * q * q; r = b.r * q * 1.4 - 60 * q; } else { const q = (u - g) / (1 - g); y = 946 - Math.abs(Math.sin(q * Math.PI * 3)) * 130 * (1 - q) ** 1.4; r = b.r * 1.4 - 60 - 500 * q; }
          const s = Math.min(1, u * 10);
          return <g key={i}><ellipse cx={x} cy={996} rx={64 * (1 - (946 - y) / 420)} ry={10} fill="#1d1232" opacity={0.5 * s} /><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Box c={b.c} /></g></g>;
        })}
        {Array.from({length: 13}, (_, i) => { const u = (i / 13 + t * 3) % 1; return <g key={i} transform={`translate(${860 - u * 1100} ${640 - 230 * Math.sin(u * 2.6) * (0.5 + (i % 4) * 0.2) + 210 * u}) rotate(${i * 50 - 500 * u}) scale(${Math.min(1, u * 7) * (0.5 + 0.5 * Math.abs(Math.cos(u * 9 + i)))} ${Math.min(1, u * 7)})`}><path d="M-26 -34H16L26 -24V34H-26Z" fill="#fff4de" /><path d="M-16 -16H14M-16 0H14M-16 16H4" stroke="#b98aa6" strokeWidth={5} /></g>; })}
        {/* lori */}
        <ellipse cx={TX + 60} cy={1000} rx={530} ry={24} fill="#1d1232" opacity={0.6} />
        <g transform={`translate(0 ${bob})`}>
          <path d={`M${TX - 390} 420H${TX + 170}V880H${TX - 390}Z`} fill="#f4efe6" /><path d={`M${TX - 390} 420H${TX + 170}V458H${TX - 390}Z`} fill="#fffaf0" /><path d={`M${TX - 390} 800H${TX + 170}V880H${TX - 390}Z`} fill="#d3c7d4" /><path d={`M${TX - 330} 420V880M${TX - 220} 420V800M${TX - 110} 420V800M${TX} 420V800M${TX + 110} 420V800`} stroke="#ddd3dc" strokeWidth={6} />
          <path d={`M${TX - 270} 600H${TX + 110}L${TX + 80} 650H${TX - 300}Z`} fill="#ff7a5c" /><path d={`M${TX - 300} 664H${TX + 70}L${TX + 52} 694H${TX - 318}Z`} fill="#ffc25c" />
          {/* bukaan belakang */}
          <path d={`M${TX - 390} 430L${TX - 330} 446V870L${TX - 390} 880Z`} fill="#4b2f58" />{[500, 590, 680].map((y, i) => <g key={y} transform={`translate(${TX - 378 - (i === 2 ? 14 * wave(t, 4) : 0)} ${y + 114}) scale(0.72)`}><Box c={i} /></g>)}
          <path d={`M${TX - 390} 424L${TX - 540 - door} ${404 - door * 0.4}V${846 + door * 0.3}L${TX - 390} 880Z`} fill="#e3d9df" /><path d={`M${TX - 520 - door} ${450}L${TX - 410} 462V840L${TX - 520 - door} ${818}Z`} fill="none" stroke="#c4b5c4" strokeWidth={6} /><path d={`M${TX - 526 - door} 640v50`} stroke="#6b3a4a" strokeWidth={11} strokeLinecap="round" />
          <path d={`M${TX - 400} 872H${TX + 520}V908H${TX - 400}Z`} fill="#2e1a47" />
          {/* kabin */}
          <path d={`M${TX + 190} 890V520Q${TX + 192} 496 ${TX + 216} 496H${TX + 370}Q${TX + 398} 496 ${TX + 412} 524L${TX + 474} 660L${TX + 520} 684Q${TX + 534} 692 ${TX + 534} 712V890Z`} fill="#ff6a4d" /><path d={`M${TX + 190} 780H${TX + 534}V890H${TX + 190}Z`} fill="#d94a3c" /><path d={`M${TX + 246} 540H${TX + 356}Q${TX + 372} 540 ${TX + 380} 556L${TX + 428} 664H${TX + 246}Z`} fill="#6b4a8c" /><path d={`M${TX + 300} 540H${TX + 340}L${TX + 280} 664H${TX + 246}V640Z`} fill="#ffc9a8" opacity={0.6} /><path d={`M${TX + 236} 700V860M${TX + 262} 716h36`} stroke="#a8322c" strokeWidth={7} strokeLinecap="round" />
          <rect x={TX + 500} y={742} width={36} height={40} rx={8} fill="#fff1b8" /><path d={`M${TX + 536} 744L${W + 60} 700V900L${TX + 536} 782Z`} fill="#fff1b8" opacity={0.28} /><rect x={TX + 430} y={862} width={118} height={30} rx={8} fill="#2e1a47" />
        </g>
        {[TX - 260, TX - 130, TX + 380].map((x) => <g key={x} transform={`translate(${x} 930)`}><path d="M-84 -20A84 84 0 0 1 84 -20" stroke="#2e1a47" strokeWidth={18} fill="none" transform={`translate(0 ${bob})`} /><circle r={66} fill="#1d1232" /><g transform={`rotate(${rot})`}><circle r={36} fill="#b9a9c4" />{[0, 72, 144, 216, 288].map((a) => <rect key={a} x={-6} y={-32} width={12} height={20} rx={5} fill="#4b2f58" transform={`rotate(${a})`} />)}</g><circle r={10} fill="#fff4de" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
