import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kain felt berjahit: kura-kura berjalan memikul peti, kotak dan bil atas cengkerang; tanah bergerak. */
const r = mulberry32(14);
const FUZZ = Array.from({length: 420}, () => ({x: r() * W, y: r() * H, a: r() * 180, l: 6 + r() * 16, o: 0.05 + r() * 0.12, w: r() > 0.5}));
const PLANT = Array.from({length: 10}, (_, i) => ({x: i * 192 + r() * 60, k: Math.floor(r() * 3), s: 0.7 + r() * 0.5}));
/** Tampalan felt: bayang, isi, garisan jahitan di dalam tepi. */
const Felt: React.FC<{d: string; c: string; s?: string; sh?: number; w?: number}> = ({d, c, s = '#fff6dc', sh = 9, w = 5}) => (
  <g><path d={d} fill="#1d2a1c" opacity={0.28} transform={`translate(${sh * 0.6} ${sh})`} /><path d={d} fill={c} stroke={c} strokeWidth={14} strokeLinejoin="round" /><path d={d} fill="none" stroke="#00000022" strokeWidth={w} strokeDasharray="17 12" strokeLinecap="round" transform="translate(2 3)" /><path d={d} fill="none" stroke={s} strokeWidth={w} strokeDasharray="17 12" strokeLinecap="round" /></g>
);
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;

