import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Klinik kampung atas tiang di tepi sungai, isometrik: pam angin, air mengalir, pelepah kelapa. Ruang kosong kiri. */
const P = (x: number, y: number, z = 0): [number, number] => [1290 + (x - y) * 0.76, 590 + (x + y) * 0.44 - z * 0.88];
const pt = (...a: [number, number][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const Box: React.FC<{x: number; y: number; z: number; a: number; b: number; h: number; c: [string, string, string]}> = ({x, y, z, a, b, h, c}) => (
  <g><path d={`M${pt(P(x, y + b, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x, y + b, z + h))}Z`} fill={c[1]} /><path d={`M${pt(P(x + a, y, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x + a, y, z + h))}Z`} fill={c[2]} /><path d={`M${pt(P(x, y, z + h), P(x + a, y, z + h), P(x + a, y + b, z + h), P(x, y + b, z + h))}Z`} fill={c[0]} /></g>
);
const quadF = (y: number, x0: number, x1: number, z0: number, z1: number) => `M${pt(P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1))}Z`;
const quadS = (x: number, y0: number, y1: number, z0: number, z1: number) => `M${pt(P(x, y0, z0), P(x, y1, z0), P(x, y1, z1), P(x, y0, z1))}Z`;
const Palm: React.FC<{x: number; y: number; h: number; t: number; ph: number}> = ({x, y, h, t, ph}) => {
  const [a, b] = P(x, y), s = wave(t, 1, ph) * 7;
  return <g transform={`translate(${a} ${b})`}><ellipse cx={30} cy={6} rx={70} ry={20} fill="#2f6b4a" opacity={0.5} /><path d={`M-9 0Q${-14} ${-h * 0.5} ${18 + s} ${-h}L${28 + s} ${-h}Q6 ${-h * 0.5} 10 0Z`} fill="#a9744a" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M-9 ${-i * h / 8 - 14}h18`} stroke="#8a5a36" strokeWidth={3} transform={`translate(${(i / 7) ** 2 * 20} 0)`} />)}
    <g transform={`translate(${23 + s} ${-h})`}>{[-168, -140, -105, -75, -40, -12, 18, 162, 195].map((d, i) => <g key={i} transform={`rotate(${d + wave(t, 2, ph + i * 0.1) * 4})`}><path d="M0 0C50 -30 100 -24 150 22C102 8 52 10 0 9Z" fill={i % 2 ? '#2f9160' : '#47b276'} /><path d="M4 2C54 -14 100 -8 148 21" stroke="#1f6d47" strokeWidth={3} fill="none" /></g>)}{[[-10, 12], [8, 16], [22, 8]].map(([p, q]) => <circle key={p} cx={p} cy={q} r={11} fill="#c98a3c" />)}</g></g>;
};
const STREAK = (() => { const r = mulberry32(8); return Array.from({length: 60}, () => ({y: 330 + r() * 300, p: r(), l: 40 + r() * 100, k: 1 + Math.floor(r() * 2), o: 0.35 + r() * 0.5})); })();
const TUFT = (() => { const r = mulberry32(4); return Array.from({length: 90}, () => ({x: -330 + r() * 640, y: -330 + r() * 600, h: 8 + r() * 14, p: r()})).filter((q) => !(q.x > -190 && q.x < 190 && q.y > -170 && q.y < 160)); })();
export const D402StiltClinic: React.FC = () => {
  const t = useT(), [mx, my] = P(-250, 170, 330);
  const flow = (u: number, y: number) => P(-420 + u * 880, y + Math.sin(u * TAU * 1.5) * 12, -26);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(135deg,#dff3e6,#b9e2d4 60%,#94cfc4)'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <path d={`M${pt(P(-380, -360, -30), P(420, -360, -30), P(420, 640, -30), P(-380, 640, -30))}Z`} fill="#6fb3a6" opacity={0.35} transform="translate(20 70)" />
      <Box x={-380} y={-380} z={-70} a={780} b={670} h={70} c={['#8fd08a', '#b98558', '#936442']} />
      <path d={`M${pt(P(-380, 300, 0), P(400, 300, 0), P(400, 270, 0), P(-380, 250, 0))}Z`} fill="#ecd8a2" />
      <Box x={-380} y={290} z={-70} a={780} b={330} h={44} c={['#41b3c0', '#2b8f9f', '#1f7484']} />
      {STREAK.map((s, i) => { const u = (s.p + t * s.k) % 1, a = flow(Math.max(0.09, u - s.l / 1600), s.y), b = flow(Math.min(0.92, u + s.l / 1600), s.y), o = Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.05) / 0.88))); return u > 0.09 && u < 0.92 && s.y < 600 ? <path key={i} d={`M${pt(a, b)}`} stroke="#c9f3f2" strokeWidth={4} strokeLinecap="round" opacity={s.o * o} /> : null; })}
      {TUFT.map((g, i) => { const [a, b] = P(g.x, g.y); if (g.y > 240) return null; const s = wave(t, 2, g.p + g.x / 500) * 3; return <path key={i} d={`M${a - 5} ${b}L${a - 6 + s} ${b - g.h}M${a} ${b}L${a + s} ${b - g.h * 1.4}M${a + 5} ${b}L${a + 7 + s} ${b - g.h}`} stroke="#4f9f59" strokeWidth={3} strokeLinecap="round" />; })}
      <Palm x={-320} y={-250} h={150} t={t} ph={0} /><Palm x={120} y={-320} h={230} t={t} ph={0.4} />
      <path d={`M${pt(P(-190, -150, 1), P(230, -150, 1), P(230, 190, 1), P(-190, 190, 1))}Z`} fill="#3f8455" opacity={0.55} />
      {[[-170, -140], [0, -140], [170, -140], [-170, 10], [170, 10], [-170, 140], [0, 140], [170, 140]].map(([x, y], i) => <Box key={i} x={x - 9} y={y - 9} z={0} a={18} b={18} h={92} c={['#d9b07c', '#b07f4e', '#8a5f39']} />)}
      <Box x={-200} y={-165} z={92} a={400} b={340} h={16} c={['#e6c18d', '#c2915b', '#9a6d42']} />
      <Box x={-180} y={-150} z={108} a={340} b={230} h={150} c={['#fff', '#fdf6e4', '#dfe9dc']} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${pt(P(-180, 80, 130 + i * 28), P(160, 80, 130 + i * 28), P(160, -150, 130 + i * 28))}`} stroke="#cfc9ad" strokeWidth={2} fill="none" />)}
      <path d={quadF(80, -30, 40, 108, 222)} fill="#1f8a78" /><path d={quadF(80, -18, 28, 160, 212)} fill="#ffe6a3" />
      {[-150, 78].map((x) => <g key={x}><path d={quadF(80, x, x + 66, 150, 216)} fill="#1f8a78" /><path d={quadF(80, x + 7, x + 59, 157, 209)} fill="#ffdf94" /><path d={`M${pt(P(x + 33, 80, 150), P(x + 33, 80, 216))}`} stroke="#1f8a78" strokeWidth={5} /></g>)}
      {[-110, -20].map((y) => <g key={y}><path d={quadS(160, y, y + 60, 150, 216)} fill="#17705f" /><path d={quadS(160, y + 7, y + 53, 157, 209)} fill="#ffd27c" /></g>)}
      {[-190, -100, 100, 190].map((x) => <Box key={x} x={x - 6} y={150} z={108} a={12} b={12} h={140} c={['#d9b07c', '#b07f4e', '#8a5f39']} />)}
      <path d={`M${pt(P(-196, 158, 150), P(-94, 158, 150))}M${pt(P(106, 158, 150), P(196, 158, 150), P(196, -150, 150))}`} stroke="#b07f4e" strokeWidth={8} fill="none" />
      <path d={`M${pt(P(-215, 185, 250), P(215, 185, 250), P(215, -35, 372), P(-215, -35, 372))}Z`} fill="#e0673f" /><path d={`M${pt(P(215, 185, 250), P(215, -35, 372), P(215, -180, 262))}Z`} fill="#f7ecd2" /><path d={`M${pt(P(215, 185, 250), P(215, -35, 372), P(215, -180, 262), P(230, -180, 262), P(230, -35, 384), P(230, 185, 250))}Z`} fill="#a9432a" />
      {Array.from({length: 17}, (_, i) => <path key={i} d={`M${pt(P(-205 + i * 26, 185, 250), P(-205 + i * 26, -35, 372))}`} stroke="#b94d2d" strokeWidth={4} />)}
      <g>{(() => { const f = (a: number, b: number, c: number, d: number) => `M${pt(P(a, 96, b), P(c, 96, b), P(c, 96, d), P(a, 96, d))}Z`; return <g transform="translate(0 4)"><path d={f(-60, 262, 70, 372)} fill="#16916c" transform="translate(0 -14)" /><path d={f(-6, 280, 16, 354)} fill="#fff" transform="translate(0 -14)" /><path d={f(-32, 306, 42, 328)} fill="#fff" transform="translate(0 -14)" /></g>; })()}</g>
      {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} x={-34} y={175 + i * 17} z={84 - i * 16} a={78} b={17} h={12} c={['#e6c18d', '#c2915b', '#9a6d42']} />)}
      <g>{[-26, 26].map((o) => <path key={o} d={`M${pt(P(-250 + o, 170 + o, 0), P(-250, 170, 330))}`} stroke="#6b7f86" strokeWidth={7} />)}<path d={`M${pt(P(-250 + 26, 170 - 26, 0), P(-250, 170, 330))}`} stroke="#8fa3a8" strokeWidth={7} /><path d={`M${pt(P(-267, 153, 110), P(-233, 187, 110), P(-233, 153, 110))}ZM${pt(P(-259, 161, 215), P(-241, 179, 215), P(-241, 161, 215))}Z`} stroke="#8fa3a8" strokeWidth={4} fill="none" />
        <g transform={`translate(${mx} ${my}) scale(0.9 1)`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30 + t * 360})`} d="M-6 -20L-17 -92H15L6 -20Z" fill={i % 2 ? '#f4f7f2' : '#e0673f'} stroke="#7d9095" strokeWidth={2} />)}<circle r={92} fill="none" stroke="#7d9095" strokeWidth={4} /><circle r={18} fill="#38545c" /></g><path d={`M${mx} ${my}l70 -34l40 -40v58l-40 14z`} fill="#16916c" opacity={0.0} /></g>
      {[0, 1].map((k) => { const [a, b] = P(-120 + k * 330 + wave(t, 1, k * 0.4) * 12, 440 + k * 50, -24); return <g key={k} transform={`translate(${a} ${b + wave(t, 2, k * 0.3) * 4})`}><ellipse cx={0} cy={14} rx={92} ry={20} fill="#1f7484" opacity={0.6} /><path d="M-96 -14C-50 14 50 24 98 -4C70 34 -56 34 -96 -14Z" fill={k ? '#e9b44c' : '#e0673f'} /><path d="M-92 -12C-46 12 50 18 94 -2C44 -10 -40 -20 -92 -12Z" fill="#7b4a2e" /></g>; })}
    </svg></AbsoluteFill>
  );
};
