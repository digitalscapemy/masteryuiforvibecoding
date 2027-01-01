import React from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0247RhubarbForcing: React.FC = () => {
  const t = useT();
  const U = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => { const k = hold(t + ph, 0.06, 0.26, 0.6, 0.8), sq = pulse(t + ph, 0.82, 0.03) * 0.08, g = 0.45 + 0.55 * hold(t + ph, 0.12, 0.42, 0.56, 0.76);
    return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={8} cy={10} rx={190} ry={40} fill="#4a2a20" opacity={0.45} />
      <g transform={`scale(1 ${g})`}>{[-3, -2, 2, 3, -1, 1, 0].map((i) => <g key={i} transform={`rotate(${i * 8.5 * (0.4 + 0.6 * g) + wave(t, 2, ph + i * 0.1) * 2})`}><path d={`M-17 6C-20 -100 -14 -200 -11 -${270 - Math.abs(i) * 16}H11C14 -200 20 -100 17 6Z`} fill={i % 2 ? 'url(#r1)' : 'url(#r2)'} /><path d={`M-7 -10C-9 -100 -6 -190 -4 -${240 - Math.abs(i) * 16}`} stroke="#ffd0dc" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} /><g transform={`translate(0 -${268 - Math.abs(i) * 16}) scale(${0.5 + g * 0.5})`}><path d="M0 12C-44 20 -76 -10 -64 -48C-52 -66 -40 -60 -34 -84C-22 -104 -10 -96 0 -118C10 -96 22 -104 34 -84C40 -60 52 -66 64 -48C76 -10 44 20 0 12Z" fill={i % 2 ? '#e6dc62' : '#c3d457'} /><path d="M0 8V-88M0 0L-40 -38M0 0L40 -38" stroke="#f58aa6" strokeWidth={6} strokeLinecap="round" fill="none" /></g></g>)}</g>
      <g transform={`translate(${k * 26} ${-k * 395}) rotate(${k * 13 + wave(t, 2, ph) * k * 2}) scale(${1 + sq} ${1 - sq})`}><path d="M-150 14C-162 -120 -130 -250 -70 -296H70C130 -250 162 -120 150 14C90 36 -90 36 -150 14Z" fill="url(#tc)" /><path d="M-158 -8C-90 18 90 18 158 -8V26C90 52 -90 52 -158 26Z" fill="#b5532f" /><path d="M-96 -290C-60 -318 60 -318 96 -290C60 -270 -60 -270 -96 -290Z" fill="#a84a28" /><path d="M-30 -312C-44 -350 44 -350 30 -312C20 -302 -20 -302 -30 -312Z" fill="#d97a4c" /><path d="M-118 -60C-120 -140 -100 -210 -66 -256" stroke="#ffc49c" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.65} />{[[40, -180], [86, -90], [-10, -70], [60, -230], [-50, -140]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={11} ry={7} fill="#93411f" opacity={0.3} transform={`rotate(${i * 40} ${a} ${b})`} />)}</g></g>; };
  return (
    <Svg>
      <defs><Lg id="s" c={['#cfe0c8', '#eef0d6']} /><Lg id="tc" c={['#e9925f', '#cf6a3d', '#9c4524']} h /><Lg id="r1" c={['#ff6d93', '#e0315f', '#a3173f']} h /><Lg id="r2" c={['#ff8fab', '#ee4a75', '#b51f4a']} h /><Lg id="so" c={['#9a6244', '#6a3e2b']} /></defs><rect width={W} height={H} fill="url(#s)" />
      <path d="M0 620C240 560 460 600 700 580S1300 540 1920 600V1080H0Z" fill="#a9c79a" />{R(13).map((i) => <g key={i} transform={`translate(${i * 160 - 20} 660)`}><path d="M-52 0V-130C-52 -156 -20 -168 0 -182C20 -168 52 -156 52 -130V0Z" fill={i % 2 ? '#f5efe0' : '#eae2cd'} /></g>)}<path d="M-10 590H1930V616H-10Z" fill="#ddd3ba" />
      <path d="M0 700C400 660 900 710 1920 670V1080H0Z" fill="#7fae74" /><path d="M0 860C300 800 700 800 1100 806S1700 800 1920 850V1080H0Z" fill="url(#so)" />
      {R(48).map((i) => <path key={i} d={blob(22 + (i % 4) * 7, 15 + (i % 3) * 5, i + 3, 0.12, 8)} transform={`translate(${(i * 197) % 1920} ${858 + ((i * 53) % 210)})`} fill={['#b07a58', '#7d4b34', '#c08a66'][i % 3]} opacity={0.8} />)}
      <U x={1700} y={860} s={0.74} ph={0.35} /><U x={820} y={880} s={0.8} ph={0.68} /><U x={1270} y={960} s={1.14} ph={0.66 - 0.6} />
    </Svg>
  );
};
