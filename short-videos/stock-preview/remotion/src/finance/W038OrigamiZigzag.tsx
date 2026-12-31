import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Origami: jalur kertas merah berlipat akordion menjadi anak panah zigzag menurun; lipatan membuka dan mengecut seperti bernafas. */
const r = mulberry32(238), FB = Array.from({length: 150}, () => ({x: r() * W, y: r() * H, l: 8 + r() * 26, a: r() * 180, o: 0.05 + r() * 0.1}));
export const W038OrigamiZigzag: React.FC = () => {
  const t = useT(), n = 8, op = 0.5 + 0.5 * Math.sin(TAU * t - 0.6);
  const th = Array.from({length: n}, (_, i) => 0.5 + 0.5 * Math.sin(TAU * (t - i * 0.045) - 0.6)); // bukaan setiap panel
  // panel berselang menaik & menurun; panjang diunjurkan mengecil bila berlipat
  let x = 300, y = 250; const J: number[][] = [[x, y]];
  th.forEach((o, i) => { const L = i % 2 ? 118 : 228, dx = L * (0.62 + 0.3 * o), dy = (i % 2 ? -1 : 1) * L * (0.86 - 0.36 * o); x += dx; y += dy + 16; J.push([x, y]); });
  const w = [96, 74], off = [w[0], -w[1]]; // lebar jalur dalam pandangan serong
  const q = (a: number[], b: number[]) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${b[0] + off[0]} ${b[1] + off[1]}L${a[0] + off[0]} ${a[1] + off[1]}Z`;
  const E = J[n], P = J[n - 1], a = Math.atan2(E[1] - P[1] + 170, E[0] - P[0] + 110), hd = 250, hw = 170;
  const tip = [E[0] + off[0] / 2 + Math.cos(a) * hd, E[1] + off[1] / 2 + Math.sin(a) * hd], c = [E[0] + off[0] / 2, E[1] + off[1] / 2], pr = [Math.sin(a), -Math.cos(a)], fl = 0.75 + 0.25 * op, l = [c[0] - pr[0] * hw * fl, c[1] - pr[1] * hw * fl], rr = [c[0] + pr[0] * hw * fl, c[1] + pr[1] * hw * fl];
  const sh = (p: number[]) => [p[0] + 34, p[1] + 74];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 36% 30%, #f7f6f3 0%, #e6e4df 55%, #c9c6bf 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w38a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6d5c" /><stop offset="1" stopColor="#e23a33" /></linearGradient><linearGradient id="w38b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b3211f" /><stop offset="1" stopColor="#8f1518" /></linearGradient>
        </defs>
        {FB.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} 4 ${f.l} 0`} stroke="#7d7a72" strokeWidth={1.8} fill="none" opacity={f.o * 2} />)}
        <g fill="#5a5750" opacity={0.2}>{th.map((_, i) => <path key={i} d={q(sh(J[i]), sh(J[i + 1]))} />)}<path d={`M${sh(tip)}L${sh(l)}L${sh(rr)}Z`} /></g><g fill="#5a5750" opacity={0.14} transform="translate(12 26)">{th.map((_, i) => <path key={i} d={q(sh(J[i]), sh(J[i + 1]))} />)}<path d={`M${sh(tip)}L${sh(l)}L${sh(rr)}Z`} /></g>
        {th.map((o, i) => { const up = i % 2, A = J[i], B = J[i + 1]; return <g key={i}><path d={q(A, B)} fill={up ? 'url(#w38b)' : 'url(#w38a)'} /><path d={q(A, B)} fill={up ? '#fff' : '#000'} opacity={up ? 0.16 * o : 0.14 * (1 - o)} /><path d={`M${B[0]} ${B[1]}l${off[0]} ${off[1]}`} stroke={up ? '#ffb0a2' : '#6d0f12'} strokeWidth={3.5} opacity={0.8} /><path d={`M${A[0] + off[0] * 0.5} ${A[1] + off[1] * 0.5}L${B[0] + off[0] * 0.5} ${B[1] + off[1] * 0.5}`} stroke="#fff" strokeWidth={2} strokeDasharray="12 10" opacity={up ? 0.15 : 0.35} /></g>; })}
        <path d={`M${tip}L${l}L${c}Z`} fill="url(#w38b)" /><path d={`M${tip}L${rr}L${c}Z`} fill="url(#w38a)" /><path d={`M${l}L${c}L${c[0] - Math.cos(a) * 46} ${c[1] - Math.sin(a) * 46}Z`} fill="#7c1013" /><path d={`M${rr}L${c}L${c[0] - Math.cos(a) * 46} ${c[1] - Math.sin(a) * 46}Z`} fill="#c92e29" /><path d={`M${c}L${tip}`} stroke="#ffb0a2" strokeWidth={4} opacity={0.8} />
        {[[1500, 170, 1, 0], [1680, 300, 0.7, 0.3], [170, 830, 0.8, 0.6]].map(([X, Y, s, p], i) => <g key={i} transform={`translate(${X} ${Y + 14 * wave(t, 2, p)}) rotate(${14 * wave(t, 1, p) + i * 30}) scale(${s})`}><path d="M14 36L84 66L30 120Z" fill="#5a5750" opacity={0.18} /><path d="M0 -60L56 30L0 12Z" fill="#fdfcfa" /><path d="M0 -60L-56 30L0 12Z" fill="#d6d3cc" /><path d="M0 12L56 30L-56 30Z" fill="#b9b5ac" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
