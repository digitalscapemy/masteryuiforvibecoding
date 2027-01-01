import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Sapuan berus: buritan bot di kanan bawah menjauh, buih mengalir, camar mengepak pelbagai saiz. */
const r = mulberry32(22), SK2 = R(90, () => ({x: r() * W, y: r() * 560, l: 160 + r() * 420, w: 14 + r() * 40, c: ['#a9b4ba', '#c3cbcd', '#8d9ba4', '#dadfdd', '#b8b9b4'][Math.floor(r() * 5)], a: (r() - 0.5) * 9})), SEA = R(120, (i) => ({y: 590 + (i / 120) ** 1.35 * 480, x: r() * W, l: 60 + r() * 260, c: ['#4f6b74', '#6f8a90', '#3a5560', '#8fa6a8', '#2f4751'][Math.floor(r() * 5)], p: r()}));
const GL = R(21, (i) => ({x: 180 + r() * 1540, y: 110 + r() * 560, s: 0.3 + 0.95 * (i / 21) ** 1.6, p: r(), d: r() > 0.25 ? 1 : -1, k: 8 + Math.floor(r() * 3)}));
export const G0722GullsTrawler: React.FC = () => {
  const t = useT();
  const dn = 12 * wave(t, 2), ro = 1.8 * wave(t, 2, 0.2), BX = 1260, BY2 = 600 + dn;
  const Gull = (g: typeof GL[0], i: number) => { const f = Math.sin(TAU * (t * g.k + g.p)), x = g.x + 46 * Math.sin(TAU * (t + g.p)), y = g.y + 26 * Math.sin(TAU * (2 * t + g.p * 2)) - 9 * f, u = -62 * f, e = -24 * f; return <g key={i} transform={`translate(${x} ${y}) scale(${g.s * g.d} ${g.s}) rotate(${-6 + 5 * wave(t, 1, g.p)})`} strokeLinecap="round" strokeLinejoin="round"><path d={`M6 -4C-20 ${e - 24} -60 ${u - 22} -128 ${u + 6}L-160 ${u + 30}C-110 ${u + 20} -60 ${e + 16} -14 14Z`} fill="#8f9ea6" /><path d={`M-120 ${u + 4}L-166 ${u + 34}L-112 ${u + 22}Z`} fill="#2b3338" /><path d="M-62 8C-30 -12 30 -20 66 -4C74 6 50 18 20 20C-20 22 -44 18 -62 8Z" fill="#fbfbf6" /><path d="M-60 8L-96 2L-88 20Z" fill="#fbfbf6" /><path d={`M14 -4C20 ${e - 30} 40 ${u - 34} 92 ${u - 30}L128 ${u - 16}C86 ${u} 52 ${e + 12} 30 12Z`} fill="#c9d2d6" /><path d={`M86 ${u - 30}L134 ${u - 14}L88 ${u - 12}Z`} fill="#2b3338" /><path d="M64 -6L88 2L64 8Z" fill="#f0a52c" /><circle cx={52} cy={-4} r={4.5} fill="#1f2529" /><path d="M-50 10Q0 20 50 10" stroke="#c3cbcd" strokeWidth={6} fill="none" /></g>; };
  return (
    <Sv bg="#b8c1c4">
      <rect width={W} height={620} fill="#b8c1c4" />{SK2.map((s, i) => <path key={i} d={`M${s.x - 200} ${s.y}q${s.l * 0.5} ${s.a * 2} ${s.l} ${s.a}`} stroke={s.c} strokeWidth={s.w} strokeLinecap="round" fill="none" opacity={0.5} transform={`translate(${16 * wave(t, 1, i * 0.03)} 0)`} />)}
      <ellipse cx={640} cy={430} rx={420} ry={120} fill="#eceee8" opacity={0.5} />
      <rect y={586} width={W} height={504} fill="#4f6b74" />{SEA.map((s, i) => { const k = 0.3 + (s.y - 590) / 480; return <path key={i} d={`M${s.x - s.l / 2 + 26 * k * wave(t, 1, s.p)} ${s.y + 9 * k * wave(t, 2, s.p)}q${s.l * 0.3 * k} ${-26 * k} ${s.l * 0.6 * k + 30} ${-3}t${s.l * 0.6 * k + 30} 5`} stroke={s.c} strokeWidth={7 + 26 * k} strokeLinecap="round" fill="none" opacity={0.75} />; })}
      {/* jejak buih */}
      {R(54, (i) => { const u = fr(t * 2 + i / 54), k = u ** 1.5, o = ((i * 7) % 11) / 5 - 1, x = mix(BX, 560, k) + o * (40 + 460 * k), y = mix(640, 1110, k) + 10 * wave(t, 2, i * 0.1); return <path key={i} d={`M${x - 60 * k - 12} ${y}q${40 * k + 8} ${-26 * k - 4} ${90 * k + 18} ${-2}t${60 * k + 12} ${8 * k}`} stroke={i % 3 ? '#f4f6f0' : '#c9d6d6'} strokeWidth={9 + 30 * k} strokeLinecap="round" fill="none" opacity={0.85 * Math.min(1, u * 9) * (1 - u) ** 0.3} />; })}
      {GL.slice(0, 11).map(Gull)}
      {/* bot dari buritan */}
      <g transform={`translate(${BX} ${BY2}) rotate(${ro}) scale(1.02)`}><path d="M-170 -70C-176 0 -140 62 -90 70H90C140 62 176 0 170 -70L150 -84H-150Z" fill="#9c2f2a" /><path d="M-166 -40C-160 10 -130 58 -90 66" stroke="#c9584a" strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M-172 -74H172" stroke="#e9e4d6" strokeWidth={17} strokeLinecap="round" /><path d="M-116 -12H116" stroke="#e9e4d6" strokeWidth={11} strokeLinecap="round" opacity={0.7} /><path d="M-92 -80V-230H92V-80Z" fill="#dcdccf" /><path d="M-92 -80V-230H-50V-80Z" fill="#f6f4ea" /><path d="M-108 -226H108" stroke="#2f4751" strokeWidth={19} strokeLinecap="round" />{[-58, 0, 58].map((x) => <rect key={x} x={x - 21} y={-204} width={42} height={42} rx={6} fill="#2f4751" />)}<path d="M-140 -80V-320M140 -80V-320M-150 -310H150M-140 -250L140 -310M0 -236V-400" stroke="#3a3f42" strokeWidth={13} strokeLinecap="round" /><path d="M-120 -306Q-100 -200 -70 -110M120 -306Q100 -200 70 -110" stroke="#5f6a6e" strokeWidth={6} fill="none" /><path d={`M-40 -300C-60 ${-250} -50 -170 -34 -120H34C50 -170 60 -250 40 -300Z`} fill="#3f6f62" opacity={0.85} />{R(4, (i) => <path key={i} d={`M-44 ${-280 + i * 40}Q0 ${-264 + i * 40} 44 ${-280 + i * 40}`} stroke="#a9c4b4" strokeWidth={4} fill="none" />)}<circle cy={-404} r={11} fill={Math.floor(t * 10) % 2 ? '#ffd76a' : '#e9e4d6'} /></g>
      {R(9, (i) => <path key={i} d={`M${BX - 190 + i * 44} ${668 + 7 * wave(t, 3, i * 0.2)}q24 -22 52 0`} stroke="#f4f6f0" strokeWidth={23} strokeLinecap="round" fill="none" />)}
      {GL.slice(11).map(Gull)}
    </Sv>
  );
};
