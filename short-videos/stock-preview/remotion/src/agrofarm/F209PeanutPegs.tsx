import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan rentas pokok kacang tanah: tangkai buah menembusi tanah dan lenggai membesar, kemudian berulang. */
const GY = 470, CX = 960;
type Peg = {x0: number; y0: number; x1: number; y1: number; r: number; s: number; d: number; open: boolean};
const PEGS: Peg[] = [
  {x0: 700, y0: 392, x1: 520, y1: 700, r: 24, s: 1.05, d: 0, open: false}, {x0: 800, y0: 400, x1: 730, y1: 806, r: -12, s: 1.2, d: 0.06, open: true}, {x0: 1080, y0: 402, x1: 1150, y1: 790, r: 16, s: 1.16, d: 0.02, open: false},
  {x0: 1220, y0: 388, x1: 1305, y1: 615, r: 62, s: 1.0, d: 0.08, open: true}, {x0: 590, y0: 402, x1: 330, y1: 850, r: 8, s: 0.92, d: 0.1, open: true}, {x0: 1330, y0: 400, x1: 1600, y1: 850, r: -8, s: 0.95, d: 0.04, open: false},
];
const SHELL = 'M-92 0C-94 -46 -54 -60 -26 -48C-10 -42 10 -42 26 -50C62 -64 100 -44 100 0C100 44 62 64 26 50C10 42 -10 42 -26 48C-54 60 -94 46 -92 0Z';
const Pod: React.FC<{open: boolean; k: number}> = ({open, k}) => (
  <g>
    <path d={SHELL} fill="#3a1f10" opacity={0.4} transform="translate(6 12)" /><path d={SHELL} fill="url(#shell)" stroke="#8a5a28" strokeWidth={4} />
    {open ? (
      <g><path d={SHELL} transform="scale(0.86 0.8)" fill="#f8e6bf" /><path d={SHELL} transform="scale(0.86 0.8)" fill="none" stroke="#caa062" strokeWidth={3} />
        {[-46, 48].map((x) => <g key={x} transform={`translate(${x} 0) scale(${0.5 + k * 0.5})`}><ellipse rx={36} ry={28} fill="url(#nut)" /><ellipse cx={-10} cy={-10} rx={15} ry={6} fill="#ffc6a8" opacity={0.8} /><path d="M-24 8C-8 18 12 18 26 6M-28 -2C-10 6 14 6 30 -4" stroke="#8c3422" strokeWidth={2} fill="none" opacity={0.6} /></g>)}</g>
    ) : (
      <g stroke="#a06c31" strokeWidth={3} fill="none" opacity={0.8}><path d="M-84 -14C-50 -26 40 -26 92 -14M-90 4C-50 -6 50 -6 98 4M-82 22C-50 14 50 14 90 22" />{[-70, -48, -26, 0, 26, 50, 74].map((x) => <path key={x} d={`M${x} ${-46 + Math.abs(x < 0 ? x + 50 : x - 52) * 0.2}Q${x + 7} 0 ${x} ${46 - Math.abs(x < 0 ? x + 50 : x - 52) * 0.2}`} />)}<path d="M-70 -30C-56 -44 -40 -44 -28 -38M36 -40C52 -48 70 -44 82 -32" stroke="#fff0c4" strokeWidth={6} strokeLinecap="round" /></g>
    )}
  </g>
);
const Leaflet: React.FC<{r: number; c: string}> = ({r, c}) => <g transform={`rotate(${r})`}><path d="M0 0C-34 -22 -34 -76 0 -92C34 -76 34 -22 0 0Z" fill={c} /><path d="M0 0C34 -22 34 -76 0 -92Z" fill="#1d5a2a" opacity={0.25} /><path d="M0 -2V-86" stroke="#d5efa0" strokeWidth={2.6} opacity={0.8} /></g>;
const STEMS = (() => { const r = mulberry32(9); return Array.from({length: 15}, (_, i) => { const u = i / 14 * 2 - 1; return {u, h: 330 - Math.abs(u) * 190 + r() * 40, p: r(), c: ['#4d9b3a', '#63b045', '#3b8433'][i % 3], w: 460 + r() * 40}; }).sort((a, b) => Math.abs(b.u) - Math.abs(a.u)); })();

