import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
/** Kotak isometrik: sudut x,y,z, saiz w (x), d (y), h (z); c = [atas, kiri, kanan]. */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]; o?: number}> = ({x, y, z = 0, w, d, h, c, o}) => (
  <g opacity={o}>
    <path d={P([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} stroke={c[1]} strokeWidth={0.7} />
    <path d={P([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} stroke={c[2]} strokeWidth={0.7} />
    <path d={P([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} strokeWidth={0.7} />
  </g>
);

/** Corak armada isometrik: lorong bersilih arah, setiap lorong bergerak tepat satu petak ulangan. */
export const D036FleetPattern: React.FC = () => {
  const t = useT(), LN = 150, GP = 330;
  const One: React.FC<{x: number; y: number; dir: number; k: number}> = ({x, y, dir, k}) => { const b = 0.5 + 0.5 * wave(t, 10, k / 5), w = ['#ffffff', '#f3e3dd', '#dcc3bd'], X0 = x - 105, y0 = y - 45, f = dir > 0;
    const cab = <Bx x={f ? X0 + 150 : X0} y={y0} z={12} w={54} d={90} h={46} c={w} />, box = <Bx x={f ? X0 : X0 + 54} y={y0} z={12} w={150} d={90} h={92} c={w} />;
    return <g><path d={P([iso(X0 + 14, y0 + 10), iso(X0 + 222, y0 + 10), iso(X0 + 222, y0 + 108), iso(X0 + 14, y0 + 108)])} fill="#8c2f35" opacity={0.28} />{f ? <>{box}{cab}</> : <>{cab}{box}</>}
      {f ? <><path d={P([iso(X0 + 150, y0 + 90, 58), iso(X0 + 194, y0 + 90, 58), iso(X0 + 162, y0 + 90, 102), iso(X0 + 150, y0 + 90, 102)])} fill="#f3e3dd" /><path d={P([iso(X0 + 194, y0, 58), iso(X0 + 194, y0 + 90, 58), iso(X0 + 162, y0 + 90, 102), iso(X0 + 162, y0, 102)])} fill="#3c4a68" /><path d={P([iso(X0 + 204, y0, 34), iso(X0 + 204, y0 + 90, 34), iso(X0 + 204, y0 + 90, 46), iso(X0 + 204, y0, 46)])} fill="#ffcf4d" /></> : <><path d={P([iso(X0 + 10, y0 + 90, 58), iso(X0 + 54, y0 + 90, 58), iso(X0 + 54, y0 + 90, 102), iso(X0 + 42, y0 + 90, 102)])} fill="#3c4a68" /><path d={P([iso(X0 + 10, y0, 58), iso(X0 + 42, y0, 102), iso(X0 + 42, y0 + 90, 102), iso(X0 + 10, y0 + 90, 58)])} fill="#fff" opacity={0.85} /><path d={P([iso(X0 + 204, y0 + 12, 30), iso(X0 + 204, y0 + 42, 30), iso(X0 + 204, y0 + 42, 94), iso(X0 + 204, y0 + 12, 94)])} fill="#cdb0aa" /><path d={P([iso(X0 + 204, y0 + 48, 30), iso(X0 + 204, y0 + 78, 30), iso(X0 + 204, y0 + 78, 94), iso(X0 + 204, y0 + 48, 94)])} fill="#cdb0aa" /></>}
      <path d={P([iso(X0, y0 + 90, 36), iso(X0 + 204, y0 + 90, 36), iso(X0 + 204, y0 + 90, 50), iso(X0, y0 + 90, 50)])} fill="#1f9d7c" /><g transform={`translate(${iso(X0 + (f ? 76 : 128), y0 + 90, 78).join(' ')}) skewY(30) scale(.87 1)`}><path d={plus(0, 0, 21)} fill="#1f9d7c" /></g>
      {[40, 166].map((q) => <g key={q} transform={`translate(${iso(X0 + q, y0 + 91, 15).join(' ')}) skewY(30) scale(.87 1)`}><circle r={19} fill="#2b3350" /><circle r={9} fill="#e8d5cf" /></g>)}
      <Bx x={f ? X0 + 116 : X0 + 68} y={y0 + 14} z={104} w={20} d={62} h={12} c={[mix('#3b86d6', '#d6f0ff', b), '#2a68b0', '#3576c2']} /></g>; };
  const rows = N(15).map((j) => j - 5), rc = ['#ff7d6b', '#ff8d78'];
  return (
    <Sv bg="#ff7d6b">
      <g transform="translate(960 -40)">
        {rows.map((j) => <g key={j}><path d={P([iso(-1700, j * LN * 1), iso(2700, j * LN), iso(2700, (j + 1) * LN), iso(-1700, (j + 1) * LN)])} fill={rc[mod(j, 2)]} />{N(14).map((i) => { const q = -1700 + (i + (mod(j, 2) ? 1 : 0) * mod(-t * 2) + (mod(j, 2) ? 0 : 1) * mod(t * 2)) * GP; return <path key={i} d={P([iso(q + 20, j * LN - 3), iso(q + 130, j * LN - 3), iso(q + 130, j * LN + 3), iso(q + 20, j * LN + 3)])} fill="#fff" opacity={0} />; })}<path d={P([iso(-1700, j * LN - 3), iso(2700, j * LN - 3), iso(2700, j * LN + 3), iso(-1700, j * LN + 3)])} fill="#ffc0b0" /></g>)}
        {rows.map((j) => { const dir = mod(j, 2) ? -1 : 1, off = mod(dir * t * 2 + mod(j * 0.37)); return N(12).map((i) => { const x = -1500 + (i + off) * GP, y = j * LN + LN / 2, [sx, sy] = iso(x, y); return sx > -1180 && sx < 1180 && sy > -100 && sy < 1300 ? <One key={`${j}${i}`} x={x} y={y} dir={dir} k={i + j} /> : null; }); })}
      </g>
    </Sv>
  );
};
