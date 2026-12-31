import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Diorama mainan isometrik: jentuai menuai satu jalur gandum; ladang mengalir di bawahnya 12 baris setiap loop. */
type P3 = [number, number, number];
const OX = 1060, OY = 560, S = 1.06;
const pr = ([x, y, z]: P3): [number, number] => [OX + (x - y) * 0.866 * S, OY + ((x + y) * 0.5 - z) * S];
const pp = (p: P3) => pr(p).map((v) => v.toFixed(1)).join(' ');
const poly = (...ps: P3[]) => 'M' + ps.map(pp).join('L') + 'Z';
/** Kotak iso: atas, sisi +y (kiri depan), sisi +x (kanan depan). */
const Box: React.FC<{x: number; y: number; z: number; a: number; b: number; c: number; f: [string, string, string]}> = ({x, y, z, a, b, c, f}) => <g strokeLinejoin="round"><path d={poly([x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + c], [x, y + b, z + c])} fill={f[1]} stroke={f[1]} /><path d={poly([x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + c], [x + a, y, z + c])} fill={f[2]} stroke={f[2]} /><path d={poly([x, y, z + c], [x + a, y, z + c], [x + a, y + b, z + c], [x, y + b, z + c])} fill={f[0]} stroke={f[0]} /></g>;
const STEP = 40, X0 = -520, X1 = 520, Y0 = -330, Y1 = 330, LANE = [-90, 130], HX = 196;
const RND = (() => { const r = mulberry32(88); return Array.from({length: 12 * 20}, () => [r(), r(), r()]); })();
const RED: [string, string, string] = ['#ff7c5c', '#d9422e', '#ef5a40'], DK: [string, string, string] = ['#5a6478', '#343c4e', '#444d61'], YE: [string, string, string] = ['#ffd96b', '#e0a42e', '#f2bd45'];

const Wheel: React.FC<{x: number; y: number; r: number; t: number; w: number}> = ({x, y, r, t, w}) => { const c = (yy: number, q: number, n = 32): P3[] => Array.from({length: n}, (_, i) => [x + q * Math.cos((i / n) * TAU), yy, r + q * Math.sin((i / n) * TAU)]); const k = -TAU * 3 * t * (72 / r) * 0; void k; const rot = -TAU * Math.round((480 / (TAU * r)) * 1) * t; return (
  <g><path d={poly(...c(y, r))} fill="#262b38" /><path d={`${poly(...c(y + w, r))}`} fill="#262b38" stroke="#262b38" strokeWidth={8} strokeLinejoin="round" /><path d={poly(...c(y + w + 1, r))} fill="#3b4254" />{Array.from({length: 14}, (_, i) => { const a = rot + (i / 14) * TAU; return <path key={i} d={`M${pp([x + r * 0.8 * Math.cos(a), y + w + 1, r + r * 0.8 * Math.sin(a)])}L${pp([x + r * 1.0 * Math.cos(a + 0.1), y + w + 1, r + r * 1.0 * Math.sin(a + 0.1)])}`} stroke="#1a1e29" strokeWidth={8} />; })}<path d={poly(...c(y + w + 2, r * 0.56))} fill="#ffd96b" />{Array.from({length: 5}, (_, i) => { const a = rot + (i / 5) * TAU; const p = pr([x + r * 0.34 * Math.cos(a), y + w + 2, r + r * 0.34 * Math.sin(a)]); return <circle key={i} cx={p[0]} cy={p[1]} r={r * 0.075} fill="#b9791c" />; })}<path d={poly(...c(y + w + 2, r * 0.18))} fill="#fff2c4" /></g>); };