export const F209PeanutPegs: React.FC = () => {
  const t = useT();
  const bugX = ((t * 1) % 1);
  return (
    <AbsoluteFill style={{background: '#bfe6ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc9df" /><stop offset="1" stopColor="#f4f1cf" /></linearGradient>
          <linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f5a33" /><stop offset="0.5" stopColor="#6c4025" /><stop offset="1" stopColor="#3f2416" /></linearGradient>
          <linearGradient id="shell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d592" /><stop offset="1" stopColor="#c48d45" /></linearGradient>
          <radialGradient id="nut" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#f08b66" /><stop offset="1" stopColor="#a63e28" /></radialGradient>
          <radialGradient id="warm"><stop offset="0" stopColor="#ffcf86" stopOpacity="0.35" /><stop offset="1" stopColor="#ffcf86" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={GY + 20} fill="url(#sky)" />
        {[[330, 130, 1], [1500, 100, 1.25], [980, 60, 0.7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 40} ${y}) scale(${s})`} d="M-120 20C-130 -8 -90 -20 -70 -10C-56 -44 0 -46 16 -18C44 -34 84 -20 82 4C116 0 122 22 104 26H-100Z" fill="#fffdf0" opacity={0.85} />)}
        <path d={`M0 ${GY - 60}C240 ${GY - 120} 480 ${GY - 70} 760 ${GY - 92}C1100 ${GY - 120} 1500 ${GY - 60} 1920 ${GY - 104}V${GY + 20}H0Z`} fill="#a9cf86" /><path d={`M0 ${GY - 26}C400 ${GY - 60} 800 ${GY - 30} 1920 ${GY - 46}V${GY + 20}H0Z`} fill="#86b765" />
        {/* tanah berlapis */}
        <path d={`M0 ${GY}C200 ${GY - 14} 420 ${GY + 10} 640 ${GY - 6}C880 ${GY - 40} 1060 ${GY - 40} 1290 ${GY - 6}C1500 ${GY + 10} 1720 ${GY - 14} 1920 ${GY}V1080H0Z`} fill="url(#s1)" />
        <path d={`M0 ${GY + 90}C300 ${GY + 60} 600 ${GY + 120} 960 ${GY + 90}C1320 ${GY + 60} 1600 ${GY + 120} 1920 ${GY + 84}V${GY + 260}C1500 ${GY + 300} 1200 ${GY + 230} 800 ${GY + 280}C500 ${GY + 310} 250 ${GY + 240} 0 ${GY + 280}Z`} fill="#7d4a2a" opacity={0.55} />
        <path d="M0 930C300 900 700 960 1040 926C1400 890 1700 950 1920 920V1080H0Z" fill="#2e1a10" opacity={0.7} />
        <ellipse cx={CX} cy={740} rx={820} ry={330} fill="url(#warm)" />
        {Array.from({length: 240}, (_, i) => { const r = mulberry32(i + 100), x = r() * W, y = GY + 24 + r() * 590, s = 2 + r() * 8; return <path key={i} d={`M${x - s} ${y}L${x} ${y - s * 0.8}L${x + s * 1.2} ${y - s * 0.1}L${x + s * 0.3} ${y + s * 0.7}Z`} fill={['#b57c4a', '#4c2b18', '#d6a26a', '#8a6b5a'][i % 4]} opacity={0.65} />; })}
        {[[150, 980, 60], [1770, 700, 48], [1010, 1030, 70], [120, 640, 36]].map(([x, y, s], i) => <g key={i}><path d={`M${x - s} ${y}C${x - s} ${y - s * 0.8} ${x + s * 0.7} ${y - s * 0.9} ${x + s} ${y}C${x + s} ${y + s * 0.6} ${x - s * 0.8} ${y + s * 0.7} ${x - s} ${y}Z`} fill="#9b8a7c" /><path d={`M${x - s * 0.7} ${y - s * 0.2}C${x - s * 0.5} ${y - s * 0.6} ${x + s * 0.3} ${y - s * 0.6} ${x + s * 0.6} ${y - s * 0.3}`} stroke="#d2c4b4" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
        {/* akar tunjang */}
        <path d={`M${CX - 16} ${GY - 40}C${CX - 10} 640 ${CX - 14} 800 ${CX + 6} 1010C${CX + 14} 800 ${CX + 16} 640 ${CX + 18} ${GY - 40}Z`} fill="#e8cf9e" />
        {Array.from({length: 22}, (_, i) => { const r = mulberry32(i + 60), y = 540 + i * 19, d = i % 2 ? 1 : -1, l = 60 + r() * 130; return <g key={i}><path d={`M${CX} ${y}q${d * l * 0.5} ${8 + r() * 20} ${d * l} ${40 + r() * 50}`} stroke="#dcbf88" strokeWidth={4 - i * 0.1} fill="none" strokeLinecap="round" />{i % 3 === 0 && <circle cx={CX + d * l * 0.5} cy={y + 20} r={7} fill="#f0b9a0" stroke="#c98a70" strokeWidth={2} />}</g>; })}
        {/* tangkai buah + lenggai */}
        {PEGS.map((p, i) => {
          const g = 0.5 - 0.5 * Math.cos(Math.PI * 2 * (t - p.d)), gr = Math.min(1, 0.36 + g * 0.95), k = Math.max(0, Math.min(1, (g - 0.35) / 0.6)), e = k * k * (3 - 2 * k);
          const cx = p.x0 + (p.x1 - p.x0) * 0.25, cy = p.y0 - 20 + (p.y1 - p.y0) * 0.35, q = (u: number) => [(1 - u) ** 2 * p.x0 + 2 * u * (1 - u) * cx + u * u * p.x1, (1 - u) ** 2 * p.y0 + 2 * u * (1 - u) * cy + u * u * p.y1];
          const pts = Array.from({length: 21}, (_, j) => q(gr * j / 20)), tip = pts[20], pr = pts[19], a = Math.atan2(tip[1] - pr[1], tip[0] - pr[0]) * 57.3, s = (0.14 + 0.86 * e) * p.s, rr = p.r + (p.x1 > CX ? 0 : 180);
          return <g key={i}><path d={'M' + pts.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L')} stroke="#7d9a4a" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={'M' + pts.map((v) => `${(v[0] - 2).toFixed(1)} ${v[1].toFixed(1)}`).join('L')} stroke="#c7a0a8" strokeWidth={3} fill="none" /><g transform={`translate(${tip[0]} ${tip[1]}) rotate(${a + (rr - a) * 0 + (p.x1 > CX ? -a + p.r + 20 : -a + 160 - p.r)}) scale(${s}) translate(88 0)`}><Pod open={p.open} k={e} /></g></g>;
        })}
        {/* rimbunan daun */}
        {STEMS.map((s, i) => { const sw = wave(t, 1, s.p) * 7, tx = CX + s.u * s.w + sw, ty = GY - 30 - s.h; return <g key={i}><path d={`M${CX} ${GY - 16}Q${CX + s.u * s.w * 0.55} ${GY - 40 - s.h * 0.4} ${tx} ${ty}`} stroke="#5c8a3a" strokeWidth={10} fill="none" strokeLinecap="round" />{[[1, 1], [0.62, 0.8]].map(([u, z], j) => { const x = (1 - u) ** 2 * CX + 2 * u * (1 - u) * (CX + s.u * s.w * 0.55) + u * u * tx, y = (1 - u) ** 2 * (GY - 16) + 2 * u * (1 - u) * (GY - 40 - s.h * 0.4) + u * u * ty; return <g key={j} transform={`translate(${x} ${y}) rotate(${s.u * 42 + wave(t, 2, s.p + j * 0.3) * 4}) scale(${z})`}><Leaflet r={-88} c={s.c} /><Leaflet r={84} c={s.c} /><Leaflet r={-30} c={s.c} /><Leaflet r={28} c={s.c} /></g>; })}</g>; })}
        {[[700, 380], [1220, 376], [860, 350], [1050, 392], [590, 396], [1330, 392]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${0.95 + 0.07 * wave(t, 2, i * 0.2)}) rotate(${wave(t, 1, i * 0.17) * 6})`}><path d="M0 0C-40 -8 -44 -50 -14 -54C-6 -60 6 -60 14 -54C44 -50 40 -8 0 0Z" fill="#ffc928" /><path d="M0 0C-16 -8 -16 -30 0 -34C16 -30 16 -8 0 0Z" fill="#ff9d1c" /><path d="M-6 -36L-10 -50M0 -38V-52M6 -36L10 -50" stroke="#d9541a" strokeWidth={2.6} strokeLinecap="round" /></g>)}
        {/* kumbang kecil */}
        <g transform={`translate(${-60 + bugX * 2040} ${GY - 6 + Math.sin(bugX * 9) * 4}) rotate(${wave(t, 20) * 3})`}><ellipse rx={17} ry={12} cy={-8} fill="#d9402a" /><path d="M0 -20V4" stroke="#2a1512" strokeWidth={2.4} /><circle cx={16} cy={-6} r={7} fill="#2a1512" /><circle cx={-6} cy={-11} r={3} fill="#2a1512" /><circle cx={6} cy={-12} r={3} fill="#2a1512" /><circle cx={-1} cy={-3} r={2.6} fill="#2a1512" /></g>
      </svg>
    </AbsoluteFill>
  );
};
