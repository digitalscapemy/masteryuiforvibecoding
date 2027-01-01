import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Claymation: badan beralun peristalsis, tentakel dendritik menyapu dan menyuap bergilir, pasir bergulir. */
const r = mulberry32(1), SD = R(60, () => ({x: r() * 2200, y: 870 + r() * 210, s: 6 + r() * 20, c: Math.floor(r() * 3)}));
export const G0701SeaCucumber: React.FC = () => {
  const t = useT();
  const bw = (u: number) => 128 * Math.sin(Math.PI * (0.015 + 0.95 * u)) ** 0.5 * (1 + 0.1 * Math.sin(TAU * (u * 1.5 + 3 * t))), X = (u: number) => 500 + 790 * u + 16 * Math.sin(TAU * (u - 3 * t)), Y = (u: number) => 742 - 26 * Math.sin(Math.PI * u) + 10 * Math.sin(TAU * (u * 1.5 + 3 * t));
  const us = R(33, (i) => i / 32), body = pa([...us.map((u) => [X(u), Y(u) - bw(u)]), ...[...us].reverse().map((u) => [X(u), Y(u) + bw(u) * 0.72])]);
  const scr = fr(t) * 2200;
  return (
    <Sv bg="#2f9fa8">
      <defs><G id="b" c={['#8fe6df', '#3fb0b8 1 .5', '#1f7f8f']} /><G id="sd" c={['#f2dca8', '#d9b574']} /><G id="bd" c={['#c79be8', '#8f5cc4 1 .5', '#5f3592']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(6, (i) => <path key={i} d={`M${200 + i * 300} -20L${60 + i * 300 + 40 * wave(t, 1, i * 0.2)} 900h${120}L${290 + i * 300} -20Z`} fill="#ffffff" opacity={0.07 + 0.03 * wave(t, 1, i * 0.3)} />)}
      {[0, 1].map((n) => <g key={n} transform={`translate(${n * 2200 - scr * 1} 0)`}>{[[160, 1, '#3f8f6b'], [520, 0.7, '#e0706a'], [1050, 1.1, '#3f8f6b'], [1500, 0.8, '#f0a84c'], [1900, 1, '#e0706a']].map(([x, s, c], i) => <g key={i} transform={`translate(${x} 800) scale(${s})`}>{R(6, (k) => <path key={k} d={`M${-50 + k * 20} 10Q${-60 + k * 22 + 14 * wave(t, 2, k * 0.1)} -90 ${-70 + k * 27 + 26 * wave(t, 2, k * 0.1 + 0.1)} ${-170 - (k % 3) * 40}`} stroke={c as string} strokeWidth={23} strokeLinecap="round" fill="none" opacity={0.75} />)}</g>)}</g>)}
      <path d={wl(-10, W + 10, 60, (x) => 800 + 12 * Math.sin(TAU * ((x + scr) / 733.33))) + 'V1090H-10Z'} fill="#e6c98c" /><path d={wl(-10, W + 10, 60, (x) => 850 + 10 * Math.sin(TAU * ((x + scr) / 550) + 1)) + 'V1090H-10Z'} fill="url(#sd)" />
      {SD.map((s, i) => { const x = fr((s.x - scr) / 2200) * 2200 - 100; return <g key={i}><ellipse cx={x + 3} cy={s.y + 4} rx={s.s} ry={s.s * 0.6} fill="#a8803c" opacity={0.5} /><ellipse cx={x} cy={s.y} rx={s.s} ry={s.s * 0.6} fill={['#fff3d0', '#c99f5c', '#e8846a'][s.c]} /></g>; })}
      <ellipse cx={890} cy={862} rx={470} ry={34} fill="#8a6428" opacity={0.45} />
      {/* kaki tiub */}
      {R(22, (i) => { const u = 0.06 + i * 0.042, k = wave(t, 6, -u * 2.5); return <path key={i} d={`M${X(u)} ${Y(u) + bw(u) * 0.5}L${X(u) + 12 * k} ${858 - 12 * Math.max(0, -k)}`} stroke="#e0b8f2" strokeWidth={17} strokeLinecap="round" />; })}
      {/* tentakel */}
      {R(11, (i) => { const a = -1.25 + i * 0.25, c = fr(t * 2 + i / 11), ben = c < 0.7 ? 0 : hp((c - 0.7) / 0.3), L = 150 * (1 - 0.66 * ben), x0 = X(0.985), y0 = Y(0.985) - 10, sw = 0.2 * wave(t, 2, i * 0.17), aa = a * (1 - 0.7 * ben) + sw, x1 = x0 + Math.cos(aa) * L, y1 = y0 + Math.sin(aa) * L * 0.9 + 24; return <g key={i} stroke={i % 2 ? '#ffb45c' : '#ff9a4a'} strokeLinecap="round" fill="none"><path d={`M${x0 - 20} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 - 20} ${x1} ${y1}`} strokeWidth={21} />{[-0.9, -0.4, 0.1, 0.6, 1].map((b, k) => <path key={k} d={`M${x1} ${y1}l${Math.cos(aa + b) * (40 - ben * 22)} ${Math.sin(aa + b) * (40 - ben * 22)}`} strokeWidth={12} />)}<circle cx={x1} cy={y1} r={9} fill="#ffdca8" stroke="none" /></g>; })}
      <path d={body} fill="#3a1f63" opacity={0.3} transform="translate(8 14)" /><path d={body} fill="url(#bd)" /><path d={pa([...us.map((u) => [X(u), Y(u) + bw(u) * 0.34]), ...[...us].reverse().map((u) => [X(u), Y(u) + bw(u) * 0.72])])} fill="#e6c4f5" opacity={0.75} /><path d={pa(us.slice(3, 22).map((u) => [X(u), Y(u) - bw(u) * 0.72]), '')} stroke="#f2dcff" strokeWidth={21} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.55} />
      {R(3, (j) => R(13, (i) => { const u = 0.07 + i * 0.07 + j * 0.02, y = Y(u) - bw(u) * (0.82 - j * 0.42), s = 16 - j * 2; return <g key={`${j}${i}`}><path d={`M${X(u) - s} ${y + 8}Q${X(u)} ${y - s * 2.3} ${X(u) + s} ${y + 8}Z`} fill={j % 2 ? '#f0b95c' : '#ffd27a'} stroke="#8f5cc4" strokeWidth={3} strokeLinejoin="round" /></g>; }))}
      <g><circle cx={X(0.9)} cy={Y(0.9) - 40} r={13} fill="#2a1446" /><circle cx={X(0.9) + 4} cy={Y(0.9) - 45} r={4.5} fill="#fff" /><path d={`M${X(0.925)} ${Y(0.925) - 6}q10 12 22 5`} stroke="#2a1446" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
      {R(14, (i) => { const u = fr(t * (1 + (i % 2)) + i * 0.381), x = 120 + ((i * 251) % 1700); return <g key={i} opacity={hp(u)}><circle cx={x + 16 * Math.sin(u * 9)} cy={860 - 880 * u} r={9 + (i % 4) * 5} fill="#ffffff" opacity={0.35} stroke="#fff" strokeWidth={3} /></g>; })}
    </Sv>
  );
};
