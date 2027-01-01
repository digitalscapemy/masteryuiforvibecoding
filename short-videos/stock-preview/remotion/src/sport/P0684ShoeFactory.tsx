import React from 'react';
import {useT, W, wave} from '../lib';
import {Box, clamp, ease, fr, G, iso, mix, pl, seq, Sv} from './P0601StartCorral';

const p = iso(960, 430, 64);
/** Kilang kasut automatik: penekan, pewarna dan pengering di tali sawat isometrik. */
export const P0684ShoeFactory: React.FC = () => {
  const t = useT(), ST = 2.6, k = fr(t * 4), mv = ease(clamp(k / 0.5)), press = k > 0.52 ? Math.sin(Math.PI * clamp((k - 0.52) / 0.46)) : 0, off = Math.floor(t * 4) % 4;
  void off;
  const Shoe = ({x, stg}: {x: number; stg: number}) => { const q = p(x, 1, 1.02), c = stg < 1 ? '#f4f6f8' : stg < 2 ? '#ffd23f' : '#2f7de1', d = stg < 1 ? '#c3ccd6' : stg < 2 ? '#d99e16' : '#1c55a8', fin = stg >= 3; return <g transform={`translate(${q[0]} ${q[1] - 6}) skewY(30) scale(0.94)`}><path d="M-62 0C-70 4 -68 18 -58 19C-20 24 36 24 64 17C74 14 72 2 66 -1Z" fill="#fff" stroke="#9aa7b4" strokeWidth={2} />{stg >= 0.5 && <><path d="M-60 2C-66 -20 -64 -44 -56 -60C-50 -68 -44 -64 -40 -58C-30 -46 -16 -48 -8 -60C-4 -66 2 -64 6 -58C18 -36 36 -26 56 -20C72 -14 76 -4 70 4C30 12 -24 12 -60 2Z" fill={c} stroke={d} strokeWidth={2.5} /><path d="M-60 2C-64 -12 -64 -28 -61 -40C-48 -38 -40 -20 -40 6Z" fill={d} /></>}{fin && <>{seq(3, (i) => <path key={i} d={`M${10 + i * 11} ${-42 + i * 9}l-12 11`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />)}<circle cx={-14} cy={-12} r={8} fill="#ffd23f" /></>}</g>; };
  const Mach = ({x, c, kind}: {x: number; c: string; kind: number}) => { const h = kind === 0 ? 1.9 - 1.0 * press : 2.3; return <g>
    <Box p={p} a={[x - 0.75, -0.5, 0]} s={[1.5, 0.55, 3.2]} c={[mix(c, '#ffffff', 0.35), mix(c, '#1b2a44', 0.25), c]} /><Box p={p} a={[x - 0.75, -0.5, 3.2]} s={[1.5, 2.2, 0.5]} c={[mix(c, '#ffffff', 0.45), mix(c, '#1b2a44', 0.3), mix(c, '#1b2a44', 0.08)]} />
    {kind === 0 && <><Box p={p} a={[x - 0.12, 0.88, h + 0.35]} s={[0.24, 0.24, 3.2 - h - 0.35]} c={['#eef2f6', '#8b98a8', '#b9c4d0']} /><Box p={p} a={[x - 0.5, 0.5, h]} s={[1, 1, 0.35]} c={['#eef2f6', '#7b8899', '#a7b4c2']} /></>}
    {kind === 1 && <><Box p={p} a={[x - 0.2, 0.8, 2.5]} s={[0.4, 0.4, 0.7]} c={['#eef2f6', '#8b98a8', '#b9c4d0']} />{press > 0.02 && <path d={pl([p(x, 1, 2.5), p(x - 0.6, 1.4, 1.2), p(x + 0.6, 0.6, 1.2)])} fill={'#2f7de1'} opacity={0.45 * press} />}</>}
    {kind === 2 && <><path d={pl([p(x - 0.6, 1.7, 3.2), p(x + 0.6, 1.7, 3.2), p(x + 0.6, 1.7, 2.7), p(x - 0.6, 1.7, 2.7)])} fill="#ff8a3c" opacity={0.6 + 0.3 * wave(t, 8)} />{seq(4, (i) => { const a = p(x - 0.45 + i * 0.3, 1, 2.9), w = 8 * wave(t, 6, i * 0.2); return <path key={i} d={`M${a[0]} ${a[1]}q${w} 24 0 48t0 48`} stroke="#ffb26b" strokeWidth={6} fill="none" opacity={0.25 + 0.65 * press} strokeLinecap="round" />; })}</>}
    {seq(3, (i) => { const a = p(x - 0.45 + i * 0.32, 1.7, 3.45); return <circle key={i} cx={a[0]} cy={a[1]} r={8} fill={fr(t * 8 - i / 3) < 0.4 ? '#7dff9e' : '#fff'} opacity={0.95} />; })}
  </g>; };
  const items = seq(8, (i) => ({x: -7.2 + (i + mv) * ST, i})), MX = [-2, 0.6, 3.2].map((v, i) => ({x: -7.2 + ST * (i + 2) + 0, k: i, c: ['#f2a51e', '#2f7de1', '#e2563c'][i], v}));
  return (
    <Sv>
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#ffe9ae'], [1, '#ffc95e']]} /></defs>
      <rect width={W} height={1080} fill="url(#b)" /><path d={pl([p(-12, -4), p(18, -4), p(18, 10), p(-12, 10)])} fill="#ffd877" />{seq(12, (i) => <path key={i} d={pl([p(-12 + i * 2.6, -4), p(-12 + i * 2.6, 10)], false)} stroke="#f2b845" strokeWidth={3} />)}{seq(6, (i) => <path key={i} d={pl([p(-12, -4 + i * 2.6), p(18, -4 + i * 2.6)], false)} stroke="#f2b845" strokeWidth={3} />)}
      <path d={pl([p(-10, 2.1), p(14, 2.1), p(14.8, 2.9), p(-9.2, 2.9)])} fill="#8a5a10" opacity={0.2} />
      <Box p={p} a={[-11, 0.1, 0]} s={[25, 1.9, 0.9]} c={['#3d4a5c', '#26313f', '#334050']} />{seq(13, (i) => <Box key={i} p={p} a={[-10.6 + i * 2, 1.98, 0.1]} s={[0.3, 0.06, 0.7]} c={['#ffd23f', '#ffd23f', '#d99e16']} />)}
      <path d={pl([p(-11, 0.25, 0.92), p(14, 0.25, 0.92), p(14, 1.85, 0.92), p(-11, 1.85, 0.92)])} fill="#55657a" />{seq(40, (i) => { const x = -11 + fr((i + mv * 4 + 0) / 40) * 0 + ((i * 0.65 + mv * ST) % 26); return x < 24.9 ? <path key={i} d={pl([p(x, 0.25, 0.93), p(x, 1.85, 0.93)], false)} stroke="#3d4a5c" strokeWidth={4} /> : null; })}
      {[...items.map((q) => ({z: q.x, e: <Shoe key={`s${q.i}`} x={q.x} stg={[0, 0.7, 1.5, 3.2][[2, 3, 4].filter((m) => { const n = (q.x + 7.2) / ST; return n > m + 0.001 || (Math.abs(n - m) <= 0.001 && (k < 0.5 || k > 0.75)); }).length]} />})), ...MX.map((m) => ({z: m.x - 0.1, e: <Mach key={`m${m.k}`} x={m.x} c={m.c} kind={m.k} />}))].sort((a, b) => a.z - b.z).map((q) => q.e)}
      {/* kotak siap */}
      {[[9.2, 4.2, 0], [10.8, 4.2, 0], [9.2, 5.8, 0], [10.8, 5.8, 0], [10, 5, 0.8]].map(([x, y, z], i) => <g key={i}><Box p={p} a={[x, y, z]} s={[1.3, 1.1, 0.7]} c={['#e8b987', '#a97746', '#c8935c']} /><path d={pl([p(x + 0.5, y + 1.1, z), p(x + 0.8, y + 1.1, z), p(x + 0.8, y + 1.1, z + 0.7), p(x + 0.5, y + 1.1, z + 0.7)])} fill="#fff" opacity={0.6} /></g>)}
      <Box p={p} a={[-7.4, 3.6, 0]} s={[2.2, 2.2, 0.3]} c={['#2f7de1', '#1c4f95', '#2564b8']} />{seq(3, (i) => <Box key={i} p={p} a={[-7.2, 3.8 + i * 0.66, 0.3]} s={[1.8, 0.5, 0.9 + (i % 2) * 0.5]} c={['#fff', '#c3ccd6', '#dfe6ec']} />)}
      {(() => { const a = p(-3.4, 5.2), b = p(-3.4, 5.2, 2.2); return <g><path d={`M${a[0]} ${a[1]}V${b[1]}`} stroke="#334050" strokeWidth={10} /><rect x={b[0] - 62} y={b[1] - 74} width={124} height={84} rx={9} fill="#26313f" />{seq(5, (i) => { const h = 16 + 40 * (0.5 + 0.5 * wave(t, 1 + (i % 2), i * 0.23)); return <rect key={i} x={b[0] - 50 + i * 21} y={b[1] - 2 - h} width={14} height={h} fill={['#7dff9e', '#ffd23f', '#5fb0ff'][i % 3]} />; })}</g>; })()}
    </Sv>
  );
};
