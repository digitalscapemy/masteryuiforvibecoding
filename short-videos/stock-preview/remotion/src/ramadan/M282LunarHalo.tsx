import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: halo bulan dan dua cahaya sisi di atas paya bakau, awan sirus hanyut, sampan berlampu berayun. */
const MX = 1130, MY = 330, HR = 268, HOR = 742;
const rn = mulberry32(83);
const WASH = Array.from({length: 40}, () => ({x: rn() * W, y: rn() * 760, r: 120 + rn() * 280, c: ['#8f8fc0', '#b7a9d6', '#7ea2bf', '#d8c3da', '#6f7fae', '#e6d6df'][Math.floor(rn() * 6)], o: 0.16 + rn() * 0.26, p: rn(), k: 1}));
const BLOOM = Array.from({length: 22}, () => { const n = 14, r = 40 + rn() * 100, o = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = r * (0.8 + rn() * 0.4); return [q * Math.cos(a) * 1.5, q * Math.sin(a) * 0.7]; }); return {x: rn() * W, y: rn() * 700, d: 'M' + o.map((p, i) => { const q = o[(i + 1) % n]; return `${i ? '' : ((p[0] + o[n - 1][0]) / 2).toFixed(1) + ' ' + ((p[1] + o[n - 1][1]) / 2).toFixed(1)}Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}`; }).join('') + 'Z', o: 0.05 + rn() * 0.09, p: rn()}; });
const CIR = Array.from({length: 16}, () => ({x: rn(), y: 60 + rn() * 520, l: 260 + rn() * 460, w: 10 + rn() * 34, o: 0.1 + rn() * 0.2, b: (rn() - 0.5) * 60}));
const GR = Array.from({length: 520}, () => ({x: rn() * W, y: rn() * H, s: 0.8 + rn() * 1.8, o: 0.05 + rn() * 0.12, d: rn() > 0.5}));
type Tr = {x: number; s: number; f: number; c: string; roots: number[]; leaves: number[][]};
const mk = (x: number, s: number, f: number, c: string): Tr => ({x, s, f, c, roots: Array.from({length: 9}, () => (rn() - 0.5) * 230), leaves: Array.from({length: 26}, () => { const a = rn() * TAU, r = Math.sqrt(rn()); return [r * Math.cos(a) * 170, -300 + r * Math.sin(a) * 100, 34 + rn() * 46, rn()]; })});
const BACK = [mk(90, 0.62, 1, '#7d86ad'), mk(330, 0.5, -1, '#8790b5'), mk(1640, 0.56, 1, '#808ab0'), mk(1850, 0.7, -1, '#7680aa'), mk(1430, 0.4, 1, '#959dc0')], FRONT = [mk(130, 1.25, 1, '#3b4470'), mk(1800, 1.1, -1, '#434c79')];
const Mang: React.FC<{q: Tr; t: number; y: number}> = ({q, t, y}) => <g transform={`translate(${q.x} ${y}) scale(${q.s * q.f} ${q.s})`}>{q.roots.map((r, i) => <path key={i} d={`M${r * 0.08} ${-120 - i * 9}C${r * 0.7} ${-130 - i * 6} ${r} -60 ${r * 1.06} 8`} stroke={q.c} strokeWidth={9 - i * 0.5} fill="none" strokeLinecap="round" />)}<path d="M-12 -100C-6 -180 -20 -230 -4 -300M0 -190C30 -230 70 -250 96 -290M-6 -220C-40 -250 -70 -262 -104 -300" stroke={q.c} strokeWidth={17} fill="none" strokeLinecap="round" />{q.leaves.map(([x, ly, r, p], i) => <ellipse key={i} cx={x + wave(t, 1, p) * 5} cy={ly + wave(t, 1, p + 0.25) * 3} rx={r} ry={r * 0.62} fill={q.c} opacity={0.55 + p * 0.3} />)}</g>;

