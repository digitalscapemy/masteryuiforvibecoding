import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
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
/** Loceng Gauss: 1 di x = 0, lebar w. */
const gs = (x: number, w: number) => Math.exp(-((x / w) ** 2));

export const P0321PickupTube = () => {
  const t = useT(), n = 5, q = t * n, i = Math.floor(q), u = q % 1, dn = gs(u - 0.5, 0.13), X = 700, GY = 900, r = 62, y = -150 + 150 * dn, emp = 0, cnt = (i % n) + (u > 0.5 ? 1 : 0), pop = ease((u - 0.5) / 0.14), mv = ease(cl((u - 0.66) / 0.3)), sp = 300, clr = i % n === n - 1 && u > 0.5 ? 0 : 1; void emp; void clr;
  const rel = i % n === 0 && u < 0.3 ? 1 - ease(u / 0.3) : 0, C = ['#f4e23a', '#ff9a3c', '#f4e23a', '#f4e23a', '#ffd23f'];
  return <S bg="#d6ecf5"><defs><LG id="bg" s={['#eaf6fb', '#b9dceb']} /><LG id="gl" s={['#ffffff', '#bfe3f2', '#ffffff', '#a9d4e8', '#ffffff']} o={[0.75, 0.16, 0.06, 0.22, 0.6]} x={1} y={0} /></defs><R f="url(#bg)" />{arr(10, (k: number) => <path key={k} d={`M${k * 210 - 60} 0V760`} stroke="#ffffff" strokeWidth={70} opacity={0.28} />)}<rect y={760} width={W} height={320} fill="#2f7fbf" /><path d="M0 760H1920V776H0Z" fill="#1f5f98" /><path d="M0 980H1920V1002H0Z" fill="#fff" /><path d={arr(40, (k: number) => `M${(k * 271) % 1900} ${800 + ((k * 67) % 260)}h60`).join('')} stroke="#4a97d4" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    {arr(7, (k: number) => { const idx = k - 1, x = X + (idx - mv) * sp + (0), hid = idx === 0 && u > 0.5, x2 = x; return idx < 0 || hid ? null : <g key={k}><ellipse cx={x2 + 10} cy={GY + 4} rx={60} ry={12} fill="#123f66" opacity={0.4} /><Ball x={x2} y={GY - r + 4} r={r} c={C[((i + idx) % 5 + 5) % 5]} a={(mv - idx) * -4.84} b={0.4} /></g>; })}
    <ellipse cx={X + 10} cy={GY + 6} rx={110} ry={17} fill="#123f66" opacity={0.2 + 0.25 * dn} />
    <g transform={`translate(0 ${y})`}>{arr(n, (k: number) => { const have = (i % n) + (u > 0.5 ? 1 : 0), lvl = have - 1 - k; if (k >= have && !(rel > 0)) return null; const yy = GY - r + 4 - (lvl - (u > 0.5 ? 1 - pop : 0)) * r * 1.93 - (u > 0.5 ? 0 : 0) - 22 + (k === have - 1 && u > 0.5 ? (1 - pop) * 22 : 0); return k < have ? <Ball key={k} x={X} y={yy} r={r - 3} c={C[((k) % 5 + 5) % 5]} a={k * 1.3} b={0.4} /> : null; })}{rel > 0 && arr(n, (k: number) => <Ball key={`r${k}`} x={X} y={GY - r - 18 - (n - 1 - k) * r * 1.93} r={r - 3} c={C[k]} a={k * 1.3} b={0.4} o={rel} />)}
      <path d={`M${X - 74} ${GY}V250H${X + 74}V${GY}Z`} fill="url(#gl)" /><path d={`M${X - 74} ${GY}V250M${X + 74} ${GY}V250`} stroke="#7fb4cc" strokeWidth={7} /><path d={`M${X - 48} 300V840`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} /><path d={`M${X - 82} ${GY - 34}H${X + 82}V${GY + 2}H${X - 82}Z`} fill="#ff7a2c" /><path d={`M${X - 74} ${GY - 16}l26 -14M${X + 74} ${GY - 16}l-26 -14`} stroke="#b84c10" strokeWidth={9} strokeLinecap="round" /><path d={`M${X - 86} 262V190Q${X - 86} 166 ${X - 60} 166H${X + 60}Q${X + 86} 166 ${X + 86} 190V262Z`} fill="#ff7a2c" /><path d={`M${X - 86} 200H${X + 86}V216H${X - 86}Z`} fill="#ffb37a" /><path d={`M${X - 52} 166V96Q${X - 52} 60 ${X - 16} 60H${X + 16}Q${X + 52} 60 ${X + 52} 96V166`} stroke="#26323e" strokeWidth={22} fill="none" /></g>
    <g fill="none" stroke="#1f5f98" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.5}><path d={`M${X - 190} ${470 + 40 * dn}v110m-26 -28l26 28l26 -28`} /><path d={`M${X - 190} ${400 - 40 * (1 - dn)}v-90m-26 28l26 -28l26 28`} opacity={1 - dn} /></g></S>;
};
