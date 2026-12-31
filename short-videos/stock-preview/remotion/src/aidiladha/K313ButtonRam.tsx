import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const inside = (x: number, y: number): string | null => {
  // kepala biri-biri jantan dari depan: muka, bulu atas, dua tanduk pilin
  const a = Math.abs(x);
  if (((a - 0) / (86 - Math.max(0, y) * 0.12)) ** 2 + ((y - 60) / 190) ** 2 < 1) return y > 170 ? 'n' : 'f';
  if ((x / 150) ** 2 + ((y + 150) / 88) ** 2 < 1) return 'w';
  const hx = a - 235, hy = y + 40, d = Math.hypot(hx, hy), an = Math.atan2(hy, hx), rr = 200 - ((an + Math.PI) / TAU) * 62;
  if (d < rr && d > rr - 78) return 'h'; if (d < 62) return 'i';
  if (a > 80 && a < 170 && y > 20 && y < 66) return 'e';
  return null;
};
const C: Record<string, string[]> = {f: ['#5b3a2a', '#6e4833', '#7d5640'], n: ['#e9a08c', '#f2b8a4'], w: ['#fff8e8', '#efe2c8', '#ffffff'], h: ['#e2a531', '#f0c052', '#c9851f'], i: ['#d9573f', '#e87a5d'], e: ['#8a5f46', '#a37456']};
const r = mulberry32(313), bt: {x: number; y: number; r: number; c: string; fx: number; fy: number; h: number; sp: number; d: number}[] = [];
for (let k = 0; k < 40000 && bt.length < 400; k++) { const x = (r() - 0.5) * 900, y = -260 + r() * 540, z = inside(x, y); if (!z) continue; const R = k < 2500 ? 19 + r() * 8 : k < 9000 ? 13 + r() * 5 : 9 + r() * 4; if (bt.some((b) => Math.hypot(b.x - x, b.y - y) < (b.r + R) * 0.84)) continue; const a = r() * TAU, d = 340 + r() * 420; bt.push({x, y, r: R, c: C[z][Math.floor(r() * C[z].length)], fx: x * 0.6 + Math.cos(a) * d, fy: y * 0.6 + Math.sin(a) * d * 0.72, h: r() > 0.5 ? 4 : 2, sp: r() > 0.5 ? 1 : -1, d: Math.hypot(x, y) / 520}); }
const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); };
const loose = Array.from({length: 26}, () => [r() * 760 + 40, r() * 1000 + 40, 12 + r() * 16, Math.floor(r() * 6), r()]);
const Btn: React.FC<{x: number; y: number; r: number; c: string; h: number; a: number; z: number}> = ({x, y, r: R, c, h, a, z}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
    <circle cx={4 + z * 14} cy={6 + z * 20} r={R} fill="#06302f" opacity={0.36 - z * 0.14} /><circle r={R} fill={c} /><circle r={R * 0.7} fill="none" stroke="#000" strokeOpacity={0.16} strokeWidth={R * 0.13} />
    <path d={`M${-R * 0.72} ${-R * 0.4}A${R * 0.84} ${R * 0.84} 0 0 1 ${R * 0.2} ${-R * 0.8}`} stroke="#fff" strokeOpacity={0.65} strokeWidth={R * 0.12} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${a.toFixed(1)})`} fill="#2a1a12" fillOpacity={0.75}>{h === 4 ? <path d={`M${-R * 0.26} ${-R * 0.26}h.1M${R * 0.26} ${-R * 0.26}h.1M${-R * 0.26} ${R * 0.26}h.1M${R * 0.26} ${R * 0.26}h.1`} stroke="#2a1a12" strokeOpacity={0.75} strokeWidth={R * 0.24} strokeLinecap="round" /> : <path d={`M${-R * 0.26} 0h.1M${R * 0.26} 0h.1`} stroke="#2a1a12" strokeOpacity={0.75} strokeWidth={R * 0.28} strokeLinecap="round" />}</g>
  </g>);
export const K313ButtonRam: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k313b" cx="0.3" cy="0.25" r="1"><stop offset="0" stopColor="#2aa39a" /><stop offset="1" stopColor="#0f5a5a" /></radialGradient><pattern id="k313p" width={14} height={14} patternUnits="userSpaceOnUse"><path d="M1 4l6 2M9 11l4 -3M4 12l3 1" stroke="#fff" strokeOpacity={0.1} strokeWidth={1.6} /><path d="M10 3l3 2M2 8l3 -1" stroke="#04302f" strokeOpacity={0.25} strokeWidth={1.6} /></pattern></defs>
      <rect width={W} height={H} fill="url(#k313b)" /><rect width={W} height={H} fill="url(#k313p)" />
      <rect x={34} y={34} width={W - 68} height={H - 68} rx={30} fill="none" stroke="#8fe0d3" strokeOpacity={0.5} strokeWidth={6} strokeDasharray="26 18" />
      {loose.map(([x, y, R, c, p], i) => (x > 120 && x < 640 && y > 160 && y < 900 ? null : <Btn key={i} x={x} y={y} r={R} c={C['fnwhie'[c]][0]} h={p > 0.5 ? 4 : 2} a={p * 360 + wave(t, 1, p) * 40} z={0} />))}
      <g transform="translate(1270 530) scale(1.22)">
        {bt.map((b, i) => { const u = (t + 0.5) % 1, m = S((u - 0.12 - b.d * 0.12) / 0.22) * (1 - S((u - 0.7 - (1 - b.d) * 0.08) / 0.2)), z = Math.sin(m * Math.PI); return <Btn key={i} x={b.fx + (b.x - b.fx) * m} y={b.fy + (b.y - b.fy) * m} r={b.r * (1 + z * 0.12)} c={b.c} h={b.h} a={b.sp * m * 360 + b.x + wave(t, 2, b.d) * 10} z={z} />; })}
        {[-1, 1].map((s) => { const u = (t + 0.5) % 1, m = S((u - 0.14) / 0.22) * (1 - S((u - 0.76) / 0.2)), x = s * (48 + (1 - m) * 330), y = 10 + (1 - m) * 210; return <g key={s}><Btn x={x} y={y} r={25} c="#fffaf0" h={2} a={0} z={0} /><circle cx={x} cy={y} r={12} fill="#1d120c" /></g>; })}
      </g>
    </svg>
  );
};
