import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Isometrik: tiga silinder pangkalan data kaca, yang tengah bocor cecair magenta ke lantai jubin. */
const iso = (x: number, y: number, z = 0) => [760 + (x - y) * 0.866, 330 + (x + y) * 0.5 - z];
const TILE = 130;
const R = mulberry32(77);
const TL = Array.from({length: 24}, (_, i) => Array.from({length: 24}, (_, j) => ({i: i - 9, j: j - 13, l: R()}))).flat().filter((q) => { const [x, y] = iso(q.i * TILE, q.j * TILE); return x > -120 && x < 2040 && y > -140 && y < 1100; });
const poly = (p: number[][]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const RX = 128, RY = 74;
const PUD = Array.from({length: 120}, (_, i) => 1 + 0.16 * Math.sin((i / 120) * 6.283 * 3 + 1) + 0.12 * Math.sin((i / 120) * 6.283 * 5 + 2));
const CR = Array.from({length: 26}, () => ({p: R(), a: R() * 6.283, r: Math.sqrt(R()) * 0.8, s: 9 + R() * 12, k: 1 + Math.floor(R() * 2)}));

const Db: React.FC<{x: number; y: number; lv: number; c: [string, string, string]; id: string; t: number; leak?: boolean}> = ({x, y, lv, c, id, t, leak}) => {
  const [cx, cy] = iso(x, y), h = 330, top = cy - h, ly = cy - 26 - lv * (h - 60);
  return (
    <g>
      <ellipse cx={cx + 40} cy={cy + 18} rx={RX * 1.25} ry={RY * 1.05} fill="#0d0a2e" opacity={0.45} />
      <path d={`M${cx - RX - 16} ${cy}v24a${RX + 16} ${RY + 9} 0 0 0 ${2 * RX + 32} 0v-24z`} fill="#2b2470" /><ellipse cx={cx} cy={cy} rx={RX + 16} ry={RY + 9} fill="#5349b8" />
      <path d={`M${cx - RX} ${top}V${cy}a${RX} ${RY} 0 0 0 ${2 * RX} 0V${top}`} fill="#9fb4ff" opacity={0.2} />
      <path d={`M${cx - RX + 9} ${ly}V${cy - 4}a${RX - 9} ${RY - 6} 0 0 0 ${2 * RX - 18} 0V${ly}Z`} fill={`url(#${id})`} />
      <ellipse cx={cx} cy={ly} rx={RX - 9} ry={RY - 6} fill={c[0]} />
      {[0, 0.5].map((p) => { const u = (t * 2 + p) % 1; return <ellipse key={p} cx={cx} cy={ly} rx={(RX - 9) * u} ry={(RY - 6) * u} fill="none" stroke="#fff" strokeWidth={3} opacity={(1 - u) * 0.6} />; })}
      {CR.map((b, i) => { const u = (b.p + t * b.k) % 1, yy = cy - 10 - u * (cy - 10 - ly), s = b.s * Math.sin(Math.PI * u); return <rect key={i} x={cx + Math.cos(b.a) * b.r * RX * 0.85 - s / 2} y={yy + Math.sin(b.a) * b.r * RY * 0.5 - s / 2} width={s} height={s} rx={3} fill="#fff" opacity={0.75} />; })}
      {[0.33, 0.66].map((q) => <g key={q}><path d={`M${cx - RX - 5} ${top + h * q - 13}v26a${RX + 5} ${RY + 3} 0 0 0 ${2 * RX + 10} 0v-26a${RX + 5} ${RY + 3} 0 0 1 -${2 * RX + 10} 0z`} fill="url(#band)" /><circle cx={cx + 70} cy={top + h * q + RY * 0.86} r={7} fill={leak ? '#ff5470' : '#7dffcf'} opacity={0.6 + 0.4 * wave(t, 3, q)} /><circle cx={cx + 46} cy={top + h * q + RY * 0.95} r={7} fill="#cfd6ff" /></g>)}
      <path d={`M${cx - RX - 8} ${top}v22a${RX + 8} ${RY + 5} 0 0 0 ${2 * RX + 16} 0v-22z`} fill="#4a40a8" /><ellipse cx={cx} cy={top} rx={RX + 8} ry={RY + 5} fill="#7d72e6" /><ellipse cx={cx} cy={top} rx={RX - 22} ry={RY - 13} fill="#655ad0" /><ellipse cx={cx} cy={top - 2} rx={RX - 70} ry={RY - 40} fill={c[0]} />
      <path d={`M${cx - RX + 22} ${top + 74}V${cy - 6}`} stroke="#fff" strokeWidth={15} opacity={0.5} strokeLinecap="round" /><path d={`M${cx - RX + 46} ${top + 92}V${cy - 60}`} stroke="#fff" strokeWidth={6} opacity={0.4} strokeLinecap="round" />
      {leak ? <g><path d={`M${cx + 34} ${cy - 128}l-26 28l20 14l-34 40l24 8l-20 40`} fill="none" stroke="#2b0f4f" strokeWidth={8} strokeLinejoin="round" /><path d={`M${cx + 18} ${cy - 110}l28 -8M${cx + 8} ${cy - 60}l-34 -6`} stroke="#2b0f4f" strokeWidth={6} /></g> : null}
    </g>
  );
};

export const Y205DatabaseTiles: React.FC = () => {
  const t = useT();
  const lv = 0.56 + 0.1 * wave(t, 1), g = 1 - 0.1 * wave(t, 1, 0.08);
  const [px, py] = iso(330, 330);
  const pud = (s: number) => poly(PUD.map((r, i) => { const a = (i / 120) * 6.283, q = r * s + 5 * wave(t, 2, i / 60); return [px + 40 + Math.cos(a) * q * 1.32, py + 92 + Math.sin(a) * q * 0.72]; }));
  return (
    <AbsoluteFill style={{background: '#1b1656'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="a" x1="0" x2="1"><stop offset="0" stopColor="#1d7fd6" /><stop offset="0.4" stopColor="#5fd0ff" /><stop offset="1" stopColor="#1c4fb0" /></linearGradient>
          <linearGradient id="b" x1="0" x2="1"><stop offset="0" stopColor="#b0147f" /><stop offset="0.4" stopColor="#ff62b8" /><stop offset="1" stopColor="#8a1276" /></linearGradient>
          <linearGradient id="band" x1="0" x2="1"><stop offset="0" stopColor="#2b2470" /><stop offset="0.35" stopColor="#a8a0ff" /><stop offset="1" stopColor="#2f2878" /></linearGradient>
          <linearGradient id="v" x1="0" x2="1" y1="0" y2="0.3"><stop offset="0.45" stopColor="#1b1656" stopOpacity="0" /><stop offset="1" stopColor="#120e42" stopOpacity="0.92" /></linearGradient>
          <radialGradient id="mg"><stop offset="0" stopColor="#ff5fb8" stopOpacity="0.6" /><stop offset="1" stopColor="#ff5fb8" stopOpacity="0" /></radialGradient>
        </defs>
        {TL.map((q, k) => { const a = 4, x = q.i * TILE, y = q.j * TILE; return <path key={k} d={poly([iso(x + a, y + a), iso(x + TILE - a, y + a), iso(x + TILE - a, y + TILE - a), iso(x + a, y + TILE - a)])} fill={(q.i + q.j) % 2 ? `rgb(${62 + q.l * 12},${54 + q.l * 10},${142 + q.l * 14})` : `rgb(${48 + q.l * 10},${41 + q.l * 8},${118 + q.l * 12})`} />; })}
        <ellipse cx={px + 40} cy={py + 90} rx={560} ry={300} fill="url(#mg)" opacity={0.75} />
        {/* paip sambungan lantai */}
        {[[[-20, 330], [330, 330]], [[330, -20], [330, 330]]].map((l, i) => { const [a, b] = l.map((p) => iso(p[0], p[1])); return <g key={i}><path d={`M${a}L${b}`} stroke="#17124a" strokeWidth={34} /><path d={`M${a}L${b}`} stroke="#8d84ee" strokeWidth={20} /><path d={`M${a}L${b}`} stroke="#d9f3ff" strokeWidth={8} strokeDasharray="24 36" strokeDashoffset={-t * 60 * 8} /></g>; })}
        <path d={pud(178 * g)} fill="#7a0f6d" opacity={0.55} transform="translate(0 10)" /><path d={pud(172 * g)} fill="#ef3fa5" /><path d={pud(126 * g)} fill="#ff77c3" /><path d={pud(66 * g)} fill="#ffb3df" />
        <Db x={330} y={-20} lv={0.8 + 0.02 * wave(t, 2)} c={['#a6ecff', '', '']} id="a" t={t} />
        <Db x={-20} y={330} lv={0.74 + 0.02 * wave(t, 2, 0.4)} c={['#a6ecff', '', '']} id="a" t={(t + 0.3) % 1} />
        <Db x={330} y={330} lv={lv} c={['#ffb3df', '', '']} id="b" t={(t + 0.6) % 1} leak />
        {/* aliran dari rekahan */}
        {[[14, -100, 0], [2, -52, 0.4], [-6, -8, 0.7]].map(([dx, dy, p], i) => <path key={i} d={`M${px + dx} ${py + dy}C${px + dx + 34} ${py + dy + 26} ${px + 62 + i * 16 + 5 * wave(t, 3, p)} ${py + dy * 0.5 + 50} ${px + 60 + i * 24} ${py + 112}`} stroke={i === 1 ? '#ffc6e6' : '#ff77c3'} strokeWidth={24 - i * 4 + 3 * wave(t, 5, p)} fill="none" strokeLinecap="round" />)}
        {Array.from({length: 20}, (_, i) => { const u = (t * 4 + i * 0.173) % 1, d = ((i * 37) % 20) / 10 - 1; const s = (12 + (i % 4) * 5) * Math.sin(Math.PI * u); return <rect key={i} x={px + 50 + d * 60 + d * 130 * u - s / 2} y={py + 96 - Math.sin(Math.PI * u) * (50 + (i % 5) * 22) + u * 30 - s / 2} width={s} height={s} rx={3} fill={i % 3 ? '#ffd3ec' : '#fff'} />; })}
        {[0, 0.33, 0.66].map((p) => { const u = (t * 3 + p) % 1; return <ellipse key={p} cx={px + 84} cy={py + 114} rx={20 + 130 * u} ry={(20 + 130 * u) * 0.52} fill="none" stroke="#fff" strokeWidth={5 * (1 - u)} opacity={(1 - u) * 0.8} />; })}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
