import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro barat: laso berpusing di udara, menjerat syiling dan mengetat, kemudian melonggar semula. */
const r = mulberry32(52);
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const GR = Array.from({length: 420}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.2, k: r() > 0.5}));
const Cactus: React.FC<{x: number; y: number; s: number; c: string; d: string}> = ({x, y, s, c, d}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 0V-300A34 34 0 0 1 34 -300V-140H60V-210A24 24 0 0 1 108 -210V-130A44 44 0 0 1 64 -86H34V0ZM-34 -90H-66A42 42 0 0 1 -108 -132V-190A23 23 0 0 1 -62 -190V-140H-34Z" fill={c} /><path d="M10 -320V0M22 -316V0M84 -220V-110M-84 -200V-120" stroke={d} strokeWidth={9} strokeLinecap="round" /></g>;

export const W127LassoCoin: React.FC = () => {
  const t = useT(), CX = 1180, CY = 660;
  const drop = ss(0.36, 0.48, t) * (1 - ss(0.86, 1, t)), tight = ss(0.47, 0.58, t) * (1 - ss(0.8, 0.9, t)), spin = TAU * 6 * t;
  // gelung: pusat, jejari
  const gx = CX + (1 - drop) * Math.cos(spin) * 40, gy = 330 + drop * (CY - 330) + (1 - drop) * Math.sin(spin) * 14, rx = 260 - drop * 40 - tight * 74, ry = 74 + (1 - drop) * 10 * Math.sin(spin * 2) - drop * 34 + tight * -8;
  const kx = gx - rx * 0.98, ky = gy + ry * 0.1, tug = tight * wave(t, 12) * 7;
  const loop = (front: boolean) => { const a0 = front ? 0 : Math.PI, n = 24; return 'M' + Array.from({length: n + 1}, (_, i) => { const a = a0 + (Math.PI * i) / n, w = 1 + (1 - drop) * 0.05 * Math.sin(3 * a + spin); return `${gx + Math.cos(a) * rx * w + tug} ${gy + Math.sin(a) * ry * w}`; }).join('L'); };
  const Rope: React.FC<{d: string}> = ({d}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#5a2a1c" strokeWidth={25} /><path d={d} stroke="#f0c07a" strokeWidth={16} /><path d={d} stroke="#b5672f" strokeWidth={16} strokeDasharray="5 13" /></g>;
  const tail = `M${kx + tug} ${ky}C${kx - 180} ${ky + 60 + (1 - tight) * 90} ${330 + (1 - drop) * wave(t, 6) * 30} ${540 + (1 - tight) * 150} 180 ${760 - tight * 60}S60 940 -40 ${900 - tight * 40}`;
  return (
    <AbsoluteFill style={{background: '#f3cf9b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#6fb0a4" />
        {['#8dc0a9', '#b6d0a8', '#f0dba6', '#f6bf7a', '#ee8f52'].map((c, i) => <rect key={c} y={150 + i * 105} width={W} height={600} fill={c} />)}
        <circle cx={CX} cy={560} r={330} fill="#f9e3b0" /><circle cx={CX} cy={560} r={262} fill="#f7b45f" /><circle cx={CX} cy={560} r={196} fill="#ea6f3c" />
        {[[260, 130, 1], [1660, 210, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 2) * 36} ${y}) scale(${s})`} d="M-190 24H200A28 28 0 0 0 150 -8A60 60 0 0 0 48 -34A78 78 0 0 0 -90 -22A46 46 0 0 0 -190 24Z" fill="#f9ecd0" />)}
        <path d="M0 790L60 640H120L150 560H330L350 640H400L460 790Z" fill="#c4552f" /><path d="M330 560L350 640H400L460 790H300Z" fill="#96391f" /><path d="M1500 790L1540 690H1580L1600 610H1770L1790 690H1850L1920 790Z" fill="#c4552f" /><path d="M1770 610L1790 690H1850L1920 790H1740Z" fill="#96391f" />
        <path d="M0 790H1920V1080H0Z" fill="#e9a457" /><path d="M0 850C500 800 900 880 1920 830V1080H0Z" fill="#d98440" /><path d="M0 960C600 900 1300 990 1920 930V1080H0Z" fill="#b95d2c" />
        <Cactus x={600} y={880} s={0.9} c="#2f7a6b" d="#1d5750" /><Cactus x={1690} y={950} s={1.25} c="#2f7a6b" d="#1d5750" /><Cactus x={420} y={830} s={0.42} c="#1d5750" d="#2f7a6b" />
        {[[760, 930], [980, 1010], [1480, 1000], [250, 1010]].map(([x, y], i) => <g key={i}><path d={`M${x - 50} ${y}L${x - 26} ${y - 34}L${x + 16} ${y - 40}L${x + 52} ${y}Z`} fill="#96391f" /><path d={`M${x - 26} ${y - 34}L${x + 16} ${y - 40}L${x} ${y - 14}Z`} fill="#e9a457" /></g>)}
        <ellipse cx={CX + 20} cy={916} rx={250} ry={24} fill="#6e2f18" opacity={0.55} />
        <Rope d={loop(false)} />
        {/* syiling berdiri */}
        <g transform={`translate(${CX + tug * 1.6} ${716 + 0}) rotate(${tight * wave(t, 6) * 4} 0 196)`}>
          <circle cx={26} r={196} fill="#a34f17" /><circle r={196} fill="#f8c24e" /><path d="M0 -196A196 196 0 0 1 0 196A330 330 0 0 0 0 -196Z" fill="#e59a2b" /><circle r={156} fill="none" stroke="#a34f17" strokeWidth={9} /><path d={Array.from({length: 10}, (_, i) => { const q = (i / 10) * TAU, k = i % 2 ? 42 : 100; return `${i ? 'L' : 'M'}${Math.sin(q) * k} ${-Math.cos(q) * k}`; }).join('') + 'Z'} fill="#a34f17" /><path d="M-160 -60A170 170 0 0 1 -60 -160" stroke="#fff0c4" strokeWidth={18} fill="none" strokeLinecap="round" />{Array.from({length: 24}, (_, i) => <circle key={i} cx={Math.cos((i / 24) * TAU) * 176} cy={Math.sin((i / 24) * TAU) * 176} r={6} fill="#a34f17" />)}
        </g>
        <Rope d={loop(true)} /><Rope d={tail} /><g transform={`translate(${kx + tug} ${ky})`}><rect x={-26} y={-24} width={54} height={48} rx={17} fill="#5a2a1c" /><rect x={-19} y={-17} width={40} height={34} rx={12} fill="#f0c07a" /><path d="M-8 -17V17M6 -17V17" stroke="#b5672f" strokeWidth={6} /></g>
        {[-1, 1].map((d) => <path key={d} d={`M${CX + d * 250} 520l${d * 60} -34M${CX + d * 268} 610h${d * 68}M${CX + d * 250} 700l${d * 56} 30`} stroke="#fff0c4" strokeWidth={15} strokeLinecap="round" opacity={tight} />)}
        {/* rumput bergolek */}
        <g transform={`translate(${2060 - t * 2200} ${985 - Math.abs(wave(t, 4)) * 60}) rotate(${-t * 1440})`} fill="none" stroke="#7a3a1b" strokeWidth={6}>{[0, 40, 80, 120, 160].map((a) => <ellipse key={a} rx={54} ry={30} transform={`rotate(${a})`} />)}</g>
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.k ? '#fff3d6' : '#6e2f18'} opacity={0.2} />)}
        <rect x={26} y={26} width={W - 52} height={H - 52} fill="none" stroke="#f9ecd0" strokeWidth={14} />
      </svg>
    </AbsoluteFill>
  );
};
