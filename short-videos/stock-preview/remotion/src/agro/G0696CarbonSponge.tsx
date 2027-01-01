import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** 3D lembut: blok span tanah mengembang; gelembung karbon ditarik masuk ke liang dan gelap di dalam. */
const r = mulberry32(96), HL = R(44, () => ({u: r(), v: r(), s: 12 + r() * 34, f: r() > 0.42 ? 0 : 1})), CB = R(46, (i) => ({p: r(), h: Math.floor(r() * 44), k: 1 + Math.floor(r() * 2), a: r() * TAU, s: 15 + r() * 21, i}));
export const G0696CarbonSponge: React.FC = () => {
  const t = useT();
  const br = 0.5 - 0.5 * Math.cos(TAU * t * 2), E = 1 + 0.045 * br, CX = 720, CY = 570;
  const P = (x: number, y: number, z: number) => { const q = 1 + 0.05 * br * (1 - Math.abs(z - 0.5)); return [CX + (x * q - y * q) * 330 * E, CY + (x * q + y * q) * 150 * E - (z - 0.5) * 330 * E]; };
  const edge = (a: number[][]) => { let d = ''; a.forEach((v, i) => { const n = a[(i + 1) % a.length], p = P(v[0], v[1], v[2]), q = P(n[0], n[1], n[2]), e = 0.1, s = [mix(p[0], q[0], e), mix(p[1], q[1], e)], f = [mix(p[0], q[0], 1 - e), mix(p[1], q[1], 1 - e)]; const nn = a[(i + 2) % a.length], m = P(nn[0], nn[1], nn[2]); d += `${i ? 'L' : 'M'}${s}L${f}Q${q} ${mix(q[0], m[0], e)} ${mix(q[1], m[1], e)}`; }); return d + 'Z'; };
  const hole = (h: typeof HL[0]) => h.f ? P(1, 1 - (h.u * 1.8 - 0.9) - 1, 0.1 + h.v * 0.72) : P(h.u * 1.8 - 0.9, 1, 0.1 + h.v * 0.72);
  const TP = (i: number, n: number) => { const a = i * 2.399, q = Math.sqrt((i + 0.5) / n) * 1.0; return [Math.cos(a) * q * 1.1, Math.sin(a) * q * 1.1]; };
  return (
    <Sv bg="#cdeee0">
      <defs><G id="b" r c={['#f2fdf7', '#cfefe2', '#93cdb8']} u="0.4 0.4 0.95" /><G id="l" c={['#a8714a', '#7f4f30', '#5c3620']} /><G id="rr" c={['#8a5836', '#643c24', '#482918']} /><G id="tp" r c={['#8fdc7f', '#4fb45c', '#2f8f4c']} /><G id="ho" r c={['#2a150c', '#43261a 1 .7', '#6b4128']} u="0.5 0.6 0.6" /><G id="sh" r c={['#3f7f6b .5', '#3f7f6b 0']} /><G id="cb" r c={['#ffffff', '#8b98a6 1 .4', '#3f4c5a']} u="0.35 0.3 0.75" /></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={CX} cy={CY + 340} rx={720} ry={110} fill="url(#sh)" />
      <path d={edge([[-1, 1, 1], [1, 1, 1], [1, 1, 0], [-1, 1, 0]])} fill="url(#l)" stroke="url(#l)" strokeWidth={26} strokeLinejoin="round" /><path d={edge([[1, -1, 1], [1, 1, 1], [1, 1, 0], [1, -1, 0]])} fill="url(#rr)" stroke="url(#rr)" strokeWidth={26} strokeLinejoin="round" />
      {HL.map((h, i) => { const p = hole(h), s = h.s * (1 + 0.2 * br); return <g key={i} transform={`translate(${p[0]} ${p[1]}) skewY(${h.f ? -24 : 24})`}><ellipse rx={s} ry={s * 0.94} fill="url(#ho)" /><path d={`M${-s * 0.86} ${s * 0.3}A${s * 0.92} ${s * 0.86} 0 0 0 ${s * 0.86} ${s * 0.3}`} stroke={h.f ? '#a8714a' : '#d09a6c'} strokeWidth={s * 0.14} fill="none" strokeLinecap="round" opacity={0.8} /></g>; })}
      {/* permukaan rumput */}
      <path d={edge([[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]])} fill="url(#tp)" stroke="#4fb45c" strokeWidth={40} strokeLinejoin="round" />
      {R(90, (i) => { const [x, y] = TP(i, 90); if (Math.abs(x) > 1 || Math.abs(y) > 1) return null; const p = P(x, y, 1), g = (0.72 + 0.34 * br) * (0.8 + ((i * 7) % 5) * 0.1), s = 7 * wave(t, 2, -p[0] / 900); return {y: p[1], el: <path key={i} d={`M${p[0] - 9} ${p[1]}Q${p[0] - 6 + s * 0.3} ${p[1] - 44 * g} ${p[0] - 20 + s} ${p[1] - 74 * g}Q${p[0] + 2 + s * 0.3} ${p[1] - 50 * g} ${p[0]} ${p[1] - 12}Q${p[0] + 3} ${p[1] - 60 * g} ${p[0] + 5 + s} ${p[1] - 96 * g}Q${p[0] + 10} ${p[1] - 50 * g} ${p[0] + 9} ${p[1] - 10}Q${p[0] + 16} ${p[1] - 44 * g} ${p[0] + 30 + s} ${p[1] - 66 * g}Q${p[0] + 18} ${p[1] - 20} ${p[0] + 11} ${p[1]}Z`} fill={['#6fd07a', '#3fa456', '#a5e88c'][i % 3]} />}; }).filter(Boolean).sort((a, b) => a!.y - b!.y).map((o) => o!.el)}
      {/* gelembung karbon */}
      {CB.map((c) => { const u = fr(t * c.k + c.p), h = hole(HL[c.h]), q = ss(0.15, 0.92, u), x0 = h[0] + Math.cos(c.a) * 520 * (HL[c.h].f ? 1 : 1) * (HL[c.h].f ? Math.abs(Math.cos(c.a)) / (Math.cos(c.a) || 1) : -Math.abs(Math.cos(c.a)) / (Math.cos(c.a) || 1)), y0 = h[1] - 130 + Math.sin(c.a) * 260, x = mix(x0, h[0], q) + 20 * Math.sin(u * 9 + c.i) * (1 - q), y = mix(y0, h[1], q * q) + 14 * Math.cos(u * 7 + c.i) * (1 - q), s = c.s * (1 - 0.72 * ss(0.7, 0.95, u)), o = Math.min(1, u * 6) * (1 - ss(0.93, 1, u)); return <g key={c.i} opacity={o}><circle cx={x - s * 0.95} cy={y} r={s * 0.62} fill="#e0705a" /><circle cx={x + s * 0.95} cy={y} r={s * 0.62} fill="#e0705a" /><circle cx={x} cy={y} r={s * 0.78} fill="url(#cb)" /><circle cx={x - s * 1.1} cy={y - s * 0.2} r={s * 0.16} fill="#fff" opacity={0.7} /><circle cx={x + s * 0.8} cy={y - s * 0.2} r={s * 0.16} fill="#fff" opacity={0.7} /></g>; })}
    </Sv>
  );
};
