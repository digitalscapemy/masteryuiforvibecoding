import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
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

export const P0274AirLevitation = () => {
  const t = useT(), X = 640, by = 440 + 60 * wave(t, 2) + 18 * wave(t, 5, 0.2), bx = X + 10 * wave(t, 3, 0.1);
  return <S bg="#2a1a52"><defs><RG id="bg" s={['#5b3a9a', '#35226a', '#1d1140']} c={[0.34, 0.42, 0.7]} /><LG id="gl" s={['#ffffff', '#b9a4ff', '#ffffff', '#b9a4ff', '#ffffff']} o={[0.5, 0.1, 0.05, 0.12, 0.45]} x={1} y={0} /><LG id="bs" s={['#f2b53a', '#c97f1c']} /><LG id="jt" s={['#9fe8ff', '#9fe8ff']} o={[0, 0.34]} /><LG id="mt" s={['#3b4058', '#191c2c']} /></defs><R f="url(#bg)" /><ellipse cx={X} cy={985} rx={420} ry={46} fill="#0d0722" opacity={0.6} />
    <rect x={X - 190} y={70} width={380} height={700} fill="#150b34" opacity={0.45} /><path d={`M${X - 60} 770L${X - 120} ${by + 90}Q${X} ${by + 150} ${X + 120} ${by + 90}L${X + 60} 770Z`} fill="url(#jt)" />
    {arr(13, (i: number) => { const off = (i - 6) / 6, sh = (i * 0.37) % 1; return <path key={i} d={`M${X + off * 62} 765C${X + off * 90} 680 ${bx + off * 120} ${by + 170} ${bx + Math.sign(off || 1) * (120 + Math.abs(off) * 50)} ${by + 20}S${X + off * 90} ${by - 200} ${X + off * 110} 90`} stroke="#9fe8ff" strokeWidth={4.5} fill="none" strokeDasharray="34 46" strokeDashoffset={-(t * 80 * 14 + sh * 80)} opacity={0.35 + 0.4 * (1 - Math.abs(off))} strokeLinecap="round" />; })}
    <Ball x={bx} y={by} r={106} c="#ffe033" a={t * TAU * 3} b={0.5 + 0.2 * wave(t, 1)} /><rect x={X - 190} y={70} width={380} height={700} fill="url(#gl)" /><path d={`M${X - 190} 70V770M${X + 190} 70V770`} stroke="#e6dcff" strokeWidth={7} opacity={0.85} /><ellipse cx={X} cy={70} rx={190} ry={26} fill="none" stroke="#e6dcff" strokeWidth={7} opacity={0.85} /><path d={`M${X - 150} 120V700`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.35} />
    <path d={`M${X - 230} 770H${X + 230}L${X + 290} 970H${X - 290}Z`} fill="url(#bs)" /><path d={`M${X - 160} 800H${X + 160}L${X + 186} 930H${X - 186}Z`} fill="url(#mt)" /><path d={`M${X - 230} 764H${X + 230}V784H${X - 230}Z`} fill="#ffd887" />{[-1, 1].map((g) => { const w = 130 * Math.abs(Math.cos(TAU * t * 30)) + 14; return <ellipse key={g} cx={X + g * (w / 2 + 6)} cy={846} rx={w / 2} ry={13} fill="#8fa3d0" transform={`rotate(${g * 6} ${X} 846)`} />; })}<rect x={X - 16} y={826} width={32} height={74} rx={10} fill="#d9def0" /><path d={arr(7, (i: number) => `M${X - 150 + i * 50} 918l0 -34m-10 12l10 -12l10 12`).join('')} stroke="#9fe8ff" strokeWidth={4} fill="none" opacity={0.5 + 0.4 * wave(t, 5)} />
    <g stroke="#ffe08a" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${X + 300} ${by}V${by - 130}M${X + 282} ${by - 108}L${X + 300} ${by - 130}L${X + 318} ${by - 108}`} stroke="#9fe8ff" strokeWidth={9} /><path d={`M${X + 300} ${by + 14}V${by + 144}M${X + 282} ${by + 122}L${X + 300} ${by + 144}L${X + 318} ${by + 122}`} strokeWidth={9} /><path d={`M${bx + 116} ${by}H${X + 280}`} strokeDasharray="5 13" strokeWidth={3.5} /></g>{arr(12, (i: number) => <path key={i} d={`M${X - 250} ${120 + i * 54}h${i % 3 ? 20 : 38}`} stroke="#b9a4ff" strokeWidth={4} opacity={0.7} />)}<path d={`M${X - 262} ${by}l-26 -14v28Z`} fill="#ffe08a" /></S>;
};
