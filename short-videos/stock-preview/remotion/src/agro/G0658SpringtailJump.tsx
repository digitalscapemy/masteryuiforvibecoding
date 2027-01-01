import React from 'react';
import {H, pulse, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Siluet strobo: kolembola melontar dengan furka, berputar di udara, mendarat; imej kekal memudar. */
const N = 8, pos = (u: number) => [330 + 1230 * u, 800 - 560 * 4 * u * (1 - u), -360 * u];
export const G0658SpringtailJump: React.FC = () => {
  const t = useT();
  const u0 = ss(0.14, 0.72, t) * 0.25 + 0.75 * Math.min(1, Math.max(0, (t - 0.14) / 0.58)), sn = pulse(t, 0.14, 0.02);
  const Bug = (x: number, y: number, a: number, f: number, c: string, o: number, k: number | string, eye = false) => <g key={k} transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} fill={c}>
    <path d="M-118 -6C-120 -44 -60 -62 0 -58C60 -56 96 -44 100 -14C96 14 40 22 -20 20C-80 20 -116 16 -118 -6Z" /><ellipse cx={120} cy={-22} rx={40} ry={34} /><path d="M138 -48Q176 -96 232 -92M130 -52Q150 -108 200 -124" stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" />
    {[-20, 24, 66].map((l, i) => <path key={i} d={`M${l} 12L${l + 16 + i * 4} 42L${l + 8 + i * 8} 66`} stroke={c} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    <g transform={`translate(-92 10) rotate(${f})`}><path d="M0 0L64 20L104 14M64 20L102 30" stroke={c} strokeWidth={11} fill="none" strokeLinecap="round" /></g>
    {R(6, (i) => <path key={i} d={`M${-84 + i * 32} -48Q${-76 + i * 32} -16 ${-84 + i * 32} 16`} stroke="#5f2f9a" strokeWidth={4} fill="none" opacity={eye ? 1 : 0} />)}{eye && <g><circle cx={134} cy={-32} r={10} fill="#ffd84a" /><circle cx={136} cy={-33} r={4.5} fill="#2a1250" /></g>}</g>;
  const p = pos(u0), air = u0 > 0 && u0 < 1, home = t > 0.8 ? ss(0.8, 1, t) : 0; // larut ke titik mula
  return (
    <Sv bg="#ffd84a">
      <defs><G id="b" r c={['#fff2a8', '#ffd84a', '#f7a92c']} u="0.5 0.75 0.85" /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(9, (i) => <circle key={i} cx={945} cy={860} r={220 + i * 120} fill="none" stroke="#f59f1e" strokeWidth={5} opacity={0.28} />)}
      <path d={pa(R(41, (i) => pos(i / 40)), '')} stroke="#7a3fc0" strokeWidth={5} strokeDasharray="3 19" strokeLinecap="round" fill="none" opacity={0.7} />
      {/* imej strobo memudar selepas dilalui */}
      {R(N, (i) => { const k = (i + 0.5) / N, tm = 0.14 + 0.58 * k, age = t - tm; if (age < 0) return null; const q = pos(k), o = Math.exp(-age * 3.4) * (1 - ss(0.9, 1, t)) * 0.62; return Bug(q[0], q[1], q[2], 120, '#8f4fd6', o, i); })}
      {/* serangga utama: larut di hujung, muncul semula di mula */}
      {t < 0.14 || t > 0.8 ? null : Bug(p[0], p[1], p[2], air ? 130 : 0, '#2a1250', 1, 'm', true)}
      {t >= 0.8 && Bug(1560, 800, 0, 0, '#2a1250', 1 - home, 'e', true)}{(t < 0.14 || t >= 0.8) && <g transform={`translate(330 ${800 + (t < 0.14 ? 14 * ss(0.05, 0.13, t) : 0)}) scale(1 ${t < 0.14 ? 1 - 0.12 * ss(0.05, 0.13, t) : 1}) translate(-330 -800)`}>{Bug(330, 800, 0, 0, '#2a1250', t < 0.14 ? 1 : home, 's', true)}</g>}
      {/* lontaran */}
      {R(13, (i) => { const u = Math.max(0, (t - 0.135) / 0.16), a = -2.7 + i * 0.15; return u > 0 && u < 1 ? <circle key={i} cx={270 + Math.cos(a) * 190 * u} cy={856 + Math.sin(a) * 170 * u + 190 * u * u} r={(6 + (i % 3) * 4) * (1 - u)} fill="#3a1a66" /> : null; })}<path d="M200 850L120 800M230 820L180 740M180 880L90 876" stroke="#7a3fc0" strokeWidth={12} strokeLinecap="round" opacity={sn} />
      {R(9, (i) => { const u = Math.max(0, (t - 0.72) / 0.14), a = -2.9 + i * 0.32; return u > 0 && u < 1 ? <circle key={i} cx={1560 + Math.cos(a) * 140 * u} cy={862 + Math.sin(a) * 70 * u + 60 * u * u} r={9 * (1 - u)} fill="#3a1a66" /> : null; })}
      {/* lantai humus */}
      <path d={wl(-10, W + 10, 120, (x) => 866 + 9 * Math.sin(x / 47) + 6 * Math.sin(x / 19)) + 'V1090H-10Z'} fill="#3a1a66" />{R(34, (i) => { const x = (i * 149) % W, y = 890 + ((i * 53) % 170); return <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 47) % 180})`}>{i % 3 ? <g><path d="M-62 0Q0 -38 62 0Q0 38 -62 0Z" fill={['#5f2f9a', '#7a3fc0', '#4a2280'][i % 3]} /><path d="M-56 0H56M-20 0L-4 -16M4 0L20 -14M-20 0L-4 16M4 0L20 14" stroke="#2a1250" strokeWidth={4} fill="none" /></g> : <path d="M-50 0L50 8" stroke="#8f4fd6" strokeWidth={10} strokeLinecap="round" />}</g>; })}
      {[[90, 1], [1790, 1.2], [1690, 0.7]].map(([x, s], i) => <g key={i} transform={`translate(${x} 880) scale(${s}) rotate(${2 * wave(t, 1, i * 0.3)})`}><path d="M-10 0Q-14 -60 -4 -110H6Q12 -60 10 0Z" fill="#5f2f9a" /><path d="M-64 -100Q-50 -170 0 -172Q52 -170 66 -100Q0 -84 -64 -100Z" fill="#3a1a66" /><circle cx={-20} cy={-130} r={9} fill="#ffd84a" /><circle cx={18} cy={-142} r={7} fill="#ffd84a" /></g>)}
    </Sv>
  );
};
