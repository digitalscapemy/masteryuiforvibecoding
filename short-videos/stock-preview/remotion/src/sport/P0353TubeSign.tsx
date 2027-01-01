import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Titik pada kurva Bezier kubik. */
const bez = (p: A, u: number) => { const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u; return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]]; };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const BRK = (() => { const r = mulberry32(353), g: A = ['', '', '', '']; for (let j = 0; j < 20; j++) for (let i = -1; i < 17; i++) g[Math.floor(r() * 4)] += `M${i * 124 + (j % 2) * 62 + 4} ${j * 56 + 4}h${116}v48h-116z`; return g; })();
export const P0353TubeSign = () => {
  const t = fr(useT() + 0.33), on = (a: number) => { const u = fr(t * 2); return u < a ? 0.07 : u > 0.94 ? 0.07 : u < a + 0.03 ? (Math.sin(u * 900) > 0 ? 1 : 0.25) : 1; }, tube = (d: string, c: string, k: number, w: number, key: A) => <g key={key} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#05030a" strokeWidth={w * 0.7} opacity={0.5} transform="translate(9 13)" /><path d={d} stroke={c} strokeWidth={w * 5} opacity={0.07 * k} /><path d={d} stroke={c} strokeWidth={w * 2.8} opacity={0.15 * k} /><path d={d} stroke={mix('#3a3540', c, k)} strokeWidth={w} /><path d={d} stroke={mix('#5b5560', '#ffffff', k)} strokeWidth={w * 0.36} opacity={0.35 + 0.65 * k} /></g>, k1 = on(0.02), k2 = on(0.16), k3 = on(0.3), k4 = on(0.42), bf = Math.floor(fr(t * 2) * 12) % 3;
  const pd = 'M610 760C600 700 480 690 440 610C418 560 420 300 436 250C458 180 540 168 660 168S862 180 884 250C900 300 902 560 880 610C840 690 720 700 710 760', arcs = [[1040, 660, 1160, 330, 1300, 300, 1420, 420]];
  return <S bg="#120d16"><defs><RG id="g1" s={['#ff3f9a', '#ff3f9a']} o={[0.34, 0]} /><RG id="g2" s={['#5dff7a', '#5dff7a']} o={[0.36, 0]} /></defs>{BRK.map((d: string, i: number) => <path key={i} d={d} fill={['#3a2029', '#331b24', '#40242c', '#2c1720'][i]} />)}<path d={BRK.join('')} fill="none" stroke="#5b333d" strokeWidth={1.5} opacity={0.4} />
    <ellipse cx={660} cy={460} rx={640} ry={540} fill="url(#g1)" opacity={k1 * (0.82 + 0.18 * wave(t, 6))} /><ellipse cx={1440} cy={560} rx={520} ry={460} fill="url(#g2)" opacity={Math.max(k4, 0.1) * (0.82 + 0.18 * wave(t, 6, 0.4))} />
    {[[436, 380], [884, 380], [660, 168], [610, 840], [1440, 420], [1440, 700], [1300, 560]].map(([x, y], i) => <g key={i}><rect x={x - 9} y={y - 14} width={18} height={28} rx={4} fill="#8a8490" /><circle cx={x} cy={y} r={4} fill="#3a3540" /></g>)}<path d="M710 980V1080M1440 720C1440 860 1400 900 1400 1080" stroke="#05030a" strokeWidth={6} fill="none" />
    {tube(pd, '#ff3f9a', k1, 20, 'a')}{tube('M500 520L820 372M500 590L820 442', '#ffd23f', k2, 15, 'b')}{tube('M620 790V960Q620 984 660 984T700 960V790M620 840L700 812M620 892L700 864M620 944L700 916', '#4fd6ff', k3, 13, 'c')}
    {[0, 1, 2].map((m) => { const p = (q: number) => bez(arcs[0], q), d = pl(arr(7, (i: number) => p(0.1 + m * 0.29 + i * 0.033))); return tube(d, '#ffffff', k4 > 0.5 ? (bf === m ? 1 : 0.25) : 0.07, 11, `d${m}`); })}{tube(ell(1440, 560, 140, 140), '#5dff7a', k4, 19, 'e')}{[[1390, 500], [1468, 482], [1520, 556], [1438, 566], [1372, 588], [1426, 640], [1498, 630]].map(([x, y], i) => tube(ell(x, y, 17, 17), '#5dff7a', k4, 9, `f${i}`))}
    {tube('M1180 190h420M1240 250h300', '#4fd6ff', k3 * 0.0 + 0.07, 0.1, 'z')}<Vig c="#050308" o={0.7} /></S>;
};
