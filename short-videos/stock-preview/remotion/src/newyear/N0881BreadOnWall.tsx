import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** roti Ireland mengetuk dinding menghalau nasib buruk: roti melantun, serpih dan debu. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0881BreadOnWall: React.FC = () => {
  const t = useT();
const T = Math.floor(t * 120) / 120, u = md(T * 4), hit = 1 - Math.sin(u * Math.PI), x = 1180 - 330 * hit, a = -14 + 30 * hit, sq = pulse(u, 0, 0.05), sh = sq * 7 * Math.sin(T * 900), jt = Math.floor(t * 30);
const st = rep(8 * 18, (i) => { const r = Math.floor(i / 18), k = ((i * 7919) % 97) / 97; return {x: (i % 18) * 128 - (r % 2) * 62 - 200, y: r * 106 - 20, w: 116 + k * 8, h: 94, c: mix('#8c8f84', '#b3b2a2', k), k}; });
  return (
    <AbsoluteFill style={{background: '#5a6a5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="b" s="#e2a765 #b06a30:0.6 #6e3b17" cx={0.4} cy={0.28} r={0.85} /><LG id="f" s="#7a4f2e #55341c" /><RG id="l" s="#ffe2a0@0.55 #ffe2a0@0" /></defs><rect {...R(W, H)} fill="#6b7267" />
<g transform={`translate(${sh} 0)`}>{st.map((s, i) => <g key={i}><path d={`M${s.x + 14} ${s.y}L${s.x + s.w - 10} ${s.y + 4}L${s.x + s.w} ${s.y + s.h - 16}L${s.x + s.w - 18} ${s.y + s.h}L${s.x + 8} ${s.y + s.h - 4}L${s.x} ${s.y + 18}Z`} fill={s.c} /><path d={`M${s.x + 16} ${s.y + 8}L${s.x + s.w - 20} ${s.y + 11}`} stroke="#d9d8c6" strokeWidth={5} strokeLinecap="round" opacity={0.5} /><ellipse cx={s.x + 30 + s.k * 50} cy={s.y + 50} rx={15} ry={9} fill="#6b7267" opacity={0.3} /></g>)}
<g transform="translate(1540 330)"><rect x={-150} y={-190} width={300} height={380} fill="#3f6a4c" /><rect x={-126} y={-166} width={252} height={332} fill="#bcd8d4" /><path d="M-126 60C-60 20 20 70 126 30V166H-126Z" fill="#5f9a56" /><path d="M0 -166V166M-126 0H126" stroke="#3f6a4c" strokeWidth={15} /><path d="M-176 190H176V218H-176Z" fill="#e6e0cc" /><g transform="translate(60 190)"><path d="M-36 0L-28 -56H28L36 0Z" fill="#b5532f" />{[-28, 0, 28].map((r, i) => <g key={i} transform={`rotate(${r + 3 * Math.sin(jt * 0.9 + i)} 0 -50)`}>{[0, 90, 180, 270].map((q) => <path key={q} d="M0 0C-24 -10 -26 -36 0 -40C26 -36 24 -10 0 0Z" transform={`translate(0 -104) rotate(${q + 45})`} fill="#3f8f4a" />)}<path d="M0 -50V-104" stroke="#2f6b38" strokeWidth={6} /></g>)}</g></g></g>
<path d="M0 860H1920V1080H0Z" fill="url(#f)" /><path d="M0 850H1920V884H0Z" fill="#9a6a40" />{rep(5, (i) => <path key={i} d={`M0 ${920 + i * 38}q480 ${12 - i * 5} 960 0t960 0`} stroke="#3f2612" strokeWidth={4} fill="none" opacity={0.6} />)}
<circle cx={530} cy={540} r={330} fill="url(#l)" />{sq > 0.04 && rep(9, (i) => { const q = -1.5 + i * 0.38; return <path key={i} d={`M${560 + Math.cos(q + 1.57) * 250 * 0.55} ${540 + Math.sin(q) * 250}l10 ${Math.sin(q) * 70}`} stroke="#fff3d0" strokeWidth={13} strokeLinecap="round" opacity={sq} />; })}
{rep(26, (i) => { const k = md(u + (i % 2 ? 0 : 0.02)), v = k, q = (i * 2.4) % TAU, d = 90 + (i * 47) % 260; return <path key={i} d="M-9 -5L7 -8L11 5L-4 9Z" fill={['#c98243', '#8a4f22', '#e9bd80'][i % 3]} transform={`translate(${590 + Math.cos(q) * d * v + v * 110} ${540 + Math.sin(q) * d * v + 560 * v * v}) rotate(${i * 50 + v * 400}) scale(${1.5 - v * 0.5})`} opacity={v < 0.85 ? 1 : 0} />; })}
<Sh x={x} y={900} rx={250} ry={26} o={0.4} /><g transform={`translate(${x} 540) rotate(${a}) scale(${1 - sq * 0.12} ${1 + sq * 0.08})`}><path d="M-250 30C-260 -90 -130 -160 10 -156C160 -152 264 -80 256 36C250 120 130 146 0 146S-244 126 -250 30Z" fill="url(#b)" /><path d="M-170 -70C-60 -30 80 -30 190 -64M-40 -150C-20 -80 -20 20 -44 120" stroke="#f6dcae" strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M-170 -70C-60 -30 80 -30 190 -64M-40 -150C-20 -80 -20 20 -44 120" stroke="#8a4f22" strokeWidth={5} fill="none" strokeLinecap="round" transform="translate(4 11)" />{rep(44, (i) => <ellipse key={i} cx={Math.cos(i * 2.4) * 34 * Math.sqrt(i) + Math.sin(jt + i) * 1.2} cy={Math.sin(i * 2.4) * 19 * Math.sqrt(i) - 6} rx={6} ry={3.6} fill="#fff2d6" opacity={0.75} transform={`rotate(${i * 40} ${Math.cos(i * 2.4) * 34 * Math.sqrt(i)} ${Math.sin(i * 2.4) * 19 * Math.sqrt(i)})`} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
