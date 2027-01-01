import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Top-down: hos rembes berpilin keluar; manik air membesar, jatuh, tompok basah merebak. Tengah kosong tanah gelap. */
const r = mulberry32(12), CX = 960, CY = 540;
const SP = (u: number) => { const a = u * TAU * 2.35 - 0.6, q = 318 + 300 * u; return [CX + Math.cos(a) * q * 1.42, CY + Math.sin(a) * q * 0.86]; };
const PTS = R(220, (i) => SP(i / 219)), HD = pa(PTS, '') + 'L2000 820';
const ST = R(520, () => { const a = r() * TAU, q = 330 + r() * 860; return {x: CX + Math.cos(a) * q * 1.3, y: CY + Math.sin(a) * q * 0.85, a: r() * 180, l: 26 + r() * 66, c: ['#e6c67c', '#cfa558', '#f2dca2', '#b98a42', '#d9b86a'][Math.floor(r() * 5)], w: 3 + r() * 4}; }).filter((s) => s.x > -60 && s.x < W + 60 && s.y > -40 && s.y < H + 40);
const BD = R(150, (i) => { const u = (i + r() * 0.7) / 150, p = SP(u), a = r() * TAU; return {x: p[0] + Math.cos(a) * 15, y: p[1] + Math.sin(a) * 15, dx: Math.cos(a), dy: Math.sin(a), p: r(), k: 1 + Math.floor(r() * 2), s: 5 + r() * 6}; });
const PL = R(13, (i) => { const u = 0.04 + i / 13.4, p = SP(u), q = Math.hypot(p[0] - CX, p[1] - CY), m = i % 2 ? 78 : 74; return {x: p[0] + ((p[0] - CX) / q) * m, y: p[1] + ((p[1] - CY) / q) * m, a: r() * 360, s: 0.8 + r() * 0.35}; });
export const G0609SoakerHose: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#6b4a2c">
      <defs><G id="b" r c={['#4a2f1d', '#5d3d25', '#7d5a34']} u="0.5 0.5 0.7" /><G id="lt" r c={['#fff1c8 .5', '#fff1c8 0']} /><G id="dk" r c={['#1c100a 0 .6', '#1c100a .55']} u="0.5 0.5 0.75" /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {R(120, (i) => <circle key={i} cx={CX + Math.cos(i * 2.4) * Math.sqrt(i) * 40} cy={CY + Math.sin(i * 2.4) * Math.sqrt(i) * 25} r={3 + (i % 5) * 2} fill={i % 3 ? '#38210f' : '#8a6240'} opacity={0.5} />)}
      {ST.map((s, i) => <path key={i} d={`M${-s.l} 0Q0 ${-5 + (i % 3) * 4} ${s.l} 0`} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} stroke={s.c} strokeWidth={s.w} strokeLinecap="round" fill="none" />)}
      <path d={HD} fill="none" stroke="#2c1708" strokeWidth={110 + 10 * wave(t, 1)} opacity={0.3} strokeLinecap="round" />
      <path d={HD} fill="none" stroke="#1a0e06" strokeWidth={46} opacity={0.5} strokeLinecap="round" transform="translate(9 13)" />
      <path d={HD} fill="none" stroke="#17191c" strokeWidth={38} strokeLinecap="round" /><path d={HD} fill="none" stroke="#3b4046" strokeWidth={27} strokeLinecap="round" strokeDasharray="3 5" /><path d={HD} fill="none" stroke="#8b949c" strokeWidth={6} strokeLinecap="round" transform="translate(-6 -8)" opacity={0.8} /><path d={HD} fill="none" stroke="#dff4ff" strokeWidth={5} strokeDasharray="40 260" strokeDashoffset={-t * 600} strokeLinecap="round" transform="translate(-5 -7)" opacity={0.9} />
      {(() => { const p = PTS[0]; return <g transform={`translate(${p[0]} ${p[1]}) rotate(-120)`}><rect x={-8} y={-24} width={44} height={48} rx={9} fill="#d98a2b" stroke="#7a4710" strokeWidth={4} /><path d="M6 -24V24M18 -24V24" stroke="#7a4710" strokeWidth={4} /></g>; })()}
      {PL.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(${p.s})`}><circle cx={6} cy={9} r={46} fill="#1c0f06" opacity={0.35} />{R(6, (k) => <g key={k} transform={`rotate(${k * 60 + 4 * wave(t, 2, i * 0.2 + k * 0.15)})`}><path d={`M0 0C-24 -18 -26 ${-54 - (k % 2) * 14} 0 ${-76 - (k % 2) * 14}C26 ${-54 - (k % 2) * 14} 24 -18 0 0Z`} fill={k % 2 ? '#7cbd4f' : '#4f9a42'} stroke="#2c6a2c" strokeWidth={2.5} /><path d="M0 -6V-62" stroke="#cdeb96" strokeWidth={3} /></g>)}<circle r={11} fill="#b6df72" /></g>)}
      {BD.map((b, i) => { const u = fr(t * b.k + b.p), g = ss(0, 0.62, u), f = ss(0.7, 0.9, u), s = b.s * g * (1 - ss(0.86, 1, u)), x = b.x + b.dx * 34 * f, y = b.y + b.dy * 34 * f; return <g key={i}><circle cx={b.x + b.dx * 36} cy={b.y + b.dy * 36} r={26 * ss(0.85, 1, u) + 26 * (1 - ss(0, 0.25, u)) * (u < 0.25 ? 1 : 0)} fill="#20100a" opacity={0.28 * (u < 0.25 ? 1 - ss(0, 0.25, u) : 1)} /><circle cx={x} cy={y} r={s} fill="#9fdcf2" /><circle cx={x + s * 0.2} cy={y + s * 0.25} r={s * 0.66} fill="#3f9cc4" opacity={0.6} /><circle cx={x - s * 0.34} cy={y - s * 0.36} r={s * 0.32} fill="#fff" /></g>; })}
      <ellipse cx={520} cy={200} rx={900} ry={520} fill="url(#lt)" opacity={0.6} /><rect width={W} height={H} fill="url(#dk)" />
    </Sv>
  );
};
