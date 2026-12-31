import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kalendar bergear daripada kertas potong: gear berkait berpusing pada nisbah tepat, satu tingkap menunjuk siang dan malam. */
type G = {x: number; y: number; n: number; c: string[]; dir: number; ph: number; z: number; kind: number};
const MOD = 15.2; // jejari pic = n * MOD / 2
// setiap gear berpusing supaya gigi bergerak 24 gigi satu loop; n membahagi 24·k bagi simetri hiasan
const STEP = 24;
const mk = (x: number, y: number, n: number, c: string[], dir: number, ph: number, z: number, kind: number): G => ({x, y, n, c, dir, ph, z, kind});
const g0 = mk(1240, 520, 48, ['#e8604c', '#f7efe0', '#c94735'], 1, 0, 1, 0);
const link = (a: G, ang: number, n: number, c: string[], z: number, kind: number): G => { const d = ((a.n + n) * MOD) / 2, q = (ang * Math.PI) / 180; const x = a.x + d * Math.cos(q), y = a.y + d * Math.sin(q); // padan gigi
  const pa = 360 / a.n, pb = 360 / n, rel = (((ang - a.ph) % pa) + pa) % pa / pa; const ph = ang + 180 + (rel + 0.5) * pb; return mk(x, y, n, c, -a.dir, ph, z, kind); };
