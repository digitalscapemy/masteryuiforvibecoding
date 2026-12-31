import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: uncang teh turun naik dalam gelas, warna ambar meresap dan berpusar, wap lembut, daun teh di meja. */
const CX = 1230, GT = 330, GB = 880;
const wob = (seed: number, pts: [number, number][], j: number) => { const r = mulberry32(seed), p = pts.map(([x, y]) => [x + (r() - 0.5) * j, y + (r() - 0.5) * j]); let d = `M${(p[0][0] + p[p.length - 1][0]) / 2} ${(p[0][1] + p[p.length - 1][1]) / 2}`; for (let i = 0; i < p.length; i++) { const n = p[(i + 1) % p.length]; d += `Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${((p[i][0] + n[0]) / 2).toFixed(1)} ${((p[i][1] + n[1]) / 2).toFixed(1)}`; } return d + 'Z'; };
const Wash: React.FC<{pts: [number, number][]; c: string; s: number; o?: number; j?: number}> = ({pts, c, s, o = 0.35, j = 26}) => <g>{[0, 1, 2].map((k) => <path key={k} d={wob(s + k * 7, pts, j * (1 + k * 0.5))} fill={c} opacity={o} />)}<path d={wob(s, pts, j)} fill="none" stroke={c} strokeWidth={3} opacity={0.45} /></g>;
const leaf: [number, number][] = [[0, 0], [30, -26], [80, -34], [130, -16], [160, 6], [120, 22], [70, 28], [24, 18]];
const Leaf: React.FC<{x: number; y: number; a: number; s: number; k: number; c?: string}> = ({x, y, a, s, k, c = '#6f9a62'}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={wob(k, leaf, 8)} fill="#4a5a4a" opacity={0.18} transform="translate(8 14)" /><path d={wob(k, leaf, 8)} fill={c} opacity={0.75} /><path d={wob(k + 3, leaf, 14)} fill={c} opacity={0.4} /><path d={wob(k + 5, [[4, 2], [60, 4], [150, 6], [110, 20], [50, 24]], 8)} fill="#3f6a48" opacity={0.45} /><path d="M4 0Q80 -8 156 6M40 -4L62 -22M74 -5L98 -22M56 -3L72 16M92 -3L112 14" stroke="#3f6a48" strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" /></g>;
const PL = (() => { const r = mulberry32(490); return Array.from({length: 26}, (_, i) => ({p: i / 26, x: (r() - 0.5) * 120, d: r(), s: 0.8 + r() * 0.8, w: (r() - 0.5) * 2, c: ['#c9702a', '#e09a3c', '#a8501c', '#d98434'][Math.floor(r() * 4)], k: Math.floor(r() * 900)})); })();
const blob: [number, number][] = Array.from({length: 9}, (_, i) => [Math.cos((i / 9) * TAU) * 60, Math.sin((i / 9) * TAU) * 46]);

export const F490TeaInfusion: React.FC = () => {
  const t = useT(), dip = 46 * wave(t, 2), bx = CX + 6 * wave(t, 2, 0.2), by = 560 + dip, hw = (y: number) => 236 - ((y - GT) / (GB - GT)) * 44;
  const LV = 420, glass = `M${CX - hw(GT)} ${GT}C${CX - hw(GT) + 4} 520 ${CX - hw(GB) - 14} 760 ${CX - hw(GB) + 16} ${GB}Q${CX} ${GB + 30} ${CX + hw(GB) - 16} ${GB}C${CX + hw(GB) + 14} 760 ${CX + hw(GT) - 4} 520 ${CX + hw(GT)} ${GT}`;
  return (
    <AbsoluteFill style={{background: '#fbf8ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef3e4" /><stop offset="0.6" stopColor="#f8efdc" /><stop offset="1" stopColor="#ecd8bd" /></linearGradient>
          <linearGradient id="tea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7dca4" stopOpacity="0.75" /><stop offset="0.5" stopColor="#efb868" stopOpacity="0.8" /><stop offset="1" stopColor="#cf7a30" stopOpacity="0.88" /></linearGradient>
          <clipPath id="liq"><path d={`M${CX - hw(LV) + 14} ${LV}C${CX - hw(560) + 8} 600 ${CX - hw(GB) - 2} 770 ${CX - hw(GB) + 26} ${GB - 18}Q${CX} ${GB + 8} ${CX + hw(GB) - 26} ${GB - 18}C${CX + hw(GB) + 2} 770 ${CX + hw(560) - 8} 600 ${CX + hw(LV) - 14} ${LV}Z`} /></clipPath>
          <pattern id="pap" width="120" height="120" patternUnits="userSpaceOnUse">{Array.from({length: 80}, (_, i) => <circle key={i} cx={(i * 47.7) % 120} cy={(i * 83.3) % 120} r={1 + (i % 3) * 0.6} fill={i % 2 ? '#8c7b66' : '#fff'} opacity={0.12} />)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* cahaya tingkap + bayang dahan bergerak */}
        <g transform={`translate(${8 * wave(t, 1)} 0)`}>{[0, 1].map((i) => [0, 1].map((j) => <path key={`${i}${j}`} d={`M${120 + i * 300 + j * 50} ${60 + j * 300}l270 3l50 268l-272 -2Z`} stroke="#fff8dc" strokeWidth={14} strokeLinejoin="round" fill="#fff8dc" opacity={0.75} />))}</g>
        <g opacity={0.2} transform={`rotate(${1.6 * wave(t, 1, 0.2)} 0 0)`}>{Array.from({length: 11}, (_, i) => <g key={i} transform={`translate(${120 + i * 62} ${180 + i * 40 + (i % 2) * 24}) rotate(${(i % 2 ? 60 : -50) + 4 * wave(t, 2, i * 0.1)}) scale(0.9)`}><path d={wob(i + 50, leaf, 8)} fill="#7a9a7a" /></g>)}<path d="M40 130C300 260 560 480 860 640" stroke="#7a9a7a" strokeWidth={12} fill="none" /></g>
        <Wash pts={[[-80, 830], [500, 812], [1100, 828], [2000, 806], [2000, 1160], [-80, 1160]]} c="#c9a37a" s={31} o={0.34} /><Wash pts={[[-80, 960], [700, 940], [1400, 964], [2000, 936], [2000, 1160], [-80, 1160]]} c="#a87d55" s={33} o={0.18} />
        <path d={wob(8, [[CX - 210, 890], [CX, 868], [CX + 260, 880], [CX + 520, 930], [CX + 420, 968], [CX + 60, 950], [CX - 180, 926]], 14)} fill="#b5662a" opacity={0.3} /><path d={wob(9, [[CX - 60, 900], [CX + 200, 896], [CX + 420, 932], [CX + 200, 944]], 14)} fill="#f7c36a" opacity={0.55} />
        {/* piring alas */}
        <g><path d={wob(12, [[CX - 330, 900], [CX - 180, 866], [CX, 858], [CX + 180, 866], [CX + 330, 900], [CX + 180, 940], [CX, 950], [CX - 180, 940]], 6)} fill="#f4f7f2" /><path d={wob(12, [[CX - 330, 900], [CX - 180, 866], [CX, 858], [CX + 180, 866], [CX + 330, 900], [CX + 180, 940], [CX, 950], [CX - 180, 940]], 6)} fill="none" stroke="#7fa3a0" strokeWidth={7} opacity={0.65} /><path d={wob(14, [[CX - 240, 902], [CX, 880], [CX + 240, 902], [CX, 930]], 6)} fill="#a9c4bf" opacity={0.5} /></g>
        {/* gelas */}
        <path d={glass + 'Z'} fill="#fff" opacity={0.4} />
        <g clipPath="url(#liq)"><rect x={CX - 280} y={LV} width={560} height={500} fill="url(#tea)" />
          <path d={wob(21, [[CX - 240, 760], [CX - 60, 720], [CX + 120, 750], [CX + 240, 730], [CX + 220, 920], [CX - 220, 920]], 50)} fill="#a8501c" opacity={0.28} />
          {PL.map((q, i) => { const u = (q.p + t) % 1, a = q.w * 3 + TAU * u * (q.w > 0 ? 1 : -1), r = 20 + u * 150, x = bx + q.x * (0.4 + u) + Math.cos(a) * r * 0.7, y = 610 + dip * (1 - u) * 0.6 + u * 210 + Math.sin(a) * r * 0.34; return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 200 * Math.sign(q.w)}) scale(${(0.35 + u * 1.5) * q.s})`} opacity={0.42 * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** 0.8}><path d={wob(q.k, blob, 34)} fill={q.c} /><path d={wob(q.k + 5, blob, 44)} fill={q.c} opacity={0.6} /></g>; })}
          {Array.from({length: 7}, (_, i) => { const p = (i / 7 + t) % 1, s = i % 2 ? 1 : -1; return <path key={i} d={`M${bx + s * 14} ${620 + dip * 0.5}C${bx + s * (60 + 60 * p)} ${670 + 30 * p} ${bx + s * (150 - 90 * p)} ${730 + 40 * p} ${bx + s * (40 + 90 * p)} ${800 + 46 * p}`} stroke="#8a3f14" strokeWidth={9 - 6 * p} fill="none" strokeLinecap="round" opacity={0.32 * Math.sin(Math.PI * p)} />; })}
        </g>
        <ellipse cx={CX} cy={LV} rx={hw(LV) - 13} ry={27} fill="#fbe6b8" opacity={0.92} /><ellipse cx={CX} cy={LV} rx={hw(LV) - 13} ry={27} fill="none" stroke="#c9702a" strokeWidth={3.4} opacity={0.55} />{[0, 1].map((i) => { const p = (t * 2 + i / 2) % 1; return <ellipse key={i} cx={bx} cy={LV} rx={20 + p * 170} ry={3 + p * 20} fill="none" stroke="#fff" strokeWidth={4} opacity={0.75 * (1 - p)} />; })}
        {/* tali + uncang */}
        <path d={`M${bx} ${by - 76}C${bx} 440 ${CX + 4} 380 ${CX + 30} 336C${CX + 80} 290 ${CX + 200} 300 ${CX + hw(GT) + 6} ${GT}C${CX + 262} 400 ${CX + 268 + 6 * wave(t, 2, 0.1)} 460 ${CX + 266 + 8 * wave(t, 2, 0.1)} ${520 - dip * 0.8}`} stroke="#8a7a62" strokeWidth={4} fill="none" strokeLinecap="round" />
        <g transform={`translate(${CX + 266 + 8 * wave(t, 2, 0.1)} ${520 - dip * 0.8}) rotate(${5 * wave(t, 2, 0.15)})`}><path d={wob(41, [[-34, 0], [34, 0], [36, 84], [-34, 86]], 4)} fill="#6f9a62" opacity={0.9} /><path d="M0 62C-20 50 -18 28 0 18C18 28 20 50 0 62ZM0 66V30" fill="#f4f7f2" stroke="#f4f7f2" strokeWidth={2} /></g>
        <g transform={`translate(${bx} ${by}) rotate(${4 * wave(t, 2, 0.25)})`}><path d={wob(43, [[-58, -52], [-20, -78], [20, -78], [58, -52], [62, 66], [0, 76], [-62, 66]], 6)} fill="#fff6e0" opacity={0.86} /><path d={wob(44, [[-52, -6], [0, -18], [52, -6], [54, 58], [0, 66], [-54, 58]], 9)} fill="#7a4420" opacity={0.78} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${-44 + ((i * 37) % 88)} ${2 + ((i * 23) % 52)}l9 -5`} stroke={i % 2 ? '#4a2610' : '#b5763c'} strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}<path d="M-20 -78L0 -60L20 -78M-58 -52L-52 64" stroke="#c9a878" strokeWidth={3} fill="none" opacity={0.8} /></g>
        <path d={glass} fill="none" stroke="#7fa3a0" strokeWidth={7} opacity={0.6} strokeLinecap="round" /><ellipse cx={CX} cy={GT} rx={hw(GT)} ry={34} fill="none" stroke="#7fa3a0" strokeWidth={6} opacity={0.6} /><path d={`M${CX - hw(GT) + 34} ${GT + 60}C${CX - hw(GT) + 38} 560 ${CX - hw(GB) + 6} 720 ${CX - hw(GB) + 30} 820`} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.75} /><path d={`M${CX + hw(GT) - 40} ${GT + 130}C${CX + hw(GT) - 44} 620 ${CX + hw(GB) - 14} 720 ${CX + hw(GB) - 30} 790`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.6} />
        {/* wap */}
        {Array.from({length: 6}, (_, i) => { const u = (i / 6 + t) % 1; return <path key={i} transform={`translate(${CX - 90 + (i % 3) * 90 + 36 * wave(t, 1, i * 0.2 + u)} ${330 - u * 300}) scale(${0.7 + u * 1.6})`} d={wob(i + 70, blob, 12)} fill="#fff" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
        <Leaf x={480} y={960} a={-12 + 2 * wave(t, 1)} s={1.5} k={81} /><Leaf x={640} y={1010} a={24 + 2 * wave(t, 1, 0.3)} s={1.2} k={84} c="#8fb06a" /><Leaf x={330} y={1020} a={-40 + 2 * wave(t, 1, 0.6)} s={1.1} k={88} />
        {Array.from({length: 18}, (_, i) => <path key={i} d={wob(i + 120, [[-14, 0], [0, -7], [16, -2], [2, 7]], 6)} transform={`translate(${720 + ((i * 67) % 230)} ${930 + ((i * 41) % 110)}) rotate(${i * 50})`} fill="#4a2c18" opacity={0.7} />)}
        <rect width={W} height={H} fill="url(#pap)" />
      </svg>
    </AbsoluteFill>
  );
};
