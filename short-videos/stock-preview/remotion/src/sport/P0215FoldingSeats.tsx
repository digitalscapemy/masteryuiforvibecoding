import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;

export const P0215FoldingSeats = () => {
  const t = useT(), rows = [[0, 440, 0.56], [1, 530, 0.7], [2, 640, 0.86], [3, 778, 1.06], [4, 950, 1.3]];
  return <S bg="#24242e"><defs><LG id="bg" s={['#171722', '#2c2c3a']} /><LG id="st" s={['#f0504a', '#b52a33']} /><LG id="sb" s={['#d83b3f', '#8c1c29']} /><RG id="sp" s={['#ffffff', '#ffffff']} o={[0.24, 0]} /></defs><R f="url(#bg)" /><ellipse cx={960} cy={60} rx={1000} ry={330} fill="url(#sp)" />
    {[300, 960, 1620].map((x, i) => <g key={i}><path d={`M${x - 130} 0L${x - 104} 62H${x + 104}L${x + 130} 0Z`} fill="#0f0f17" />{arr(4, (k: number) => <circle key={k} cx={x - 72 + k * 48} cy={58} r={19} fill="#fff7d8" opacity={0.75 + 0.25 * wave(t, 2, i / 3 + k * 0.1)} />)}</g>)}
    <rect y={372} width={W} height={24} fill="#3b3b4c" /><path d="M0 372H1920" stroke="#8a8aa4" strokeWidth={4} />{arr(13, (i: number) => <rect key={i} x={i * 160 - 4} y={330} width={7} height={46} fill="#6c6c86" />)}<path d="M0 332H1920" stroke="#8a8aa4" strokeWidth={6} />
    {rows.map(([r, y, s]: A) => { const w = 128 * s, n = Math.ceil(W / w) + 1, off = (W - n * w) / 2; return <g key={r}><rect y={y - 20 * s} width={W} height={220 * s} fill={mix('#20202b', '#3a3a4a', r / 4)} /><rect y={y + 118 * s} width={W} height={14 * s} fill="#55556c" /><rect y={y + 132 * s} width={W} height={120 * s} fill={mix('#191923', '#2b2b39', r / 4)} />
      {arr(n, (i: number) => { const x = off + i * w + w / 2, q = (x - 960) / W, k = ease(0.5 + 0.9 * Math.sin(TAU * (t * 2 - q * 0.9 + r * 0.11))), sh = mix('#f0504a', '#8c1c29', 0.5 * (1 - k)); return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-7} y={60} width={14} height={62} fill="#101018" /><path d="M-52 74V-66Q-52 -96 -24 -98H24Q52 -96 52 -66V74Z" fill="url(#st)" /><path d="M-40 60V-60Q-40 -84 -20 -86H20Q40 -84 40 -60V60Z" fill="url(#sb)" /><circle cy={-66} r={11} fill="#ffe9c2" />
        <path d={`M-50 62L${-50 - 7 * k} ${62 - 74 + 102 * k}Q${-50 - 7 * k} ${62 - 88 + 122 * k} -36 ${-26 + 122 * k}H36Q${50 + 7 * k} ${62 - 88 + 122 * k} ${50 + 7 * k} ${62 - 74 + 102 * k}L50 62Z`} fill={sh} /><path d={`M${-44 - 6 * k} ${-6 + 100 * k}H${44 + 6 * k}`} stroke="#ff9a8c" strokeWidth={5} strokeLinecap="round" opacity={0.3 + k * 0.6} /><path d="M-62 18h12v52h-12ZM50 18h12v52h-12Z" fill="#15151f" /><rect x={-66} y={10} width={20} height={13} rx={6} fill="#3e3e52" /><rect x={46} y={10} width={20} height={13} rx={6} fill="#3e3e52" /></g>; })}</g>; })}
    <Vig c="#0b0b12" o={0.5} /></S>;
};
