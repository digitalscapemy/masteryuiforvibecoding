import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Cat air: tempayan olla ditanam, gelang lembap berdenyut keluar, akar menjalar ke arahnya. */
const r = mulberry32(9), CX = 1180, CY = 690;
const BL = R(40, () => ({x: r() * W, y: 440 + r() * 660, a: 60 + r() * 190, b: 30 + r() * 90, o: 0.05 + r() * 0.1, c: r() > 0.5 ? '#4b2a17' : '#c58d5b'}));
const PB = R(60, () => ({x: r() * W, y: 480 + r() * 580, s: 4 + r() * 13}));
const pot = 'M-62 -262C-60 -226 -66 -206 -92 -184C-190 -120 -214 -10 -176 92C-148 170 -84 222 0 222C84 222 148 170 176 92C214 -10 190 -120 92 -184C66 -206 60 -226 62 -262Z';
const RT = [[-430, 1, 0], [-360, 1, 1], [-500, 1, 2], [420, -1, 3], [350, -1, 4], [500, -1, 5]];
export const G0603OllaPot: React.FC = () => {
  const t = useT();
  const lv = 20 + 46 * (0.5 - 0.5 * Math.cos(TAU * t));
  const Leaf = (x: number, y: number, a: number, L: number, c: string, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a + 3 * wave(t, 2, k * 0.17)})`}><path d={`M0 0C${-L * 0.36} ${-L * 0.3} ${-L * 0.34} ${-L * 0.8} 0 ${-L}C${L * 0.34} ${-L * 0.8} ${L * 0.36} ${-L * 0.3} 0 0Z`} fill={c} opacity={0.82} /><path d={`M0 0C${-L * 0.3} ${-L * 0.3} ${-L * 0.3} ${-L * 0.7} 0 ${-L * 0.96}Z`} fill="#1f5a3a" opacity={0.16} /><path d={`M0 -4V${-L * 0.85}`} stroke="#e9f6cf" strokeWidth={3} opacity={0.7} /></g>;
  return (
    <Sv bg="#fbf6ea">
      <defs><G id="sk" c={['#fdf9ee', '#dcebe2']} /><G id="so" c={['#9b6a43', '#7a4b2c', '#4f2f1f']} /><G id="ol" r c={['#f0a676', '#cf7446', '#8f4226']} u="0.35 0.35 0.75" /><G id="wa" c={['#8fd8e6', '#3b93b8']} /><G id="wet" r c={['#2b5d78 .55', '#2f5565 .38', '#3a4a48 0']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      {R(9, (i) => <ellipse key={i} cx={140 + i * 230} cy={200 + (i % 3) * 90} rx={240} ry={90} fill={i % 2 ? '#bfe0dc' : '#f6e2b8'} opacity={0.24} />)}
      <path d={wl(-10, W + 10, 50, (x) => 452 + 9 * Math.sin(x / 130) + 5 * Math.sin(x / 41)) + 'V1090H-10Z'} fill="url(#so)" />
      {BL.map((b, i) => <ellipse key={i} cx={b.x} cy={b.y + 40} rx={b.a} ry={b.b} fill={b.c} opacity={b.o} />)}
      {PB.map((b, i) => <ellipse key={i} cx={b.x} cy={b.y} rx={b.s * 1.4} ry={b.s} fill={i % 3 ? '#c79f78' : '#3d2416'} opacity={0.5} />)}
      {/* gelang lembap */}
      <ellipse cx={CX} cy={CY + 10} rx={560 + 16 * wave(t, 1)} ry={370 + 12 * wave(t, 1)} fill="url(#wet)" />
      {R(5, (i) => { const u = fr(t * 2 + i / 5); return <path key={i} d={pot} transform={`translate(${CX} ${CY + 14}) scale(${1 + u * 1.35} ${1 + u * 0.72})`} fill="none" stroke="#a9e6f0" strokeWidth={9 * (1 - u) + 1} opacity={0.5 * hp(Math.min(1, u * 1.02))} clipPath="url(#ug)" />; })}
      <clipPath id="ug"><rect x={-900} y={-190} width={1800} height={900} /></clipPath>
      {/* akar */}
      {RT.map(([dx, s, k], i) => { const x0 = CX + dx, pth = (o: number, e: number) => `M${x0 + o} 468C${x0 + o + s * 10} ${560 + e} ${x0 + o + s * 90} ${560 + e * 1.3} ${CX + (dx < 0 ? -1 : 1) * (212 - e * 0.12)} ${610 + e}`; return <g key={i} fill="none" strokeLinecap="round">{[0, 60, 130, 210].map((e, j) => <g key={j}><path d={pth(j * 3, e)} stroke="#f4e3bd" strokeWidth={9 - j * 1.6} opacity={0.9} /><path d={pth(j * 3, e)} stroke="#6fd0e4" strokeWidth={4} strokeDasharray="5 55" strokeDashoffset={60 * t * (4 + (k % 2))} opacity={0.95} /></g>)}</g>; })}
      {/* tempayan keratan */}
      <g transform={`translate(${CX} ${CY})`}>
        <path d={pot} fill="#3d1c10" opacity={0.35} transform="translate(12 12)" /><path d={pot} fill="url(#ol)" stroke="#7c371e" strokeWidth={5} />
        <g transform="scale(0.86 0.88) translate(0 2)"><path d={pot} fill="#5b2916" /><clipPath id="in"><path d={pot} /></clipPath><g clipPath="url(#in)"><path d={wl(-240, 240, 40, (x) => -150 + lv + 6 * Math.sin(TAU * (x / 160 + 2 * t))) + 'V260H-240Z'} fill="url(#wa)" /><path d={wl(-240, 240, 40, (x) => -150 + lv + 6 * Math.sin(TAU * (x / 160 + 2 * t)))} fill="none" stroke="#f0feff" strokeWidth={6} />{R(9, (i) => { const u = fr(t * (1 + (i % 2)) + i * 0.37); return <circle key={i} cx={-130 + i * 33} cy={200 - u * 300 + lv * u} r={4 + (i % 3) * 3} fill="#eafcff" opacity={0.6 * hp(u)} />; })}</g></g>
        {R(26, (i) => { const a = Math.PI * (0.06 + (0.88 * i) / 25), x = Math.cos(a) * 196, y = -10 + Math.sin(a) * 218, u = fr(t * 3 + i * 0.382); return <g key={i}><circle cx={x + Math.cos(a) * 46 * u} cy={y + Math.sin(a) * 46 * u} r={6.5 * hp(u)} fill="#bdf0f8" /></g>; })}
        <rect x={-82} y={-286} width={164} height={30} rx={12} fill="#d98555" stroke="#7c371e" strokeWidth={4} /><path d="M-60 -288Q0 -326 60 -288Z" fill="#b65c35" stroke="#7c371e" strokeWidth={4} /><circle cy={-318} r={14} fill="#d98555" stroke="#7c371e" strokeWidth={4} />
        <path d="M-150 -60C-166 0 -160 60 -136 104" stroke="#ffd9b8" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.55} />
      </g>
      {/* salad kiri, tomato kanan */}
      {[[-430, 1.05], [-500, 0.72], [-350, 0.8]].map(([dx, s], i) => <g key={i} transform={`translate(${CX + dx} 462) scale(${s})`}>{[-74, -48, -24, 0, 24, 48, 74].map((a, k) => Leaf(0, 0, a, 128 - Math.abs(a) * 0.3, k % 2 ? '#7dbb5c' : '#4f9b54', k + i * 7))}{[-34, -10, 16, 36].map((a, k) => Leaf(0, 4, a, 82, '#a9d672', k + 40))}</g>)}
      {[[350, 250], [430, 330], [505, 220]].map(([dx, h], i) => { const sw = 5 * wave(t, 1, i * 0.3); return <g key={i} transform={`translate(${CX + dx} 462)`}><path d={`M0 0C4 ${-h * 0.4} -6 ${-h * 0.7} ${sw} ${-h}`} stroke="#4c8a3e" strokeWidth={10} fill="none" strokeLinecap="round" />{R(6, (k) => Leaf(sw * (k / 6) * 0.8, -40 - (k * (h - 50)) / 5, (k % 2 ? 1 : -1) * (68 - k * 5), 92 - k * 7, k % 2 ? '#5fa655' : '#3f8a4a', k + i * 9))}{[0.42, 0.62].map((f, k) => <g key={k} transform={`translate(${(k ? -24 : 26) + sw * f} ${-h * f})`}><path d="M0 -14V-26" stroke="#4c8a3e" strokeWidth={5} /><circle r={21} fill={k ? '#ef7a4a' : '#db4a35'} /><circle cx={-7} cy={-7} r={6} fill="#ffe3d0" opacity={0.8} /><path d="M-12 -16L0 -11L12 -16L4 -22H-4Z" fill="#3f7d38" /></g>)}</g>; })}
    </Sv>
  );
};
