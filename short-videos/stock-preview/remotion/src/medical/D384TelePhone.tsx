import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut: telefon klinik maya, stetoskop kertas melilitnya, buih sembang berikon muncul bergilir. */
const r = mulberry32(384), SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const FIB = Array.from({length: 340}, () => [r() * W, r() * H, (r() - 0.5) * 18, (r() - 0.5) * 12]);
const Cut: React.FC<{d: string; f: string; s?: number}> = ({d, f, s = 1}) => <g><path d={d} fill="#1f4f43" opacity={0.2} transform={`translate(${10 * s} ${14 * s})`} /><path d={d} fill={f} /><path d={d} fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={2.5} transform="translate(-1 -1.5)" /></g>;
const RR = (x: number, y: number, w: number, h: number, q: number) => `M${x + q} ${y}H${x + w - q}Q${x + w} ${y} ${x + w} ${y + q}V${y + h - q}Q${x + w} ${y + h} ${x + w - q} ${y + h}H${x + q}Q${x} ${y + h} ${x} ${y + h - q}V${y + q}Q${x} ${y} ${x + q} ${y}Z`;
const LF = 'M0 0C-46 -50 -44 -140 0 -190C44 -140 46 -50 0 0Z';
const IC = [
  <path key="h" d="M0 40C-66 -6 -42 -60 0 -28C42 -60 66 -6 0 40Z" fill="#f2705c" />,
  <g key="p"><rect x={-44} y={-20} width={88} height={40} rx={20} fill="#fff" transform="rotate(-36)" /><path d="M0 -20H24A20 20 0 0 1 24 20H0Z" fill="#f2a93c" transform="rotate(-36)" /></g>,
  <path key="c" d="M-13 -40H13V-13H40V13H13V40H-13V13H-40V-13H-13Z" fill="#2f9a7c" />,
  <g key="k"><rect x={-40} y={-34} width={80} height={72} rx={12} fill="#fff" /><path d="M-40 -14H40V-22Q40 -34 28 -34H-28Q-40 -34 -40 -22Z" fill="#f2705c" /><path d="M-20 14L-4 28L24 -2" stroke="#2f9a7c" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>];
const BB = [{x: 860, y: 250, c: '#ffe3d6', p: 0, d: 1}, {x: 1690, y: 330, c: '#dff3ea', p: 0.22, d: -1}, {x: 840, y: 560, c: '#d8ecf5', p: 0.44, d: 1}, {x: 1710, y: 640, c: '#fff0cf', p: 0.66, d: -1}];

