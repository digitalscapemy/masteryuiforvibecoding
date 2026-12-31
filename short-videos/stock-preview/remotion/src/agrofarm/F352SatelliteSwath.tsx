import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Satelit di orbit mengimbas petak ladang; jalur imbas menukar warna semula jadi kepada indeks kesihatan. */
const CX = 900, CY = 2560, R = 1980, STEP = 7.5; // darjah satu period corak
const pol = (r: number, a: number) => { const q = ((a - 90) * Math.PI) / 180; return `${(CX + r * Math.cos(q)).toFixed(1)} ${(CY + r * Math.sin(q)).toFixed(1)}`; };
const NAT = ['#4f7f3a', '#7c9a45', '#b9a85a', '#8a6b40', '#3b6b3a', '#a7b863', '#cdbb78', '#5d8c4c'];
const IDX = ['#19e07c', '#7ff25a', '#f6e94a', '#ff8a3c', '#10b98a', '#c8f24a', '#ff5b4a', '#36e0a0'];
const RADII = [1980, 1962, 1935, 1898, 1850, 1790, 1715, 1620, 1500, 1350];
const CELLS = (() => {
  const r = mulberry32(8), o: {a: number; b: number; r0: number; r1: number; c: number; s: number; piv: boolean}[] = [];
  for (let i = 0; i < RADII.length - 1; i++) { const n = i < 4 ? 4 : 3, off = r() * 0.6; for (let k = 0; k < n; k++) { const w = STEP / n; o.push({a: k * w + off, b: (k + 1) * w + off, r0: RADII[i], r1: RADII[i + 1], c: Math.floor(r() * 8), s: r(), piv: i > 2 && r() > 0.72}); } }
  return o;
})();
const Fields: React.FC<{pal: string[]; line: string}> = ({pal, line}) => (
  <g>
    {Array.from({length: 11}, (_, n) => (n - 5) * STEP).map((base) => CELLS.map((c, j) => {
      const g = 0.09, m = (c.r0 + c.r1) / 2, h = (c.r0 - c.r1);
      return (
        <g key={`${base}-${j}`}>
          <path d={`M${pol(c.r0 - 2, base + c.a + g)}A${c.r0} ${c.r0} 0 0 1 ${pol(c.r0 - 2, base + c.b - g)}L${pol(c.r1 + 3, base + c.b - g)}A${c.r1} ${c.r1} 0 0 0 ${pol(c.r1 + 3, base + c.a + g)}Z`} fill={pal[c.c]} />
          {c.piv ? (() => { const [x, y] = pol(m, base + (c.a + c.b) / 2).split(' ').map(Number); return <ellipse cx={x} cy={y} rx={Math.min(h * 0.46, 33)} ry={Math.min(h * 0.4, 30)} fill={pal[(c.c + 3) % 8]} transform={`rotate(${base + c.a} ${x} ${y})`} />; })()
            : [0.25, 0.5, 0.75].map((u) => <path key={u} d={`M${pol(c.r0 - h * u, base + c.a + 0.2)}A${m} ${m} 0 0 1 ${pol(c.r0 - h * u, base + c.b - 0.2)}`} stroke={line} strokeWidth={h * 0.05} fill="none" opacity={0.32} />)}
        </g>
      );
    }))}
  </g>
);
const STARS = (() => { const r = mulberry32(99); return Array.from({length: 190}, () => ({x: r() * W, y: r() * 640, r: 0.6 + r() * 1.7, p: r(), k: 1 + Math.floor(r() * 3)})); })();

