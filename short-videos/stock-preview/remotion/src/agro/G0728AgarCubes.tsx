import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** 3D jeli: kiub lut cahaya isometrik melentur ikut gelombang; seekor melompat dan mendarat. */
const PAL = {p: ['#ff9fc0', '#f2608f', '#d93c72', '#ffd6e4'], g: ['#a9e8a0', '#4fc07a', '#2a9a5c', '#e0fbd6'], a: ['#ffd27a', '#f2a02c', '#c9781a', '#fff0c4'], v: ['#d3b0f7', '#9a6fe0', '#7448c0', '#efe0ff']};
const CB: [number, number, number, number, keyof typeof PAL, number][] = [[-1.5, -1.3, 0, 1, 'g', 0], [0, -1.5, 0, 1, 'a', 0.2], [1.5, -1.3, 0, 1, 'p', 0.4], [-1.7, 0.2, 0, 1, 'a', 0.55], [1.7, 0.3, 0, 1, 'v', 0.1], [-0.1, 0.1, 0, 1.1, 'p', 0.3], [-1.1, 1.5, 0, 1, 'v', 0.7], [0.5, 1.6, 0, 1, 'g', 0.85], [-0.1, 0.1, 1.1, 0.92, 'g', 0.9]];
export const G0728AgarCubes: React.FC = () => {
  const t = useT();
  const U = 148, CX = 960, CY = 690, P = (x: number, y: number, z: number) => [CX + (x - y) * U * 0.86, CY + (x + y) * U * 0.46 - z * U];
  const ju = fr(t * 2), air = ju < 0.5 ? 4 * (ju / 0.5) * (1 - ju / 0.5) : 0, land = ju > 0.5 ? Math.exp(-(ju - 0.5) * 9) * Math.cos((ju - 0.5) * 60) : -0.14 * hp(Math.min(1, ju / 0.08)) * (ju < 0.08 ? 1 : 0);
  const Cube = ([x, y, z, s, c, p]: typeof CB[0], i: number) => { const C = PAL[c], top = i === 8, h = s * (1 + (top ? (air > 0 ? 0.12 * air : 0) - 0.3 * land : 0.05 * wave(t, 4, p) - (i === 5 ? 0.2 * land : 0.05 * land))), w = s * (1 - (h / s - 1) * 0.6), lx = 0.09 * wave(t, 4, p + 0.15) * (top ? 1.3 : 1), ly = 0.06 * wave(t, 4, p + 0.4), zz = z + (top ? air * 1.25 - (0.2 * land) * 1.1 : 0), a = w / 2;
    const q = (u: number, v: number, k: number) => { const bl = 1 + 0.07 * hp(k) ; return P(x + u * a * bl + lx * k, y + v * a * bl + ly * k, zz + h * k); }; const rd = (pts: number[][]) => pts.map((v, n) => { const e = pts[(n + 1) % pts.length], f = pts[(n + 2) % pts.length], m = 0.13; return `${n ? 'L' : 'M'}${mix(v[0], e[0], m)} ${mix(v[1], e[1], m)}L${mix(v[0], e[0], 1 - m)} ${mix(v[1], e[1], 1 - m)}Q${e[0]} ${e[1]} ${mix(e[0], f[0], m)} ${mix(e[1], f[1], m)}`; }).join('') + 'Z';
    const T = [q(-1, -1, 1), q(1, -1, 1), q(1, 1, 1), q(-1, 1, 1)], L = [q(-1, 1, 1), q(1, 1, 1), q(1, 1, 0), q(-1, 1, 0)], Rr = [q(1, -1, 1), q(1, 1, 1), q(1, 1, 0), q(1, -1, 0)], m0 = q(0, 0, 0.5), t0 = q(0, 0, 1);
    return <g key={i}>{z === 0 && <ellipse cx={m0[0] + 12} cy={P(x, y, 0)[1] + 8} rx={a * U * 1.75} ry={a * U * 0.95} fill={C[2]} opacity={0.28} />}{top && <ellipse cx={P(x, y, 0)[0]} cy={P(x, y, 1.12)[1]} rx={a * U * 1.2 * (1 - 0.3 * air)} ry={a * U * 0.62 * (1 - 0.3 * air)} fill={C[2]} opacity={0.25} />}
      <path d={rd(L)} fill={`url(#l${c})`} stroke={C[1]} strokeWidth={9} strokeLinejoin="round" opacity={0.93} /><path d={rd(Rr)} fill={`url(#r${c})`} stroke={C[2]} strokeWidth={9} strokeLinejoin="round" opacity={0.93} /><path d={rd(T)} fill={C[0]} stroke={C[0]} strokeWidth={9} strokeLinejoin="round" /><path d={`M${q(-0.8, 0.94, 0.9)}Q${q(-0.84, 1, 0.5)} ${q(-0.78, 1, 0.16)}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75} /><path d={`M${q(-0.7, -0.66, 1)}L${q(0.2, -0.72, 1)}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.85} /><ellipse cx={t0[0]} cy={t0[1]} rx={a * U * 0.55} ry={a * U * 0.27} fill="#fff" opacity={0.17} />
      {R(5, (k) => { const b = q(-0.6 + ((k * 7 + i) % 5) * 0.3, 1, 0.2 + ((k * 3 + i) % 6) * 0.11); return <circle key={k} cx={b[0]} cy={b[1]} r={4 + (k % 3) * 2} fill="#fff" opacity={0.5} />; })}<path d={`M${q(0.98, 0.7, 0.14)}L${q(0.98, -0.6, 0.14)}`} stroke={C[3]} strokeWidth={11} strokeLinecap="round" opacity={0.55} /></g>; };
  return (
    <Sv bg="#e3f6f1">
      <defs><G id="b" r c={['#ffffff', '#e0f5ef', '#b0dfd6']} u="0.45 0.35 0.9" />{Object.entries(PAL).map(([k, c]) => <React.Fragment key={k}><G id={`l${k}`} c={[c[1], c[3] + ' 1 1']} /><G id={`r${k}`} c={[c[2], c[1]]} /></React.Fragment>)}<G id="pl" c={['#ffffff', '#dfe9ee']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(12, (i) => <circle key={i} cx={(i * 397) % W} cy={80 + ((i * 131) % 380)} r={26 + (i % 4) * 20} fill={['#ffc2d6', '#c2f0c8', '#ffe2a8'][i % 3]} opacity={0.3} />)}
      <ellipse cx={CX} cy={CY + 90} rx={830} ry={330} fill="#6fb0a4" opacity={0.25} /><ellipse cx={CX} cy={CY + 40} rx={800} ry={336} fill="url(#pl)" /><ellipse cx={CX} cy={CY + 30} rx={800} ry={330} fill="#ffffff" /><ellipse cx={CX} cy={CY + 34} rx={650} ry={262} fill="#eef5f7" /><ellipse cx={CX} cy={CY + 40} rx={640} ry={252} fill="#f9fcfd" />
      {CB.slice(0, 8).sort((a, b) => a[0] + a[1] - b[0] - b[1]).map((c) => { const i = CB.indexOf(c); return <React.Fragment key={i}>{Cube(c, i)}{i === 5 && null}</React.Fragment>; })}{Cube(CB[8], 8)}
      {R(8, (i) => { const k = Math.max(0, wave(t, 2, i * 0.27)) ** 2 * 20, x = 420 + ((i * 263) % 1100), y = 200 + ((i * 89) % 240); return <path key={i} d={`M${x} ${y - k}Q${x} ${y} ${x + k} ${y}Q${x} ${y} ${x} ${y + k}Q${x} ${y} ${x - k} ${y}Q${x} ${y} ${x} ${y - k}Z`} fill="#fff" />; })}
    </Sv>
  );
};