export const F018Combine: React.FC = () => {
  const t = useT(), scroll = 12 * STEP * t;
  const it: {k: number; el: React.ReactNode}[] = [];
  for (let i = 0; i < 40; i++) for (let j = 0; j < 16; j++) {
    const x = X1 + 12 * STEP - 20 - i * STEP - scroll; if (x < X0 + 8 || x > X1 - 8) continue;
    const y = Y0 + 24 + j * 41, r = RND[(i % 12) * 16 + j], inl = y > LANE[0] && y < LANE[1], cut = (inl && x < HX + 14) || y >= LANE[1];
    const edge = Math.min(1, (X1 - 8 - x) / 40, (x - X0 - 8) / 40), jx = x + (r[0] - 0.5) * 12, jy = y + (r[1] - 0.5) * 12, sw = 6 * wave(t, 4, jx / 500 + jy / 700), h = (cut ? 15 : 74 + r[2] * 12) * edge;
    const lean = inl && !cut && x < HX + 90 ? -(HX + 90 - x) * 0.45 : 0;
    it.push({k: jx + jy, el: <g key={i + '-' + j} strokeLinecap="round" fill="none">{[[-9, 0], [8, -6], [0, 9]].map(([a, b], q) => { const p0 = pr([jx + a, jy + b, 0]), p1 = pr([jx + a + (cut ? 0 : sw + lean), jy + b, h - q * 5 * edge]); return <g key={q}><path d={`M${p0[0]} ${p0[1]}L${p1[0]} ${p1[1]}`} stroke={cut ? '#e9c26a' : q ? '#d99a2b' : '#c4811f'} strokeWidth={cut ? 5 : 4.500} />{cut ? null : <><path d={`M${p1[0]} ${p1[1] + 5}l${sw * 0.18} ${-22 * edge}`} stroke={q ? '#f6bf45' : '#e8a631'} strokeWidth={11 * edge} /><path d={`M${p1[0] - 1.500} ${p1[1] + 1}l${sw * 0.18} ${-15 * edge}`} stroke="#ffe08a" strokeWidth={3.500 * edge} /></>}</g>; })}</g>});
  }
  // bal jerami keluar dari belakang
  for (let b = 0; b < 3; b++) { const x = -250 + 12 * STEP - 480 * ((t + b / 1) % 1) - b * 480; if (x < X0 + 40 || x > -150) continue; const e = Math.min(1, (x - X0 - 40) / 60, (-150 - x) / 50); it.push({k: x + 40, el: <g key={'b' + b}><ellipse cx={pr([x + 40, 40, 0])[0]} cy={pr([x + 40, 40, 0])[1]} rx={62 * e} ry={30 * e} fill="#7a5a1c" opacity={0.3} /><Box x={x - 5 + 40 * (1 - e)} y={-10 + 40 * (1 - e)} z={0} a={90 * e} b={80 * e} c={54 * e} f={['#ffe39a', '#cf9a3c', '#e6b654']} /></g>}); }
  it.push({k: 175, el: <g key="combine" transform={`translate(0 ${1.800 * wave(t, 20)})`}>
    <ellipse cx={pr([10, 20, 0])[0]} cy={pr([10, 20, 0])[1] + 10} rx={250} ry={128} fill="#5c4212" opacity={0.28} />
    <Wheel x={90} y={-86} r={58} t={t} w={-16} />
    <Box x={-150} y={-70} z={44} a={270} b={160} c={34} f={DK} />
    <Box x={-160} y={-76} z={78} a={230} b={172} c={92} f={RED} />
    <Box x={-160} y={-76} z={120} a={230} b={173} c={12} f={['#fff', '#fff3e2', '#fff']} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={poly([-140 + i * 24, 97, 86], [-126 + i * 24, 97, 86], [-126 + i * 24, 97, 112], [-140 + i * 24, 97, 112])} fill="#a52d1e" />)}
    <Box x={-120} y={-56} z={170} a={140} b={132} c={34} f={YE} /><path d={poly([-108, -44, 205], [8, -44, 205], [8, 64, 205], [-108, 64, 205])} fill="#c98a22" />
    {Array.from({length: 60}, (_, i) => { const p = pr([-100 + ((i * 37) % 100), -36 + ((i * 53) % 92), 206 + 14 * Math.exp(-((((i * 37) % 100) - 50) ** 2 + (((i * 53) % 92) - 46) ** 2) / 900)]); return <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={i % 2 ? '#ffdf80' : '#f2b83c'} />; })}
    {/* kabin */}
    <Box x={34} y={-62} z={170} a={92} b={118} c={92} f={['#ff8d6d', '#8fd3e0', '#aee4ee']} /><path d={poly([127, -50, 180], [127, 44, 180], [127, 44, 252], [127, -50, 252])} fill="#c9f1f7" /><path d={poly([127, -30, 180], [127, -6, 180], [127, 20, 252], [127, -4, 252])} fill="#fff" opacity={0.6} /><Box x={26} y={-70} z={262} a={112} b={134} c={14} f={['#fff', '#e9dccb', '#f7ede0']} />
    <Box x={70} y={-10} z={276} a={18} b={18} c={14} f={wave(t, 10) > 0 ? ['#fff0a8', '#ffb52e', '#ffcf5a'] : ['#ffc95e', '#d98a1c', '#eea12f']} />
    {/* ekzos + asap */}
    <Box x={-146} y={-60} z={170} a={16} b={16} c={74} f={DK} />{[0, 1, 2, 3].map((i) => { const u = (4 * t + i / 4) % 1, p = pr([-140 - 70 * u, -52, 250 + 110 * u]); return <circle key={i} cx={p[0]} cy={p[1]} r={9 + 24 * u} fill="#fff" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
    {/* corong keluar */}
    <path d={`M${pp([-60, 60, 190])}L${pp([-60, 100, 250])}L${pp([-60, 176, 250])}`} stroke="#d9422e" strokeWidth={26} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${pp([-60, 60, 196])}L${pp([-60, 100, 256])}L${pp([-60, 176, 256])}`} stroke="#ff9579" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <Wheel x={70} y={86} r={62} t={t} w={26} /><Wheel x={-112} y={84} r={40} t={t} w={20} />
    {/* penyuap + kepala penuai */}
    <Box x={118} y={-20} z={36} a={60} b={60} c={50} f={DK} /><Box x={164} y={LANE[0] - 8} z={10} a={26} b={LANE[1] - LANE[0] + 12} c={52} f={RED} />
  </g>});
  it.push({k: HX + 130, el: <g key="reel">
    {(() => { const cx = HX + 34, cz = 66, r = 44, a0 = -TAU * 6 * t, bars = Array.from({length: 6}, (_, i) => a0 + (i / 6) * TAU).sort((a, b) => Math.cos(a) - Math.cos(b)); return <g strokeLinecap="round">{bars.map((a, i) => { const p = (y: number, d = 0): P3 => [cx + r * Math.cos(a), y, cz + r * Math.sin(a) - d]; return <g key={i}><path d={`M${pp(p(LANE[0]))}L${pp(p(LANE[1]))}`} stroke="#b9791c" strokeWidth={12} /><path d={`M${pp(p(LANE[0]))}L${pp(p(LANE[1]))}`} stroke="#ffd96b" strokeWidth={7} />{Array.from({length: 10}, (_, q) => <path key={q} d={`M${pp(p(LANE[0] + 8 + q * 22))}L${pp(p(LANE[0] + 8 + q * 22, 15))}`} stroke="#fff2c4" strokeWidth={3.500} />)}</g>; })}
      {[LANE[0], LANE[1]].map((y) => <g key={y}>{bars.slice(0, 6).map((a, i) => <path key={i} d={`M${pp([cx, y, cz])}L${pp([cx + r * Math.cos(a), y, cz + r * Math.sin(a)])}`} stroke="#d9422e" strokeWidth={8} />)}<circle cx={pr([cx, y, cz])[0]} cy={pr([cx, y, cz])[1]} r={11} fill="#fff" /></g>)}</g>; })()}
  </g>});
  it.sort((a, b) => a.k - b.k);
  const dust = Array.from({length: 26}, (_, i) => { const u = ((3 + (i % 3)) * t + i * 0.137) % 1, p = pr([HX + 20 - 90 * u, LANE[0] + ((i * 61) % 220), 30 + 120 * u]); return <circle key={i} cx={p[0]} cy={p[1]} r={3 + (i % 3) * 2} fill="#fff0b8" opacity={0.85 * Math.sin(Math.PI * u)} />; });
  return (
    <AbsoluteFill style={{background: '#bfe3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="f18b" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#e3f5f4" /><stop offset="1" stopColor="#9fd0dd" /></radialGradient><radialGradient id="f18s"><stop offset="0.3" stopColor="#4b8596" stopOpacity="0.5" /><stop offset="1" stopColor="#4b8596" stopOpacity="0" /></radialGradient>
          <clipPath id="f18c"><path d={poly([X0, Y0, 0], [X1, Y0, 0], [X1, Y1, 0], [X0, Y1, 0])} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#f18b)" />
        <ellipse cx={OX} cy={OY + 180} rx={930} ry={400} fill="url(#f18s)" />
        <Box x={X0} y={Y0} z={-96} a={X1 - X0} b={Y1 - Y0} c={60} f={['#8a5a34', '#74462a', '#8f5c38']} /><Box x={X0} y={Y0} z={-40} a={X1 - X0} b={Y1 - Y0} c={40} f={['#e2b45c', '#a8713c', '#bf8548']} />
        <g clipPath="url(#f18c)">{Array.from({length: 40}, (_, i) => { const x = X1 + 480 - i * STEP - scroll; return <path key={i} d={`M${pp([x, Y0, 0])}L${pp([x, Y1, 0])}`} stroke={i % 2 ? '#cf9d48' : '#f0c878'} strokeWidth={7} opacity={0.6} />; })}<path d={poly([X0, LANE[1], 0], [X1, LANE[1], 0], [X1, Y1, 0], [X0, Y1, 0])} fill="#f3d38c" opacity={0.5} /></g>
        {it.map((i) => i.el)}{dust}
      </svg>
    </AbsoluteFill>
  );
};
