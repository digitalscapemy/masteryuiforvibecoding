import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** 3D mainan: gulungan berpusar bergolek ke kanan dan balik; panjang terbuka sepadan dengan jejari. */
const r = mulberry32(97), GB = R(150, (i) => ({u: i / 150, d: r(), h: 0.7 + r() * 0.6, c: Math.floor(r() * 3), p: r()})), ST = R(40, () => [r() * W, 760 + r() * 310, 9 + r() * 20, r()]);
export const G0697SodRoll: React.FC = () => {
  const t = useT();
  const k = 0.5 - 0.5 * Math.cos(TAU * t), X0 = 190, X = mix(430, 1480, k), L = 2600, open = X - X0, left = L - open * 1.35, RR = Math.sqrt(left * 24 / Math.PI + 44 * 44), GY = 740, DX = 250, DY = -130, th = 26; // DX,DY kedalaman condong
  const turns = (RR - 40) / 24, rot = (-open / ((RR + 150) / 1.6)) ;
  const spi = (o: number) => { const n = 120; return R(n + 1, (i) => { const q = i / n, rr = mix(38, RR - o, q), a = -Math.PI / 2 * -1 + (1 - q) * turns * TAU; return `${i ? 'L' : 'M'}${(X + Math.cos(a) * rr).toFixed(1)} ${(GY - RR + th * 0.5 + Math.sin(a) * rr).toFixed(1)}`; }).join(''); };
  const C = ['#6fd05a', '#3fa84a', '#a3ec78'];
  const Tuft = (x: number, y: number, s: number, c: string, sw: number, key: string | number) => <path key={key} d={`M${x - 8 * s} ${y}Q${x - 7 * s} ${y - 20 * s} ${x - 17 * s + sw} ${y - 32 * s}Q${x - 2 * s} ${y - 22 * s} ${x - 1} ${y - 8 * s}Q${x} ${y - 30 * s} ${x + 3 * s + sw} ${y - 44 * s}Q${x + 7 * s} ${y - 24 * s} ${x + 6 * s} ${y - 8 * s}Q${x + 10 * s} ${y - 20 * s} ${x + 20 * s + sw} ${y - 28 * s}Q${x + 12 * s} ${y - 10 * s} ${x + 9 * s} ${y}Z`} fill={c} />;
  return (
    <Sv bg="#bfe8f5">
      <defs><G id="b" c={['#a9dff2', '#e9f8ee']} /><G id="so" c={['#a8714a', '#7a4c2e']} /><G id="cy" c={['#a8f07c', '#5cc451 1 .3', '#379a47 1 .7', '#1f6f38']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={260} cy={200} r={90} fill="#fff6c8" />{[[620, 190, 1], [1350, 140, 1.15], [1750, 260, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} fill="#fff">{[[-70, 10, 40], [-20, -16, 56], [44, -6, 46], [90, 16, 32]].map(([a, b, q], n) => <circle key={n} cx={a} cy={b} r={q} />)}</g>)}
      <path d={wl(-10, W + 10, 40, (x) => 560 - 40 * Math.sin(x / 260)) + 'V1090H-10Z'} fill="#8fd59a" />
      <path d="M-10 600H1930V1090H-10Z" fill="url(#so)" /><path d="M-10 600H1930V620H-10Z" fill="#c48d60" />{ST.map((s, i) => <ellipse key={i} cx={s[0]} cy={s[1]} rx={s[2]} ry={s[2] * 0.5} fill={s[3] > 0.5 ? '#c48d60' : '#5f3820'} opacity={0.6} />)}{R(20, (i) => <path key={i} d={`M${i * 104 - 20} 640q24 -9 50 0`} stroke="#5f3820" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />)}
      {/* hamparan terbuka */}
      <path d={`M${X0} ${GY + 16}H${X + 20}L${X + DX} ${GY + DY + 16}H${X0 + DX}Z`} fill="#3a2010" opacity={0.3} transform="translate(0 20)" /><path d={`M${X0} ${GY}H${X}V${GY + th}H${X0}Z`} fill="#5a361e" /><path d={`M${X0} ${GY - 2}H${X}V${GY + 8}H${X0}Z`} fill="#3fa84a" /><path d={`M${X0} ${GY}H${X}L${X + DX} ${GY + DY}H${X0 + DX}Z`} fill="#5cc451" />
      {[...GB].sort((a, b) => b.d - a.d).map((g, i) => { const x = X0 + g.u * 1400, y = GY + DY * g.d, xx = x + DX * g.d; return x < X - 6 ? Tuft(xx, y + 3, g.h * (1 - 0.3 * g.d), C[g.c], 4 * wave(t, 2, -x / 900 + g.p * 0.1), i) : null; })}
      {/* silinder */}
      <ellipse cx={X + 70} cy={GY + th + 6} rx={RR * 1.25} ry={22} fill="#3a2010" opacity={0.35} />
      <path d={`M${X - RR * 0.45} ${GY - RR * 1.9 + th * 0.5}L${X + DX - RR * 0.45} ${GY + DY - RR * 1.9 + th * 0.5}A${RR} ${RR} 0 0 1 ${X + DX + RR * 0.46} ${GY + DY - RR * 0.1 + th * 0.5}L${X + RR * 0.46} ${GY - RR * 0.1 + th * 0.5}Z`} fill="url(#cy)" />
      {R(34, (i) => { const a = ((fr(i / 34 + rot * 0.16) * 2 - 1) * 0.5 - 0.13) * Math.PI, d = ((i * 7) % 10) / 10; const x = X + Math.cos(a) * RR + DX * d, y = GY - RR + th * 0.5 + Math.sin(a) * RR + DY * d; return <g key={i} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`}>{Tuft(x, y + 5, 0.62, C[i % 3], 0, 't')}</g>; })}
      <circle cx={X} cy={GY - RR + th * 0.5} r={RR} fill="#4a2c18" /><path d={spi(9)} stroke="#7a4c2e" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={spi(1)} stroke="#5cc451" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={X} cy={GY - RR + th * 0.5} r={RR} fill="none" stroke="#3fa84a" strokeWidth={9} /><circle cx={X} cy={GY - RR + th * 0.5} r={30} fill="#2f1a0e" />
      {R(26, (i) => { const a = (i / 26) * TAU + rot, x = X + Math.cos(a) * RR, y = GY - RR + th * 0.5 + Math.sin(a) * RR; return y > GY - 6 ? null : <g key={i} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`}>{Tuft(x, y + 4, 0.56, C[i % 3], 0, 'e')}</g>; })}
      {R(9, (i) => { const u = fr(t * 6 + i / 9), v = Math.abs(Math.sin(TAU * t)); return <circle key={i} cx={X + RR * 0.5 + (i % 3) * 20 + 40 * u} cy={GY + th - 50 * hp(u)} r={6 * hp(u) * v} fill="#a8714a" />; })}
      {[[1740, 860, 1], [1640, 940, 0.8], [140, 900, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${4 * wave(t, 1, i * 0.3)})`}><path d="M0 0V-76" stroke="#3fa84a" strokeWidth={9} />{R(6, (q) => <circle key={q} cx={Math.cos(q * 1.047) * 21} cy={-90 + Math.sin(q * 1.047) * 21} r={15} fill="#fff" />)}<circle cy={-90} r={14} fill="#ffc93f" /></g>)}
    </Sv>
  );
};