export const D384TelePhone: React.FC = () => {
  const t = useT(), PX = 1280, tube = `M${PX - 236} 330C${PX - 330} 560 ${PX - 250} 800 ${PX - 60} 850C${PX + 160} 905 ${PX + 330} 800 ${PX + 300} 610C${PX + 290} 540 ${PX + 230} 500 ${PX + 176} 520`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f3e6" /><stop offset="1" stopColor="#8fd3b8" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" /><Cut d={`M${PX - 560} 540A560 520 0 1 1 ${PX + 560} 540A560 520 0 1 1 ${PX - 560} 540Z`} f="#bfe6d3" /><Cut d={`M${PX - 420} 550A420 410 0 1 1 ${PX + 420} 550A420 410 0 1 1 ${PX - 420} 550Z`} f="#a6dcc4" />
      <Cut d={`M-20 ${H + 20}V930Q300 870 700 920T1400 910T${W + 20} 930V${H + 20}Z`} f="#5fb797" />
      {[[720, 960, -34, '#2f9a7c'], [760, 990, 4, '#46b592'], [810, 970, 36, '#2f9a7c'], [1820, 980, -20, '#2f9a7c'], [1860, 1000, 18, '#46b592']].map(([x, y, a, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(a as number) + 3 * wave(t, 1, i * 0.17)})`}><Cut d={LF} f={c as string} s={0.7} /><path d="M0 -10V-170" stroke="#d9f3e6" strokeWidth={5} /></g>)}
      <g transform={`rotate(${1.2 * wave(t, 1)} ${PX} 560)`}>
        <Cut d={RR(PX - 190, 130, 380, 770, 62)} f="#27465a" s={1.6} /><Cut d={RR(PX - 164, 158, 328, 714, 42)} f="#fffaf2" s={0.4} /><Cut d={RR(PX - 50, 152, 100, 26, 12)} f="#27465a" s={0.3} />
        {/* skrin: ikon klinik, trek, butang */}
        <Cut d={RR(PX - 134, 206, 268, 250, 30)} f="#8fd3b8" s={0.5} /><g transform={`translate(${PX} 336) scale(${1 + 0.05 * wave(t, 4)})`}><Cut d="M-86 60V-12L0 -84L86 -12V60Z" f="#fffaf2" s={0.6} /><Cut d="M-108 0L0 -92L108 0L92 14L0 -64L-92 14Z" f="#f2705c" s={0.5} /><path d="M-11 -30H11V-9H32V13H11V34H-11V13H-32V-9H-11Z" fill="#2f9a7c" /></g>
        {[0, 1, 2].map((k) => { const v = SM(((t * 1 - k * 0.12 + 1) % 1) / 0.12) * (1 - SM((((t - k * 0.12 + 1) % 1) - 0.86) / 0.12)); return <g key={k} transform={`translate(${PX - 134} ${490 + k * 88})`}><Cut d={RR(0, 0, 268, 70, 22)} f={['#ffe3d6', '#d8ecf5', '#fff0cf'][k]} s={0.4} /><circle cx={38} cy={35} r={19} fill={['#f2705c', '#4a9fc9', '#f2a93c'][k]} /><path d={`M74 26H${74 + 160 * v}M74 46H${74 + 100 * v}`} stroke="#27465a" strokeWidth={10} strokeLinecap="round" opacity={v > 0.02 ? 0.55 : 0} /></g>; })}
        <Cut d={RR(PX - 80, 772, 160, 62, 31)} f="#2f9a7c" s={0.5} /><path d={`M${PX - 20} 803h40M${PX + 6} 789l16 14l-16 14`} stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      {/* stetoskop */}
      <path d={tube} stroke="#1f4f43" strokeWidth={30} fill="none" opacity={0.2} transform="translate(12 16)" strokeLinecap="round" /><path d={tube} stroke="#f2705c" strokeWidth={28} fill="none" strokeLinecap="round" /><path d={tube} stroke="#ffb3a3" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="60 70" strokeDashoffset={-t * 130 * 4} />
      <g fill="none" strokeLinecap="round"><path d={`M${PX - 236} 330C${PX - 260} 260 ${PX - 330} 250 ${PX - 350} 170M${PX - 236} 330C${PX - 230} 250 ${PX - 190} 210 ${PX - 206} 130`} stroke="#27465a" strokeWidth={17} /></g><circle cx={PX - 352} cy={160} r={19} fill="#fffaf2" stroke="#27465a" strokeWidth={8} /><circle cx={PX - 208} cy={118} r={19} fill="#fffaf2" stroke="#27465a" strokeWidth={8} />
      <g transform={`translate(${PX + 130} 548) scale(${1 + 0.05 * wave(t, 4)})`}><Cut d="M-66 0A66 66 0 1 1 66 0A66 66 0 1 1 -66 0Z" f="#27465a" s={0.8} /><circle r={48} fill="#fffaf2" /><circle r={30} fill="#d8ecf5" />{[0, 1].map((k) => { const q = (t * 4 + k / 2) % 1; return <circle key={k} r={66 + 50 * q} fill="none" stroke="#fffaf2" strokeWidth={8 * (1 - q)} opacity={1 - q} />; })}</g>
      {/* buih sembang */}
      {BB.map((b, i) => { const q = (t - b.p + 1) % 1, s = q < 0.09 ? 1.12 * SM(q / 0.09) : q < 0.14 ? 1.12 - 0.12 * SM((q - 0.09) / 0.05) : q < 0.8 ? 1 : 1 - SM((q - 0.8) / 0.08); return s < 0.01 ? null : <g key={i} transform={`translate(${b.x} ${b.y + 9 * wave(t, 2, b.p)}) scale(${s * 1.25})`}><Cut d={`M-88 -62H88Q112 -62 112 -38V38Q112 62 88 62H${b.d > 0 ? 70 : -24}L${b.d > 0 ? 104 : -104} 100L${b.d > 0 ? 22 : -70} 62H-88Q-112 62 -112 38V-38Q-112 -62 -88 -62Z`} f={b.c} /><g transform="translate(-46 0)">{IC[i]}</g>{i % 2 ? <path d="M18 -20h66M18 6h48" stroke="#27465a" strokeWidth={10} strokeLinecap="round" opacity={0.45} /> : [0, 1, 2].map((k) => <circle key={k} cx={28 + k * 28} cy={-10 * Math.max(0, wave(t, 6, -k * 0.13))} r={9} fill="#27465a" opacity={0.55} />)}</g>; })}
      {FIB.map((f, i) => <path key={i} d={`M${f[0]} ${f[1]}l${f[2]} ${f[3]}`} stroke={i % 2 ? '#fff' : '#1f4f43'} strokeWidth={1.2} opacity={0.14} />)}
    </svg>
  );
};
