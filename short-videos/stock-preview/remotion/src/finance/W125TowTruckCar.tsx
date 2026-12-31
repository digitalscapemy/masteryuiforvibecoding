import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Low-poly: lori tunda menarik kereta disita melalui bandar subuh. Paralaks 3 lapis. */
type P = [number, number];
const pt = (p: P[]) => p.map((v) => v.join(',')).join(' ');
const Fc: React.FC<{p: P[]; c: string}> = ({p, c}) => <polygon points={pt(p)} fill={c} stroke={c} strokeWidth={1.3} strokeLinejoin="round" />;
const PER = 1920;
const city = (seed: number, n: number, h0: number, h1: number) => { const q = mulberry32(seed); let x = 0; return Array.from({length: n}, () => { const w = (PER / n) * (0.75 + q() * 0.24), b = {x, w, h: h0 + q() * (h1 - h0), k: q(), lit: Array.from({length: 30}, () => q() > 0.62)}; x += PER / n; return b; }); };
const C1 = city(3, 13, 170, 420), C2 = city(8, 9, 110, 300);
const POLE = [120, 760, 1400];
const Wheel: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y})`}><polygon points={pt(Array.from({length: 12}, (_, i) => [Math.cos((i / 12) * TAU) * r, Math.sin((i / 12) * TAU) * r] as P))} fill="#161d33" /><g transform={`rotate(${a})`}>{Array.from({length: 8}, (_, i) => { const m = (i / 8) * TAU, n = ((i + 1) / 8) * TAU, q = r * 0.62; return <polygon key={i} points={pt([[0, 0], [Math.cos(m) * q, Math.sin(m) * q], [Math.cos(n) * q, Math.sin(n) * q]])} fill={['#e4ecf8', '#a9b8d2', '#c8d4e8', '#8496b8'][i % 4]} />; })}<circle r={r * 0.17} fill="#33415f" /></g></g>
);

export const W125TowTruckCar: React.FC = () => {
  const t = useT(), gx = t * PER * 2, a = (gx / 74 / TAU) * 360, A = Math.round(gx * 0 + 8) * 360 * t, b = wave(t, 10) * 2.6 + wave(t, 6) * 1.6, b2 = wave(t, 8, 0.2) * 3.2; void a;
  const bl = wave(t, 5) > 0, G = 880;
  return (
    <AbsoluteFill style={{background: '#7fb0e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#27407f" /><stop offset=".45" stopColor="#6b8fd0" /><stop offset=".72" stopColor="#f3c5b6" /><stop offset=".85" stopColor="#ffe4b0" /></linearGradient><radialGradient id="lb"><stop offset="0" stopColor="#ffc93c" stopOpacity=".85" /><stop offset="1" stopColor="#ffb020" stopOpacity="0" /></radialGradient><linearGradient id="hl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff3b8" stopOpacity=".8" /><stop offset="1" stopColor="#fff3b8" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[300, 170, 1.1], [1050, 110, 0.8], [1640, 230, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${s})`} opacity={0.9}><Fc p={[[-160, 20], [-90, -22], [-60, 20]]} c="#aac3ee" /><Fc p={[[-90, -22], [0, -52], [-60, 20]]} c="#dbe6fb" /><Fc p={[[0, -52], [40, 20], [-60, 20]]} c="#c3d4f4" /><Fc p={[[0, -52], [90, -26], [40, 20]]} c="#eef3fd" /><Fc p={[[90, -26], [160, 20], [40, 20]]} c="#b6caf0" /></g>)}
        {([[C1, 0.5, ['#5574b8', '#4562a6', '#6d8bcb'], 800], [C2, 1, ['#34508f', '#2a4079', '#4865a6'], 820]] as [typeof C1, number, string[], number][]).map(([L, sp, c, y], k) => [0, 1].map((m) => L.map((q, i) => { const x = q.x - ((gx * sp) % PER) + m * PER; if (x > W + 10 || x + q.w < -10) return null; const top = y - q.h; return <g key={`${k}${m}${i}`}><Fc p={[[x, y + 40], [x, top], [x + q.w * 0.62, top - (q.k > 0.5 ? 34 : 0)], [x + q.w * 0.62, y + 40]]} c={c[0]} /><Fc p={[[x + q.w * 0.62, y + 40], [x + q.w * 0.62, top - (q.k > 0.5 ? 34 : 0)], [x + q.w, top + 12], [x + q.w, y + 40]]} c={c[1]} /><Fc p={[[x, top], [x + q.w * 0.62, top - (q.k > 0.5 ? 34 : 0)], [x + q.w * 0.62, top + q.h * 0.5]]} c={c[2]} />{q.lit.map((on, j) => { const wx = x + 12 + (j % 3) * q.w * 0.18, wy = top + 34 + Math.floor(j / 3) * 34; return on && wy < y ? <rect key={j} x={wx} y={wy} width={q.w * 0.1} height={16} fill="#ffe08a" opacity={k ? 0.95 : 0.6} /> : null; })}</g>; })))}
        <rect y={820} width={W} height={60} fill="#8fa0bd" /><rect y={820} width={W} height={9} fill="#c7d2e6" />
        {[0, 1].map((m) => POLE.map((q) => { const x = q - (gx % PER) + m * PER; return x > -80 && x < W + 80 ? <g key={`${m}${q}`}><Fc p={[[x - 6, 830], [x - 4, 420], [x + 4, 420], [x + 6, 830]]} c="#22335f" /><Fc p={[[x - 4, 420], [x + 84, 404], [x + 84, 414], [x + 4, 434]]} c="#22335f" /><Fc p={[[x + 50, 410], [x + 98, 404], [x + 92, 424]]} c="#ffe9a4" /></g> : null; }))}
        <rect y={G} width={W} height={200} fill="#3a4668" /><Fc p={[[0, 880], [900, 880], [300, 1080], [0, 1080]]} c="#414e73" />{Array.from({length: 13}, (_, i) => { const x = ((i * 160 - gx) % 1920 + 1920) % 1920 - 100; return <rect key={i} x={x} y={1010} width={84} height={13} fill="#ffe08a" />; })}<rect y={G} width={W} height={7} fill="#5b698f" />
        <ellipse cx={1010} cy={968} rx={820} ry={26} fill="#141b31" opacity={0.6} />
        {/* kereta disita */}
        <g transform={`translate(${wave(t, 3) * 2} ${b2}) rotate(-11 270 950)`}>
          <Fc p={[[170, 800], [330, 780], [360, 890], [160, 890]]} c="#d94b4b" /><Fc p={[[330, 780], [600, 786], [560, 890], [360, 890]]} c="#e96a5e" /><Fc p={[[600, 786], [742, 818], [756, 884], [560, 890]]} c="#c23a44" /><Fc p={[[170, 800], [330, 780], [230, 840]]} c="#f58a78" /><Fc p={[[600, 786], [742, 818], [640, 836]]} c="#e25a55" />
          <Fc p={[[262, 786], [340, 694], [440, 684], [440, 786]]} c="#b8303c" /><Fc p={[[440, 684], [540, 700], [614, 790], [440, 786]]} c="#a02835" /><Fc p={[[292, 780], [350, 708], [430, 700], [430, 780]]} c="#9fd0ea" /><Fc p={[[350, 708], [430, 700], [360, 780]]} c="#d3efff" /><Fc p={[[452, 700], [532, 714], [588, 782], [452, 780]]} c="#7db4d6" />
          <rect x={400} y={818} width={36} height={9} fill="#7d1a28" /><Fc p={[[166, 806], [186, 804], [184, 834], [164, 836]]} c="#ffe9a4" /><Wheel x={270} y={892} r={62} a={A} /><Wheel x={636} y={890} r={62} a={0} />
          {/* pelekat sita */}
          <g transform="translate(500 740) rotate(4)"><rect x={-26} y={-20} width={52} height={40} fill="#ffd23c" /><path d="M-11 -11L11 11M11 -11L-11 11" stroke="#a02835" strokeWidth={8} /></g>
        </g>
        {/* lori */}
        <g transform={`translate(0 ${b})`}>
          <Fc p={[[860, 836], [1480, 836], [1480, 896], [860, 896]]} c="#d79a12" /><Fc p={[[860, 836], [1200, 836], [900, 896], [860, 896]]} c="#f3bb2c" /><Fc p={[[830, 850], [870, 836], [870, 900], [834, 900]]} c="#a06f08" />
          {/* bum */}
          <Fc p={[[1180, 836], [1220, 836], [860, 560], [834, 580]]} c="#e8edf8" /><Fc p={[[1200, 836], [1220, 836], [860, 560], [848, 568]]} c="#9fadc9" /><Fc p={[[1040, 836], [1070, 836], [1050, 716], [1024, 698]]} c="#7787a8" /><circle cx={846} cy={572} r={20} fill="#33415f" /><circle cx={846} cy={572} r={8} fill="#e8edf8" />
          <path d={`M846 590L${730 + wave(t, 3) * 2} ${734 + b2 - b}`} stroke="#1c2541" strokeWidth={8} /><path d={`M${730} ${734 + b2 - b}l-34 40l62 6z`} fill="none" stroke="#e8edf8" strokeWidth={13} strokeLinejoin="round" />
          <Fc p={[[1240, 836], [1240, 730], [1300, 730], [1300, 836]]} c="#f7cf55" /><Fc p={[[1240, 730], [1300, 730], [1300, 790]]} c="#ffe28a" />
          {/* kabin */}
          <Fc p={[[1300, 896], [1300, 600], [1500, 600], [1500, 896]]} c="#f7bd2e" /><Fc p={[[1300, 600], [1500, 600], [1300, 780]]} c="#ffd968" /><Fc p={[[1500, 600], [1570, 730], [1500, 896]]} c="#e2a11a" /><Fc p={[[1500, 896], [1570, 730], [1720, 760], [1740, 896]]} c="#efb024" /><Fc p={[[1570, 730], [1720, 760], [1600, 830]]} c="#ffd04f" /><Fc p={[[1720, 760], [1740, 896], [1640, 850]]} c="#c98a10" />
          <Fc p={[[1330, 628], [1480, 628], [1480, 730], [1330, 730]]} c="#8cc3e4" /><Fc p={[[1330, 628], [1420, 628], [1330, 722]]} c="#d9f1ff" /><Fc p={[[1496, 628], [1544, 730], [1496, 730]]} c="#6ba4cb" /><rect x={1346} y={770} width={40} height={10} fill="#a06f08" /><path d="M1320 752H1490V886" stroke="#c98a10" strokeWidth={5} fill="none" />
          <rect x={1726} y={864} width={36} height={30} fill="#33415f" /><Fc p={[[1716, 790], [1740, 794], [1742, 834], [1718, 834]]} c="#fff6cf" /><path d={`M1742 800L1930 750V930L1742 830Z`} fill="url(#hl)" />
          <rect x={1350} y={582} width={110} height={18} fill="#33415f" />{[0, 1].map((i) => <g key={i}><circle cx={1378 + i * 54} cy={566} r={86} fill="url(#lb)" opacity={(i ? bl : !bl) ? 1 : 0} /><Fc p={[[1356 + i * 54, 582], [1364 + i * 54, 550], [1392 + i * 54, 550], [1400 + i * 54, 582]]} c={(i ? bl : !bl) ? '#fff0a8' : '#c96f12'} /></g>)}
          <Fc p={[[950, 846], [1010, 846], [1040, 886], [920, 886]]} c="#a06f08" />
        </g>
        <Wheel x={980} y={898} r={74} a={A} /><Wheel x={1140} y={898} r={74} a={A} /><Wheel x={1590} y={898} r={74} a={A} />
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 6 + i / 5) % 1; return <polygon key={i} points="-16,4 -6,-14 12,-10 16,6 0,14" transform={`translate(${850 - u * 220} ${900 - u * 60 + (i % 2) * 14}) rotate(${u * 160}) scale(${0.5 + u * 1.5})`} fill="#c7d2e6" opacity={0.55 * (1 - u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
