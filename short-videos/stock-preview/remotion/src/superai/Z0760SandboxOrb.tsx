import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** orb bermain membina istana dalam kotak pasir berpagar | orb melompat, istana naik */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bola berkilat. */
const Ba: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => {
  const id = `b${c.slice(1)}`;
  return <><defs><radialGradient id={id} cx={0.36} cy={0.3} r={0.75}><stop offset={0} stopColor={sh(c, 0.72)} /><stop offset={0.28} stopColor={sh(c, 0.18)} /><stop offset={0.7} stopColor={sh(c, -0.18)} /><stop offset={1} stopColor={sh(c, -0.5)} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Unjuran isometrik: x ke kanan bawah, y ke kiri bawah, z ke atas. */
const ISO = {x: W / 2, y: H / 2, s: 1};
const iso = (x: number, y: number, z = 0) => [ISO.x + (x - y) * 0.866 * ISO.s, ISO.y + ((x + y) * 0.5 - z) * ISO.s];
const ip = (p: number[][]) => pl(p.map((a) => iso(a[0], a[1], a[2] ?? 0)));
/** Kotak isometrik: sudut belakang (x,y,z), saiz w (x) d (y) h (z). */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string; l?: string; r?: string; o?: number}> = ({x, y, z = 0, w, d, h, c, l, r, o}) => (
  <g opacity={o}>
    <path d={ip([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={l ?? sh(c, -0.16)} />
    <path d={ip([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={r ?? sh(c, -0.34)} />
    <path d={ip([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c} />
  </g>
);
/** Silinder isometrik. */
const Cy: React.FC<{x: number; y: number; z?: number; r: number; h: number; c: string; top?: string; o?: number}> = ({x, y, z = 0, r, h, c, top, o}) => { const [cx, cy] = iso(x, y, z), [, ty] = iso(x, y, z + h), rx = r * 1.225 * ISO.s, ry = rx * 0.577, id = `cy${c.slice(1)}`; return <g opacity={o}><defs><linearGradient id={id}><stop offset={0} stopColor={sh(c, -0.12)} /><stop offset={0.35} stopColor={sh(c, 0.12)} /><stop offset={1} stopColor={sh(c, -0.42)} /></linearGradient></defs><path d={`M${cx - rx} ${ty}L${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}L${cx + rx} ${ty}Z`} fill={`url(#${id})`} /><ellipse cx={cx} cy={ty} rx={rx} ry={ry} fill={top ?? sh(c, 0.18)} /></g>; };

ISO.x = 960; ISO.y = 520; ISO.s = 1;
const S0: React.FC = () => {
  const t = useT();
const ST = [[-170, -150], [130, -170], [150, 120], [-150, 150]], q = t * 4, n = Math.floor(q), f = q - n, A = ST[n], B = ST[(n + 1) % 4], hp = Math.min(1, f / 0.6), m = ss(0.06, 0.6, f), X = mix(A[0], B[0], m), Y = mix(A[1], B[1], m), Z = Math.sin(Math.PI * Math.max(0, Math.min(1, (f - 0.06) / 0.54))) * 210, sq = pulse(f, 0.64, 0.05); void hp;
const castle = (i: number) => { const [x, y] = ST[i], u = mod(t - ((i + 3) % 4) / 4 - 0.15 - 0.01), g = ss(0.0, 0.11, u) * (1 - ss(0.62, 0.74, u)), h = 74 * g; return g > 0.02 ? <g key={i}><Bx x={x - 62} y={y - 62} z={0} w={124} d={124} h={h * 0.5} c="#eabf72" /><Cy x={x - 46} y={y - 46} r={21} h={h} c="#f2cb84" /><Cy x={x + 46} y={y - 46} r={21} h={h} c="#f2cb84" /><Bx x={x - 24} y={y - 24} z={h * 0.5} w={48} d={48} h={h * 0.9} c="#f2cb84" /><Cy x={x - 46} y={y + 46} r={21} h={h} c="#f2cb84" /><Cy x={x + 46} y={y + 46} r={21} h={h} c="#f2cb84" />{(() => { const p = iso(x, y, h * 1.4); return <g transform={`translate(${p[0]} ${p[1]}) scale(${g})`}><path d="M0 0V-62" stroke="#7a5228" strokeWidth={6} /><path d={`M0 -62L${44 + 5 * wave(t, 6)} -48L0 -32Z`} fill={['#e8604c', '#3f9fe0', '#58b979', '#b06bf0'][i]} /></g>; })()}</g> : null; };
const post = (x: number, y: number, k: string) => <Bx key={k} x={x - 11} y={y - 11} z={0} w={22} d={22} h={96} c="#ffffff" l="#dbe6ee" r="#bccbd8" />, rail = (x0: number, y0: number, w: number, d: number, k: string) => <g key={k}><Bx x={x0} y={y0} z={26} w={w} d={d} h={14} c="#4fa8e8" /><Bx x={x0} y={y0} z={64} w={w} d={d} h={14} c="#4fa8e8" /></g>, E = 330, p = iso(X, Y, Z + 52), sdw = iso(X, Y, 0);
const ord = N(4).sort((a, b) => ST[a][0] + ST[a][1] - ST[b][0] - ST[b][1]), orb = <g key="o"><Sd x={sdw[0]} y={sdw[1]} rx={74 - Z * 0.14} ry={40 - Z * 0.07} c="#6a4410" o={0.65} /><g transform={`translate(${p[0]} ${p[1]}) scale(${1 + 0.16 * sq} ${1 - 0.2 * sq})`}><Gl x={0} y={0} r={150} c="#6fd0ff" o={0.6} /><Ba x={0} y={0} r={54} c="#3fa8f0" /><ellipse cx={-16} cy={-4} rx={8} ry={13 * (1 - 0.9 * pulse(mod(t * 3), 0.4, 0.03))} fill="#fff" /><ellipse cx={18} cy={-4} rx={8} ry={13 * (1 - 0.9 * pulse(mod(t * 3), 0.4, 0.03))} fill="#fff" /></g></g>;
return <>
  <Bg c={['#dff0fa', '#c3dff0', '#a5cbe2']} /><Sd x={960} y={590} rx={820} ry={400} c="#1f4a6a" o={0.35} /><path d={ip([[-470, -470], [470, -470], [470, 470], [-470, 470]])} fill="#a8dba0" /><path d={ip([[470, 470], [-470, 470], [-470, 470, -30], [470, 470, -30]])} fill="#7fb87c" /><path d={ip([[470, 470], [470, -470], [470, -470, -30], [470, 470, -30]])} fill="#6aa36c" />
  <Bx x={-E - 24} y={-E - 24} z={0} w={E * 2 + 48} d={E * 2 + 48} h={22} c="#c98a4f" /><path d={ip([[-E, -E, 23], [E, -E, 23], [E, E, 23], [-E, E, 23]])} fill="#f6d898" />{R(5, 130, (r) => iso((r() - 0.5) * 630, (r() - 0.5) * 630, 23)).map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={2 + (i % 3)} fill={i % 2 ? '#e0b76a' : '#fff0c8'} />)}
  {N(7).map((i) => post(-E - 12 + i * 110, -E - 12, `a${i}`))}{rail(-E - 12, -E - 6, E * 2 + 24, 8, 'r1')}{N(6).map((i) => post(-E - 12, -E + 98 + i * 110, `b${i}`))}{rail(-E - 6, -E - 12, 8, E * 2 + 24, 'r2')}
  <g transform="translate(0 -23)">{ord.slice(0, 1).map(castle)}{X + Y < -60 && orb}{ord.slice(1, 3).map(castle)}{X + Y >= -60 && X + Y < 120 && orb}{ord.slice(3).map(castle)}{X + Y >= 120 && orb}{sq > 0.05 && N(10).map((i) => { const a = i / 10 * TAU, s = iso(X, Y, 0); return <circle key={i} cx={s[0] + Math.cos(a) * (60 + 60 * (1 - sq))} cy={s[1] + Math.sin(a) * (32 + 30 * (1 - sq)) - 24 * sq} r={8} fill="#f2cb84" opacity={sq} />; })}</g>
  {N(7).map((i) => post(-E - 12 + i * 110, E + 12, `c${i}`))}{rail(-E - 12, E + 6, E * 2 + 24, 8, 'r3')}{N(6).map((i) => post(E + 12, -E - 12 + i * 110, `d${i}`))}{rail(E + 6, -E - 12, 8, E * 2 + 24, 'r4')}
</>;
};

export const Z0760SandboxOrb: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
