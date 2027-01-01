import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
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
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];
const Paddle = ({x = 0, y = 0, s = 1, r = 0, sx = 1, c = '#2456d8', c2 = '#ffffff', edge = '#15181f', grip = '#22262e', v = 0, art = 'band', flat, line, children}: A) => { const id = `pd${c.slice(1)}`, k = `pc${v}`; return (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`}>{!flat && <LG id={id} s={[mix(c, '#ffffff', 0.28), c, mix(c, '#000000', 0.25)]} x={1} />}<clipPath id={k}><path d={PADS[v]} /></clipPath>
    <rect x={-15} y={104} width={30} height={118} rx={7} fill={grip} stroke={line} strokeWidth={line ? 5 : 0} /><path d={arr(7, (i: number) => `M-15 ${138 + i * 12}L15 ${128 + i * 12}`).join('')} stroke={mix(grip, '#ffffff', 0.22)} strokeWidth={2.5} /><rect x={-18} y={214} width={36} height={11} rx={5} fill={edge} /><rect x={-15} y={118} width={30} height={8} fill={c2} />
    <path d={PADS[v]} fill={flat ? c : `url(#${id})`} />
    <g clipPath={`url(#${k})`}>{art === 'band' ? <path d="M-90 30L90 -40V-10L-90 60ZM-90 74L90 4V14L-90 84Z" fill={c2} /> : art === 'ring' ? <><circle r={46} fill="none" stroke={c2} strokeWidth={14} /><circle r={16} fill={c2} /></> : art === 'split' ? <path d="M-90 -130H10L-30 130H-90Z" fill={c2} /> : art === 'chev' ? <path d="M-90 20L0 -50L90 20V50L0 -20L-90 50ZM-90 80L0 10L90 80V96L0 26L-90 96Z" fill={c2} /> : art === 'dots' ? <path d={arr(35, (i: number) => ell(-60 + (i % 5) * 30, -90 + Math.floor(i / 5) * 30, 7 - Math.floor(i / 5) * 0.8, 7 - Math.floor(i / 5) * 0.8)).join('')} fill={c2} /> : art === 'sun' ? <><circle cy={60} r={44} fill={c2} /><path d={arr(9, (i: number) => { const q = Math.PI * (1 + i / 8); return `M${Math.cos(q) * 56} ${60 + Math.sin(q) * 56}L${Math.cos(q) * 200} ${60 + Math.sin(q) * 200}`; }).join('')} stroke={c2} strokeWidth={9} /></> : null}{children}</g>
    <path d={PADS[v]} fill="none" stroke={edge} strokeWidth={7} /></g>); };

export const P0300DotRace = () => {
  const t = fr(useT() + 0.55), sc = (g: number) => { const T = g ? [0.05, 0.13, 0.24, 0.3, 0.37, 0.46, 0.53, 0.6, 0.67, 0.71, 0.76] : [0.03, 0.09, 0.17, 0.2, 0.34, 0.42, 0.5, 0.56, 0.64, 0.73, 9]; return T.map((x) => win(t, x, x + 0.02) * (1 - win(t, 0.93, 0.98))); }, A0 = sc(0), B0 = sc(1), wn = t > 0.77 && t < 0.94 ? 0.5 + 0.5 * wave(t, 20) : 0;
  const bulb = (x: number, y: number, r: number, k: number, c: string, key: A) => <g key={key}>{k > 0.02 && <circle cx={x} cy={y} r={r * 2.3} fill={`url(#g${c.slice(1)})`} opacity={k} />}<circle cx={x} cy={y} r={r} fill="#15181f" stroke="#343b48" strokeWidth={4} /><circle cx={x} cy={y} r={r * 0.78} fill={mix('#23272f', c, k)} /><circle cx={x - r * 0.24} cy={y - r * 0.28} r={r * 0.24} fill="#fff" opacity={0.15 + 0.6 * k} /></g>;
  return <S bg="#0b0d12"><defs><RG id="bg" s={['#202735', '#10141c', '#090b10']} /><RG id="gffb52e" s={['#ffb52e', '#ffb52e']} o={[0.6, 0]} /><RG id="g5df07a" s={['#5df07a', '#5df07a']} o={[0.6, 0]} /><RG id="gffffff" s={['#ffffff', '#ffffff']} o={[0.5, 0]} /><LG id="fr" s={['#3a4352', '#1b2029']} /></defs><R f="url(#bg)" />{arr(9, (i: number) => <path key={i} d={`M${i * 240} 0V1080`} stroke="#171c26" strokeWidth={60} opacity={0.5} />)}<path d="M330 0V130M1590 0V130" stroke="#2b323f" strokeWidth={16} />
    <rect x={150} y={120} width={1620} height={830} rx={34} fill="url(#fr)" /><rect x={176} y={146} width={1568} height={778} rx={22} fill="#0d1016" />{[[170, 140], [1750, 140], [170, 930], [1750, 930]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#596579" />)}
    {arr(44, (i: number) => { const L = 2 * (1540 + 750), d = (i / 44) * L, p = d < 1540 ? [190 + d, 160] : d < 2290 ? [1730, 160 + d - 1540] : d < 3830 ? [1730 - (d - 2290), 910] : [190, 910 - (d - 3830)], k = Math.max(0.12, (i + Math.floor(t * 80)) % 4 === 0 ? 1 : 0, wn); return <circle key={i} cx={p[0]} cy={p[1]} r={8} fill={mix('#3a3320', '#ffe9a8', k)} />; })}
    {[[A0, 560, '#ffb52e'], [B0, 1360, '#5df07a']].map(([L, x, c]: A, g) => <g key={g}>{L.map((k: number, i: number) => bulb(x + (i % 2 ? 62 : -62) * 0 + (g ? 1 : -1) * 0, 850 - i * 62, 24, g && wn ? Math.max(k * 0.55, k * wn) : k, c, i))}<path d={`M${x - 70} 880H${x + 70}`} stroke="#343b48" strokeWidth={5} /><rect x={x - 52} y={190 - 8} width={104} height={74} rx={10} fill="none" stroke={mix('#343b48', c, g ? wn : 0)} strokeWidth={6} /></g>)}
    {[[330, '#ffb52e', 0], [1590, '#5df07a', 1]].map(([x, c, g]: A) => { const h = (g ? B0 : A0).reduce((a: number, b: number) => a + b, 0), y = 850 - Math.max(0, h - 1) * 62; return <g key={g}><path d={`M${x} 850V230`} stroke="#232936" strokeWidth={9} strokeLinecap="round" /><path d={`M${x} 850V${y}`} stroke={c} strokeWidth={9} strokeLinecap="round" opacity={0.7} /><Ball x={x} y={y - (g ? 26 * wn * 0.6 : 0)} r={36} c={c} a={y / 40} b={0.4} /></g>; })}
    <g transform="translate(960 540) scale(1.6)"><path d="M0 -210V210" stroke="#232936" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" /><circle r={120} fill="#0d1016" stroke="#343b48" strokeWidth={6} /><g transform={`rotate(-28)`}><Paddle s={0.5} c="#ffb52e" flat edge="#0d1016" grip="#596579" art="plain" /></g><g transform={`rotate(28)`}><Paddle s={0.5} c="#5df07a" flat edge="#0d1016" grip="#596579" art="plain" /></g><Ball y={64} r={24} c="#ffffff" a={t * TAU} b={0.4} /></g></S>;
};
