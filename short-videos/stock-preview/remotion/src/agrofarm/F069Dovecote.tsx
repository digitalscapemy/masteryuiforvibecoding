import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Menara merpati kertas putih timbul: merpati mengorbit menara dalam 3D (depan dan belakang), bayang kertas biru lembut. */
const TX = 1300;
const sp = (p: number[][]) => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${p[0]}`;
  for (let i = 0; i < n; i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + 'Z';
};
const Pa: React.FC<{d: string; f?: string; o?: number; k?: number}> = ({d, f = '#fff', o = 0.16, k = 1}) => <g><path d={d} fill="#54789e" opacity={o * 0.5} transform={`translate(${14 * k} ${20 * k})`} /><path d={d} fill="#54789e" opacity={o} transform={`translate(${6 * k} ${9 * k})`} /><path d={d} fill={f} /><path d={d} fill="none" stroke="#fff" strokeWidth={2} opacity={0.9} /></g>;
const r = mulberry32(69);
const HILLS = [0, 1, 2, 3].map((k) => sp([[-60, 1140], [-60, 760 + k * 70], [260, 720 + k * 74 + r() * 50], [620, 790 + k * 66], [980, 740 + k * 76], [1400, 800 + k * 62], [1720, 740 + k * 74], [1990, 780 + k * 70], [1990, 1140]]));
const CL = [[300, 210, 1.1, 0], [820, 120, 0.7, 0.4], [1720, 170, 0.9, 0.7], [90, 480, 0.6, 0.2]];
type D = {R: number; y: number; ph: number; s: number; tilt: number; dir: number; k: number};
const DOVES: D[] = Array.from({length: 12}, (_, i) => ({R: 330 + (i % 4) * 110 + r() * 40, y: 230 + ((i * 5) % 12) * 40, ph: i / 12 + r() * 0.04, s: 0.72 + r() * 0.3, tilt: (r() - 0.5) * 0.24, dir: 1, k: i % 3 === 0 ? 2 : 1}));
const COLS = 5, NICHE = [0, 1, 2, 3].flatMap((y) => Array.from({length: COLS}, (_, x) => ({x: (x - 2) / 2, y})));

const Dove: React.FC<{f: number}> = ({f}) => {
  const w = Math.sin(TAU * f), w2 = Math.sin(TAU * f - 0.7);
  return (
    <g>
      <path transform={`translate(6 -10) scale(1 ${-w * 0.9 + 0.12})`} d="M-10 0C-20 50 -10 120 40 168C44 130 60 90 50 10Z" fill="#cfdded" />
      <path d="M-70 4L-132 -16L-124 6L-140 24L-70 20Z" fill="#e6eef6" /><path d={sp([[-84, 8], [-40, -22], [30, -28], [70, -36], [98, -34], [106, -18], [90, -4], [50, 22], [-20, 30]])} fill="#ffffff" /><path d="M-70 14C-20 34 40 26 84 0C50 34 -20 40 -70 14Z" fill="#b9cde2" />
      <path d="M104 -26L122 -19L103 -14Z" fill="#e9a35a" /><circle cx={90} cy={-24} r={3.6} fill="#38536f" />
      <g transform={`translate(0 -8) scale(1 ${-w * 0.95 + 0.1})`}><path d="M-26 0C-46 54 -40 130 4 190C16 150 44 100 40 0Z" fill="#54789e" opacity={0.25} transform="translate(5 6)" /><path d="M-26 0C-46 54 -40 130 4 190C16 150 44 100 40 0Z" fill="#fff" stroke="#dbe7f2" strokeWidth={2} /><path d={`M-24 60L${-6 + w2 * 3} 150M-8 50L8 160M12 40L20 120`} stroke="#c3d5e7" strokeWidth={4} fill="none" /></g>
    </g>
  );
};

export const F069Dovecote: React.FC = () => {
  const t = useT();
  const birds = DOVES.map((d, i) => { const a = TAU * (t * d.k * d.dir + d.ph), z = Math.sin(a), x = Math.cos(a) * d.R, y = d.y + 220 * 0 + z * 54 + x * d.tilt + wave(t, 2, d.ph) * 12, s = d.s * (0.78 + 0.3 * z), face = -Math.sin(a) >= 0 ? 1 : -1, sq = Math.max(0.35, Math.abs(Math.sin(a))); return {i, z, el: <g key={i} transform={`translate(${TX + x} ${y}) scale(${face * s * sq} ${s}) rotate(${Math.cos(a) * -8 * face})`}><Dove f={t * (18 + (i % 3) * 2) + d.ph * 5} /></g>}; }).sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{background: '#cfe2f1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#a9cbe6" /><stop offset="0.6" stopColor="#dbeaf5" /><stop offset="1" stopColor="#f4f9fd" /></linearGradient>
          <linearGradient id="tw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#f3f8fc" /><stop offset="1" stopColor="#bcd0e4" /></linearGradient>
          <linearGradient id="rf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8f1f8" /><stop offset="0.5" stopColor="#c7daeb" /><stop offset="1" stopColor="#8fafcd" /></linearGradient>
          <filter id="p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={9} /><feColorMatrix values="0 0 0 0 0.35 0 0 0 0 0.45 0 0 0 0 0.6 0 0 0 0.6 -0.25" /></filter></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {CL.map(([x, y, s, ph], i) => <g key={i} transform={`translate(${x + wave(t, 1, ph) * 34} ${y + wave(t, 1, ph + 0.3) * 7}) scale(${s})`}><Pa d={sp([[-190, 40], [-170, -8], [-100, -14], [-60, -66], [36, -74], [80, -26], [150, -24], [192, 36], [0, 50]])} o={0.12} /></g>)}
        <Pa d={HILLS[0]} f="#c9dcec" /><Pa d={HILLS[1]} f="#dbe8f3" />
        {[180, 330, 900, 1010, 1690, 1810].map((x, i) => <g key={x} transform={`translate(${x} ${880 + (i % 3) * 14}) rotate(${wave(t, 1, i * 0.16) * 1.4})`}><Pa d={`M0 -${230 + (i % 2) * 50}C44 -150 58 -70 40 0H-40C-58 -70 -44 -150 0 -${230 + (i % 2) * 50}Z`} f={i % 2 ? '#e9f1f8' : '#d3e2ef'} k={0.7} /></g>)}
        {birds.filter((b) => b.z < 0).map((b) => b.el)}
        {/* menara */}
        <path d={`M${TX - 158} 380C${TX - 164} 600 ${TX - 176} 860 ${TX - 190} 1000H${TX + 190}C${TX + 176} 860 ${TX + 164} 600 ${TX + 158} 380Z`} fill="url(#tw)" />
        {[0, 1, 2, 3, 4].map((y) => <path key={y} d={`M${TX - 168 - y * 5} ${428 + y * 112}Q${TX} ${456 + y * 112} ${TX + 168 + y * 5} ${428 + y * 112}l0 13Q${TX} ${470 + y * 112} ${TX - 168 - y * 5} ${441 + y * 112}Z`} fill="#fff" stroke="#a9c1d9" strokeWidth={2} />)}
        {NICHE.map((n, i) => { const a = n.x * 1.12, x = TX + Math.sin(a) * (160 + n.y * 5), w = 21 * Math.cos(a), y = 536 + n.y * 112 + 16 * Math.cos(a) - 14, pk = Math.max(0, wave(t, 1, i * 0.37)) ** 3; return <g key={i}><path d={`M${x - w} ${y}V${y - 34}A${w} 22 0 0 1 ${x + w} ${y - 34}V${y}Z`} fill="#5f81a5" /><path d={`M${x - w} ${y}V${y - 34}A${w} 22 0 0 1 ${x + w} ${y - 34}`} fill="none" stroke="#fff" strokeWidth={5} />{i % 3 === 1 && <g transform={`translate(${x} ${y - 4}) scale(${Math.cos(a) * pk} ${pk})`}><circle r={13} cy={-8} fill="#fff" /><path d="M8 -12L20 -8L8 -4Z" fill="#e9a35a" /><circle cx={4} cy={-11} r={2.4} fill="#38536f" /><rect x={-14} y={-4} width={28} height={30} fill="#5f81a5" opacity={0} /></g>}<path d={`M${x - w - 7} ${y + 1}h${2 * w + 14}v9h${-2 * w - 14}Z`} fill="#fff" stroke="#a9c1d9" strokeWidth={1.6} /></g>; })}
        <path d={`M${TX - 214} 392Q${TX} 446 ${TX + 214} 392L${TX + 8} 120H${TX - 8}Z`} fill="url(#rf)" />{Array.from({length: 9}, (_, i) => { const u = (i - 4) / 4; return <path key={i} d={`M${TX} 124L${TX + u * 206} ${392 + (1 - u * u) * 26}`} stroke="#fff" strokeWidth={4} opacity={0.65} />; })}
        <path d={`M${TX - 220} 388Q${TX} 446 ${TX + 220} 388l0 16Q${TX} 464 ${TX - 220} 404Z`} fill="#fff" /><path d={`M${TX - 206} 414Q${TX} 470 ${TX + 206} 414`} stroke="#54789e" strokeWidth={12} opacity={0.18} fill="none" /><path d={`M${TX} 124V78`} stroke="#8fafcd" strokeWidth={7} /><circle cx={TX} cy={72} r={13} fill="#fff" stroke="#a9c1d9" strokeWidth={2} />
        <path d={`M${TX - 40} 1010V930A40 46 0 0 1 ${TX + 40} 930V1010Z`} fill="#5f81a5" stroke="#fff" strokeWidth={8} />
        <Pa d={HILLS[2]} f="#eef4fa" /><Pa d={HILLS[3]} />
        {birds.filter((b) => b.z >= 0).map((b) => b.el)}
        <rect width={W} height={H} filter="url(#p)" opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
