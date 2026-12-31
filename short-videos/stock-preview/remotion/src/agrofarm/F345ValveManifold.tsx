import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca berwarna: paip dan injap pengairan berbingkai plumbum; roda injap berputar, jarum tolok naik, air mengalir. */
const PB = '#17191f', r = mulberry32(25);
const lerp = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, k)))).join(',')})`;
/** Latar: kepingan kaca tak sekata dalam grid herot. */
const GX = 12, GY = 7, G = Array.from({length: GY + 1}, (_, j) => Array.from({length: GX + 1}, (_, i) => [i * 160 + (i && i < GX ? (r() - 0.5) * 76 : 0), j * 154.3 + (j && j < GY ? (r() - 0.5) * 70 : 0)]));
const CELLS = Array.from({length: GY}, (_, j) => Array.from({length: GX}, (_, i) => ({p: [G[j][i], G[j][i + 1], G[j + 1][i + 1], G[j + 1][i]], n: r(), h: r(), i, j}))).flat();
const Y1 = 800, VX = [980, 1330, 1680];
export const F345ValveManifold: React.FC = () => {
  const t = useT();
  const lead = (d: string, f: string, w = 9) => <path d={d} fill={f} stroke={PB} strokeWidth={w} strokeLinejoin="round" />;
  /** Paip mendatar bersegmen kaca yang menyala mengikut aliran. */
  const hp = (x0: number, x1: number, y: number, h: number, n: number, k: number, ph: number) => Array.from({length: n}, (_, i) => { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n, g = 0.5 + 0.5 * Math.sin(TAU * (k * t - i / 4 + ph)); return <g key={i}>{lead(`M${a} ${y - h}H${b}V${y - h * 0.25}L${a} ${y - h * 0.35}Z`, lerp([64, 150, 210], [214, 246, 255], g), 7)}{lead(`M${a} ${y - h * 0.35}L${b} ${y - h * 0.25}V${y + h}H${a}Z`, lerp([22, 74, 160], [70, 176, 230], g), 7)}</g>; });
  const vp = (x: number, y0: number, y1: number, h: number, n: number, k: number, ph: number, on: number) => Array.from({length: n}, (_, i) => { const a = y0 + ((y1 - y0) * i) / n, b = y0 + ((y1 - y0) * (i + 1)) / n, g = (0.5 + 0.5 * Math.sin(TAU * (k * t + i / 4 + ph))) * on; return <g key={i}>{lead(`M${x - h} ${a}V${b}H${x - h * 0.3}L${x - h * 0.4} ${a}Z`, lerp([64, 150, 210], [214, 246, 255], g), 7)}{lead(`M${x - h * 0.4} ${a}L${x - h * 0.3} ${b}H${x + h}V${a}Z`, lerp([22, 74, 160], [70, 176, 230], g), 7)}</g>; });
  const flange = (x: number, y: number, w: number, h: number) => <g>{lead(`M${x - w} ${y - h}H${x + w}V${y + h}H${x - w}Z`, '#e9b13c')}{lead(`M${x - w} ${y - h}H${x - w * 0.1}V${y + h}H${x - w}Z`, '#ffd98a', 5)}</g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: PB}}>
      <defs>
        <radialGradient id="lt" gradientUnits="userSpaceOnUse" cx="520" cy="320" r="1300"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.55" /><stop offset="0.45" stopColor="#fffbe0" stopOpacity="0.08" /><stop offset="1" stopColor="#0a0d18" stopOpacity="0.55" /></radialGradient>
        <pattern id="tx" width="90" height="70" patternUnits="userSpaceOnUse"><path d="M4 12q20 -8 36 2M50 40q18 10 34 0M12 56q12 -6 24 0M62 14q10 4 20 -2" stroke="#fff" strokeWidth="3" fill="none" opacity="0.16" strokeLinecap="round" /></pattern>
      </defs>
      {/* kaca latar: kiri pucat dan tenang untuk teks */}
      {CELLS.map((c, i) => { const q = c.i / GX, g = 0.5 + 0.5 * Math.sin(TAU * (t - (c.i + c.j) / 9 + c.h * 0.2)); const base = c.i < 5 ? [[238, 232, 206], [226, 236, 214], [246, 222, 186]][Math.floor(c.n * 3)] : [[120, 176, 140], [226, 168, 84], [178, 206, 150], [206, 112, 84], [240, 206, 124]][Math.floor(c.n * 5)]; const k = 0.8 + 0.2 * g - q * 0.12; return <path key={i} d={`M${c.p.map((p) => p.map((v) => v.toFixed(0)).join(' ')).join('L')}Z`} fill={`rgb(${base.map((v) => Math.round(v * k)).join(',')})`} stroke={PB} strokeWidth={8} strokeLinejoin="round" />; })}
      {/* cabang tegak ke bawah */}
      {VX.map((x, i) => { const on = 0.45 + 0.55 * Math.max(0, Math.sin(TAU * (t - i / 3))); return <g key={x}>{vp(x, Y1 + 60, 1100, 46, 5, -5, i * 0.2, on)}</g>; })}
      {/* paip utama */}
      {hp(560, 1960, Y1, 72, 15, 5, 0)}
      <g>{lead(`M560 ${Y1 - 92}H500L440 ${Y1 - 30}V${Y1 + 30}L500 ${Y1 + 92}H560Z`, '#3a86c9')}{lead(`M560 ${Y1 - 92}H500L440 ${Y1 - 30}L560 ${Y1 - 20}Z`, '#a9d9f2', 7)}{flange(572, Y1, 24, 104)}</g>
      {VX.map((x, i) => (
        <g key={x}>
          {flange(x - 104, Y1, 20, 96)}{flange(x + 104, Y1, 20, 96)}{flange(x, Y1 + 104, 74, 18)}
          {/* badan injap */}
          {lead(`M${x - 84} ${Y1 - 66}L${x - 50} ${Y1 - 112}H${x + 50}L${x + 84} ${Y1 - 66}V${Y1 + 66}L${x + 50} ${Y1 + 90}H${x - 50}L${x - 84} ${Y1 + 66}Z`, '#b8322c')}{lead(`M${x - 84} ${Y1 - 66}L${x - 50} ${Y1 - 112}H${x}V${Y1}H${x - 84}Z`, '#e8604a', 6)}{lead(`M${x - 84} ${Y1}H${x}V${Y1 + 90}H${x - 50}L${x - 84} ${Y1 + 66}Z`, '#cf4438', 6)}
          {lead(`M${x - 26} ${Y1 - 112}L${x - 18} ${Y1 - 236}H${x + 18}L${x + 26} ${Y1 - 112}Z`, '#e9b13c', 7)}
          {/* roda injap */}
          <g transform={`translate(${x} ${Y1 - 300})`}>
            {(() => { const rot = 0.5 * Math.sin(TAU * (t - i / 3)) * 360, N = 10; return <g transform={`rotate(${rot})`}>
              {Array.from({length: N}, (_, k) => { const a = (k / N) * TAU, b = ((k + 1) / N) * TAU, R = 132, q = 96, lit = 0.5 + 0.5 * Math.cos(a + (rot * Math.PI) / 180 + 2.3); return <path key={k} d={`M${Math.cos(a) * R} ${Math.sin(a) * R}A${R} ${R} 0 0 1 ${Math.cos(b) * R} ${Math.sin(b) * R}L${Math.cos(b) * q} ${Math.sin(b) * q}A${q} ${q} 0 0 0 ${Math.cos(a) * q} ${Math.sin(a) * q}Z`} fill={lerp([168, 32, 32], [255, 128, 92], lit)} stroke={PB} strokeWidth={8} strokeLinejoin="round" />; })}
              {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`rotate(${k * 72 + 18})`}>{lead('M22 -13L98 -9V9L22 13Z', k % 2 ? '#ef7a5a' : '#d9483a', 7)}</g>)}
              <circle r={32} fill="#ffd98a" stroke={PB} strokeWidth={8} /><path d="M0 -32A32 32 0 0 1 28 16L0 0Z" fill="#e9b13c" stroke={PB} strokeWidth={5} /></g>; })()}
          </g>
        </g>
      ))}
      {/* tolok tekanan tanpa angka di kiri */}
      <g transform="translate(700 420)">
        {lead('M-20 108H20V306H-20Z', '#e9b13c', 8)}<circle r={128} fill="#e9b13c" stroke={PB} strokeWidth={11} />
        {Array.from({length: 8}, (_, k) => { const a = (-210 + k * 30) * Math.PI / 180, b = (-180 + k * 30) * Math.PI / 180; return <path key={k} d={`M${Math.cos(a) * 104} ${Math.sin(a) * 104}A104 104 0 0 1 ${Math.cos(b) * 104} ${Math.sin(b) * 104}L${Math.cos(b) * 62} ${Math.sin(b) * 62}A62 62 0 0 0 ${Math.cos(a) * 62} ${Math.sin(a) * 62}Z`} fill={['#7fbf7a', '#9fcf7a', '#cfdc7a', '#f2dc7a', '#f6bf5a', '#f29a4a', '#e8604a', '#c9352f'][k]} stroke={PB} strokeWidth={6} strokeLinejoin="round" />; })}
        <path d="M-90 52A104 104 0 0 0 90 52L54 31A62 62 0 0 1 -54 31Z" fill="#f4ecd2" stroke={PB} strokeWidth={6} /><circle r={62} fill="#fffbe8" stroke={PB} strokeWidth={7} />
        <g transform={`rotate(${-60 + 82 * (0.5 - 0.5 * Math.cos(TAU * t)) + 4 * wave(t, 7)})`}><path d="M-9 18L0 -96L9 18Z" fill="#c9352f" stroke={PB} strokeWidth={6} strokeLinejoin="round" /></g><circle r={16} fill="#2b4f86" stroke={PB} strokeWidth={6} />
      </g>
      <rect width={W} height={H} fill="url(#tx)" /><rect width={W} height={H} fill="url(#lt)" />
      <rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke={PB} strokeWidth={26} />
    </svg>
  );
};
