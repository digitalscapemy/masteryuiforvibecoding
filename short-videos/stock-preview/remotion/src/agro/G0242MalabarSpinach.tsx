import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const blob = (rx: number, ry: number, seed: number, amp = 0.08, n = 12) => { const r = mulberry32(seed); return sm(R(n).map((i) => { const k = 1 + (r() - 0.5) * 2 * amp, a = (i / n) * TAU; return [rx * k * Math.cos(a), ry * k * Math.sin(a)]; }), true); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0242MalabarSpinach: React.FC = () => {
  const t = useT(), r = mulberry32(23), sh = t * 2;
  const Lf = ({s}: {s: number}) => <g transform={`scale(${s})`}><path d="M0 6C-46 20 -96 -20 -86 -70C-76 -116 -30 -128 0 -164C30 -128 76 -116 86 -70C96 -20 46 20 0 6Z" fill="#1d6a52" stroke="#fbf0d4" strokeWidth={7} /><path d="M0 6V-142M0 -14C-30 -24 -54 -44 -66 -70M0 -14C30 -24 54 -44 66 -70M0 -60C-20 -72 -34 -88 -42 -104M0 -60C20 -72 34 -88 42 -104" stroke="#fbf0d4" strokeWidth={5} fill="none" />{R(10).map((i) => <circle key={i} cx={(i % 2 ? 1 : -1) * (22 + (i * 11) % 34)} cy={-24 - (i * 19) % 84} r={3.6} fill="#8fd1a0" />)}</g>;
  return (
    <Svg bg="#f6e6c4">
      <defs><pattern id="d" width={60} height={60} patternUnits="userSpaceOnUse"><circle cx={15} cy={15} r={4} fill="#c79a5b" /><circle cx={45} cy={45} r={4} fill="#c79a5b" /><path d="M45 7l8 8l-8 8l-8 -8ZM15 37l8 8l-8 8l-8 -8Z" fill="none" stroke="#d9b680" strokeWidth={2.5} /></pattern></defs>
      <rect width={W} height={H} fill="url(#d)" opacity={0.6} /><rect width={130} height={H} fill="#4d1f5e" />{R(10).map((i) => <g key={i} transform={`translate(65 ${fr(i / 9 + t / 9 * 2) * 1215 - 70})`}><path d="M0 -58L46 0L0 58L-46 0Z" fill="#8a3f9c" stroke="#fbf0d4" strokeWidth={6} /><path d="M0 -26L20 0L0 26L-20 0Z" fill="#e0a640" /></g>)}<path d="M130 0V1080" stroke="#fbf0d4" strokeWidth={9} />
      {R(9).map((i) => { const q = fr(t + i / 9), x = 290 + ((i * 211) % 820); return <path key={i} d={blob(70, 62, i + 2, 0.24, 11)} transform={`translate(${x} ${300 + ((i * 173) % 700)}) scale(${0.2 + q * 1.2})`} fill="#a04fb0" opacity={0.42 * Math.sin(q * Math.PI)} />; })}
      <rect x={676} y={-20} width={34} height={1120} fill="#8c5a30" stroke="#fbf0d4" strokeWidth={6} />{R(14).map((i) => <path key={i} d={`M684 ${i * 80 + 20}q9 14 18 0`} stroke="#fbf0d4" strokeWidth={4} fill="none" />)}
      {(() => { const pt = (y: number) => [693 + Math.cos(y / 70 + sh * TAU) * 78, y], front: string[] = [], back: string[] = []; for (let y = -20; y < 1100; y += 9) { const a = y / 70 + sh * TAU; (Math.sin(a) > 0 ? front : back).push(`M${pt(y)}L${pt(y + 10)}`); } return <><path d={back.join('')} stroke="#7a2f86" strokeWidth={13} strokeLinecap="round" /><rect x={676} y={-20} width={34} height={1120} fill="#8c5a30" stroke="#fbf0d4" strokeWidth={6} /><path d={front.join('')} stroke="#fbf0d4" strokeWidth={27} strokeLinecap="round" /><path d={front.join('')} stroke="#a83f86" strokeWidth={15} strokeLinecap="round" /></>; })()}
      {R(12).map((i) => { const per = 70 * TAU, y = (((i * per) / 2 - sh * per) % (per * 6) + per * 6) % (per * 6); const Y = y - per; if (Y < -240 || Y > 1320) return null; const s = i % 2 ? -1 : 1; const X = 693 + s * 78; return <g key={i} transform={`translate(${X} ${Y})`}><path d={`M0 0Q${s * 50} -20 ${s * 96} -14`} stroke="#fbf0d4" strokeWidth={17} fill="none" /><path d={`M0 0Q${s * 50} -20 ${s * 96} -14`} stroke="#a83f86" strokeWidth={8} fill="none" /><g transform={`translate(${s * 92} -14) rotate(${s * 74 + wave(t, 2, i * 0.5) * 7})`}><Lf s={1.3} /></g><path d={`M${s * 10} 6C${s * 50} 40 ${s * 90} 50 ${s * 150} 130`} stroke="#a83f86" strokeWidth={8} fill="none" />{R(8).map((j) => <circle key={j} cx={s * (36 + j * 15) + (j % 2 ? 13 : -13)} cy={34 + j * j * 1.3 + j * 3 + (j % 2 ? -9 : 11)} r={15} fill={j > 5 ? '#4fa06a' : '#5a1f74'} stroke="#fbf0d4" strokeWidth={5} />)}</g>; })}
      {R(46).map((i) => { let x = r() * W, y = r() * H, d = `M${x} ${y}`; R(5).forEach(() => { x += (r() - 0.5) * 120; y += (r() - 0.3) * 80; d += `L${x} ${y}`; }); return <path key={i} d={d} stroke="#4d1f5e" strokeOpacity={0.28} strokeWidth={1.6} fill="none" />; })}
    </Svg>
  );
};
