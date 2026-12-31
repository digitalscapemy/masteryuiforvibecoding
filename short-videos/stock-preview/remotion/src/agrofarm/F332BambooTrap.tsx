import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bubu buluh di dasar sungai: seluruh air dilukis sebagai anyaman jalur yang mengalir; ikan kecil masuk ke mulut bubu. */
const r = mulberry32(37), BW = 46, BH = 34;
const JIT = Array.from({length: 40 * 48}, () => r());
const STONE = Array.from({length: 26}, () => ({x: r() * W, y: 960 + r() * 110, s: 30 + r() * 80, c: Math.floor(r() * 4)}));
export const F332BambooTrap: React.FC = () => {
  const t = useT();
  const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, k)))).join(',')})`;
  const cx = 1010, cy = 735; // bubu
  // jejari bubu ikut paksi x (-460..460): mulut kiri melebar
  const rad = (x: number) => { const u = (x + 460) / 920; return u < 0.16 ? 190 - 60 * Math.sin((u / 0.16) * Math.PI / 2) : 130 + 62 * Math.sin(((u - 0.16) / 0.84) * Math.PI * 0.62) - 150 * Math.max(0, (u - 0.72) / 0.28) ** 2; };
  const NX = 40, NA = 18;
  const breathe = wave(t, 2) * 3;
  const surf = (x: number, a: number): [number, number] => { const R = rad(x) + breathe * Math.sin(((x + 460) / 920) * Math.PI); return [cx + x + Math.cos(a) * R * 0.2, cy + Math.sin(a) * R]; };
  const strip = (i: number, j: number, front: boolean) => { const x0 = -460 + (i / NX) * 920, x1 = -460 + ((i + 1) / NX) * 920, a0 = -Math.PI / 2 + (j / NA) * Math.PI, a1 = -Math.PI / 2 + ((j + 1) / NA) * Math.PI, s = front ? 1 : -1; const p = [surf(x0, a0), surf(x1, a0), surf(x1, a1), surf(x0, a1)].map((q) => [cx + (q[0] - cx) + (s < 0 ? -2 * (q[0] - cx - (x0 + x1) / 2) * 0 : 0), q[1]]); return `M${p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1c5a55'}}>
      <defs>
        <linearGradient id="lt" x1="0.2" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#f4ffd8" stopOpacity="0.55" /><stop offset="0.5" stopColor="#f4ffd8" stopOpacity="0" /><stop offset="1" stopColor="#06201f" stopOpacity="0.55" /></linearGradient>
      </defs>
      {/* air = tenunan plain weave; jalur pakan beralun mengikut arus */}
      {Array.from({length: 33}, (_, j) => Array.from({length: 43}, (_, i) => { const x = i * BW - 20, y = j * BH, over = (i + j) % 2 === 0, d = Math.hypot((x - cx) / 620, (y - cy) / 260), n = JIT[(j * 48 + i) % JIT.length]; const f = 0.5 + 0.5 * Math.sin(TAU * (i / 14.2 - 3 * t + 0.9 * Math.sin(y / 170) * 0.35 + (d < 1.2 ? 0.16 * (y < cy ? 1 : -1) : 0))); const dy = 4 * Math.sin(TAU * (i / 14.2 - 3 * t)) , q = 0.92 - j * 0.017; const base = over ? mix([38, 122, 116], [138, 214, 186], f * f) : mix([20, 82, 86], [44, 128, 120], f); void q; return over ? <rect key={`${i}-${j}`} x={x - 3} y={y + 4 + dy * 0.4} width={BW + 6} height={BH - 9} rx={9} fill={base} opacity={0.9 + n * 0.1} /> : <rect key={`${i}-${j}`} x={x + 5} y={y - 3} width={BW - 11} height={BH + 6} rx={9} fill={base} opacity={0.9 + n * 0.1} />; }))}
      <rect width={W} height={H} fill="url(#lt)" />
      {/* dasar batu beranyam */}
      <path d="M0 950C300 910 640 960 980 940C1320 920 1620 960 1920 930V1080H0Z" fill="#3a3a2c" />
      <ellipse cx={cx} cy={948} rx={540} ry={34} fill="#06201f" opacity={0.55} />
      {STONE.map((s, i) => <g key={i}><ellipse cx={s.x} cy={s.y} rx={s.s} ry={s.s * 0.52} fill={['#6f7a62', '#8d9072', '#56634f', '#a5a27c'][s.c]} />{[0.75, 0.5, 0.25].map((k) => <ellipse key={k} cx={s.x} cy={s.y} rx={s.s * k} ry={s.s * 0.52 * k} fill="none" stroke="#2c3326" strokeWidth={3} opacity={0.35} strokeDasharray="14 7" />)}</g>)}
      <g transform={`rotate(${wave(t, 1) * 1.4} ${cx} 900)`}>
        {/* bahagian belakang gelap */}
        <path d={`M${Array.from({length: 41}, (_, i) => surf(-460 + i * 23, -Math.PI / 2).join(' ')).join('L')}L${Array.from({length: 41}, (_, i) => surf(460 - i * 23, Math.PI / 2).join(' ')).join('L')}Z`} fill="#3b2a16" />
        {/* corong dalam (injap) */}
        {Array.from({length: 13}, (_, i) => { const a = -1 + (i / 12) * 2; return <path key={i} d={`M${cx - 452} ${cy + a * 176}Q${cx - 300} ${cy + a * 90} ${cx - 120} ${cy + a * 26}`} stroke={i % 2 ? '#b98b46' : '#8c642c'} strokeWidth={9} fill="none" strokeLinecap="round" />; })}
        {/* ikan terperangkap berpusing di dalam */}
        {[0, 1, 2].map((i) => { const a = TAU * (t + i / 3), x = cx + 130 + Math.cos(a) * 170, y = cy + Math.sin(a) * 62 + (i - 1) * 12, d = -Math.sin(a) > 0 ? 1 : -1, w = wave(t, 12, i * 0.3) * 10, k = 0.35 + 0.65 * Math.abs(Math.sin(a)); return <g key={i} transform={`translate(${x} ${y}) scale(${d * k} 1)`}><path d={`M58 0C36 -30 -10 -32 -40 -8L-74 ${-26 + w}L-66 ${w}L-74 ${26 + w}L-40 8C-10 32 36 30 58 0Z`} fill={['#ff9e4a', '#ffe0a0', '#f2703a'][i]} /><circle cx={34} cy={-6} r={6} fill="#22180c" /></g>; })}
        {/* anyaman depan: heksagon jalur jarang supaya dalam nampak */}
        {Array.from({length: NA}, (_, j) => Array.from({length: NX}, (_, i) => { const over = (i + j) % 2 === 0, sh = 0.5 + 0.5 * Math.cos(-Math.PI / 2 + ((j + 0.3) / NA) * Math.PI), top = 1 - j / NA; if (i > 14 && i < 33 && j > 4 && j < 13 && !(i % 3 === 0 || j % 3 === 0)) return null; const k = 0.42 + 0.35 * sh + 0.32 * top; const c = over ? [232, 190, 112] : [176, 128, 62]; return <path key={`${i}-${j}`} d={strip(i, j, true)} fill={`rgb(${c.map((v) => Math.min(255, Math.round(v * (k + 0.12)))).join(',')})`} stroke="#4a3216" strokeWidth={2.2} />; }))}
        {/* gelung rotan */}
        {[-456, -330, -60, 200, 380].map((x, i) => { const R = rad(x) + 7; return <g key={i}><path d={`M${cx + x} ${cy - R}Q${cx + x + R * 0.42} ${cy} ${cx + x} ${cy + R}`} stroke="#5b3b18" strokeWidth={i ? 20 : 28} fill="none" strokeLinecap="round" /><path d={`M${cx + x} ${cy - R}Q${cx + x + R * 0.42} ${cy} ${cx + x} ${cy + R}`} stroke="#e9bd6c" strokeWidth={i ? 11 : 17} fill="none" strokeLinecap="round" strokeDasharray="15 6" /></g>; })}
        <path d={`M${cx - 456} ${cy - 197}Q${cx - 540} ${cy} ${cx - 456} ${cy + 197}`} stroke="#5b3b18" strokeWidth={24} fill="none" /><path d={`M${cx - 456} ${cy - 197}Q${cx - 540} ${cy} ${cx - 456} ${cy + 197}`} stroke="#d9a653" strokeWidth={13} fill="none" strokeDasharray="15 6" />
        <path d={`M${cx + 456} ${cy - 30}C${cx + 500} ${cy - 30} ${cx + 500} ${cy + 30} ${cx + 456} ${cy + 30}Z`} fill="#8c642c" stroke="#4a3216" strokeWidth={4} />
        <path d={`M${cx + 60} ${cy - 172}C${cx + 90} ${cy - 360} ${cx + 260 + wave(t, 2) * 20} ${cy - 460} ${cx + 330 + wave(t, 2, 0.2) * 40} -20`} stroke="#f0dfae" strokeWidth={9} fill="none" strokeDasharray="17 5" />
      </g>
      {/* ikan kecil mengikut arus menuju mulut bubu */}
      {[0, 0.36, 0.7].map((p, i) => { const u = (t + p) % 1, x = -140 + u * 760, y = cy - 150 + i * 120 + (cy - (cy - 150 + i * 120)) * u ** 3 + wave(t, 3, p) * 12, w = wave(t, 14, p) * 11, o = Math.min(1, (1 - u) * 9), k = 1 - 0.3 * u; return <g key={i} transform={`translate(${x} ${y}) scale(${k})`} opacity={o}><path d={`M58 0C36 -28 -10 -30 -40 -8L-76 ${-26 + w}L-66 ${w}L-76 ${26 + w}L-40 8C-10 30 36 28 58 0Z`} fill="#ffe0a0" stroke="#6b4a1c" strokeWidth={4} strokeLinejoin="round" />{[24, 6, -12, -28].map((q) => <path key={q} d={`M${q} ${-20 + Math.abs(q - 6) * 0.3}Q${q - 8} 0 ${q} ${20 - Math.abs(q - 6) * 0.3}`} stroke="#e58a3a" strokeWidth={7} fill="none" />)}<circle cx={38} cy={-6} r={6} fill="#22180c" /></g>; })}
      {Array.from({length: 16}, (_, i) => { const u = (t * 2 + i * 0.618) % 1, x = 1000 + (i * 47) % 460; return <circle key={i} cx={x + u * 260} cy={cy - 170 - u * 420 + (i % 4) * 20} r={(5 + (i % 4) * 4) * Math.sin(Math.PI * u)} fill="none" stroke="#eafff0" strokeWidth={4} />; })}
    </svg>
  );
};
void H;
