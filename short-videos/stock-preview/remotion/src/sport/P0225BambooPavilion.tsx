import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
const Ball = ({x = 0, y = 0, r = 40, c = '#d9f03a', a = 0, b = 0, n = 40, hole, flat, line, o}: A) => { const id = 'bl' + c.slice(1), d = holesD(x, y, r, a, b, n); return (
  <g opacity={o}>{!flat && <RG id={id} s={[mix(c, '#ffffff', 0.75), mix(c, '#ffffff', 0.15), c, mix(c, '#1a1408', 0.45)]} c={[0.36, 0.3, 0.75]} />}
    <circle cx={x} cy={y} r={r} fill={flat ? c : `url(#${id})`} stroke={line} strokeWidth={line ? r * 0.07 : 0} />
    {!flat && <path d={d} fill={mix(c, '#ffffff', 0.55)} transform={`translate(${r * 0.014} ${r * 0.02})`} />}
    <path d={d} fill={hole ?? mix(c, '#1c1a08', 0.72)} /></g>); };
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const leaf = (L: number, w: number) => `M0 0C${L * 0.25} ${-w} ${L * 0.75} ${-w} ${L} ${-w * 0.1}C${L * 0.75} ${w * 0.7} ${L * 0.25} ${w * 0.8} 0 0Z`;
const Ban = ({x, y, s, t, ph}: A) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22 0C-16 -120 -14 -200 -6 -300H14C20 -200 24 -120 28 0Z" fill="#8aa05a" /><path d="M-8 0C-6 -120 -4 -200 0 -300" stroke="#5e7a3a" strokeWidth={6} fill="none" />{[-172, -140, -108, -72, -38, -8].map((a, i) => <g key={i} transform={`translate(4 -296) rotate(${a + wave(t, 2, ph + i * 0.15) * 4})`}><path d={leaf(300, 56)} fill={['#3f8a55', '#57a566', '#2f7549'][i % 3]} opacity={0.95} /><path d={leaf(270, 24)} fill="#a8cf7c" opacity={0.35} /><path d={'M0 0Q150 -24 292 -6' + arr(8, (k: number) => `M${40 + k * 30} -10l26 -26M${40 + k * 30} -8l26 24`).join('')} stroke="#dcefb0" strokeWidth={3} fill="none" opacity={0.7} /></g>)}</g>;
export const P0225BambooPavilion = () => {
  const t = useT(), [s, u] = rally(t, 4), bx = 960 + s * 410, by = 864 - flight(u, 2.6, 5) * 32;
  return <S bg="#dfe9dd"><defs><LG id="sk" s={['#aebfc0', '#dbe6dc', '#f3f1df']} /><LG id="rf" s={['#c79a5a', '#8a5f35']} /><LG id="fl" s={['#cf7f56', '#a8583b']} /></defs><R f="url(#sk)" />
    {[['#b9cdbb', 500, 130], ['#98b9a0', 590, 110], ['#74a284', 680, 96]].map(([c, y, q]: A, i) => <g key={i} fill={c}><rect y={y} width={W} height={480} />{arr(16, (k: number) => <ellipse key={k} cx={k * 128 + i * 47 - 20} cy={y + ((k * 37 + i * 19) % 50)} rx={q * (0.7 + ((k * 13) % 7) * 0.07)} ry={q * (0.6 + ((k * 29) % 9) * 0.06)} />)}</g>)}
    <path d={arr(120, (i: number) => { const x = (i * 167) % 2000, y = fr(i * 0.618 + t * (4 + (i % 3))) * 900 - 40; return `M${x} ${y}l-5 ${30 + (i % 4) * 9}`; }).join('')} stroke="#ffffff" strokeWidth={2.6} opacity={0.55} />
    <path d="M0 860Q960 830 1920 860V1080H0Z" fill="#7c9a62" /><path d="M250 866H1670L1760 960H160Z" fill="#b98d5a" /><path d="M160 960H1760V990H160Z" fill="#7d5a35" /><path d="M420 872H1500L1560 946H360Z" fill="url(#fl)" /><path d="M540 880H1380L1420 936H500Z" fill="#2f8377" /><path d="M830 880H1090L1104 936H816Z" fill="#e5b65f" /><path d="M540 880H1380L1420 936H500ZM830 880L816 936M1090 880L1104 936M530 906H822M1098 906H1400" stroke="#fffaf0" strokeWidth={5} fill="none" />
    <path d="M958 936V880" stroke="#3a2c1e" strokeWidth={9} /><path d="M954 790H962V912H954Z" fill="#2f2a22" /><path d="M951 782h14v14h-14Z" fill="#fff" />
    <ellipse cx={bx} cy={908} rx={20} ry={5} fill="#143a34" opacity={0.45} /><Ball x={bx} y={by + 26} r={18} c="#f3e850" a={t * 20} b={0.3} />
    {[330, 640, 1280, 1590].map((x, i) => <g key={i}><path d={`M${x - 13} 930V420H${x + 13}V930Z`} fill={i % 2 ? '#b9a24e' : '#cbb35c'} /><path d={arr(6, (k: number) => `M${x - 15} ${480 + k * 82}h30`).join('')} stroke="#7d6a2c" strokeWidth={6} /><path d={`M${x - 6} 440V920`} stroke="#f1e29a" strokeWidth={4} opacity={0.7} /><path d={`M${x} 520L${x + (i < 2 ? 90 : -90)} 424`} stroke="#b9a24e" strokeWidth={14} /></g>)}
    <path d="M200 440H1720V414H200Z" fill="#a98f40" /><path d="M960 90L1860 430Q1700 470 1560 446Q1300 480 960 452Q620 480 360 446Q220 470 60 430Z" fill="url(#rf)" /><path d={arr(44, (i: number) => { const q = i / 43, x = 80 + q * 1760; return `M${960 + (x - 960) * 0.06} ${100 + Math.abs(q - 0.5) * 20}Q${960 + (x - 960) * 0.6} ${290 - 20} ${x} ${436 + Math.sin(i * 1.7) * 14}`; }).join('')} stroke="#6b4726" strokeWidth={4} fill="none" opacity={0.5} /><path d={arr(44, (i: number) => { const q = (i + 0.5) / 43, x = 80 + q * 1740; return `M${960 + (x - 960) * 0.2} ${170}Q${960 + (x - 960) * 0.66} ${300} ${x} ${430}`; }).join('')} stroke="#e8c583" strokeWidth={4} fill="none" opacity={0.45} /><path d="M900 96Q960 50 1020 96L1000 130H920Z" fill="#6b4726" />
    {arr(74, (i: number) => { const x = 84 + i * 24, y0 = 446 - Math.abs(x - 960) * 0.012, k = fr(i * 0.377 + t * (3 + (i % 2))); return <g key={i}><path d={`M${x} ${y0}V930`} stroke="#eafaff" strokeWidth={2.5 + (i % 3)} strokeDasharray={`${40 + (i % 4) * 16} ${24 + (i % 3) * 8 + (0)}`} strokeDashoffset={-t * (64 + (i % 4) * 16 + (i % 3) * 8) * (6 + (i % 3))} opacity={0.5} /><path d={`M${x - 16 * k} ${958 - 14 * k}q${4 * k} -10 ${9 * k} 0M${x + 7 * k} ${958 - 12 * k}q${5 * k} -9 ${9 * k} 2`} stroke="#fff" strokeWidth={3} fill="none" opacity={(1 - k) * 0.9} /></g>; })}
    <Ban x={120} y={1090} s={1.35} t={t} ph={0} /><Ban x={1830} y={1100} s={1.5} t={t} ph={0.5} /><path d={speckD(30, 1600, 1, 3)} fill="#4a5a40" opacity={0.1} /></S>;
};
