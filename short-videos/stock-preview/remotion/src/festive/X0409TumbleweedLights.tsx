import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0409TumbleweedLights: React.FC = () => {
  const t = useT(), k = mod(t * 4), h = 190 * 4 * k * (1 - k), sq = 1 - 0.13 * Math.exp(-((Math.min(k, 1 - k) / 0.07) ** 2)), R = 185, cy = 800 - R * sq - h, pan = mod(t * 2) * W, C = ['#e5383b', '#f4a61d', '#1f9e78', '#2f7fd6', '#c34fb0'];
  return (
    <Svg bg="#f7efe0">
      <path d="M0 640L210 640L260 500L300 488L470 488L500 520L560 640L1210 640L1250 560L1290 548L1420 548L1470 640L1920 640" stroke="#c9a884" strokeWidth={5} fill="none" strokeLinejoin="round" />{ar(9, (i) => <path key={i} d={`M${290 + i * 22} ${508 + (i % 3) * 16}v${50 + (i % 4) * 16}`} stroke="#dcc3a4" strokeWidth={3.5} />)}
      <circle cx={1560} cy={250} r={92} stroke="#e8804a" strokeWidth={6} fill="none" />{ar(16, (i) => { const a = (i * TAU) / 16 + t * TAU / 16, r = 116, q = 146 + (i % 2) * 20; return <path key={i} d={`M${f1(1560 + Math.cos(a) * r)} ${f1(250 + Math.sin(a) * r)}L${f1(1560 + Math.cos(a) * q)} ${f1(250 + Math.sin(a) * q)}`} stroke="#e8804a" strokeWidth={6} strokeLinecap="round" />; })}
      <path d="M0 800L1920 800" stroke="#3b2c35" strokeWidth={7} /><path d="M0 1010L1920 1010" stroke="#3b2c35" strokeWidth={7} />
      <path d={`M${-pan * 2 % 240} 905L2400 905`} stroke="#f4a61d" strokeWidth={13} strokeDasharray="130 110" strokeDashoffset={f1(mod(t * 2 * 16) * 240)} strokeLinecap="round" />
      {[0, 1].map((c) => <g key={c} transform={`translate(${f1(-pan + c * W)} 0)`} stroke="#3b2c35" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {[[250, 1], [1130, 0.72], [1640, 0.9]].map(([x, s], i) => <T key={i} x={x} y={797} s={s}><path d="M-24 0L-24 -190C-24 -226 24 -226 24 -190L24 0M-24 -70C-80 -70 -84 -84 -84 -140C-84 -164 -54 -164 -54 -140L-54 -108L-24 -108M24 -100C78 -100 84 -112 84 -164C84 -188 54 -188 54 -164L54 -136L24 -136" fill="#f7efe0" /><path d="M0 -200L0 -20M-10 -180L-10 -60M12 -170L12 -40" stroke="#1f9e78" strokeWidth={4} /></T>)}
        {rng(5, 15, (r, i) => { const x = r() * W; return <path key={i} d={`M${f1(x)} 797l-14 -26M${f1(x)} 797l2 -34M${f1(x)} 797l17 -22`} strokeWidth={4.5} />; })}
        {rng(6, 12, (r, i) => <ellipse key={i} cx={f1(r() * W)} cy={f1(1030 + r() * 36)} rx={f1(6 + r() * 16)} ry={f1(4 + r() * 5)} strokeWidth={4} />)}
      </g>)}
      <ellipse cx={760} cy={812} rx={f1(lerp(190, 90, h / 190))} ry={f1(lerp(15, 6, h / 190))} fill="#3b2c35" opacity={f1(lerp(0.3, 0.1, h / 190))} />
      <g transform={`translate(760 ${f1(cy)}) scale(${f1((2 - sq) * 1000) / 1000} ${f1(sq * 1000) / 1000}) rotate(${f1(t * 360 * 2)})`}>
        <circle r={R - 14} fill="#fbe6c4" />
        {rng(11, 46, (r, i) => { const a = r() * TAU, b = a + 1.4 + r() * 2.6, c = a + (b - a) * 0.5, q = (R - 8) * (0.5 + r() * 0.62), m = (r() - 0.3) * R; return <path key={i} d={`M${f1(Math.cos(a) * q)} ${f1(Math.sin(a) * q)}Q${f1(Math.cos(c) * m * 1.6)} ${f1(Math.sin(c) * m * 1.6)} ${f1(Math.cos(b) * q)} ${f1(Math.sin(b) * q)}`} stroke={['#3b2c35', '#8a6242', '#b98a5b'][i % 3]} strokeWidth={f1(3 + r() * 3.4)} fill="none" strokeLinecap="round" />; })}
        {rng(12, 34, (r, i) => { const a = (i / 34) * TAU + r() * 0.1, q = R - 22, l = 24 + r() * 34; return <path key={i} d={`M${f1(Math.cos(a) * q)} ${f1(Math.sin(a) * q)}L${f1(Math.cos(a + 0.12) * (q + l))} ${f1(Math.sin(a + 0.12) * (q + l))}`} stroke="#3b2c35" strokeWidth={4.5} strokeLinecap="round" />; })}
        {ar(3, (j) => { const P = ar(13, (i) => { const u = i / 12, a = j * 2.1 + u * 3.6; const q = (R - 20) * Math.cos((u - 0.5) * 2.4); return [Math.cos(a) * q, Math.sin(a) * q]; }); return <g key={j}><path d={sm(P)} stroke="#1f5b4a" strokeWidth={7} fill="none" />{P.filter((_, i) => i % 2 === 1).map((p, i) => { const on = 0.5 + 0.5 * wave(t, 6, (i + j * 2) * 0.2), c = C[(i + j) % 5]; return <g key={i}><circle cx={f1(p[0])} cy={f1(p[1])} r={f1(28 + on * 10)} fill={c} opacity={f1(0.12 + 0.2 * on)} /><circle cx={f1(p[0])} cy={f1(p[1])} r={14} fill={mix(c, '#ffffff', on * 0.35)} stroke="#3b2c35" strokeWidth={4.5} /></g>; })}</g>; })}
      </g>
      {k < 0.3 ? rng(3, 9, (r, i) => { const q = k / 0.3, v = (r() - 0.65) * 300; return <circle key={i} cx={f1(760 + v * q)} cy={f1(798 - r() * 70 * q)} r={f1((10 + r() * 16) * (1 - q))} stroke="#b98a5b" strokeWidth={4} fill="#f7efe0" />; }) : null}
    </Svg>
  );
};
