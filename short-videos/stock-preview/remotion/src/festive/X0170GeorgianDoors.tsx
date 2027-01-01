import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 (a..b), kekal, 1 -> 0 (c..d). */
const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const C = ['#c9352f', '#1f5a8a', '#2f7a55', '#e5a62f', '#6a3f8a', '#d9638a', '#1c2f4f', '#2f9a9a', '#e5753a', '#8a2f45'];
export const X0170GeorgianDoors: React.FC = () => {
  const t = useT();

  const D = (i: number) => { const col = i % 5, row = Math.floor(i / 5), x = col * 384, y = row * 540, c = C[i], wl = ['#e9d8c0', '#b5654a', '#d9c4b0', '#a85a44', '#eadfce'][(col + row * 2) % 5], P = mod(t * 1 + ((i * 3) % 10) / 10 + 0.55), o = hold(P, 0.04, 0.12, 0.3, 0.38), a = o * 1.12, w = 148, ww = w * Math.cos(a), sk = 34 * Math.sin(a), dk = mix(c, '#000000', 0.25), X = 118, Y = 158, h = 330, gl = 0.5 + 0.5 * wave(t, 3, i * 0.2);
    const q = (u0: number, v0: number, u1: number, v1: number) => { const p = (u: number, v: number) => [X + ww * u, Y + v * h + (v - 0.45) * 2 * sk * u]; return poly([p(u0, v0), p(u1, v0), p(u1, v1), p(u0, v1)]); }, ctr = [X + ww * 0.5, Y + 0.3 * h - 0.15 * 2 * sk * 0.5];
    return <g key={i} transform={`translate(${x} ${y})`}><rect width={384} height={540} fill={wl} />{wl[1] === 'b' || wl[1] === 'a' ? seq(23).map((k) => <g key={k}><path d={`M0 ${k * 24}H384`} stroke="#fff" strokeOpacity={0.28} strokeWidth={2.4} />{seq(9).map((m) => <path key={m} d={`M${m * 48 + (k % 2) * 24} ${k * 24}v24`} stroke="#fff" strokeOpacity={0.28} strokeWidth={2.4} />)}</g>) : seq(7).map((k) => <path key={k} d={`M0 ${k * 80 + 30}H384`} stroke="#000" strokeOpacity={0.07} strokeWidth={4} />)}
      <path d="M60 500V150Q60 24 192 18Q324 24 324 150V500Z" fill="#fbf7ee" /><path d="M96 142Q96 56 192 52Q288 56 288 142Z" fill={mix('#3a4a66', '#ffdc8a', 0.35 + 0.65 * Math.max(o, 0.25 * gl))} />{seq(7).map((k) => { const b = Math.PI + ((k + 1) / 8) * Math.PI; return <path key={k} d={`M192 142L${192 + 96 * Math.cos(b)} ${142 + 90 * Math.sin(b)}`} stroke="#fbf7ee" strokeWidth={5} />; })}<path d="M160 142A32 30 0 0 1 224 142" stroke="#fbf7ee" strokeWidth={5} fill="none" /><path d="M96 142Q96 56 192 52Q288 56 288 142" stroke="#cfc6b6" strokeWidth={4} fill="none" />
      {[72, 288].map((k) => <g key={k}><rect x={k} y={150} width={24} height={350} fill="#fffdf7" stroke="#cfc6b6" strokeWidth={3} /><path d={`M${k + 8} 168V480M${k + 16} 168V480`} stroke="#dcd4c4" strokeWidth={3} /><rect x={k - 6} y={144} width={36} height={13} fill="#fbf7ee" stroke="#cfc6b6" strokeWidth={3} /></g>)}
      <rect x={X - 12} y={Y} width={172} height={h + 12} fill="#f2b04a" /><g><rect x={X - 12} y={Y} width={172} height={h} fill={mix('#c9803a', '#ffe09a', 0.6 + 0.3 * gl)} /><path d={`M${X - 12} ${Y + h}L${X + 30} ${Y + 250}H${X + 118}L${X + 160} ${Y + h}Z`} fill="#b8703a" /><g transform={`translate(${X + 74} ${Y + 262})`}><path d="M-10 14V0H10V14Z" fill="#7a4a2f" />{[0, 1, 2].map((k) => <path key={k} d={`M0 ${-130 + k * 32}L${26 + k * 12} ${-62 + k * 32}H${-26 - k * 12}Z`} fill={k % 2 ? '#2a7050' : '#33805c'} />)}{seq(10).map((k) => <circle key={k} cx={Math.sin(k * 2.4) * (8 + k * 3.6)} cy={-104 + k * 10.4} r={5} fill={mix(['#e5483a', '#f7c84a', '#5fb0e0'][k % 3], '#ffffff', 0.4 + 0.4 * wave(t, 4, k * 0.3))} />)}<path d={star(0, -134, 15, 7, 5)} fill="#ffe07a" /></g></g>
      {a > 0.02 && <path d={`M${X + ww} ${Y + 20}L${X + 148} ${Y + h}H${X - 12}L${X - 70} 540H${X + 230}L${X + 160} ${Y + h}Z`} fill="#ffe29a" opacity={0.28 * o} />}<path d={q(0, 0, 1, 1)} fill={mix(c, '#000000', 0.16 * o)} stroke={dk} strokeWidth={4} />{[[0.12, 0.05, 0.44, 0.16], [0.56, 0.05, 0.88, 0.16], [0.12, 0.47, 0.44, 0.66], [0.56, 0.47, 0.88, 0.66], [0.12, 0.72, 0.44, 0.94], [0.56, 0.72, 0.88, 0.94]].map((z, k) => <path key={k} d={q(z[0], z[1], z[2], z[3])} fill={mix(c, '#ffffff', 0.1)} stroke={dk} strokeWidth={4} />)}
      <g transform={`translate(${ctr[0]} ${ctr[1]}) scale(${Math.cos(a)} 1)`}><circle r={35} fill="none" stroke="#2f6a45" strokeWidth={19} />{seq(18).map((k) => <path key={k} d="M0 -50L7 -32H-7Z" transform={`rotate(${k * 20})`} fill={k % 2 ? '#3f8a5a' : '#245536'} />)}{seq(8).map((k) => <circle key={k} cx={35 * Math.cos(k * 0.785 + 0.3)} cy={35 * Math.sin(k * 0.785 + 0.3)} r={5} fill={i % 2 ? '#e5483a' : '#f7d36a'} />)}<path d="M0 30C-24 14 -36 32 -24 44C-12 50 -4 42 0 34C4 42 12 50 24 44C36 32 24 14 0 30Z" fill={c === '#c9352f' || c === '#8a2f45' ? '#f7d36a' : '#e5483a'} /></g><path d={q(0.42, 0.685, 0.58, 0.7)} fill="#f2cf6a" /><path d={q(0.84, 0.4, 0.92, 0.44)} fill="#f2cf6a" />
      <path d={`M40 488H344V514H40Z`} fill="#d5cec0" /><path d="M20 514H364V540H20Z" fill="#bdb5a6" /><path d="M36 488Q100 474 190 484Q290 470 348 488V496H36ZM16 514Q120 500 200 510Q290 498 368 514V521H16Z" fill="#fff" />{[40, 344].map((k) => <g key={k} transform={`translate(${k} 488)`}><path d="M-20 -34H20L14 4H-14Z" fill={dk} /><path d="M0 -112C-26 -80 -28 -50 -20 -34H20C28 -50 26 -80 0 -112Z" fill="#2f6a45" /><path d="M0 -114C-14 -98 -18 -88 -20 -78Q0 -90 18 -78C16 -90 12 -98 0 -114Z" fill="#fff" /></g>)}<path d="M52 150Q56 12 192 6Q328 12 332 150Q316 40 192 34Q68 40 52 150Z" fill="#fff" /><path d="M0 0V540M384 0V540" stroke="#00000022" strokeWidth={5} /></g>; };
  return (
    <Svg bg="#e9d8c0">{seq(10).map(D)}<path d="M0 536H1920V546H0Z" fill="#8a7a68" opacity={0.5} /><Snow t={t} n={150} s={6} r={[3, 7]} /></Svg>
  );
};
