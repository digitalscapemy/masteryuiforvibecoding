import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const star = (n: number, r0: number, r1: number, sd: number) => { const r = mulberry32(sd); return arr(n * 2, (i: number) => { const a = (i / (n * 2)) * TAU, q = (i % 2 ? r0 : r1) * (0.86 + r() * 0.28); return [Math.cos(a) * q * 1.25, Math.sin(a) * q]; }); };
const ST = [star(17, 300, 540, 1), star(15, 250, 420, 2), star(13, 180, 310, 3)];
const DT = (() => { let d = ''; for (let j = 0; j < 40; j++) for (let i = 0; i < 70; i++) { const x = i * 30 + (j % 2) * 15 - 1020, y = j * 27 - 540, r = Math.min(13, Math.max(0, (Math.hypot(x, y) - 420) / 55)); if (r > 1) d += ell(x, y, r, r); } return d; })();
export const P0261SmashBurst = () => {
  const t = useT(), u = fr(t * 2 + 0.06), hit = Math.exp(-((Math.min(u, 1 - u) / 0.05) ** 2)), dec = u < 0.9 ? Math.exp(-u * 5) : 0, wind = Math.sin(Math.PI * cl((u - 0.25) / 0.68)), ang = -18 - 62 * wind + 10 * hit, bx = 130 + (u < 0.5 ? u * 3600 : -1400 + (u - 0.5) * 2800), by = -40 + (u < 0.5 ? u * 900 : -460 + (u - 0.5) * 920);
  return <S bg="#ffd21f"><g transform="translate(980 560)">{arr(20, (i: number) => <path key={i} d={`M0 0L${Math.cos((i / 20) * TAU) * 1500} ${Math.sin((i / 20) * TAU) * 1500}L${Math.cos(((i + 0.5) / 20) * TAU) * 1500} ${Math.sin(((i + 0.5) / 20) * TAU) * 1500}Z`} fill="#ffb300" transform={`rotate(${t * 36})`} />)}<path d={DT} fill="#ff7a00" opacity={0.75} />
      {ST.map((p: A, i: number) => { const k = 0.82 + 0.34 * dec + 0.03 * wave(t, 6, i * 0.3); return <path key={i} d={pl(p, true)} transform={`scale(${k}) rotate(${i * 7 + dec * 9})`} fill={['#e6232e', '#ffffff', '#35b8ff'][i]} stroke="#16131c" strokeWidth={13} strokeLinejoin="round" />; })}
      {arr(14, (i: number) => { const a = (i / 14) * TAU + 0.2, r = 480 + (1 - dec) * 260; return <path key={i} d={`M${Math.cos(a) * r * 1.2} ${Math.sin(a) * r}L${Math.cos(a) * (r + 120 * dec) * 1.2} ${Math.sin(a) * (r + 120 * dec)}`} stroke="#16131c" strokeWidth={14} strokeLinecap="round" opacity={dec > 0.06 ? 1 : 0} />; })}
      <g transform={`translate(${-60 - 70 * wind} ${70 + 30 * wind}) rotate(${ang})`}><g transform="translate(0 -250)"><path d={PADS[0]} transform="translate(13 13) scale(2.2)" fill="#16131c" /><Paddle s={2.2} c="#e6232e" c2="#ffffff" flat edge="#16131c" line="#16131c" grip="#2b2735" art="chev" /></g></g>
      {u < 0.5 && arr(5, (i: number) => <path key={i} d={`M${bx - 120 - i * 26} ${by - 70 + i * 32}l${-130 - i * 30} ${-34 - i * 6}`} stroke="#16131c" strokeWidth={11} strokeLinecap="round" opacity={u > 0.04 ? 1 : 0} />)}<g transform={`translate(${bx} ${by}) rotate(20) scale(${1 - 0.3 * hit} ${1 + 0.16 * hit})`}><circle cx={9} cy={9} r={104} fill="#16131c" /><Ball r={100} flat c="#d8ff2b" hole="#16131c" line="#16131c" a={t * 20} b={0.4} n={34} /></g></g></S>;
};
