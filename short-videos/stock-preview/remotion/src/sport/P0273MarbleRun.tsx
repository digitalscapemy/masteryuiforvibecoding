import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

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

export const P0273MarbleRun = () => {
  const t = useT(), RM = [[560, 250, 1180, 340], [1240, 420, 620, 510], [560, 590, 1180, 680], [1240, 760, 500, 870]], R0 = 26, segs: A = []; RM.forEach((r, i) => { segs.push({p: (q: number) => [lerp(r[0], r[2], q * q * 0.5 + q * 0.5), lerp(r[1], r[3], q * q * 0.5 + q * 0.5) - R0 - 7], w: 0.17}); if (i < 3) { const n = RM[i + 1]; segs.push({p: (q: number) => [lerp(r[2], n[0], q) + 30 * Math.sin(Math.PI * q) * (i % 2 ? -1 : 1), lerp(r[3], n[1], q * q) - R0 - 7], w: 0.045}); } });
  const WX = 380, WY = 560, WR = 318, nB = 8; segs.push({p: (q: number) => [lerp(500, WX, q), lerp(870 - 33, WY + WR - 30, q)], w: 0.06}); segs.push({p: (q: number) => { const a = Math.PI / 2 + q * 2.7659; return [WX + Math.cos(a) * (WR - 30), WY + Math.sin(a) * (WR - 30)]; }, w: 0.225}); { const a = Math.PI / 2 + 2.7659, x = WX + Math.cos(a) * (WR - 30), y = WY + Math.sin(a) * (WR - 30); segs.push({p: (q: number) => [lerp(x, 560, q), lerp(y, 250 - 33, q) - 30 * Math.sin(Math.PI * q)], w: 0.05}); }
  const tot = segs.reduce((a: number, s: A) => a + s.w, 0), at = (v: number) => { let q = fr(v) * tot; for (const s of segs) { if (q < s.w) return s.p(q / s.w); q -= s.w; } return segs[0].p(0); }, n = 9, C = ['#e8473f', '#f6c733', '#2f7fd0', '#3fae6a', '#f08a3c'];
  return <S bg="#f6ecd9"><defs><LG id="bg" s={['#fbf4e6', '#ecdcbf']} /><LG id="wd" s={['#e9c08a', '#cf9a5c']} /><LG id="wd2" s={['#d9a768', '#a8743c']} /></defs><R f="url(#bg)" /><rect y={940} width={W} height={140} fill="#d7b98a" /><path d="M0 940H1920V952H0Z" fill="#b99463" />
    {arr(7, (i: number) => <path key={i} d={`M${1420 + (i % 3) * 120} ${150 + i * 90}h${60 + (i % 2) * 50}`} stroke="#e6d3b0" strokeWidth={10} strokeLinecap="round" />)}
    {[[640, 200, 940], [1100, 260, 940]].map(([x, a, b], i) => <g key={i}><rect x={x - 22} y={a} width={44} height={b - a} rx={8} fill="url(#wd2)" /><rect x={x - 22} y={a} width={11} height={b - a} rx={5} fill="#f2d3a4" opacity={0.6} /><rect x={x - 70} y={b - 22} width={140} height={28} rx={9} fill="#8a5a2c" /></g>)}
    <rect x={WX - 24} y={WY} width={48} height={390} fill="url(#wd2)" /><rect x={WX - 110} y={918} width={220} height={28} rx={9} fill="#8a5a2c" />
    {(() => { const sp = 0.2386 + 18 * (TAU / nB) * t; return <g transform={`translate(${WX} ${WY}) rotate(${(sp * 180) / Math.PI})`}><circle r={WR} fill="none" stroke="#c98f4f" strokeWidth={26} /><circle r={WR} fill="none" stroke="#eac48e" strokeWidth={8} /><circle r={WR - 62} fill="none" stroke="#c98f4f" strokeWidth={15} />{arr(nB, (i: number) => <g key={i} transform={`rotate(${(i * 360) / nB})`}><rect x={-9} y={-WR} width={18} height={WR} fill="#d9a768" /><path d={`M-44 ${-WR + 6}L-30 ${-WR + 62}H30L44 ${-WR + 6}`} stroke={C[i % 5]} strokeWidth={10} fill="none" strokeLinejoin="round" /></g>)}<circle r={46} fill="#e8473f" /><circle r={20} fill="#f6ecd9" /></g>; })()}
    {RM.map((r, i) => { const a = (Math.atan2(r[3] - r[1], r[2] - r[0]) * 180) / Math.PI, L = Math.hypot(r[2] - r[0], r[3] - r[1]); return <g key={i} transform={`translate(${r[0]} ${r[1]}) rotate(${a})${i % 2 ? ' scale(1 -1)' : ''}`}><rect x={-26} y={4} width={L + 40} height={26} rx={9} fill="#5b3a1c" opacity={0.22} transform="translate(8 12)" /><rect x={-26} y={-5} width={L + 40} height={28} rx={9} fill="url(#wd)" /><path d={`M0 4H${L}`} stroke="#b57f45" strokeWidth={3} strokeDasharray="60 22 130 30" /><rect x={-38} y={-34} width={16} height={58} rx={7} fill={C[i]} /></g>; })}{[[1264, 340, 500], [536, 500, 660], [1264, 670, 840]].map(([x, a, b], i) => <path key={i} d={`M${x} ${a - 66}Q${x + (i % 2 ? -54 : 54)} ${(a + b) / 2 - 40} ${x} ${b - 74}`} stroke={C[(i + 3) % 5]} strokeWidth={15} fill="none" strokeLinecap="round" />)}
    {arr(n, (i: number) => { const p = at(t + i / n * 1), q = at(t + i / n + 0.002); return <Ball key={i} x={p[0]} y={p[1]} r={R0} c={C[i % 5]} a={-(t + i / n) * 90} b={0.3} n={30} />; })}</S>;
};
