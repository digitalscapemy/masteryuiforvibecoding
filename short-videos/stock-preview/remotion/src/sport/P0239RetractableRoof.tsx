import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0239RetractableRoof = () => {
  const t = useT(), o = 0.5 - 0.5 * Math.cos(TAU * t), C = 960, [s, u] = rally(t, 4), bx = C + s * 176, by = 868 - flight(u, 2.6, 6) * 15;
  const arcY = (x: number) => 300 + ((x - C) / 760) ** 2 * 210, side = (g: number) => { const X = (q: number) => C + g * q; return <g key={g}>
      <path d={`M${X(240)} 884L${X(300)} 872L${X(700)} 640V900H${X(240)}Z`} fill="#3b3f78" />{arr(11, (i: number) => <g key={i}><path d={`M${X(290 + i * 38)} ${872 - i * 22}V${850 - i * 22}H${X(328 + i * 38)}V${872 - i * 22}Z`} fill="#6a6fb5" /><path d={`M${X(302 + i * 38)} ${850 - i * 22}v-16h${g * 15}v16Z`} fill={i % 2 ? '#f0b84a' : '#ffd88a'} /></g>)}
      <path d={`M${X(560)} 610L${X(880)} 452V500L${X(600)} 640Z`} fill="#4b508f" />{arr(8, (i: number) => <g key={i}><path d={`M${X(560 + i * 40)} ${610 - i * 20}v-20h${g * 40}v20Z`} fill="#7c81c6" /><path d={`M${X(570 + i * 40)} ${590 - i * 20}v-15h${g * 15}v15Z`} fill={i % 2 ? '#ffd88a' : '#f0b84a'} /></g>)}
      <path d={`M${X(880)} 900V${arcY(C + 760) - 90}L${X(930)} ${arcY(C + 760) - 60}V900Z`} fill="#2a2d5c" /><path d={`M${X(700)} 900V640H${X(724)}V900ZM${X(800)} 900V536H${X(820)}V900Z`} fill="#2a2d5c" /><path d={`M${X(724)} 760H${X(880)}V772H${X(724)}ZM${X(724)} 680H${X(880)}V692H${X(724)}Z`} fill="#2a2d5c" />{arr(4, (i: number) => <rect key={i} x={Math.min(X(740 + i * 34), X(762 + i * 34))} y={706 + (i % 2) * 0} width={22} height={40} fill="#ffe7a6" opacity={0.85} />)}{arr(4, (i: number) => <rect key={i} x={Math.min(X(740 + i * 34), X(762 + i * 34))} y={790} width={22} height={56} fill="#8fd0e8" opacity={0.7} />)}</g>; };
  const roof = (g: number) => { const sh = o * 400, a = 0, e = 480, n = 16, X = (q: number) => C + g * (q + sh), base = arr(n + 1, (i: number) => { const q = lerp(a, e, i / n); return [X(q), arcY(C + q + sh * 0.9) - 26]; }); return <g key={g}><path d={pl([...base, ...base.slice().reverse().map((p: A) => [p[0], p[1] - 44])], true)} fill="#c9cdf2" stroke="#2a2d5c" strokeWidth={5} /><path d={arr(n, (i: number) => `M${base[i][0]} ${base[i][1] - (i % 2 ? 44 : 0)}L${base[i + 1][0]} ${base[i + 1][1] - (i % 2 ? 0 : 44)}`).join('')} stroke="#2a2d5c" strokeWidth={4} />{[2, 8, 14].map((i) => <circle key={i} cx={base[i][0]} cy={base[i][1] + 10} r={11} fill="#f0b84a" stroke="#2a2d5c" strokeWidth={4} />)}</g>; };
  return <S bg="#8ec9e8"><defs><LG id="sk" s={['#4f9fd6', '#a9dcf0', '#eaf8fb']} /><LG id="in" s={['#232652', '#3a3e80']} /><LG id="lt" s={['#fff7d2', '#fff1b0']} o={[0.85, 0.15]} /></defs><R f="url(#sk)" /><circle cx={1120} cy={110} r={64} fill="#fff6cf" /><circle cx={1120} cy={110} r={100} fill="#fff6cf" opacity={0.35} />{[[200, 170, 1], [560, 90, 0.8], [1560, 190, 1.1]].map(([x, y, k], i) => <path key={i} d="M-120 20Q-130 -14 -84 -16Q-70 -56 -20 -46Q20 -74 56 -36Q110 -44 118 -4Q140 20 110 24H-106Z" fill="#fff" opacity={0.9} transform={`translate(${x + wave(t, 1, i / 3) * 40} ${y}) scale(${k})`} />)}
    <path d={pl([...arr(25, (i: number) => { const x = C - 880 + i * 73.3; return [x, arcY(x)]; }), [C + 880, 900], [C - 880, 900]], true)} fill="url(#in)" /><path d={`M${C - 20 - 400 * o} ${arcY(C + 400 * o)}Q${C} ${300} ${C + 20 + 400 * o} ${arcY(C + 400 * o)}L${C + 240 + o * 160} 890H${C - 240 - o * 160}Z`} fill="url(#lt)" opacity={0.16 + 0.34 * o} />
    {side(-1)}{side(1)}<path d={arr(25, (i: number) => { const x = C - 880 + i * 73.3; return `${i ? 'L' : 'M'}${x} ${arcY(x)}`; }).join('')} stroke="#2a2d5c" strokeWidth={9} fill="none" strokeDasharray="18 14" />{roof(-1)}{roof(1)}
    <rect x={C - 250} y={872} width={500} height={14} fill="#e8674c" /><rect x={C - 176} y={872} width={352} height={14} fill="#2b6fd0" /><rect x={C - 56} y={872} width={112} height={14} fill="#f0b84a" /><rect x={C - 4} y={828} width={8} height={46} fill="#fff" /><Ball x={bx} y={by} r={10} flat c="#f6ff62" hole="#8b9230" a={t * 18} />
    <path d="M0 896H1920V1080H0Z" fill="#6d5a6b" /><path d="M0 896H1920V912H0Z" fill="#53a06a" /><path d={`M${C - 640} 912H${C + 640}V990H${C - 640}Z`} fill="#2a2d5c" />{arr(13, (i: number) => <rect key={i} x={C - 620 + i * 98} y={926} width={64} height={50} fill={i % 3 ? '#454a8a' : '#ffe7a6'} />)}<path d={arr(70, (i: number) => ell((i * 181) % 1920, 1004 + ((i * 53) % 66), 7 + (i % 4) * 4, 4 + (i % 3) * 2)).join('')} fill="#5a4859" /></S>;
};
