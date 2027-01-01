import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Sh = ({x, y, rx, ry = rx * 0.25, o = 0.5, c = '#000'}: A) => <><RG id={`sh${c.slice(1)}`} s={[[0.1, c, 1], [1, c, 0]]} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#sh${c.slice(1)})`} opacity={o} /></>;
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

const DP: A = {1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]};
export const P0308DotScoreboard = () => {
  const t = useT(), SQ = [[1, 2, 2, 3, 4, 4, 5, 6], [1, 1, 2, 2, 3, 4, 4, 3]], nS = 8;
  const face = (v: number, half: number, c: string, id: string) => <g clipPath={`url(#${half ? 'lo' : 'hi'})`} key={id}><rect x={-190} y={-210} width={380} height={420} rx={26} fill="#1a1c22" /><rect x={-190} y={-210} width={380} height={210} rx={26} fill="#262932" opacity={half ? 0 : 1} />{DP[v].map(([x, y]: A, i: number) => <circle key={i} cx={x * 92} cy={y * 118} r={39} fill={c} />)}</g>;
  const card = (k: number, cx: number, c: string) => { const q = t * nS + (k ? 0.5 : 0), i = Math.floor(q) % nS, u = q % 1, a = SQ[k][i], b = SQ[k][(i + 1) % nS], f = a === b ? 0 : ease((u - 0.55) / 0.4) , s1 = Math.cos(f * Math.PI), bz = f > 0.98 && f < 1 ? 0 : 0; return <g transform={`translate(${cx} ${430 + bz})`}><rect x={-214} y={-234} width={428} height={468} rx={34} fill="#0c0d11" />{face(b, 0, c, 'b0')}{face(a, 1, c, 'a1')}{f < 0.5 ? <g transform={`scale(1 ${Math.max(0.001, s1)})`}>{face(a, 0, c, 'a0')}<g clipPath="url(#hi)"><rect x={-190} y={-210} width={380} height={210} rx={26} fill="#000" opacity={f * 0.9} /></g></g> : <g transform={`scale(1 ${Math.max(0.001, -s1)})`}>{face(b, 1, c, 'b1')}<g clipPath="url(#lo)"><rect x={-190} y={0} width={380} height={210} rx={26} fill="#000" opacity={(1 - f) * 0.9} /></g></g>}<path d="M-190 0H190" stroke="#08090c" strokeWidth={7} /><rect x={-206} y={-22} width={20} height={44} rx={6} fill="#b9c0cb" /><rect x={186} y={-22} width={20} height={44} rx={6} fill="#b9c0cb" /></g>; };
  return <S bg="#d9dde2"><defs><clipPath id="hi"><rect x={-200} y={-230} width={400} height={229} /></clipPath><clipPath id="lo"><rect x={-200} y={1} width={400} height={229} /></clipPath><LG id="bg" s={['#eef1f4', '#c6ccd4']} /><LG id="tb" s={['#e2473c', '#a82a25']} /></defs><R f="url(#bg)" />{arr(7, (i: number) => <rect key={i} x={i * 300 - 60} y={0} width={150} height={800} fill="#ffffff" opacity={0.3} />)}
    <rect y={800} width={W} height={280} fill="url(#tb)" /><path d="M0 800H1920V818H0Z" fill="#f2756a" /><path d={arr(24, (i: number) => `M${i * 84} 830Q${i * 84 + 30} 950 ${i * 84 + 8} 1080`).join('')} stroke="#8a1f1c" strokeWidth={9} fill="none" opacity={0.4} /><Sh x={960} y={806} rx={760} ry={26} o={0.5} />
    <path d="M410 800L470 130Q474 108 498 108H1422Q1446 108 1450 130L1510 800Z" fill="#f6f4ee" /><path d="M410 800L418 712H1502L1510 800Z" fill="#dcd8cc" /><path d="M470 130Q474 108 498 108H1422Q1446 108 1450 130L1452 150H468Z" fill="#ffffff" />{card(0, 700, '#ffffff')}{card(1, 1220, '#ffffff')}<path d="M486 690H914" stroke="#e2473c" strokeWidth={14} strokeLinecap="round" /><path d="M1006 690H1434" stroke="#2b5fd0" strokeWidth={14} strokeLinecap="round" /><circle cx={960} cy={360} r={15} fill="#1a1c22" /><circle cx={960} cy={500} r={15} fill="#1a1c22" />
    {(() => { const x = 260 + 20 * wave(t, 1); return <><ellipse cx={x + 10} cy={884} rx={78} ry={14} fill="#5b1210" opacity={0.5} /><Ball x={x} y={812} r={74} c="#f2e43a" a={x / 74} b={0.4} /></>; })()}<g transform="translate(1680 850) rotate(-12)"><rect x={-110} y={-15} width={220} height={30} rx={6} fill="#2b5fd0" /><path d="M110 -15L150 0L110 15Z" fill="#f4dcb4" /><rect x={-132} y={-15} width={26} height={30} rx={6} fill="#f2a0a0" /></g></S>;
};
