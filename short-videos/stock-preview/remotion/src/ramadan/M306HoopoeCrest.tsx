import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Burung hud-hud low-poly: jambul berbilah membuka seperti kipas, kepala menoleh, dahan zaitun. */
type Pt = [number, number];
const hex = (c: string, k: number) => { const n = parseInt(c.slice(1), 16), f = (v: number) => Math.round(Math.max(0, Math.min(255, k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
/** Poligon jadi faset: gelang luar, gelang dalam, pusat; warna ikut arah cahaya kiri atas. */
const Facet: React.FC<{p: Pt[]; c: string; seed?: number; amt?: number; k?: number}> = ({p, c, seed = 1, amt = 0.34, k = 0.52}) => {
  const n = p.length, cx = p.reduce((a, q) => a + q[0], 0) / n, cy = p.reduce((a, q) => a + q[1], 0) / n, r = mulberry32(seed);
  const inn: Pt[] = p.map((q, i) => { const m = p[(i + 1) % n], f = k + r() * 0.12; return [cx + ((q[0] + m[0]) / 2 - cx) * f, cy + ((q[1] + m[1]) / 2 - cy) * f]; });
  const tris: Pt[][] = [];
  p.forEach((q, i) => { const m = p[(i + 1) % n], a = inn[i], b = inn[(i + 1) % n]; tris.push([q, m, a], [m, b, a], [a, b, [cx, cy]]); });
  return <g>{tris.map((t, i) => {
    const gx = (t[0][0] + t[1][0] + t[2][0]) / 3 - cx, gy = (t[0][1] + t[1][1] + t[2][1]) / 3 - cy, l = Math.hypot(gx, gy) || 1;
    const f = hex(c, ((-gx * 0.55 - gy * 0.85) / l) * amt + (r() - 0.5) * 0.16);
    return <path key={i} d={`M${t.map((q) => q.join(' ')).join('L')}Z`} fill={f} stroke={f} strokeWidth={1.2} />;
  })}</g>;
};
const Leaf: React.FC<{x: number; y: number; a: number; s: number; t: number; ph: number}> = ({x, y, a, s, t, ph}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, ph) * 5}) scale(${s})`}><path d="M0 0L50 -20L120 0Z" fill="#8fa878" /><path d="M0 0L50 20L120 0Z" fill="#5f7d58" /><path d="M50 -20L120 0L60 0Z" fill="#b4c69a" /></g>
);
export const M306HoopoeCrest: React.FC = () => {
  const t = useT(), open = 0.5 - 0.5 * Math.cos(TAU * t * 2), op = open * open * (3 - 2 * open), nod = wave(t, 2, -0.05) * 4, r = mulberry32(31);
  const cols = 16, rows = 9, gp = Array.from({length: (cols + 1) * (rows + 1)}, (_, i) => { const x = i % (cols + 1), y = Math.floor(i / (cols + 1)); return [(x * W) / cols + (x && x < cols ? (r() - 0.5) * 80 : 0), (y * H) / rows + (y && y < rows ? (r() - 0.5) * 80 : 0)] as Pt; });
  const br = wave(t, 2) * 5;
  return (
    <AbsoluteFill style={{background: '#d9e2cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        {Array.from({length: cols * rows * 2}, (_, i) => {
          const q = i >> 1, x = q % cols, y = Math.floor(q / cols), a = y * (cols + 1) + x, T = i % 2 ? [a, a + 1, a + cols + 2] : [a, a + cols + 2, a + cols + 1];
          const c = T.map((k) => gp[k]), mx = (c[0][0] + c[1][0] + c[2][0]) / 3 / W, my = (c[0][1] + c[1][1] + c[2][1]) / 3 / H, d = Math.hypot(mx - 0.66, my - 0.25);
          const l = 0.03 * wave(t, 1, mx * 1.3 + my) + (r() - 0.5) * 0.05, u = Math.min(1, d + l);
          const f = `rgb(${Math.round(246 - u * 96)},${Math.round(236 - u * 58)},${Math.round(205 - u * 62)})`;
          return <path key={i} d={`M${c.map((k) => k.join(' ')).join('L')}Z`} fill={f} stroke={f} />;
        })}
        <g opacity={0.55}>{[[1500, 1080, 520, 330], [1760, 1080, 420, 430], [1200, 1080, 420, 210]].map(([x, y, w, h], i) => <g key={i}><path d={`M${x - w} ${y}L${x} ${y - h}L${x} ${y}Z`} fill="#b9c4a2" /><path d={`M${x} ${y - h}L${x + w} ${y}H${x}Z`} fill="#93a583" /></g>)}</g>
        {/* dahan */}
        <path d="M-20 900L420 846L900 860L1180 820L1500 700L1500 716L1200 856L900 900L420 892L-20 960Z" fill="#7a5a44" /><path d="M-20 900L420 846L900 860L1180 820L1500 700L1190 834L900 876L420 864Z" fill="#a98262" /><path d="M900 876L1190 834L1200 856L900 900Z" fill="#5c4133" />
        <path d="M1000 856L1180 960L1330 990L1170 976L980 880Z" fill="#6b4d3a" />
        {Array.from({length: 24}, (_, i) => { const u = i / 23, x = 1010 + u * 480, y = 850 - u * u * 150 - 6; return <Leaf key={i} x={x} y={y} a={(i % 2 ? 1 : -1) * 52 - 14} s={0.9 + (i % 3) * 0.14} t={t} ph={u} />; })}
        {Array.from({length: 9}, (_, i) => <Leaf key={i} x={1080 + i * 28} y={904 + i * 10} a={(i % 2 ? 66 : -40) + 10} s={0.8} t={t} ph={i * 0.1} />)}
        {[[1120, 880], [1290, 820], [1230, 975]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 24}) rotate(${wave(t, 2, i * 0.3) * 6})`}><path d="M0 -26V-6" stroke="#5c4133" strokeWidth={4} /><Facet p={[[0, -10], [15, 2], [16, 22], [0, 36], [-16, 22], [-15, 2]]} c="#56683c" seed={i + 5} /></g>)}
        {/* ekor */}
        <g transform={`rotate(${wave(t, 2, 0.2) * 2} 520 740)`}><Facet p={[[540, 690], [560, 760], [330, 1010], [262, 1006], [280, 960]]} c="#2c2a33" seed={3} /><path d="M352 872L420 938L396 962L326 902Z" fill="#fbf5e6" /></g>
        {/* badan */}
        <g transform={`translate(0 ${br * 0.4})`}>
          <path d="M610 830L600 872M680 838L690 872" stroke="#6b5a55" strokeWidth={13} /><path d="M570 878L600 866L640 880M660 880L690 866L726 878" stroke="#6b5a55" strokeWidth={11} fill="none" />
          <Facet p={[[720, 420], [800, 470], [826, 570], [800, 690], [730, 800], [640, 846], [560, 800], [520, 720], [560, 600], [640, 490]]} c="#e08a4a" seed={7} />
          {/* sayap berjalur */}
          <Facet p={[[650, 520], [720, 600], [716, 700], [640, 780], [470, 858], [400, 872], [470, 760], [560, 620]]} c="#2f2c36" seed={11} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${600 - i * 42} ${606 + i * 58}L${712 - i * 40} ${640 + i * 46}L${704 - i * 42} ${666 + i * 44}L${586 - i * 42} ${630 + i * 60}Z`} fill={i % 2 ? '#e9dcc4' : '#fffaf0'} />)}
          {/* kepala + jambul */}
          <g transform={`rotate(${nod} 740 470)`}>
            <g transform="translate(748 372)">
              {Array.from({length: 11}, (_, i) => { const u = i / 10, a = -58 - op * 0 + (u * (40 + 96 * op)) - 62 * op, l = 150 + 66 * Math.sin(Math.PI * (0.25 + u * 0.6)); return (
                <g key={i} transform={`rotate(${a - 10})`}><path d={`M-10 0L-17 ${-l * 0.7}L0 ${-l}Z`} fill="#f0a35c" /><path d={`M10 0L17 ${-l * 0.7}L0 ${-l}Z`} fill="#c9703a" /><path d={`M-10 0L10 0L0 ${-l * 0.72}Z`} fill="#e58f4b" />
                  <path d={`M-15.6 ${-l * 0.76}L0 ${-l * 0.72}L15.6 ${-l * 0.76}L0 ${-l * 1.02}Z`} fill="#26232b" /><path d={`M-16 ${-l * 0.67}L0 ${-l * 0.63}L16 ${-l * 0.67}L15.6 ${-l * 0.76}L0 ${-l * 0.72}L-15.6 ${-l * 0.76}Z`} fill="#fff6e4" /></g>); })}
            </g>
            <Facet p={[[700, 380], [752, 338], [820, 340], [866, 384], [862, 440], [820, 486], [740, 500], [690, 460]]} c="#e8954f" seed={17} />
            <path d="M856 384L1096 470L1116 492L1080 478L860 424Z" fill="#3a3440" /><path d="M856 384L1096 470L1116 492L860 404Z" fill="#6a6270" />
            <circle cx={808} cy={392} r={16} fill="#1d1a21" /><circle cx={803} cy={386} r={5} fill="#fff" /><path d="M790 380L812 370L830 384" stroke="#ffd2a0" strokeWidth={5} fill="none" />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
