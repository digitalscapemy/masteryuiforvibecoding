import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
const Sh = ({x, y, rx, ry = rx * 0.25, o = 0.5, c = '#000'}: A) => <><RG id={`sh${c.slice(1)}`} s={[[0.1, c, 1], [1, c, 0]]} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#sh${c.slice(1)})`} opacity={o} /></>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');

export const P0296FilmStrip = () => {
  const t = useT(), FW = 430, nF = 12, sh = t * nF * FW * 1, fj = wave(t, 13) * 1.6;
  const fm = (i: number) => { const k = ((i % nF) + nF) % nF, u = k / nF, x = -150 + fr(u * 2) * 300, y = 104 - 4 * 190 * fr(u * 2) * (1 - fr(u * 2)) * (u < 0.5 ? 1 : 0.72); return <g><rect x={-186} y={-172} width={372} height={344} rx={12} fill="#e9cf9f" /><rect x={-186} y={-172} width={372} height={250} rx={12} fill="#f3dfb6" /><path d="M-186 96H186V160Q186 172 174 172H-174Q-186 172 -186 160Z" fill="#b98d55" /><path d="M-186 96H186" stroke="#6b4522" strokeWidth={4} /><path d="M-4 96V30H4V96Z" fill="#4a2e16" /><path d="M-9 26H9V36H-9Z" fill="#fff6e0" /><ellipse cx={x} cy={134} rx={30} ry={6} fill="#4a2e16" opacity={0.4} /><circle cx={x} cy={y} r={34} fill="#a8722e" stroke="#4a2e16" strokeWidth={4} /><path d={holesD(x, y, 33, u * TAU * 2, 0.4, 26, 0.14)} fill="#3a2210" />{[1, 2, 3].map((m) => <circle key={m} cx={x - m * 17} cy={y + (fr(u * 2) < 0.5 ? 1 : -1) * m * 9} r={30 - m * 4} fill="none" stroke="#6b4522" strokeWidth={2} opacity={0.35 - m * 0.08} />)}</g>; };
  const strip = (y: number, s: number, dir: number, a: number, o: number) => { const off = fr((t * dir * 3) / 1) * 0 + dir * sh * (3 / nF) * 4, st = ((off % (FW * nF)) + FW * nF) % (FW * nF); return <g transform={`translate(960 ${y + fj}) rotate(${a}) scale(${s})`} opacity={o}><rect x={-1500} y={-262} width={3000} height={524} fill="#1d130b" />{arr(nF + 1, (i: number) => { const X = ((i * FW + st) % (FW * nF)) - FW * 4; return X > -1400 && X < 1400 ? <g key={i} transform={`translate(${X} 0)`}>{fm(dir > 0 ? nF - i : i)}</g> : null; })}<path d={arr(50, (i: number) => { const X = i * 61.43 - 1500 + (((off % 61.43) + 61.43) % 61.43); return `M${X} -242h30v38h-30ZM${X} 204h30v38h-30Z`; }).join('')} fill="#d9b77f" /></g>; };
  return <S bg="#7a5530"><defs><RG id="bg" s={['#d9b27a', '#a87a45', '#5b3a1c']} /></defs><R f="url(#bg)" /><g opacity={0.35}>{strip(170, 0.55, -1, -5, 1)}</g><Sh x={960} y={880} rx={1100} ry={60} o={0.35} c="#2a1608" />{strip(600, 1.12, 1, -5, 1)}
    {arr(5, (i: number) => { const f = Math.floor(t * 60), r = mulberry32((f % 30) * 7 + i), x = r() * W; return <path key={i} d={`M${x} 0q${r() * 12 - 6} 540 ${r() * 10 - 5} 1080`} stroke={i % 2 ? '#fff3d6' : '#2a1608'} strokeWidth={1.6} fill="none" opacity={0.28} />; })}{arr(9, (i: number) => { const f = Math.floor(t * 60), r = mulberry32((f % 30) * 13 + i + 50); return <circle key={i} cx={r() * W} cy={r() * H} r={1.5 + r() * 4} fill="#2a1608" opacity={0.45} />; })}<R f="#2a1608" o={0.05 + 0.025 * wave(t, 17)} /><Vig c="#1d0f04" o={0.65} /></S>;
};