export const W111TurtleLoad: React.FC = () => {
  const t = useT(), steps = 4, bob = Math.abs(wave(t, steps)) * -11, tilt = wave(t, steps, 0.1) * 1.5, P = 1920;
  const leg = (ph: number) => { const a = TAU * (steps * t + ph); return {dx: Math.cos(a) * 46, up: Math.max(0, Math.sin(a)) * 30}; };
  const gx = (t * P) % P;
  const Leg: React.FC<{x: number; ph: number; c: string}> = ({x, ph, c}) => { const q = leg(ph); return <Felt d={`M${x - 46} 700L${x + 46} 700L${x + 40 + q.dx} ${866 - q.up}Q${x + q.dx} ${884 - q.up} ${x - 44 + q.dx} ${866 - q.up}Z`} c={c} />; };
  return (
    <AbsoluteFill style={{background: '#a9d3d0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".5" cy=".4" r=".8"><stop offset="0" stopColor="#c4e4df" /><stop offset="1" stopColor="#86bdbc" /></radialGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f9b4b" /><stop offset="1" stopColor="#546f31" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[260, 190, 1], [900, 120, 0.72], [1580, 230, 0.95]].map(([x, y, s], i) => <g key={i} transform={`translate(${((x - gx * 0 + wave(t, 1, i / 3) * 34))} ${y}) scale(${s})`}><Felt d="M-150 40C-180 -10 -130 -40 -96 -26C-80 -80 0 -84 16 -34C60 -66 118 -34 108 4C150 6 150 40 120 40Z" c="#fdf8ea" s="#8fb7b8" /></g>)}
        <Felt d="M-40 1100V800C160 690 380 740 560 780C780 690 1060 700 1240 770C1480 680 1760 720 1980 800V1100Z" c="#9db866" s="#d8e6ac" />
        <path d={`M-20 862H1940V1100H-20Z`} fill="url(#gr)" /><path d="M0 876H1920" stroke="#d8e6ac" strokeWidth={6} strokeDasharray="30 18" strokeLinecap="round" strokeDashoffset={gx} />
        {/* tumbuhan bergerak (di belakang) */}
        {[0, 1].map((k) => PLANT.map((p, i) => { const x = p.x - gx + k * P; if (x < -120 || x > W + 120) return null; return <g key={`${k}${i}`} transform={`translate(${x} ${i % 2 ? 1010 : 948}) scale(${p.s})`}>
          {p.k === 0 ? <Felt d="M0 0C-50 -20 -60 -70 -44 -100C-20 -80 -6 -50 0 -20C6 -60 24 -90 50 -106C62 -66 50 -20 0 0Z" c="#3f6b3a" s="#a9cf7e" sh={5} w={4} /> : p.k === 1 ? <><path d="M0 0V-74" stroke="#3f6b3a" strokeWidth={10} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((q) => <circle key={q} cx={Math.cos((q / 5) * TAU) * 22} cy={-86 + Math.sin((q / 5) * TAU) * 22} r={16} fill="#f2a65a" />)}<circle cy={-86} r={13} fill="#7a3f22" /></> : <Felt d="M-50 0C-60 -40 -20 -62 10 -52C50 -56 66 -20 50 0Z" c="#b9a88c" s="#f1e6cf" sh={5} w={4} />}</g>; }))}
        <ellipse cx={985} cy={886} rx={470} ry={26} fill="#2d3f1c" opacity={0.4} />
        <g transform="translate(-10 0)">
          <Leg x={760} ph={0.5} c="#4a7a45" /><Leg x={1190} ph={0} c="#4a7a45" />
          <g transform={`translate(0 ${bob})`}>
            <Felt d="M622 740C570 744 540 762 520 782C560 790 610 786 650 772Z" c="#6fa557" />
            <g transform={`rotate(${wave(t, steps, 0.2) * 2.4} 1320 700)`}>
              <Felt d="M1280 740C1330 730 1350 690 1370 640C1390 560 1520 548 1552 620C1572 672 1530 716 1470 716C1440 760 1380 790 1290 786Z" c="#6fa557" />
              <circle cx={1486} cy={628} r={15} fill="#22301c" /><circle cx={1491} cy={622} r={5} fill="#fff" /><path d="M1448 596Q1480 582 1508 600" stroke="#35592f" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M1498 682Q1524 676 1546 656" stroke="#35592f" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M1424 566c-14 -26 10 -34 0 -52" stroke="#dff3ff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * wave(t, 3)} />
            </g>
            <Felt d="M650 700C700 780 1240 780 1310 700L1290 770C1200 806 760 806 670 770Z" c="#e4c88d" s="#8c6a35" />
            <Felt d="M640 716C650 560 790 464 980 464C1170 464 1310 560 1322 716C1220 762 740 762 640 716Z" c="#8a5a34" s="#f3d9a4" sh={12} />
            {[[980, 610, 82], [820, 640, 60], [1140, 640, 60], [902, 536, 44], [1060, 536, 44]].map(([x, y, q], i) => <Felt key={i} d={'M' + Array.from({length: 6}, (_, k) => `${x + Math.cos((k / 6) * TAU) * q} ${y + Math.sin((k / 6) * TAU) * q * 0.8}`).join('L') + 'Z'} c={i % 2 ? '#b77b45' : '#a66c3a'} s="#f3d9a4" sh={3} w={4} />)}
            {/* beban */}
            <g transform={`rotate(${tilt} 980 480)`}>
              <Felt d={box(800, 330, 350, 142)} c="#3d6f87" s="#cfe6ee" /><Felt d={box(938, 374, 74, 52)} c="#f2c14e" s="#8a6414" sh={3} w={4} /><path d="M800 372H920M1030 372H1150" stroke="#cfe6ee" strokeWidth={5} strokeDasharray="14 10" />
              <g transform={`rotate(${tilt * 1.3} 980 330)`}>
                <Felt d={box(842, 206, 190, 120)} c="#d9694a" s="#ffe1d2" /><path d="M902 268L937 238L972 268V296H902Z" fill="#ffe9d6" />
                <Felt d={box(1050, 244, 96, 82)} c="#f2c14e" s="#8a6414" /><path d="M1104 258L1080 292H1100L1092 314L1120 278H1100Z" fill="#7a3f22" />
                <g transform={`rotate(${tilt * 1.6} 940 206)`}><Felt d={box(858, 160, 160, 34)} c="#fdf8ea" s="#d9694a" sh={5} w={4} /><g transform="rotate(-5 930 140)"><Felt d={box(868, 116, 140, 34)} c="#f6d9c8" s="#8a5a34" sh={5} w={4} /></g><g transform={`rotate(${8 + tilt * 2} 930 100)`}><Felt d="M880 64H990V104H880L935 88Z" c="#fdf8ea" s="#d9694a" sh={5} w={4} /></g></g>
              </g>
              <path d="M786 480C780 400 800 300 834 200M1160 480C1172 420 1160 330 1154 240" stroke="#6b4423" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M786 480C780 400 800 300 834 200M1160 480C1172 420 1160 330 1154 240" stroke="#c99a5d" strokeWidth={8} fill="none" strokeDasharray="14 8" />
            </g>
          </g>
          <Leg x={820} ph={0} c="#6fa557" /><Leg x={1250} ph={0.5} c="#6fa557" />
        </g>
        {FUZZ.map((f, i) => <path key={i} d={`M${f.x} ${f.y}q${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l} ${Math.cos(f.a + 1) * f.l} ${Math.sin(f.a + 1) * f.l}`} stroke={f.w ? '#fff' : '#2b3b22'} strokeWidth={1.6} fill="none" opacity={f.o} />)}
      </svg>
    </AbsoluteFill>
  );
};
