import {H, mulberry32, useT, W, wave} from '../lib';

/** Kaca warna: sel Voronoi dijitter, warna ikut kawasan gambar (langit, matahari, gunung, jalan). */
const r = mulberry32(60), CX = 24, CY = 14, pts: [number, number][] = [];
for (let j = -1; j <= CY; j++) for (let i = -1; i <= CX; i++) pts.push([(i + 0.5 + (r() - 0.5) * 0.8) * (W / CX), (j + 0.5 + (r() - 0.5) * 0.8) * (H / CY)]);
const SX = 1180, SY = 430;
const m1 = (x: number) => 640 - 300 * Math.max(0, 1 - Math.abs(x - 560) / 520) - 130 * Math.max(0, 1 - Math.abs(x - 1700) / 420), m2 = (x: number) => 760 - 200 * Math.max(0, 1 - Math.abs(x - 180) / 460) - 250 * Math.max(0, 1 - Math.abs(x - 1560) / 420), road = (y: number) => { const u = (y - 700) / 380; return [SX - 40 + Math.sin(u * 4.4) * 130 * (0.3 + u) - 150 * u, 16 + u * 150]; };
const zone = (x: number, y: number) => { const d = Math.hypot(x - SX, y - SY); if (y > 700) { const [rx, w] = road(y); if (Math.abs(x - rx) < w) return 'road'; } if (y > m2(x)) return y > 860 ? 'near' : 'm2'; if (y > m1(x)) return 'm1'; if (d < 118) return 'sun'; if (d < 215) return 'halo'; return Math.floor((Math.atan2(y - SY, x - SX) / Math.PI) * 9 + 20) % 2 ? 'ray' : 'sky'; };
const COL: Record<string, [number, number, number]> = {sun: [50, 100, 74], halo: [38, 98, 62], ray: [22, 88, 64], sky: [334, 62, 56], m1: [252, 44, 48], m2: [226, 58, 38], near: [168, 48, 30], road: [44, 92, 66]};
type C = {d: string; h: number; s: number; l: number; x: number; y: number; q: number; z: string};
const cells: C[] = pts.map(([x, y]) => { let P: [number, number][] = [[x - 200, y - 200], [x + 200, y - 200], [x + 200, y + 200], [x - 200, y + 200]]; for (const [a, b] of pts) { if ((a === x && b === y) || Math.abs(a - x) > 320 || Math.abs(b - y) > 320) continue; const mx = (a + x) / 2, my = (b + y) / 2, nx = a - x, ny = b - y, o: [number, number][] = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], dp = (p[0] - mx) * nx + (p[1] - my) * ny, dq = (q[0] - mx) * nx + (q[1] - my) * ny; if (dp <= 0) o.push(p); if (dp * dq < 0) { const t = dp / (dp - dq); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } P = o; } const z = zone(x, y), c = COL[z]; return {d: 'M' + P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z', h: c[0] + (r() - 0.5) * 16, s: c[1], l: c[2] + (r() - 0.5) * 12, x, y, q: r(), z}; });
const outline = (f: (x: number) => number) => 'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${f(i * 40).toFixed(1)}`).join('L');
export const K360StainedDawn: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="k360g" gradientUnits="userSpaceOnUse" cx={SX} cy={SY} r={900}><stop offset="0" stopColor="#fffbe0" stopOpacity="0.75" /><stop offset="0.3" stopColor="#ffe9a8" stopOpacity="0.25" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient><pattern id="k360p" width={46} height={46} patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><path d="M4 12q10 -8 20 0t20 0M10 34q8 -6 16 0" stroke="#fff" strokeOpacity={0.12} strokeWidth={3.5} fill="none" /></pattern></defs>
      <rect width={W} height={H} fill="#141018" />
      {cells.map((c, i) => { const d = Math.hypot(c.x - SX, c.y - SY) / 1000, g = (0.5 + 0.5 * wave(t, 2, -d * 1.1)) ** 2, tw = 0.04 * wave(t, 3, c.q), rd = c.z === 'road' ? Math.max(0, wave(t, 2, (c.y - 700) / 560)) ** 2 * 14 : 0; return <path key={i} d={c.d} fill={`hsl(${c.h.toFixed(0)} ${c.s}% ${(c.l * (0.78 + g * 0.36 + tw) + rd).toFixed(1)}%)`} />; })}
      <rect width={W} height={H} fill="url(#k360p)" />
      <g stroke="#171219" fill="none" strokeLinejoin="round">{cells.map((c, i) => <path key={i} d={c.d} strokeWidth={8} />)}<path d={outline(m1)} strokeWidth={16} /><path d={outline(m2)} strokeWidth={18} /><circle cx={SX} cy={SY} r={118} strokeWidth={15} />{[-1, 1].map((s) => <path key={s} d={'M' + Array.from({length: 20}, (_, i) => { const y = 700 + i * 20.5, [x, w] = road(y); return `${(x + s * w).toFixed(1)} ${y}`; }).join('L')} strokeWidth={15} />)}</g>
      <g stroke="#6d6472" fill="none" strokeWidth={2.4} strokeOpacity={0.8} transform="translate(-1.5 -2)"><path d={outline(m1)} /><path d={outline(m2)} /><circle cx={SX} cy={SY} r={118} /></g>
      <rect width={W} height={H} fill="url(#k360g)" opacity={0.75 + 0.2 * wave(t, 2)} />
      <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke="#171219" strokeWidth={30} /><rect x={6} y={6} width={W - 12} height={H - 12} fill="none" stroke="#4a4250" strokeWidth={5} />
    </svg>
  );
};
