import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: bas klinik bergerak melintasi bukit, parallax berulang tepat satu period. Ruang teks di langit. */
const hill = (y: number, a: number, k: number, ph: number, b = 0) => { let d = `M0 ${H}`; for (let x = 0; x <= W * 2; x += 20) d += `L${x} ${(y - a * Math.sin(TAU * (k * x / W + ph)) - b * Math.sin(TAU * (k * 2.0 * x / W + ph * 3))).toFixed(1)}`; return d + `L${W * 2} ${H}Z`; };
const H1 = hill(620, 70, 1, 0.1, 24), H2 = hill(720, 46, 2, 0.4, 16), H3 = hill(800, 22, 3, 0.7);
const items = (s: number, n: number) => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => ({x: ((i + 0.2 + r() * 0.6) / n) * W, s: 0.7 + r() * 0.6, k: Math.floor(r() * 3)})); };
const T2 = items(3, 9), T3 = items(8, 7), GR = items(17, 40), CL = items(29, 5);
const Loop: React.FC<{t: number; k: number; children: React.ReactNode}> = ({t, k, children}) => <g transform={`translate(${-((t * k) % 1) * W} 0)`}>{children}</g>;
const Tree: React.FC<{x: number; y: number; s: number; k: number; a: string; b: string}> = ({x, y, s, k, a, b}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-6 0H6V-60H-6Z" fill="#5b2f20" />{k ? <g><ellipse cy={-110} rx={46} ry={74} fill={a} /><path d="M0 -184C46 -184 46 -36 0 -36C22 -70 24 -150 0 -184Z" fill={b} /></g> : <g><path d="M0 -210L56 -40H-56Z" fill={a} /><path d="M0 -210L56 -40H6Z" fill={b} /></g>}</g>;
const Wheel: React.FC<{x: number; t: number}> = ({x, t}) => <g transform={`translate(${x} 902)`}><circle r={66} fill="#2a1a1c" /><circle r={44} fill="#f6e3bd" /><g transform={`rotate(${t * 360 * 6})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M-9 -8L-6 -38H6L9 -8Z" fill="#c8482c" />)}<circle r={16} fill="#2a1a1c" /><circle r={7} fill="#f6e3bd" /></g></g>;
export const D407ClinicBus: React.FC = () => {
  const t = useT(), b = wave(t, 8) * 2.4 + wave(t, 5, 0.2) * 1.6, tilt = wave(t, 5) * 0.22;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="gr" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="2" cy="2" r="1.2" fill="#6b2a18" /></pattern><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="mk"><rect width={W} height={700} fill="url(#fd)" /></mask></defs>
      <rect width={W} height={H} fill="#f6e3bd" />
      {Array.from({length: 24}, (_, i) => { const a = (i / 24 + t / 24) * TAU, a2 = a + TAU / 48; return <path key={i} d={`M1330 560L${1330 + 2200 * Math.cos(a)} ${560 + 2200 * Math.sin(a)}L${1330 + 2200 * Math.cos(a2)} ${560 + 2200 * Math.sin(a2)}Z`} fill="#f3cf8e" />; })}
      <circle cx={1330} cy={560} r={270} fill="#ef9a3d" /><circle cx={1330} cy={560} r={215} fill="#f3b04f" />
      <Loop t={t} k={1}>{[0, W].map((o) => CL.map((c, i) => <g key={`${o}${i}`} transform={`translate(${c.x + o} ${150 + (i % 3) * 110}) scale(${c.s})`}><rect x={-150} width={300} height={26} rx={13} fill="#fff6de" /><rect x={-90} y={-24} width={150} height={40} rx={20} fill="#fff6de" /><rect x={-40} y={20} width={230} height={18} rx={9} fill="#eec98e" /></g>))}</Loop>
      <Loop t={t} k={1}><path d={H1} fill="#7fa08a" /></Loop>
      <Loop t={t} k={2}><path d={H2} fill="#4b8069" />{[0, W].map((o) => T2.map((q, i) => { const x = q.x + o; return <Tree key={`${o}${i}`} x={x} y={724 - 46 * Math.sin(TAU * (2 * x / W + 0.4)) - 16 * Math.sin(TAU * (4 * x / W + 1.2))} s={q.s * 0.62} k={q.k} a="#2f6654" b="#265546" />; }))}</Loop>
      <Loop t={t} k={3}><path d={H3} fill="#d9843b" />{[0, W].map((o) => T3.map((q, i) => { const x = q.x + o; return <Tree key={`${o}${i}`} x={x} y={806 - 22 * Math.sin(TAU * (3 * x / W + 0.7))} s={q.s} k={q.k} a="#1f5a4b" b="#17463b" />; }))}</Loop>
      <rect y={860} width={W} height={220} fill="#4a2b27" /><rect y={860} width={W} height={14} fill="#f6e3bd" /><Loop t={t} k={6}>{Array.from({length: 16}, (_, i) => <rect key={i} x={i * 240} y={1000} width={130} height={14} fill="#f3b04f" />)}</Loop>
      <rect width={W} height={860} fill="url(#gr)" opacity={0.16} mask="url(#mk)" />
      <ellipse cx={980} cy={966} rx={520} ry={22} fill="#2a1a1c" opacity={0.6} />
      <g transform={`translate(0 ${b}) rotate(${tilt} 980 860)`}>
        <path d="M520 880V500Q520 440 580 440H1310Q1370 440 1388 500L1424 650Q1480 660 1490 720V880Z" fill="#fff6de" /><path d="M520 700H1486Q1490 710 1490 720V880H520Z" fill="#1f7a63" /><path d="M520 690H1470V712H520Z" fill="#c8482c" /><path d="M520 830H1490V880H520Z" fill="#17463b" /><path d="M560 440H1330V424Q1330 412 1316 412H574Q560 412 560 424Z" fill="#c8482c" />
        <rect x={700} y={378} width={200} height={34} rx={8} fill="#1f7a63" />{[720, 760, 800, 840].map((x) => <path key={x} d={`M${x} 384V406`} stroke="#17463b" strokeWidth={9} />)}
        {[560, 690, 1010].map((x) => <g key={x}><rect x={x} y={500} width={110} height={130} rx={16} fill="#8cc3b4" /><path d={`M${x + 10} 620L${x + 70} 506H${x + 98}L${x + 34} 624Z`} fill="#cfe8dc" /><rect x={x} y={500} width={110} height={34} rx={10} fill="#ef9a3d" /></g>)}
        <rect x={835} y={490} width={140} height={384} rx={12} fill="#f3b04f" /><rect x={850} y={506} width={50} height={330} rx={8} fill="#8cc3b4" /><rect x={910} y={506} width={50} height={330} rx={8} fill="#8cc3b4" /><path d="M905 490V874" stroke="#8a4b22" strokeWidth={5} />
        <path d="M1160 500H1300Q1330 500 1340 526L1370 640H1160Z" fill="#8cc3b4" /><path d="M1190 636L1250 504H1290L1240 636Z" fill="#cfe8dc" /><path d="M1140 480V880" stroke="#e4cf9f" strokeWidth={6} />
        <rect x={590} y={734} width={120} height={82} rx={18} fill="#fff6de" /><path d="M641 746H659V766H679V784H659V804H641V784H621V766H641Z" fill="#1f7a63" />
        <rect x={1180} y={740} width={190} height={14} rx={7} fill="#f3b04f" /><rect x={1180} y={768} width={130} height={14} rx={7} fill="#f3b04f" /><rect x={1450} y={744} width={40} height={54} rx={14} fill="#ffe9a8" /><rect x={1420} y={846} width={90} height={34} rx={10} fill="#c9b48a" />
        <path d="M600 880A80 80 0 0 1 760 880ZM1210 880A80 80 0 0 1 1370 880Z" fill="#2a1a1c" />
      </g>
      <Wheel x={680} t={t} /><Wheel x={1290} t={t} />
      {[0, 1, 2, 3, 4].map((i) => { const u = (t * 5 + i / 5) % 1; return <circle key={i} cx={500 - u * 220} cy={900 - u * 60 + i * 5} r={(12 + u * 34) * Math.sin(Math.PI * u)} fill="#e8c78c" opacity={0.75} />; })}
      <Loop t={t} k={8}>{[0, W].map((o) => GR.map((q, i) => <path key={`${o}${i}`} transform={`translate(${q.x + o} 1088) scale(${q.s})`} d="M-30 0Q-24 -40 -40 -70Q-10 -40 -8 0ZM-14 0Q-6 -60 4 -96Q10 -50 10 0ZM6 0Q16 -40 40 -62Q26 -30 30 0Z" fill={q.k ? '#1f5a4b' : '#2f7a5c'} />))}</Loop>
    </svg></AbsoluteFill>
  );
};
