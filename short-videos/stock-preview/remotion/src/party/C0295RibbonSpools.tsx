import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

/** deretan gelendong reben berputar | reben ditarik melintang | rak kedai jahit | hadapan | vektor tekstur | 8 warna tanah | bawah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const C = ['#b5533c', '#d99a4e', '#6f8f6a', '#2f5d62', '#e3c9a0', '#8a3d4f', '#c9744a', '#4a5a7a'];

export const C0295RibbonSpools: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <defs><Lg id="wl" s={[[0, '#f3e9da'], [1, '#e2d2ba']]} /><Lg id="sh" s={[[0, '#9a6a42'], [1, '#6e4526']]} /></defs><rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 230 + 60} 0V1080`} stroke="#d6c3a6" strokeWidth={3} />)}
    <rect y={126} width={W} height={18} fill="#7a7f84" /><rect y={126} width={W} height={6} fill="#c9ced2" /><rect y={470} width={W} height={34} fill="url(#sh)" /><rect y={504} width={W} height={26} fill="#5a3a20" opacity={0.16} />{[240, 960, 1680].map((x) => <path key={x} d={`M${x - 14} 504H${x + 14}V590Q${x + 14} 604 ${x} 604Q${x - 14} 604 ${x - 14} 590Z`} fill="#5a3a20" />)}
    {C.map((c, i) => { const x = 130 + i * 238, big = 92 + 9 * wave(t, 1, i * 0.13), rot = t * 360 * (i % 2 ? 3 : 4), dk = mix(c, '#1a0f14', 0.3), lt = mix(c, '#ffffff', 0.35), wv = (u: number) => 16 * Math.sin(TAU * (2 * t - u * 1.2 + i * 0.2)); const L = Array.from({length: 24}, (_, j) => { const u = j / 23; return [x + 70 + wv(u) * u, 135 + 60 + u * 340]; }); return <g key={i}>
      <path d={pl(L.map((p) => [p[0] + 14 - 24 + 24, p[1] + 8]), false)} stroke="#5a3a20" strokeWidth={46} opacity={0.12} fill="none" /><path d={pl(L, false)} stroke={c} strokeWidth={46} fill="none" strokeLinejoin="round" />{i % 3 === 0 && <path d={pl(L, false)} stroke={lt} strokeWidth={8} fill="none" strokeDasharray="16 12" strokeDashoffset={-t * 28 * 12} />}{i % 3 === 1 && <><path d={pl(L.map((p) => [p[0] - 14, p[1]]), false)} stroke={lt} strokeWidth={5} fill="none" /><path d={pl(L.map((p) => [p[0] + 14, p[1]]), false)} stroke={lt} strokeWidth={5} fill="none" /></>}{i % 3 === 2 && Array.from({length: 8}, (_, j) => { const u = md(j / 8 + t * 2), k = L[Math.min(23, Math.floor(u * 23))]; return <circle key={j} cx={k[0]} cy={195 + u * 340} r={7} fill={lt} />; })}
      <path d={pl([[L[23][0] - 23, L[23][1]], [L[23][0] + 23, L[23][1]], [L[23][0] + 23, L[23][1] + 34], [L[23][0], L[23][1] + 12], [L[23][0] - 23, L[23][1] + 34]])} fill={c} />
      <circle cx={x + 8} cy={148} r={116} fill="#5a3a20" opacity={0.16} /><circle cx={x} cy={135} r={112} fill="#d9b88a" /><circle cx={x} cy={135} r={big} fill={c} />{[0.86, 0.72, 0.58, 0.46].map((m) => <circle key={m} cx={x} cy={135} r={big * m} fill="none" stroke={dk} strokeWidth={3} opacity={0.5} />)}<g transform={`translate(${x} 135) rotate(${rot})`}><path d={`M${big * 0.9} 0A${big * 0.9} ${big * 0.9} 0 0 1 0 ${big * 0.9}`} stroke={lt} strokeWidth={6} fill="none" opacity={0.75} /><circle r={35} fill="#e9d2ac" stroke="#a8804e" strokeWidth={4} />{[0, 1, 2].map((k) => <circle key={k} cx={Math.cos(k * 2.094) * 21} cy={Math.sin(k * 2.094) * 21} r={6} fill="#a8804e" />)}<circle r={9} fill="#7a7f84" /></g></g>; })}
  </Svg></AbsoluteFill>;
};