export const F352SatelliteSwath: React.FC = () => {
  const t = useT();
  const sx = 1220 + wave(t, 1) * 18, sy = 236 + wave(t, 1, 0.25) * 12, sweep = wave(t, 2) * 70;
  const f0 = [820 + sweep, 1080], f1 = [1330 + sweep, 1080];
  const beam = `M${sx - 14} ${sy + 62}L${f0}L${f1}L${sx + 18} ${sy + 62}Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#040a1c" /><stop offset="0.45" stopColor="#0a2145" /><stop offset="0.62" stopColor="#1b5a8c" /></linearGradient>
        <radialGradient id="atm" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={R + 130}><stop offset="0.935" stopColor="#8be3ff" stopOpacity="0.95" /><stop offset="0.945" stopColor="#58b8f0" stopOpacity="0.6" /><stop offset="1" stopColor="#2b7fd0" stopOpacity="0" /></radialGradient>
        <radialGradient id="limb" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={R}><stop offset="0.82" stopColor="#0a2a4a" stopOpacity="0" /><stop offset="0.97" stopColor="#5cb6e0" stopOpacity="0.35" /><stop offset="1" stopColor="#c6f2ff" stopOpacity="0.9" /></radialGradient>
        <linearGradient id="bm" gradientUnits="userSpaceOnUse" x1={sx} y1={sy} x2={sx - 120} y2={1080}><stop offset="0" stopColor="#d9fff0" stopOpacity="0.75" /><stop offset="0.6" stopColor="#6dffc4" stopOpacity="0.2" /><stop offset="1" stopColor="#6dffc4" stopOpacity="0.08" /></linearGradient>
        <linearGradient id="night" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stopColor="#030818" stopOpacity="0.75" /><stop offset="0.5" stopColor="#030818" stopOpacity="0.12" /><stop offset="1" stopColor="#030818" stopOpacity="0" /></linearGradient>
        <linearGradient id="pan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5aa6ff" /><stop offset="0.45" stopColor="#1c4d9e" /><stop offset="1" stopColor="#0b2558" /></linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.5" stopColor="#e2a63c" /><stop offset="1" stopColor="#7a4a14" /></linearGradient>
        <clipPath id="ea"><circle cx={CX} cy={CY} r={R} /></clipPath><clipPath id="be"><path d={beam} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#sp)" />
      {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#dff1ff" opacity={0.5 + 0.4 * wave(t, s.k, s.p)} />)}
      <circle cx={CX} cy={CY} r={R + 130} fill="url(#atm)" />
      <g clipPath="url(#ea)">
        <circle cx={CX} cy={CY} r={R} fill="#33502c" />
        <g transform={`rotate(${-STEP * t} ${CX} ${CY})`}><Fields pal={NAT} line="#1f3318" />
          {Array.from({length: 11}, (_, n) => (n - 5) * STEP).map((b) => <path key={b} d={`M${pol(1982, b + 1)}C${pol(1900, b + 2.6)} ${pol(1800, b - 0.4)} ${pol(1700, b + 2.2)}S${pol(1500, b + 1)} ${pol(1340, b + 3)}`} stroke="#2f7fa8" strokeWidth={15} fill="none" />)}</g>
        <g clipPath="url(#be)"><g transform={`rotate(${-STEP * t} ${CX} ${CY})`}><rect x={0} y={500} width={W} height={H} fill="#0b3a34" /><Fields pal={IDX} line="#ffffff" /></g>
          {Array.from({length: 9}, (_, i) => <rect key={i} x={500} y={560 + (((i + t * 6) % 9) / 9) * 540} width={1200} height={3} fill="#eafff6" opacity={0.35} />)}</g>
        <circle cx={CX} cy={CY} r={R} fill="url(#limb)" />
        <g transform={`rotate(${-STEP * t} ${CX} ${CY})`}>
          {Array.from({length: 11}, (_, n) => (n - 5) * STEP).map((b) => [[1.2, 1946, 0.8], [5.2, 1810, 1.25]].map(([a, rr, s], j) => { const [x, y] = pol(rr, b + a).split(' ').map(Number); return <g key={`${b}${j}`} transform={`translate(${x} ${y}) rotate(${b + a}) scale(${s})`}><g opacity={0.35} fill="#0c2030" transform="translate(12 13)"><ellipse rx={50} ry={7} /><ellipse cx={20} cy={-6} rx={26} ry={7} /></g><g fill="#f3fbff" opacity={0.86}><ellipse rx={50} ry={7} /><ellipse cx={20} cy={-6} rx={26} ry={7} /><ellipse cx={-22} cy={-4} rx={20} ry={5} /></g></g>; }))}
        </g>
      </g>
      <path d={beam} fill="url(#bm)" />
      <path d={`M${f0}L${sx - 14} ${sy + 62}M${f1}L${sx + 18} ${sy + 62}`} stroke="#b8ffe2" strokeWidth={2} opacity={0.6} />
      <rect width={W} height={H} fill="url(#night)" />
      {/* satelit */}
      <g transform={`translate(${sx} ${sy}) rotate(${-14 + wave(t, 1, 0.1) * 2}) scale(1.25)`}>
        {[-1, 1].map((d) => (
          <g key={d} transform={`scale(${d} 1)`}>
            <rect x={44} y={-5} width={34} height={10} fill="#c9d3dc" />
            {[0, 1, 2].map((k) => <g key={k} transform={`translate(${78 + k * 80} -46)`}><rect width={76} height={92} rx={3} fill="url(#pan)" stroke="#dbe9f5" strokeWidth={3} />{[25, 50].map((u) => <path key={u} d={`M${u} 0V92`} stroke="#8fc0f5" strokeWidth={1.4} />)}{[23, 46, 69].map((u) => <path key={u} d={`M0 ${u}H76`} stroke="#8fc0f5" strokeWidth={1.4} />)}</g>)}
          </g>
        ))}
        <rect x={-46} y={-54} width={92} height={98} rx={6} fill="url(#gold)" /><path d="M-46 -20L46 -34M-46 12L46 0M-20 -54L-30 44M18 -54L10 44" stroke="#fff3c8" strokeWidth={1.6} opacity={0.55} />
        <rect x={-34} y={-76} width={68} height={24} rx={4} fill="#e4ebf0" /><path d="M10 -76L22 -118" stroke="#dfe7ec" strokeWidth={4} /><path d="M-8 -134A34 34 0 0 0 52 -118Z" fill="#f4f8fa" /><circle cx={27} cy={-136} r={4} fill="#ffcf5a" />
        <rect x={-28} y={42} width={56} height={14} fill="#25313c" /><ellipse cy={58} rx={24} ry={8} fill="#7dffd0" /><circle cx={-32} cy={-40} r={6} fill="#ff5a4a" opacity={0.4 + 0.6 * Math.max(0, wave(t, 5))} />
      </g>
    </svg>
  );
};
