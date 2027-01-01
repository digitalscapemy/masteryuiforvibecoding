import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Naik a→b, kekal, turun c→d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => win(t, a, b) * (1 - win(t, c, d));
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
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0323BounceLab = () => {
  const t = useT(), n = 2, u = fr(t * n + 0.42), X = 1160, GY = 880, TP = 190, H0 = GY - TP - 52, hs = [1, 0.62, 0.38, 0.22], T = hs.map((h, i) => (i ? 2 : 1) * Math.sqrt(h)), tot = T.reduce((a, b) => a + b, 0), run = 0.74; let v = ((u - 0.06) / run) * tot, k = 0; const Hh = (() => { if (u < 0.06) return H0; if (u > 0.06 + run) return 0; for (k = 0; k < 4; k++) { if (v < T[k]) break; v -= T[k]; } if (k > 3) return 0; return k === 0 ? H0 * (1 - (v / T[0]) ** 2) : 4 * hs[k] * H0 * (v / T[k]) * (1 - v / T[k]); })(), lift = ease((u - 0.84) / 0.14), yb = GY - 52 - (u > 0.82 ? lift * H0 : Hh), rel = hold(u, 0.03, 0.06, 0.8, 0.86), pk = (i: number) => 0.06 + (run / tot) * (T.slice(0, i).reduce((a, b) => a + b, 0) + T[i] / 2), C = ['#12b5c9', '#ff7a3c', '#8a6fe0'];
  return <S bg="#eef5f7"><defs><LG id="bg" s={['#ffffff', '#dbe9ee']} /></defs><R f="url(#bg)" /><path d={arr(25, (i: number) => `M${i * 80} 0V1080`).join('') + arr(14, (i: number) => `M0 ${i * 80}H1920`).join('')} stroke="#cfe0e7" strokeWidth={2} /><path d={`M600 ${GY}H1760V${GY + 50}H600Z`} fill="#22384a" /><path d={`M600 ${GY}H1760V${GY + 12}H600Z`} fill="#12b5c9" />
    <rect x={X - 250} y={TP - 70} width={26} height={GY - TP + 70} fill="#8fa6b4" /><rect x={X + 224} y={TP - 70} width={26} height={GY - TP + 70} fill="#8fa6b4" /><rect x={X - 290} y={TP - 110} width={580} height={56} rx={14} fill="#22384a" /><rect x={X - 290} y={TP - 110} width={580} height={12} rx={6} fill="#4b6a80" /><circle cx={X + 230} cy={TP - 82} r={10} fill={u < 0.06 || u > 0.97 ? '#5fe08a' : '#ff5a4a'} />
    {[-1, 1].map((g) => <path key={g} d={`M${X + g * 60} ${TP - 54}V${TP - 30}L${X + g * (64 + 30 * rel)} ${TP + 4}L${X + g * (40 + 34 * rel)} ${TP + 22 + 12 * (1 - rel)}`} stroke="#4b6a80" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    {arr(23, (i: number) => { const y = GY - (i / 22) * (H0 + 52); return <path key={i} d={`M${X + 224} ${y}h${i % 5 ? -22 : -44}`} stroke="#22384a" strokeWidth={i % 5 ? 3 : 6} />; })}
    {[1, 2, 3].map((i) => { const on = hold(u, pk(i) - 0.02, pk(i) + 0.02, 0.84, 0.94), y = GY - 52 - hs[i] * H0; return <g key={i} opacity={0.16 + 0.84 * on}><path d={`M${X - 224} ${y}H${X + 200}`} stroke={C[i - 1]} strokeWidth={5} strokeDasharray="16 12" /><path d={`M${X + 250} ${y}l34 -18v36Z`} fill={C[i - 1]} /><rect x={X + 292} y={y - 15} width={170 * on} height={30} rx={15} fill={C[i - 1]} /><circle cx={X} cy={y} r={52} fill="none" stroke={C[i - 1]} strokeWidth={4} strokeDasharray="9 9" /></g>; })}
    <ellipse cx={X} cy={GY + 2} rx={60 - 34 * ((GY - 52 - yb) / H0)} ry={8} fill="#0f2230" opacity={0.5} />{arr(5, (i: number) => <circle key={i} cx={X} cy={yb + (k === 0 && u < 0.8 ? -1 : 1) * (i + 1) * 16 * cl(Math.abs(yb - GY + 52) / 200)} r={50 - i * 6} fill="#f2e43a" opacity={u > 0.07 && u < 0.78 ? 0.12 : 0} />)}<Ball x={X} y={yb} r={54} c="#f2e43a" a={0.8} b={0.4} />{[1, 2, 3].map((i) => { const th = 0.06 + (run / tot) * T.slice(0, i).reduce((a, b) => a + b, 0), q = (u - th) / 0.09; return q > 0 && q < 1 ? <ellipse key={i} cx={X} cy={GY} rx={60 + 150 * q} ry={10 + 16 * q} fill="none" stroke="#12b5c9" strokeWidth={5} opacity={1 - q} /> : null; })}
    <g transform="translate(200 640)"><path d="M0 0V-320M0 0H440" stroke="#22384a" strokeWidth={6} strokeLinecap="round" fill="none" /><path d={(() => { const P: A = []; for (let i = 0; i < 4; i++) for (let j = 0; j <= 12; j++) { const q = j / 12, tt = T.slice(0, i).reduce((a, b) => a + b, 0) + q * T[i]; P.push([(tt / tot) * 420, -300 * (i === 0 ? 1 - q * q : 4 * hs[i] * q * (1 - q))]); } return pl(P); })()} stroke="#12b5c9" strokeWidth={7} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray={`${cl((u - 0.06) / run)} 2`} opacity={u > 0.84 ? 1 - lift : 1} /><path d="M0 -300H420M0 -186H420M0 -114H420" stroke="#b9ced8" strokeWidth={2.5} strokeDasharray="6 10" /></g></S>;
};
