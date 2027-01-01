import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0254SpeltDehull: React.FC = () => {
  const t = useT(), k = hold(t + 0.28, 0.06, 0.36, 0.58, 0.9), f = wave(t, 1) * 5;
  const H2 = ({x, y, a, s, id}: {x: number; y: number; a: number; s: number; id: string}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 170C-74 120 -92 -40 -34 -190C-16 -226 8 -230 16 -200C60 -60 62 110 0 170Z" fill={`url(#${id})`} stroke="#3c2410" strokeWidth={3} />{R(6).map((i) => <path key={i} d={`M${-8 + i * 2} 158C${-64 + i * 20} 90 ${-66 + i * 19} -60 ${-22 + i * 6} -196`} stroke="#5a3516" strokeOpacity={0.5} strokeWidth={2.4} fill="none" />)}<path d="M-20 -204L-26 -250" stroke="#8a5a26" strokeWidth={7} strokeLinecap="round" /><path d="M-46 60C-62 -10 -52 -80 -32 -140" stroke="#fff3cf" strokeOpacity={0.55} strokeWidth={9} strokeLinecap="round" fill="none" /></g>;
  const K = ({x, y, a}: {x: number; y: number; a: number}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 132C-62 104 -66 -60 0 -132C66 -60 62 104 0 132Z" fill="url(#kn)" stroke="#5a3210" strokeWidth={3} /><path d="M4 120C-12 60 -10 -60 2 -118" stroke="#7a4512" strokeWidth={8} strokeLinecap="round" fill="none" /><path d="M-32 50C-42 0 -36 -50 -18 -84" stroke="#fff" strokeOpacity={0.7} strokeWidth={10} strokeLinecap="round" fill="none" /><path d="M-22 108Q0 84 24 108" stroke="#7a4512" strokeWidth={4} fill="none" />{R(5).map((i) => <path key={i} d={`M${-8 + i * 4} -130l${-6 + i * 3} -16`} stroke="#e6c88a" strokeWidth={3} />)}</g>;
  return (
    <Svg bg="#0f4b52">
      <defs><Rg id="b" c={['#2a8286', '#135860', '#082e36']} x={0.38} y={0.5} r={0.8} /><Lg id="h1" c={['#f4d596', '#c68a3e', '#7f4d1c']} h /><Lg id="h2" c={['#dfae62', '#a86c2a', '#5f3712']} h /><Lg id="h3" c={['#fbe8bd', '#dcb06a', '#a3702f']} h /><Lg id="kn" c={['#f6c272', '#d98a34', '#94521a']} h /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(4).map((i) => <circle key={i} cx={720} cy={540} r={190 + i * 105} fill="none" stroke="#8fd6d0" strokeOpacity={0.16} strokeWidth={2} strokeDasharray="4 14" transform={`rotate(${(i % 2 ? -1 : 1) * t * 360 / 1} 720 540)`} />)}
      <path d={`M720 1000V${640 + k * 90}`} stroke="#c79a4e" strokeWidth={20} strokeLinecap="round" />
      <g opacity={k * 0.8}>{[[-1, -470], [1, -470], [-1, -250], [1, -250]].map(([m, d], i) => <path key={i} d={`M720 ${560 - i * 10}L${720 + m * (Math.abs(d) * k)} ${540 + (i > 1 ? 30 : -20) * k}`} stroke="#bdf0e8" strokeWidth={2.5} strokeDasharray="8 10" />)}</g>
      <H2 x={720 - 60 - k * 400} y={560 - k * 40 + f} a={-10 - k * 26} s={1.28} id="h2" /><g transform="translate(1440 0) scale(-1 1)"><H2 x={720 - 60 - k * 400} y={560 - k * 40 - f} a={-10 - k * 26} s={1.28} id="h2" /></g>
      <H2 x={720 - 40 - k * 200} y={530 + k * 30 - f} a={-5 - k * 12} s={1.14} id="h3" /><g transform="translate(1440 0) scale(-1 1)"><H2 x={720 - 40 - k * 200} y={530 + k * 30 + f} a={-5 - k * 12} s={1.14} id="h3" /></g>
      <K x={720 - 34 - k * 36} y={520 - k * 60 + f} a={-4 - k * 8} /><K x={720 + 34 + k * 36} y={520 - k * 60 - f} a={4 + k * 8} />
      <g opacity={1 - ss(0.1, 0.4, k)}><H2 x={690} y={570} a={-4} s={1.2} id="h1" /><g transform="translate(1440 0) scale(-1 1)"><H2 x={690} y={570} a={-4} s={1.2} id="h1" /></g></g>
      {k > 0.1 ? <g opacity={ss(0.1, 0.4, k)}><H2 x={690 - k * 40} y={570 + k * 250} a={-4 - k * 86} s={0.95} id="h1" /><g transform="translate(1440 0) scale(-1 1)"><H2 x={690 - k * 40} y={570 + k * 250} a={-4 - k * 86} s={0.95} id="h1" /></g></g> : null}
      {R(16).map((i) => { const q = fr(t + i / 16); return <path key={i} d="M-12 0Q0 -10 12 0" transform={`translate(${260 + ((i * 167) % 940)} ${1100 - q * 1150}) rotate(${q * 360 + i * 30})`} stroke="#f0d08a" strokeWidth={4} strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI) * 0.6} />; })}
    </Svg>
  );
};
