import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT} from '../lib';

/** kapsul mainan bulat terbuka | dua hemisfera berpisah, bintang melompat | deretan kapsul | depan | render lembut 3D-look | kuning, biru, putih | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
const C = ['#ff5b6e', '#ffc42e', '#2fb5ff', '#4fd08a', '#b07bff'];

export const C0274CapsuleToy: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#d9f1ff'], [0.7, '#8fd0f5'], [0.702, '#f4fbff'], [1, '#cfe8f7']]} />{C.map((c, i) => <Rg key={i} id={`c${i}`} c={[0.36, 0.1, 1]} s={[[0, mix(c, '#ffffff', 0.55)], [0.4, c], [1, mix(c, '#1a1a5a', 0.45)]]} />)}<Rg id="gl" c={[0.35, 0.25, 0.9]} s={[[0, '#ffffff', 0.85], [0.35, '#ffffff', 0.32], [0.8, '#bfe3f7', 0.35], [1, '#7fb4d8', 0.7]]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={960} y={300} r={900} c="#ffffff" o={0.7} />
    {C.map((c, i) => { const x = 250 + i * 355, u = md(t * 2 - i * 0.14), o = hold(u, 0.08, 0.2, 0.62, 0.78), sq = pulse(u, 0.05, 0.03) * 0.09 - pulse(u, 0.14, 0.03) * 0.05 + pulse(u, 0.8, 0.03) * 0.07, h = Math.sin(cl((u - 0.1) / 0.62) * Math.PI), r = 130; return <g key={i}><Sh x={x} y={930} r={190} k={0.16} o={0.4} c="#12508a" />
      <g transform={`translate(${x} 920) scale(${1 + sq} ${1 - sq})`}>
        <ellipse cy={-130} rx={r} ry={26} fill={mix(c, '#1a1a5a', 0.5)} />
        {o > 0.01 && <g transform={`translate(0 ${-130 - h * 250 + 10}) rotate(${u * 720}) scale(${0.35 + 0.65 * Math.min(1, h * 2)})`}><path d={star(74, 38)} fill={mix(C[(i + 2) % 5], '#1a1a5a', 0.3)} stroke={mix(C[(i + 2) % 5], '#1a1a5a', 0.3)} strokeWidth={26} strokeLinejoin="round" transform="translate(4 7)" /><path d={star(74, 38)} fill={C[(i + 2) % 5]} stroke={C[(i + 2) % 5]} strokeWidth={22} strokeLinejoin="round" /><path d={star(40, 20)} fill="#fff" opacity={0.35} transform="translate(-6 -8)" /></g>}
        <path d={`M${-r} -130A${r} 26 0 0 0 ${r} -130A${r} ${r} 0 0 1 ${-r} -130Z`} fill={`url(#c${i})`} /><path d={`M${-r} -130A${r} 26 0 0 0 ${r} -130`} stroke={mix(c, '#ffffff', 0.5)} strokeWidth={8} fill="none" /><path d="M-98 -88Q-78 -36 -30 -16" stroke="#fff" strokeWidth={11} fill="none" opacity={0.55} strokeLinecap="round" />
        <g transform={`translate(${o * -70} ${-132 - o * 130}) rotate(${-o * 62})`}><path d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0A${r} 26 0 0 1 ${-r} 0Z`} fill="url(#gl)" stroke="#fff" strokeWidth={5} /><path d="M-96 -32Q-80 -84 -34 -104" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.9} /></g></g>
      {[0, 1, 2, 3, 4, 5, 6].map((k) => { const v = cl((u - 0.12) / 0.34), a = Math.PI * (1.05 + k * 0.15); return v > 0 && v < 1 ? <circle key={k} cx={x + Math.cos(a) * v * 220} cy={790 + Math.sin(a) * v * 260 + v * v * 120} r={12 * (1 - v)} fill={C[(i + k) % 5]} /> : null; })}</g>; })}
  </Svg></AbsoluteFill>;
};
