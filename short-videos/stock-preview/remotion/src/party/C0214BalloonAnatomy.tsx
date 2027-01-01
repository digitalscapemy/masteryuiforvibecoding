import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** belon udara dihurai bahagian | bakul, pembakar, kain terpisah dan bercantum | kertas pelan | depan | blueprint | biru, putih | kiri */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Laluan nyalaan: tapak di (0,0), tinggi h. */
const flame = (t: number, ph: number, h: number, k = 1) => { const a = (wave(t, 7, ph) * 0.1 + wave(t, 11, ph * 1.7) * 0.07) * h * k, q = h * (1 + 0.06 * wave(t, 13, ph)); return `M0 0C${-h * 0.34} ${-h * 0.06} ${-h * 0.3 + a * 0.3} ${-q * 0.45} ${a} ${-q}C${h * 0.34 + a * 0.3} ${-q * 0.45} ${h * 0.32} ${-h * 0.06} 0 0Z`; };


export const C0214BalloonAnatomy: React.FC = () => {
  const t = useT();
const e = hold(t, 0.1, 0.34, 0.62, 0.88), ln = {stroke: '#eaf6ff', strokeWidth: 3.5, fill: 'none'} as const, dim = {stroke: '#9fd0f5', strokeWidth: 2, fill: 'none'} as const, d1 = -e * 70, d2 = e * 60, d3 = e * 165, dash = -t * 260;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#12549b" /><Gl x={1280} y={440} r={980} c="#3f93dc" o={0.6} />
    <g stroke="#ffffff">{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 0V1080`} strokeOpacity={i % 5 ? 0.07 : 0.17} strokeWidth={1.5} />)}{Array.from({length: 28}, (_, i) => <path key={i} d={`M0 ${i * 40}H1920`} strokeOpacity={i % 5 ? 0.07 : 0.17} strokeWidth={1.5} />)}</g>
    <rect x={40} y={40} width={1840} height={1000} {...dim} /><path d="M1280 70V1020" {...dim} strokeDasharray="26 9 5 9" strokeDashoffset={dash} />
    <g transform={`translate(1280 ${430 + d1})`}><path d="M-60 -338C-250 -330 -300 -180 -278 -70C-256 50 -150 130 -74 232H74C150 130 256 50 278 -70C300 -180 250 -330 60 -338Z" {...ln} strokeWidth={5} fill="#1d68b6" />{[0.28, 0.62].map((k) => [-1, 1].map((s) => <path key={`${k}${s}`} d={`M${s * 60 * k} -338C${s * 250 * k} -330 ${s * 300 * k} -180 ${s * 278 * k} -70C${s * 256 * k} 50 ${s * 150 * k} 130 ${s * 74 * k} 232`} {...ln} />))}<path d="M-256 -210Q0 -160 256 -210M-284 -100Q0 -46 284 -100M-222 30Q0 74 222 30M-130 150Q0 176 130 150" {...dim} /><ellipse cy={232} rx={74} ry={13} {...ln} /><g transform={`translate(0 ${-338 - e * 46})`}><ellipse rx={62} ry={13} {...ln} fill="#1d68b6" /><ellipse cy={-7} rx={30} ry={6} {...dim} /></g></g>
    <g transform={`translate(1280 ${690 + d2})`}><path d="M-70 -18L-52 44M70 -18L52 44M-26 -18L-20 44M26 -18L20 44" {...ln} /><path d="M-60 44H60V58H-60Z" {...ln} fill="#1d68b6" /><path d="M-26 44V22H-8V44M8 44V22H26V44" {...ln} /><path d={flame(t, 0, 48 + wave(t, 5) * 6)} transform="translate(-17 20)" {...ln} stroke="#ffd76a" /><path d={flame(t, 0.4, 48 + wave(t, 5) * 6)} transform="translate(17 20)" {...ln} stroke="#ffd76a" /></g>
    <g transform={`translate(1280 ${762 + d3})`}><path d="M-52 -6L-46 40M52 -6L46 40" {...ln} /><path d="M-58 40H58L50 124H-50Z" {...ln} strokeWidth={5} fill="#1d68b6" /><path d="M-56 60H56M-54 82H54M-52 104H52M-30 40L-26 124M0 40V124M30 40L26 124" {...dim} /><ellipse cy={40} rx={58} ry={8} {...ln} /></g>
    {[[430 + d1 - 210, 300, 250], [700 + d2, 120, 82], [840 + d3, 120, 70]].map((a, i) => { const y = a[0], k = i === 0 ? 290 : a[2]; return <g key={i}><path d={`M${1280 + k} ${y}L${1640} ${y - 30}H1720`} {...dim} /><circle cx={1280 + k} cy={y} r={6} fill="#ffd76a" /><circle cx={1752} cy={y - 30} r={32} {...ln} />{i === 0 ? <path d={`M1752 ${y - 50}c26 0 24 26 6 38h-12c-18 -12 -20 -38 6 -38Z`} {...ln} /> : i === 1 ? <path d={flame(t, 0.2, 34)} transform={`translate(1752 ${y - 14})`} {...ln} stroke="#ffd76a" /> : <path d={`M1736 ${y - 42}h32l-4 24h-24Z`} {...ln} />}</g>; })}
    <g transform="translate(920 0)"><path d={`M0 ${92 + d1}V${886 + d3}M-14 ${92 + d1}H14M-14 ${886 + d3}H14M-9 ${110 + d1}L0 ${92 + d1}L9 ${110 + d1}M-9 ${868 + d3}L0 ${886 + d3}L9 ${868 + d3}`} {...dim} /></g>
    <g transform="translate(190 860)"><circle r={86} {...dim} /><circle r={62} {...dim} strokeDasharray="6 8" /><g transform={`rotate(${wave(t, 1) * 24 + wave(t, 3) * 5})`}><path d="M0 -76L14 0L0 20L-14 0Z" {...ln} fill="#1d68b6" /></g>{Array.from({length: 16}, (_, i) => <path key={i} d="M0 -86V-100" {...dim} transform={`rotate(${i * 22.5})`} />)}</g>
  </Svg></AbsoluteFill>;
};
