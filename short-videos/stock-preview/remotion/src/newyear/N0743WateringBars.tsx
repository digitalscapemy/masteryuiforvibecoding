import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(743), LF = Array.from({length: 5}, (_, b) => Array.from({length: 120}, () => [r() * 170 - 85, r(), 11 + r() * 15, Math.floor(r() * 4), r()]));
const HT = [190, 280, 370, 480, 600], GC = ['#4f9a4a', '#6fb85a', '#3c8040', '#8fce6a'];
/** Penyiram menyiram pagar tanaman berbentuk carta bar yang semakin tinggi. */
export const N0743WateringBars: React.FC = () => {
  const t = useT();
  const q = md(t) * 5, cb = Math.floor(q), cv = q - cb, xs = 440 + (t < 0.92 ? Math.min(4, cb + ss(0.72, 1, cv)) : 4 - 4 * ss(0.92, 1, t)) * 265, pour = ss(0.02, 0.12, cv) * (1 - ss(0.6, 0.72, cv)), tilt = 24 * pour;
  const g = (b: number) => { const a = b / 5; return 0.45 + 0.55 * ss(a + 0.03, a + 0.15, t) * (1 - ss(0.93, 1, t)); };
  return (
    <AbsoluteFill style={{background: '#d6ebd3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3ee" /><stop offset="1" stopColor="#f6f3d6" /></linearGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f09a6a" /><stop offset="1" stopColor="#b5502c" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={1660} cy={190} r={100} fill="#fff3b0" />{[0, 1, 2].map((i) => <path key={i} transform={`translate(${md(i * 800 + t * 2400, 2400) - 320} ${110 + i * 70})`} d="M0 60Q-16 6 46 10Q66 -48 130 -30Q196 -50 214 10Q276 8 272 60Z" fill="#fff" opacity={0.8} />)}<path d="M0 780Q300 620 640 740T1280 700T1920 740V1080H0Z" fill="#a8d29a" /><path d="M0 860Q480 790 960 850T1920 830V1080H0Z" fill="#86bd7c" /><path d="M0 930H1920V1080H0Z" fill="#8a5a3a" /><path d="M0 930Q480 916 960 932T1920 926V960Q960 950 0 964Z" fill="#a8704a" />{Array.from({length: 40}, (_, i) => <ellipse key={i} cx={(i * 263) % 1920} cy={980 + (i * 37) % 90} rx={12 + (i % 3) * 6} ry={7} fill={i % 2 ? '#a8704a' : '#6f4428'} />)}
{[0, 1, 2, 3, 4].map((b) => { const x = 440 + b * 265, h = HT[b] * g(b), sw = wave(t, 2, b * 0.15) * 3; return <g key={b}><ellipse cx={x + 10} cy={936} rx={118} ry={17} fill="#5c3820" opacity={0.5} /><g transform={`translate(${x} 934) skewX(${sw * 0.3})`}><rect x={-88} y={-h} width={176} height={h} rx={26} fill="#3c8040" />{LF[b].map(([a, v, s, c, p], i) => <ellipse key={i} cx={a} cy={-14 - v * (h - 26)} rx={s} ry={s * 0.62} fill={GC[c]} transform={`rotate(${p * 180 + wave(t, 2, p) * 8} ${a} ${-14 - v * (h - 26)})`} />)}<path d={`M-62 ${-h + 24}V-30`} stroke="#c9f09a" strokeWidth={13} strokeLinecap="round" opacity={0.3} />{[[-50, 0.3], [30, 0.62], [56, 0.2], [-16, 0.84]].map(([a, v], i) => <g key={i} transform={`translate(${a} ${-v * h}) scale(${0.55 + 0.5 * (g(b) - 0.45) / 0.55})`}>{[0, 72, 144, 216, 288].map((k) => <circle key={k} cy={-13} r={10} fill={['#ff8fa8', '#fff6e0', '#ffc44a', '#ff8fa8'][i]} transform={`rotate(${k})`} />)}<circle r={7} fill="#e0852e" /></g>)}</g></g>; })}
{pour > 0.05 && Array.from({length: 24}, (_, i) => { const u = md(t * 30 + i / 24), b = Math.min(4, cb), top = 934 - HT[b] * g(b), sx = xs + 14 + ((i * 7) % 9 - 4) * 5, sy = 190 - 0, ey = Math.max(sy + 60, top); return <path key={i} d={`M${sx + ((i * 7) % 9 - 4) * 12 * u} ${sy + (ey - sy) * u * u + 30 * u}v${20 + u * 12}`} stroke="#4fa8d8" strokeWidth={6.5} strokeLinecap="round" opacity={pour * 0.9} />; })}
<g transform={`translate(${xs - 230} ${130 + wave(t, 2) * 6 - (1 - pour) * 16}) rotate(${tilt - 8})`}><path d="M60 40L200 -34L222 -4L70 110Z" fill="url(#c)" stroke="#7a3418" strokeWidth={6} /><path d="M192 -62L252 -2L232 22L176 -40Z" fill="#f6c9a8" stroke="#7a3418" strokeWidth={6} /><path d="M-90 -30H70L84 130H-104Z" fill="url(#c)" stroke="#7a3418" strokeWidth={6} strokeLinejoin="round" /><path d="M-96 50H78" stroke="#ffd0b0" strokeWidth={13} /><path d="M-86 -20C-190 -60 -200 110 -100 110" stroke="#7a3418" strokeWidth={28} fill="none" /><path d="M-86 -20C-190 -60 -200 110 -100 110" stroke="#f09a6a" strokeWidth={15} fill="none" /><path d="M-70 -30Q-10 -130 54 -30" stroke="#7a3418" strokeWidth={24} fill="none" /><path d="M-70 -30Q-10 -130 54 -30" stroke="#f09a6a" strokeWidth={12} fill="none" /></g>
      </svg>
    </AbsoluteFill>
  );
};
