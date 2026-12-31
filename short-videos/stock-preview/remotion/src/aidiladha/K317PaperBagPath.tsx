import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(17), VX = 1010, VY = 470;
const Bag: React.FC<{x: number; y: number; k: number; t: number; p: number; flip: number}> = ({x, y, k, t, p, flip}) => { const f = 0.8 + 0.14 * wave(t, 5, p) + 0.06 * wave(t, 11, p * 3); return (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse cy={6} rx={300} ry={62} fill="url(#k317p)" opacity={f} />
    <path d="M-92 0L-100 -262L-84 -272L-66 -262L-46 -272L-24 -262L0 -272L24 -262L46 -272L66 -262L84 -272L100 -262L92 0Z" fill="url(#k317b)" /><path d="M92 0L100 -262L128 -246L118 -16Z" fill="#b5673a" />
    <ellipse cy={-70} rx={88} ry={110} fill="url(#k317f)" opacity={f} />
    <g transform={`translate(-4 -118) scale(${flip} 1)`} fill="#fff3bd" opacity={0.7 + 0.3 * f}><path d="M-52 16C-68 12 -64 -12 -48 -12C-46 -34 -20 -38 -10 -26C2 -42 28 -36 28 -18C36 -40 66 -36 62 -14C60 2 46 6 38 2C36 14 28 20 20 20V44H8V22H-26V44H-38V20C-44 20 -50 20 -52 16Z" /></g>
    {[[-60, -210], [-20, -222], [20, -222], [60, -210], [-62, -34], [-20, -30], [22, -30], [62, -34]].map(([a, b], i) => <path key={i} transform={`translate(${a} ${b})`} d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" fill="#fff3bd" opacity={0.6 + 0.4 * f} />)}
    <path d="M-30 -272V0M36 -272V0" stroke="#8a4a24" strokeOpacity={0.25} strokeWidth={4} />
  </g>); };
const blades = Array.from({length: 150}, () => [r(), r(), r()]), fl = Array.from({length: 26}, () => [r(), r(), r()]);
export const K317PaperBagPath: React.FC = () => {
  const t = useT(), z = [1.0, 1.42, 2.05, 3.0, 4.6, 7.2];
  const put = (d: number, s: number) => { const k = 1 / d; return [VX + s * 720 * k, VY + 500 * k, k * 1.02] as const; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="k317s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1238" /><stop offset="0.6" stopColor="#2c2a66" /><stop offset="1" stopColor="#7a4a78" /></linearGradient>
        <linearGradient id="k317w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3a55" /><stop offset="1" stopColor="#8a5a4c" /></linearGradient>
        <linearGradient id="k317b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8864a" /><stop offset="1" stopColor="#f3ad5c" /></linearGradient>
        <radialGradient id="k317f"><stop offset="0" stopColor="#fff3b8" /><stop offset="0.5" stopColor="#ffd06b" stopOpacity="0.8" /><stop offset="1" stopColor="#ffb04a" stopOpacity="0" /></radialGradient>
        <radialGradient id="k317p"><stop offset="0" stopColor="#ffc766" stopOpacity="0.85" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#k317s)" />
      {Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 271) % 1920} cy={(i * 97) % 400} r={1 + (i % 3) * 0.8} fill="#fff" opacity={0.35 + 0.35 * wave(t, 2, i * 0.13)} />)}
      <path d="M0 470V330Q120 250 260 330Q380 240 520 350Q640 290 760 400L860 470ZM1920 470V300Q1790 240 1680 330Q1560 260 1450 360Q1330 310 1240 410L1150 470Z" fill="#181a42" />
      {/* rumah hujung laluan */}
      <g><path d="M900 474V372L1010 312L1120 372V474Z" fill="#251d45" /><path d="M982 474V418a28 28 0 0 1 56 0V474Z" fill="#ffcf74" opacity={0.85 + 0.15 * wave(t, 3)} /><rect x={926} y={400} width={30} height={34} fill="#ffcf74" opacity={0.8} /><rect x={1064} y={400} width={30} height={34} fill="#ffcf74" opacity={0.8} /></g>
      <rect y={470} width={W} height={610} fill="#1b2c3c" /><path d="M0 470H1920V640Q960 480 0 640Z" fill="#22384a" opacity={0.6} />
      <path d={`M${VX - 50} 472H${VX + 50}L${VX + 1000} 1080H${VX - 1000}Z`} fill="url(#k317w)" />
      {[1.15, 1.6, 2.3, 3.4, 5.2, 8].map((d, i) => <path key={i} d={`M${VX - 760 / d} ${VY + 500 / d}H${VX + 760 / d}`} stroke="#3b2540" strokeWidth={9 / d} opacity={0.6} />)}{[-0.6, -0.2, 0.2, 0.6].map((s) => <path key={s} d={`M${VX + s * 60} 472L${VX + s * 980} 1080`} stroke="#3b2540" strokeWidth={3} opacity={0.45} />)}
      <path d={`M${VX - 40} 474H${VX + 40}L${VX + 300} 1080H${VX - 300}Z`} fill="#ffcf74" opacity={0.1} />
      {blades.map(([a, b, c], i) => { const d = 1 + c * 3.4, s = i % 2 ? 1 : -1, x = VX + s * (930 + a * 700) / d * 0.96, y = VY + 520 / d, h = (70 + b * 80) / d; return <path key={i} d={`M${x} ${y}q${(wave(t, 2, a) * 14 + s * 12) / d} ${-h * 0.6} ${(wave(t, 2, a) * 26 + s * 20) / d} ${-h}`} stroke={b > 0.5 ? '#3d6a5c' : '#2d5250'} strokeWidth={9 / d} strokeLinecap="round" fill="none" />; })}
      {[...z].reverse().map((d, j) => [-1, 1].map((s) => { const [x, y, k] = put(d, s); return <Bag key={`${j}${s}`} x={x} y={y + 30 * k} k={k * 0.92} t={t} p={d * 0.37 + s * 0.2} flip={-s} />; }))}
      {fl.map(([a, b, c], i) => { const x = a * W + wave(t, 1, b) * 60, y = 520 + c * 420 + wave(t, 2, a) * 30, o = Math.max(0, wave(t, 3, c)); return <g key={i} opacity={o}><circle cx={x} cy={y} r={13} fill="#ffe28a" opacity={0.25} /><circle cx={x} cy={y} r={3.6} fill="#fff4b8" /></g>; })}
      <circle r={TAU} cx={-50} cy={-50} />
    </svg>
  );
};
