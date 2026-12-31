import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Resit tanpa hujung dari mesin cetak menuruni tangga isometrik. */
const O = {x: 1270, y: 330}, C = 0.866, S = 0.5;
const P = (x: number, y: number, z: number) => [O.x + (x - y) * C, O.y + (x + y) * S - z];
const pg = (...q: number[][]) => q.map(([a, b, c]) => P(a, b, c).join(',')).join(' ');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: string[]}> = ({x, y, z, w, d, h, c}) => (
  <g strokeLinejoin="round" strokeWidth={1.5}>
    <polygon points={pg([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} stroke={c[1]} />
    <polygon points={pg([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} stroke={c[2]} />
    <polygon points={pg([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} stroke={c[0]} />
  </g>
);
const STEP = 170, RISE = 92, NS = 7;
// laluan kertas dalam satah (y, z): keluar slot, jatuh, kemudian mata tangga
const LEN: {y: number; z: number; s: number}[] = [];
{
  const pts: number[][] = [[-60, 214], [30, 196], [84, 120], [100, 6]];
  for (let i = 0; i < NS; i++) pts.push([100 + i * STEP + 22, -i * RISE + 5], [100 + (i + 1) * STEP - 10, -i * RISE + 5], [100 + (i + 1) * STEP + 12, -i * RISE - 30]);
  let s = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = pts[i], [c, d] = pts[i + 1], l = Math.hypot(c - a, d - b), n = Math.ceil(l / 9);
    for (let k = 0; k < n; k++) LEN.push({y: a + ((c - a) * k) / n, z: b + ((d - b) * k) / n, s: s + (l * k) / n});
    s += l;
  }
}
const PER = 336, r = mulberry32(4);
const ROWS = Array.from({length: 12}, (_, i) => ({o: i * 28, w: 60 + r() * 62, p: 18 + r() * 20, k: i === 11 ? 1 : 0}));

export const W103ReceiptRiver: React.FC = () => {
  const t = useT(), X0 = 60, X1 = 250, off = t * PER * 3;
  const paper = LEN.map((p) => { const b = Math.max(0, Math.sin(p.s / 62 - TAU * t * 3)) * 9 * (p.s > 330 ? 1 : 0.2); return {...p, z: p.z + b}; });
  const at = (s: number) => { let i = Math.floor((s / LEN[LEN.length - 1].s) * (LEN.length - 1)); while (i > 0 && paper[i].s > s) i--; while (i < paper.length - 1 && paper[i + 1].s <= s) i++; return paper[Math.min(i, paper.length - 1)]; };
  const end = LEN[LEN.length - 1].s;
  const strips: React.ReactNode[] = [];
  for (let i = 0; i < paper.length - 1; i += 1) {
    const a = paper[i], b = paper[i + 1], dz = a.z - b.z, dy = b.y - a.y, k = Math.max(0, Math.min(1, dz / (Math.abs(dy) + Math.abs(dz) + 0.01)));
    const sh = 255 - Math.round(k * 46), c = `rgb(${sh},${sh},${Math.min(255, sh - 6)})`;
    strips.push(<polygon key={i} points={pg([X0, a.y, a.z], [X1, a.y, a.z], [X1, b.y, b.z], [X0, b.y, b.z])} fill={c} stroke={c} strokeWidth={1.2} />);
  }
  const lines: React.ReactNode[] = [];
  for (let n = -1; n < end / PER + 1; n++) for (const q of ROWS) {
    const s = n * PER + q.o + (off % PER);
    if (s < 30 || s > end - 16) continue;
    const a = at(s), b = at(s + 9), z = 1.2;
    if (q.k) { lines.push(<polygon key={`${n}k${q.o}`} points={pg([X0 + 16, a.y, a.z + z], [X1 - 16, a.y, a.z + z], [X1 - 16, b.y, b.z + z], [X0 + 16, b.y, b.z + z])} fill="#ef5b4c" />); continue; }
    lines.push(<g key={`${n}${q.o}`} fill="#48635e"><polygon points={pg([X0 + 16, a.y, a.z + z], [X0 + 16 + q.w, a.y, a.z + z], [X0 + 16 + q.w, b.y, b.z + z], [X0 + 16, b.y, b.z + z])} opacity={0.75} /><polygon points={pg([X1 - 16 - q.p, a.y, a.z + z], [X1 - 16, a.y, a.z + z], [X1 - 16, b.y, b.z + z], [X1 - 16 - q.p, b.y, b.z + z])} /></g>);
  }
  return (
    <AbsoluteFill style={{background: 'linear-gradient(135deg,#bfeadb 0%,#8fd4c0 55%,#5fb7a3 100%)'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <g transform="translate(0 40)">
          {Array.from({length: NS + 1}, (_, i) => i).map((i) => <Box key={i} x={-90} y={100 + (i - 1) * STEP} z={-i * RISE - 900 + (i === 0 ? 0 : RISE)} w={520} d={STEP} h={900 - (i === 0 ? 0 : 0)} c={i % 2 ? ['#7fcab5', '#3f9584', '#2d7a6c'] : ['#8ad3bf', '#469e8d', '#328172']} />)}
          <Box x={-90} y={-330} z={-900} w={520} d={430} h={900} c={['#8ad3bf', '#469e8d', '#328172']} />
          <polygon points={pg([-40, -290, 1], [390, -290, 1], [390, 60, 1], [-40, 60, 1])} fill="#2f7a6b" opacity={0.3} />
          {/* mesin */}
          <Box x={-20} y={-260} z={0} w={360} d={260} h={150} c={['#3a4b63', '#2b3a50', '#1c2838']} />
          <Box x={-4} y={-244} z={150} w={328} d={228} h={62} c={['#f7f4ea', '#ddd8c8', '#bdb7a5']} />
          <polygon points={pg([30, -16.5, 172], [290, -16.5, 172], [290, -16.5, 196], [30, -16.5, 196])} fill="#141d29" />
          <polygon points={pg([30, -220, 213], [210, -220, 213], [210, -120, 213], [30, -120, 213])} fill="#223044" />
          {[0, 1, 2, 3].map((i) => <polygon key={i} points={pg([44, -206 + i * 21, 214], [44 + 60 + 60 * (0.5 + 0.5 * wave(t, 2, i * 0.2)), -206 + i * 21, 214], [44 + 60 + 60 * (0.5 + 0.5 * wave(t, 2, i * 0.2)), -196 + i * 21, 214], [44, -196 + i * 21, 214])} fill={i === 3 ? '#ff7a63' : '#7fe0c3'} />)}
          {Array.from({length: 9}, (_, i) => { const x = 226 + (i % 3) * 29, y = -218 + Math.floor(i / 3) * 34; return <Box key={i} x={x} y={y} z={212} w={22} d={26} h={9 - 5 * Math.max(0, wave(t, 5, i * 0.31) - 0.6)} c={i === 8 ? ['#ff7a63', '#d9533d', '#b43c29'] : ['#ffffff', '#cfcaba', '#a9a494']} />; })}
          <circle cx={P(310, 0, 90)[0] - 34} cy={P(310, 0, 90)[1]} r={9} fill={wave(t, 6) > 0 ? '#ff6b57' : '#7a3a34'} />
          {/* bayang kertas pada tangga */}
          {Array.from({length: NS}, (_, i) => <polygon key={i} points={pg([X0 - 10, 104 + i * STEP, -i * RISE + 1], [X1 + 30, 104 + i * STEP, -i * RISE + 1], [X1 + 30, 100 + (i + 1) * STEP, -i * RISE + 1], [X0 - 10, 100 + (i + 1) * STEP, -i * RISE + 1])} fill="#1f5f53" opacity={0.28} />)}
          {strips}{lines}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
