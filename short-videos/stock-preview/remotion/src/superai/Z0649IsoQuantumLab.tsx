import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** makmal kuantum mini dengan kriostat emas dan rak | pam, lampu, robot bergerak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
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

ISO.x = 960; ISO.y = 628; ISO.s = 0.78;
const S0: React.FC = () => {
  const t = useT();
const rx = -250 + 420 * trap(t, 0.05, 0.35, 0.55, 0.85), fx = (x: number, y: number, z: number) => iso(x, y, z), rack = (y: number, i: number) => <g key={i}><Bx x={-380} y={y} w={90} d={120} h={270} c="#4a51a8" />{N(8).map((j) => <g key={j}><path d={ip([[-290, y + 12, 24 + j * 30], [-290, y + 108, 24 + j * 30], [-290, y + 108, 44 + j * 30], [-290, y + 12, 44 + j * 30]])} fill="#1e2158" />{N(4).map((m) => { const p = fx(-289, y + 26 + m * 22, 34 + j * 30), on = pulse(mod(t * 4 + ((j * 5 + m * 3 + i * 2) % 12) / 12), 0.5, 0.18); return <circle key={m} cx={p[0]} cy={p[1]} r={4.5} fill={cm('#4650a8', ['#6ef0c8', '#ffd05a', '#ff7f9e'][(j + m) % 3], on)} />; })}</g>)}</g>;
const disc = (z: number, r: number, h: number, i: number) => <Cy key={i} x={60} y={-60} z={z} r={r} h={h} c="#e8b04a" />;
return <>
  <Bg c={['#e6e3fb', '#c9c6f2', '#aaa6e2']} /><Sd x={960} y={800} rx={860} ry={260} c="#2a256b" o={0.4} />
  <Bx x={-400} y={-400} z={-40} w={800} d={800} h={40} c="#8f8be0" /><path d={ip([[-400, -400, 0], [400, -400, 0], [400, -400, 400], [-400, -400, 400]])} fill="#6c69c8" /><path d={ip([[-400, -400, 0], [-400, 400, 0], [-400, 400, 400], [-400, -400, 400]])} fill="#7f7cd8" />
  {N(9).map((i) => <path key={i} d={ip([[-400 + i * 100, -400], [-400 + i * 100, 400]]) + ip([[-400, -400 + i * 100], [400, -400 + i * 100]])} stroke="#7a76cf" strokeWidth={2.5} />)}
  <path d={ip([[120, -399, 130], [340, -399, 130], [340, -399, 310], [120, -399, 310]])} fill="#1e2158" />{N(7).map((i) => { const h = 20 + 120 * Math.abs(wave(t, 2, i * 0.11)); return <path key={i} d={ip([[140 + i * 28, -398, 145], [158 + i * 28, -398, 145], [158 + i * 28, -398, 145 + h], [140 + i * 28, -398, 145 + h]])} fill={i % 2 ? '#6ef0c8' : '#ffd05a'} />; })}
  {rack(-370, 0)}{rack(-230, 1)}{rack(-90, 2)}
  <path d={sm([fx(-290, -30, 200), fx(-180, -60, 330), fx(-40, -60, 380), fx(60, -60, 350)])} stroke="#2a256b" strokeWidth={12} fill="none" /><path d={sm([fx(-290, -30, 200), fx(-180, -60, 330), fx(-40, -60, 380), fx(60, -60, 350)])} stroke="#6ef0c8" strokeWidth={4} fill="none" strokeDasharray="20 40" strokeDashoffset={-t * 60 * 10} />
  {[[-70, -190], [190, -190]].map(([x, y], i) => <Bx key={i} x={x} y={y} w={22} d={22} h={340} c="#4a51a8" />)}<Gl x={fx(60, -60, 100)[0]} y={fx(60, -60, 130)[1]} r={260} c="#ffd98a" o={0.5 + 0.25 * wave(t, 2)} />
  {[[42, 20, 14], [78, 34, 12], [118, 50, 12], [170, 68, 12], [236, 88, 14]].map(([z, r, h], i, A) => <g key={i}>{i > 0 && N(4).map((j) => { const a = (j / 4) * TAU + 0.6, R0 = A[i - 1][1] * 0.7, p = fx(60 + Math.cos(a) * R0, -60 + Math.sin(a) * R0, A[i - 1][0] + 12), q = fx(60 + Math.cos(a) * R0, -60 + Math.sin(a) * R0, z); return <path key={j} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke="#b57a22" strokeWidth={6} />; })}{disc(z, r, h, i)}</g>)}
  <Gl x={fx(60, -60, 30)[0]} y={fx(60, -60, 36)[1]} r={70 + 14 * wave(t, 6)} c="#7ff7ff" /><Bx x={-70} y={-190} z={330} w={282} d={260} h={26} c="#5d64c0" />{[[-70, 48], [190, 48]].map(([x, y], i) => <Bx key={i} x={x} y={y} w={22} d={22} h={332} c="#4a51a8" />)}
  {N(2).map((i) => <g key={i}><Cy x={300} y={-250 + i * 150} r={46} h={150} c="#ff8f7a" /><Cy x={300} y={-250 + i * 150} z={150} r={22} h={20 + 12 * wave(t, 6, i / 2)} c="#fff2ec" /></g>)}
  <Bx x={-340} y={200} w={300} d={110} h={70} c="#f4f2ff" />{N(3).map((i) => <Bx key={i} x={-310 + i * 90} y={222} z={70} w={60} d={12} h={56} c="#2a2f7a" />)}{N(3).map((i) => <path key={i} d={ip([[-306 + i * 90, 234.5, 78], [-256 + i * 90, 234.5, 78], [-256 + i * 90, 234.5, 120], [-306 + i * 90, 234.5, 120]])} fill={cm('#3ccfae', '#b6ffe8', 0.5 + 0.5 * wave(t, 3, i / 3))} />)}
  {(() => { const b = Math.abs(wave(t, 8)) * 5, e = fx(rx + 61, 190, 74 + b), e2 = fx(rx + 61, 214, 74 + b), h = fx(rx + 30, 200, 120 + b); return <g><Sd x={fx(rx + 30, 200, 0)[0]} y={fx(rx + 30, 200, 0)[1]} rx={74} ry={40} c="#2a256b" /><Bx x={rx} y={170} z={10 + b} w={60} d={60} h={46} c="#ffffff" /><Bx x={rx - 2} y={168} z={58 + b} w={64} d={64} h={38} c="#ffd05a" /><path d={`M${h[0]} ${h[1] + 24}V${h[1] - 6}`} stroke="#4a51a8" strokeWidth={5} /><circle cx={h[0]} cy={h[1] - 12} r={9} fill="#ff7f9e" /><circle cx={e[0]} cy={e[1]} r={6} fill="#1e2158" /><circle cx={e2[0]} cy={e2[1]} r={6} fill="#1e2158" /></g>; })()}
</>;
};

export const Z0649IsoQuantumLab: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