const g1 = link(g0, 205, 24, ['#1f8a8c', '#f4c95d', '#156a6d'], 2, 1), g2 = link(g0, -38, 24, ['#f4c95d', '#e8604c', '#d9a534'], 2, 2), g3 = link(g0, 62, 24, ['#2b4c7e', '#f7efe0', '#1d3760'], 2, 1), g4 = link(g1, 120, 36 - 12, ['#f2a48c', '#1f8a8c', '#de8369'], 1, 2), g5 = link(g3, 5, 24, ['#e8604c', '#f4c95d', '#c94735'], 1, 1), g6 = link(g1, 232, 24, ['#f7efe0', '#e8604c', '#dccfb4'], 1, 2);
const GEARS = [g0, g6, g4, g5, g1, g2, g3].sort((a, b) => a.z - b.z);
const teeth = (n: number) => { const r = (n * MOD) / 2; let d = ''; for (let i = 0; i < n; i++) for (const [u, q] of [[-0.27, r - 9], [-0.15, r + 8], [0.15, r + 8], [0.27, r - 9]]) { const a = TAU * ((i + u) / n); d += `${d ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; };
const hole = (r: number, n: number, q: number) => Array.from({length: n}, (_, i) => { const a = (i * TAU) / n, x = r * Math.cos(a), y = r * Math.sin(a), c = Math.cos(a), s = Math.sin(a); return `M${x + q * c} ${y + q * s}L${x - q * 0.55 * s} ${y + q * 0.55 * c}L${x - q * c} ${y - q * s}L${x + q * 0.55 * s} ${y - q * 0.55 * c}Z`; }).join('');
const rn = mulberry32(4);
const FIB = Array.from({length: 260}, () => ({x: rn() * W, y: rn() * H, a: rn() * 360, l: 8 + rn() * 22, o: 0.05 + rn() * 0.1}));

export const M267PaperGears: React.FC = () => {
  const t = useT();
  const Gear = ({g}: {g: G}) => {
    const r = (g.n * MOD) / 2, a = g.ph + g.dir * ((STEP * 360) / g.n) * t, big = g.n > 40;
    return <g>
      <g transform={`translate(${g.x + 12} ${g.y + 18}) rotate(${a})`} opacity={0.24}><path d={teeth(g.n)} fill="#4a2a1a" stroke="#4a2a1a" strokeWidth={8} strokeLinejoin="round" /></g><g transform={`translate(${g.x + 5} ${g.y + 7}) rotate(${a})`} opacity={0.3}><path d={teeth(g.n)} fill="#4a2a1a" /></g>
      <g transform={`translate(${g.x} ${g.y}) rotate(${a})`}><path d={teeth(g.n)} fill={g.c[2]} /><path d={teeth(g.n)} fill={g.c[0]} transform="scale(0.985)" /></g>
      {/* lapisan dalam dengan bayang tetap arah */}
      <circle cx={g.x + 4} cy={g.y + 6} r={r * 0.8} fill="#4a2a1a" opacity={0.25} />
      <g transform={`translate(${g.x} ${g.y}) rotate(${a})`}><circle r={r * 0.8} fill={g.c[1]} />
        {big ? <><path d={hole(r * 0.67, 24, 26)} fill={g.c[0]} /><path d={hole(r * 0.5, 12, 32)} fill="#2b4c7e" /><circle r={r * 0.36} fill="#1f8a8c" /><path d={hole(r * 0.25, 8, 34)} fill="#f4c95d" /></>
          : g.kind === 1 ? <><path d={hole(r * 0.53, 8, 42)} fill={g.c[0]} /><circle r={r * 0.2} fill={g.c[2]} /></>
            : <>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d={`M0 ${-r * 0.22}C${r * 0.2} ${-r * 0.4} ${r * 0.16} ${-r * 0.62} 0 ${-r * 0.72}C${-r * 0.16} ${-r * 0.62} ${-r * 0.2} ${-r * 0.4} 0 ${-r * 0.22}Z`} fill={g.c[0]} />)}<circle r={r * 0.17} fill={g.c[2]} /></>}</g>
      <circle cx={g.x + 3} cy={g.y + 5} r={big ? 34 : 17} fill="#4a2a1a" opacity={0.3} /><circle cx={g.x} cy={g.y} r={big ? 34 : 17} fill="#f7efe0" /><circle cx={g.x} cy={g.y} r={big ? 15 : 7} fill="#e8604c" />
    </g>;
  };
  return (
    <AbsoluteFill style={{background: '#f3e4cb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf4e2" /><stop offset="1" stopColor="#ecd4b0" /></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#5a2c14" stopOpacity="0.16" /></linearGradient>
          <clipPath id="win"><circle cx={g0.x} cy={g0.y} r={118} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {FIB.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} 4 ${f.l} 0`} stroke="#a57a4a" strokeWidth={1.6} fill="none" opacity={f.o} />)}
        {GEARS.map((g, i) => <Gear key={i} g={g} />)}
        {/* bingkai kertas berlapis kiri dan kanan */}
        {[0, 1, 2].map((i) => { const x = 330 - i * 100, d = `M-20 -20H${x}C${x + 90} 160 ${x - 60} 300 ${x + 30} 470C${x + 110} 640 ${x - 50} 780 ${x + 40} 940C${x + 80} 1010 ${x + 40} 1060 ${x + 10} 1100H-20Z`; return <g key={i}><path d={d} fill="#4a2a1a" opacity={0.2} transform="translate(12 10)" /><path d={d} fill={['#f7dfb8', '#f2b79c', '#e8604c'][i]} /></g>; })}
        {/* tingkap siang malam di tengah gear besar */}
        <circle cx={g0.x + 6} cy={g0.y + 9} r={138} fill="#4a2a1a" opacity={0.3} /><circle cx={g0.x} cy={g0.y} r={136} fill="#f7efe0" />
        <g clipPath="url(#win)"><g transform={`rotate(${t * 360} ${g0.x} ${g0.y + 50})`}><rect x={g0.x - 300} y={g0.y - 250} width={600} height={300} fill="#f7c96a" /><rect x={g0.x - 300} y={g0.y + 50} width={600} height={300} fill="#24406e" />
          <g transform={`translate(${g0.x} ${g0.y - 46})`}><circle r={34} fill="#e8604c" />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-6 -40L0 -56L6 -40Z" fill="#e8604c" />)}</g>
          <g transform={`rotate(180 ${g0.x} ${g0.y + 146}) translate(${g0.x} ${g0.y + 146})`}><path d="M14 -38A40 40 0 1 0 14 38A32 32 0 1 1 14 -38Z" fill="#f7efe0" /><path d="M24 -14L28 -4L38 0L28 4L24 14L20 4L10 0L20 -4Z" fill="#f4c95d" /></g></g>
          <path d={`M${g0.x - 130} ${g0.y + 130}V${g0.y + 64}C${g0.x - 90} ${g0.y + 40} ${g0.x - 50} ${g0.y + 60} ${g0.x - 20} ${g0.y + 56}V${g0.y + 44}C${g0.x - 20} ${g0.y + 24} ${g0.x - 4} ${g0.y + 20} ${g0.x} ${g0.y + 8}C${g0.x + 4} ${g0.y + 20} ${g0.x + 20} ${g0.y + 24} ${g0.x + 20} ${g0.y + 44}V${g0.y + 58}C${g0.x + 60} ${g0.y + 40} ${g0.x + 90} ${g0.y + 66} ${g0.x + 130} ${g0.y + 54}V${g0.y + 130}Z`} fill="#1f8a8c" /></g>
        <circle cx={g0.x} cy={g0.y} r={118} fill="none" stroke="#4a2a1a" strokeOpacity={0.25} strokeWidth={8} /><path d={`M${g0.x - 14} ${g0.y - 150}h28l-14 34Z`} fill="#e8604c" />
        <rect width={W} height={H} fill="url(#sh)" />
      </svg>
    </AbsoluteFill>
  );
};