export const M282LunarHalo: React.FC = () => {
  const t = useT(), br = 1 + 0.012 * wave(t, 1), al = 0.8 + 0.2 * wave(t, 1, 0.1);
  const Halo = <g><circle r={HR * br} fill="#5b6598" opacity={0.18} />{[[0, '#f7ede0', 24, 0.55], [-13, '#f2b8a6', 11, 0.6], [-5, '#f7e3ac', 9, 0.6], [5, '#c4e6d4', 9, 0.5], [14, '#b8c4f0', 12, 0.5]].map(([d, c, w, o], i) => <circle key={i} r={(HR + (d as number)) * br} fill="none" stroke={c as string} strokeWidth={w as number} opacity={(o as number) * al} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#c6c6dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7681b4" /><stop offset="0.5" stopColor="#b3aed3" /><stop offset="1" stopColor="#ecdce2" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9cfe0" /><stop offset="0.4" stopColor="#99a3c8" /><stop offset="1" stopColor="#56628f" /></linearGradient>
          {[...new Set(WASH.map((w) => w.c))].map((c) => <radialGradient key={c} id={'w' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.7" stopColor={c} stopOpacity="0.5" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <radialGradient id="mg"><stop offset="0" stopColor="#fffdf5" /><stop offset="0.25" stopColor="#fff6e2" stopOpacity="0.6" /><stop offset="1" stopColor="#fff6e2" stopOpacity="0" /></radialGradient>
          <linearGradient id="ci" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <radialGradient id="lm"><stop offset="0" stopColor="#ffcf86" stopOpacity="0.9" /><stop offset="1" stopColor="#ffcf86" stopOpacity="0" /></radialGradient>
          <clipPath id="wc"><rect y={HOR} width={W} height={H - HOR} /></clipPath>
        </defs>
        <rect width={W} height={HOR + 4} fill="url(#sk)" />
        {WASH.map((w, i) => <circle key={i} cx={w.x + wave(t, 1, w.p) * 30} cy={w.y} r={w.r} fill={`url(#w${w.c.slice(1)})`} opacity={w.o * 1.5} />)}
        {BLOOM.map((b, i) => <path key={i} transform={`translate(${b.x + wave(t, 1, b.p) * 14} ${b.y})`} d={b.d} fill="#fff" fillOpacity={b.o * 0.7} stroke="#5b6598" strokeOpacity={b.o * 1.6} strokeWidth={3} />)}
        <g transform={`translate(${MX} ${MY})`}>{Halo}<circle r={190} fill="url(#mg)" opacity={0.75} /><circle r={62} fill="#fffaf0" /><path d="M-30 -20C-10 -34 14 -26 10 -8C2 6 -22 2 -30 -20ZM8 18C26 8 40 18 32 32C20 42 4 34 8 18Z" fill="#d8d3e2" opacity={0.7} /><circle r={61} fill="none" stroke="#cfc4d8" strokeWidth={3} opacity={0.6} />
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * HR * br} 0)`}><ellipse rx={64} ry={42} fill="url(#mg)" opacity={0.75 * al} /><path d={`M${-s * 12} -30Q${s * 10} 0 ${-s * 12} 30`} stroke="#f2a992" strokeWidth={10} fill="none" opacity={0.6} /></g>)}<path d={`M-110 ${-HR * br - 26}Q0 ${-HR * br + 28} 110 ${-HR * br - 26}`} stroke="#fff6e2" strokeWidth={12} fill="none" opacity={0.5 * al} strokeLinecap="round" /></g>
        {CIR.map((c, i) => { const u = (c.x + t) % 1, x = -c.l + u * (W + c.l * 1.0 + 460); return <path key={i} d={`M${x} ${c.y}q${c.l / 2} ${c.b} ${c.l} 0`} stroke="url(#ci)" strokeWidth={c.w} fill="none" opacity={c.o * Math.sin(Math.PI * u)} />; })}
        <path d={`M0 ${HOR + 4}V690C200 670 380 700 620 684C860 668 1060 706 1300 688C1540 672 1740 700 1920 680V${HOR + 4}Z`} fill="#8f97bd" opacity={0.75} />
        {BACK.map((q, i) => <Mang key={i} q={q} t={t} y={HOR + 6} />)}
        {/* air dan pantulan */}
        <rect y={HOR} width={W} height={H - HOR} fill="url(#wt)" /><g clipPath="url(#wc)"><g transform={`translate(${MX} ${HOR + 196}) scale(1 0.62)`} opacity={0.5}>{Halo}<circle r={70} fill="#fffaf0" opacity={0.8} /></g><g transform={`translate(0 ${HOR * 2 + 10}) scale(1 -1)`} opacity={0.32}>{BACK.map((q, i) => <Mang key={i} q={q} t={t} y={HOR + 6} />)}</g>
          {Array.from({length: 34}, (_, i) => { const y = HOR + 12 + (i / 34) ** 1.4 * 320, w = 60 + (y - HOR) * 0.7; return <path key={i} d={`M${((i * 397) % 1900) + wave(t, 1, i * 0.13) * 40} ${y}q${w / 2} ${-6 - (y - HOR) * 0.02} ${w} 0`} stroke={i % 3 ? '#f7eef0' : '#5b6598'} strokeWidth={3 + (y - HOR) * 0.012} fill="none" opacity={0.42} strokeLinecap="round" />; })}</g>
        {/* sampan */}
        <g transform={`translate(${690 + wave(t, 1) * 22} ${HOR + 118 + wave(t, 2) * 4}) rotate(${wave(t, 2, 0.2) * 1.8})`}><circle cx={96} cy={-70} r={150} fill="url(#lm)" opacity={0.7 + 0.1 * wave(t, 3)} /><path d="M-190 -34C-110 0 110 0 196 -40C170 14 120 34 60 36H-70C-130 32 -170 8 -190 -34Z" fill="#454c78" /><path d="M-190 -34C-110 0 110 0 196 -40L190 -26C110 14 -110 12 -184 -22Z" fill="#6b73a3" /><path d="M-90 -14C-90 -84 -10 -104 20 -94C46 -84 50 -40 44 -10Z" fill="#8a7a96" /><path d="M-70 -20C-66 -76 -6 -92 14 -84" stroke="#b9a9bd" strokeWidth={5} fill="none" /><path d="M96 -12V-112" stroke="#454c78" strokeWidth={5} /><path d="M82 -98H110L105 -58H87Z" fill="#fff0c4" stroke="#454c78" strokeWidth={4} /><path d="M-120 60C-60 70 60 70 130 58" stroke="#ffdca6" strokeWidth={7} fill="none" opacity={0.5} strokeDasharray="34 16" /></g>
        {FRONT.map((q, i) => <Mang key={i} q={q} t={t} y={1050} />)}
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.d ? '#fff' : '#4a5284'} opacity={g.o} />)}
      </svg>
    </AbsoluteFill>
  );
};
