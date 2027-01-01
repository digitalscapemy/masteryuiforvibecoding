import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** blok kediaman dengan turbin, suria, air hujan kitar | turbin, air, lampu */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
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
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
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

ISO.x = 960; ISO.y = 690; ISO.s = 0.88;
const S0: React.FC = () => {
  const t = useT();
const fl = N(5), P = (x: number, y: number, z: number) => iso(x, y, z), tree = (x: number, y: number, z: number, s: number, i: number) => { const p = P(x, y, z); return <g key={`t${i}`} transform={`translate(${p[0]} ${p[1]}) scale(${s})`}><rect x={-6} y={-30} width={12} height={32} fill="#8a5f3c" /><path d={blob(3 * wave(t, 2, i * 0.2), -70, 38, 46, 5 + i, 0.1, t)} fill="#3f9a6a" /><path d={blob(-8 + 3 * wave(t, 2, i * 0.2), -80, 23, 27, 8 + i, 0.1, t)} fill="#6cc08a" /></g>; };
return <>
  <Bg c={['#dff5ea', '#c9ecdc', '#fbe3d0']} /><Sd x={960} y={790} rx={820} ry={290} c="#2f6a54" o={0.35} />
  <Bx x={-340} y={-340} z={-36} w={680} d={680} h={36} c="#a6dfb4" l="#7ab894" r="#66a482" /><path d={ip([[-340, 210], [340, 210], [340, 300], [-340, 300]])} fill="#8f9aa6" /><path d={N(8).map((i) => ip([[-320 + i * 86, 255], [-280 + i * 86, 255]])).join('')} stroke="#fff" strokeWidth={6} />
  {tree(-290, -250, 0, 1, 0)}{tree(290, -290, 0, 1.1, 1)}{tree(-300, -60, 0, 0.9, 2)}
  {fl.map((f) => { const z = f * 92, c = f % 2 ? '#ffd9c2' : '#fff3e6'; return <g key={f}><Bx x={-170} y={-190} z={z} w={340} d={320} h={92} c={c} />{N(3).map((i) => { const on = 0.5 + 0.5 * wave(t, 1, (i * 3 + f * 2) * 0.17); return <path key={i} d={ip([[-146 + i * 106, 130.5, z + 18], [-66 + i * 106, 130.5, z + 18], [-66 + i * 106, 130.5, z + 74], [-146 + i * 106, 130.5, z + 74]])} fill={cm('#7fb9c4', '#ffe08a', on)} />; })}{N(3).map((i) => { const on = 0.5 + 0.5 * wave(t, 1, (i * 5 + f) * 0.19 + 0.4); return <path key={i} d={ip([[170.5, -168 + i * 100, z + 18], [170.5, -92 + i * 100, z + 18], [170.5, -92 + i * 100, z + 74], [170.5, -168 + i * 100, z + 74]])} fill={cm('#5f98a6', '#f2c66a', on)} />; })}<Bx x={-170} y={130} z={z} w={340} d={34} h={12} c="#8fd3b6" /><Bx x={-170} y={156} z={z + 12} w={340} d={8} h={22} c="#ffb59a" />{N(9).map((i) => { const p = P(-152 + i * 38, 158, z + 34); return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${5 * wave(t, 2, i * 0.12 + f * 0.1)})`}><path d="M0 4Q-16 -12 -8 -30Q2 -18 0 4Q14 -12 10 -34Q0 -20 0 4Z" fill={i % 2 ? '#3f9a6a' : '#6cc08a'} />{(i + f) % 4 === 0 && <circle cx={2} cy={-24} r={6} fill="#ff6f6a" />}</g>; })}</g>; })}
  <Bx x={-182} y={-202} z={460} w={364} d={344} h={14} c="#fffaf2" />{N(6).map((i) => { const x = -160 + (i % 3) * 72, y = -60 + Math.floor(i / 3) * 90; return <g key={i}><path d={ip([[x, y, 482], [x + 62, y, 482], [x + 62, y + 74, 510 - 28], [x, y + 74, 482]])} fill="#1d3f6a" opacity={0.2} /><path d={ip([[x, y, 512], [x + 62, y, 512], [x + 62, y + 74, 480], [x, y + 74, 480]])} fill="#2f5fa0" stroke="#e6f0fa" strokeWidth={4} /><path d={ip([[x + 31, y, 512], [x + 31, y + 74, 480]]) + ip([[x, y + 37, 496], [x + 62, y + 37, 496]])} stroke="#8fb8e6" strokeWidth={3} /><path d={ip([[x + 62 * mod(t * 2 + i * 0.1) * 0.8, y, 512], [x + 62 * mod(t * 2 + i * 0.1) * 0.8 + 10, y, 512], [x + 62 * mod(t * 2 + i * 0.1) * 0.8 + 10, y + 74, 480], [x + 62 * mod(t * 2 + i * 0.1) * 0.8, y + 74, 480]])} fill="#fff" opacity={0.25} /></g>; })}
  <Cy x={110} y={80} z={474} r={38} h={60} c="#7fc4e0" /><Cy x={110} y={80} z={534} r={38} h={6} c="#e6f4fa" />{(() => { const a = P(110, -130, 474), b = P(110, -130, 640); return <g><path d={`M${a[0] - 8} ${a[1]}L${b[0] - 4} ${b[1]}H${b[0] + 4}L${a[0] + 8} ${a[1]}Z`} fill="#fff" stroke="#c3d2cc" strokeWidth={3} />{N(3).map((i) => <path key={i} d="M0 0Q15 -40 4 -118Q-9 -46 0 0Z" fill="#fff" stroke="#c3d2cc" strokeWidth={3} transform={`translate(${b[0]} ${b[1]}) rotate(${i * 120 + 360 * 4 * t})`} />)}<circle cx={b[0]} cy={b[1]} r={10} fill="#ff9a7a" /></g>; })()}
  <path d={pl([P(178, 90, 520), P(178, 90, 30), P(250, 90, 30)], false)} stroke="#4f9ac4" strokeWidth={13} fill="none" strokeLinejoin="round" /><path d={pl([P(178, 90, 520), P(178, 90, 30), P(250, 90, 30)], false)} stroke="#d6f2ff" strokeWidth={5} fill="none" strokeDasharray="14 18" strokeDashoffset={-t * 32 * 14} /><Cy x={262} y={90} r={40} h={74} c="#7fc4e0" />{[[250, -40], [250, -130], [-60, 195 - 20], [60, 175]].map(([x, y], i) => i < 2 ? <g key={i}><Bx x={x - 30} y={y - 30} w={74} d={70} h={14} c="#b98a5c" />{N(4).map((j) => { const p = P(x - 14 + (j % 2) * 40, y - 12 + Math.floor(j / 2) * 34, 14); return <path key={j} d={`M${p[0]} ${p[1]}q-16 -14 -8 -32q10 10 8 32q16 -14 12 -34q-12 10 -12 34Z`} fill="#3f9a6a" transform={`rotate(${5 * wave(t, 2, j * 0.2)} ${p[0]} ${p[1]})`} />; })}</g> : null)}
  {N(2).map((i) => { const x = mix(-330, 330, mod(t * 2 + i / 2)) - 40, o = Math.min(1, (x + 370) / 60, (300 - x) / 60); return <g key={i} opacity={Math.max(0, o)}><Bx x={x} y={232 - i * 0} z={6} w={80} d={42} h={20} c={i ? '#ff9a7a' : '#5fb8d6'} /><Bx x={x + 14} y={236} z={26} w={50} d={34} h={16} c={i ? '#ffd0bd' : '#c9ecf7'} /></g>; })}{tree(-250, 325, 0, 0.8, 5)}{tree(0, 328, 0, 0.75, 6)}{tree(240, 326, 0, 0.85, 7)}
</>;
};

export const Z0700IsoSmartFarmTower: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
