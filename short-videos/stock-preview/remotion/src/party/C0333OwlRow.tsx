import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, pulse, useT, wave} from '../lib';

/** burung hantu beratur di dahan bertopi | berkelip, kepala berputar bergilir | malam bulan sabit | hadapan | bauhaus geometri | nila, mustard, teal | bawah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const O = [['#e0a52e', '#1f7a7a', '#f4ead4'], ['#d9573a', '#f4ead4', '#e0a52e'], ['#1f7a7a', '#e0a52e', '#f4ead4'], ['#f4ead4', '#d9573a', '#1f7a7a'], ['#8a6ab0', '#e0a52e', '#f4ead4']];

export const C0333OwlRow: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#16214a" /><path d="M0 0H480V480A480 480 0 0 1 0 0Z" fill="#1d2b5c" /><path d="M1920 1080H1300A620 620 0 0 1 1920 460Z" fill="#1d2b5c" /><circle cx={1660} cy={190} r={110} fill="#f4ead4" /><circle cx={1616} cy={166} r={98} fill="#16214a" />
    {many(34, 5, (r) => [r() * W, r() * 330, r(), Math.floor(r() * 3)]).map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${0.6 + 0.45 * wave(t, 2, p[2])}) rotate(${45 * p[3]})`}>{p[3] ? <rect x={-7} y={-7} width={14} height={14} fill={['#e0a52e', '#f4ead4'][i % 2]} /> : <circle r={6} fill="#1f7a7a" />}</g>)}
    <rect x={0} y={776} width={W} height={30} fill="#6b4a3a" /><rect x={0} y={776} width={W} height={10} fill="#8f6650" />{[120, 1790].map((x, i) => <g key={i}>{[0, 1, 2].map((j) => <path key={j} d="M0 0A60 60 0 0 1 60 60A60 60 0 0 1 0 0Z" fill={['#1f7a7a', '#e0a52e', '#2f9a8a'][j]} transform={`translate(${x + (j - 1) * 46} ${808}) rotate(${j * 26 - 20 + wave(t, 2, i * 0.3 + j * 0.1) * 6})`} />)}</g>)}
    {O.map(([c, w, b], i) => { const x = 320 + i * 320, p = i * 0.2, u = md(t + p), tn = (seg(u, 0.1, 0.17) - seg(u, 0.38, 0.45)) * 40 - (seg(u, 0.55, 0.62) - seg(u, 0.84, 0.91)) * 40, sh = seg(u, 0.1, 0.17) - seg(u, 0.38, 0.45) - seg(u, 0.55, 0.62) + seg(u, 0.84, 0.91), bl = 1 - pulse(u, 0.07, 0.012) - pulse(u, 0.5, 0.012) - pulse(u, 0.95, 0.012), hop = Math.abs(wave(t, 4, p)) * 7, dk = mix(c, '#16214a', 0.3); return <g key={i} transform={`translate(${x} ${776 - hop})`}>
      <path d="M-110 -150V-60A110 60 0 0 0 110 -60V-150Z" fill={c} /><path d="M0 -150V0A110 60 0 0 0 110 -60V-150Z" fill={dk} /><path d="M-64 -150V-66A64 46 0 0 0 64 -66V-150Z" fill={b} />{[0, 1, 2].map((r) => Array.from({length: 4 - (r % 2)}, (_, k) => <path key={`${r}${k}`} d="M-15 0A15 15 0 0 0 15 0Z" fill={w} transform={`translate(${(k - (3 - (r % 2)) / 2) * 31} ${-130 + r * 32})`} />))}
      <g transform={`rotate(${-hop * 1.6} -110 -140)`}><path d="M-110 -150A56 90 0 0 0 -110 -20Z" fill={w} /></g><g transform={`rotate(${hop * 1.6} 110 -140)`}><path d="M110 -150A56 90 0 0 1 110 -20Z" fill={w} /></g>
      <g transform={`rotate(${tn * 0.3} 0 -190)`}><path d="M-110 -310L-30 -270H30L110 -310V-200A110 110 0 0 1 -110 -200Z" fill={c} /><path d="M0 -270H30L110 -310V-200A110 110 0 0 1 0 -90Z" fill={dk} /><g transform={`translate(${sh * 22} 0)`}>{[-50, 50].map((q) => <g key={q}><circle cx={q} cy={-204} r={49} fill={b} /><circle cx={q} cy={-204} r={31} fill={w} /><circle cx={q + sh * 9} cy={-204} r={17} fill="#16214a" /><circle cx={q + sh * 9 - 6} cy={-210} r={5} fill="#fff" />{bl < 0.9 && <path d={`M${q - 50} -254H${q + 50}V${-254 + 100 * (1 - bl)}H${q - 50}Z`} fill={q < 0 ? c : dk} />}</g>)}<path d="M-19 -176H19L0 -138Z" fill="#e0a52e" stroke="#16214a" strokeOpacity={0.3} strokeWidth={3} /></g><g transform={`translate(${sh * 8} -276)`}><path d="M-38 0L0 -96L38 0Z" fill={w} /><path d="M0 -96L38 0H0Z" fill={mix(w, '#16214a', 0.22)} /><rect x={-28} y={-26} width={56} height={11} fill={b} /><circle cy={-102} r={13} fill="#d9573a" /></g></g>
      <path d="M-46 -6V24M-30 -6V26M-14 -6V24M14 -6V24M30 -6V26M46 -6V24" stroke="#e0a52e" strokeWidth={10} strokeLinecap="round" transform={`translate(0 ${hop})`} /></g>; })}
  </Svg></AbsoluteFill>;
};
