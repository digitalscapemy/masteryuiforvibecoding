import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(821), ST = seq(120, () => [r() * W, r() * H, 1.5 + r() * 4, r()]), CX = 960, CY = 560, R = 300;
const torn = (rad: number, n: number, j: number, s: number) => { const q = mulberry32(s); return seq(n, (i) => { const a = (i / n) * TAU, d = rad + (q() - 0.5) * j; return [Math.cos(a) * d, Math.sin(a) * d]; }); };
const pth = (p: number[][]) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + 'Z', PL = pth(torn(R, 120, 9, 3)), PL2 = pth(torn(R + 9, 120, 12, 4)), HILL = pth(torn(R, 140, 9, 5).map((p, i) => { const a = (i / 140) * TAU, h = 1 + 0.045 * Math.sin(a * 5 + 1) + 0.03 * Math.sin(a * 9); return [p[0] * h, p[1] * h]; }));
/** Planet laluan 24 jam: separuh siang separuh malam berputar; kolaj kertas. */
export const P0732DayNightUltra: React.FC = () => {
  const t = useT(), rot = t * 360, P = (a: number, d: number): [number, number] => [CX + Math.cos(a) * d, CY + Math.sin(a) * d];
  // setiap objek di permukaan: warna ikut sudut skrin (kanan = siang, kiri = malam)
  const at = (k: number, el: (day: number) => React.ReactNode, key: string, d = R + 2) => { const a = TAU * (k + t), dx = Math.cos(a), day = Math.max(0, Math.min(1, dx * 2.4 + 0.5)); const [x, y] = P(a, d); return <g key={key} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`}>{el(day)}</g>; };
  const mx = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), k))).join(',')})`; };
  const Sh = ({d, c}: {d: string; c: string}) => <><path d={d} fill="#0a1230" opacity={0.28} transform="translate(5 6)" /><path d={d} fill={c} /></>;
  const tree = (s: number) => (day: number) => <g transform={`scale(${s})`}><path d="M-7 6V-40H7V6Z" fill={mx('#3b2c50', '#8f5a38', day)} /><Sh d="M-44 -26L-20 -66L-34 -64L-12 -102L-24 -100L2 -150L26 -102L14 -102L36 -64L22 -66L46 -26Z" c={mx('#24406e', '#3fa069', day)} /></g>;
  const hut = (day: number) => <g><Sh d="M-52 6V-58H52V6Z" c={mx('#5a4a86', '#fff3dc', day)} /><Sh d="M-68 -50L0 -112L70 -50Z" c={mx('#8f3f6e', '#f0603f', day)} /><path d="M-16 6V-34H16V6Z" fill={mx('#ffd766', '#8f5a38', day)} /><path d="M26 -46h18v18h-18ZM-44 -46h18v18h-18Z" fill={mx('#ffd766', '#8fd0e8', day)} /></g>;
  const gate = (day: number) => <g><Sh d="M-84 8V-132Q-84 -156 -58 -156H58Q84 -156 84 -132V8H56V-112H-56V8Z" c={mx('#c9492f', '#ff8a2a', day)} />{seq(8, (i) => <path key={i} d={`M${-56 + i * 14} -142h14v11h-14Z`} fill={i % 2 ? '#fff6e6' : '#1a2450'} />)}{seq(8, (i) => <path key={i} d={`M${-56 + i * 14} -131h14v11h-14Z`} fill={i % 2 ? '#1a2450' : '#fff6e6'} />)}</g>;
  const cp = (c: string) => (day: number) => <g><path d="M-4 6V-92H4V6Z" fill={mx('#8f86b5', '#7a4a30', day)} /><Sh d={`M4 -92L${60} ${-74 + 5 * wave(t, 6)}L4 -52Z`} c={c} /></g>;
  return (
    <Sv bg="#16205a">
      {/* langit: separuh malam, separuh siang, sempadan koyak tetap */}
      <path d={'M0 0H960' + seq(28, (i) => `L${960 + 22 * Math.sin(i * 2.1) + 9 * Math.sin(i * 5)} ${i * 40}`).join('') + 'V1080H0Z'} fill="#16205a" /><g><path d={'M1940 -20H960' + seq(28, (i) => `L${950 + 22 * Math.sin(i * 2.1) + 9 * Math.sin(i * 5)} ${i * 40}`).join('') + 'V1100H1940Z'} fill="#0a1230" opacity={0.35} transform="translate(-9 0)" /><path d={'M1940 -20H960' + seq(28, (i) => `L${960 + 22 * Math.sin(i * 2.1) + 9 * Math.sin(i * 5)} ${i * 40}`).join('') + 'V1100H1940Z'} fill="#ffb45e" /></g>
      {[[620, '#ffc77c'], [480, '#ffd89a'], [390, '#ffe9c0']].map(([d, c], i) => <path key={i} d={`M960 ${CY - +d}A${d} ${d} 0 0 1 960 ${CY + +d}Z`} fill={c as string} />)}{[[620, '#1f2c70'], [480, '#2a3a86'], [390, '#37499c']].map(([d, c], i) => <path key={i} d={`M960 ${CY - +d}A${d} ${d} 0 0 0 960 ${CY + +d}Z`} fill={c as string} />)}
      {ST.filter((s) => s[0] < 900).map(([x, y, s, p], i) => <path key={i} d={`M${x} ${y - s * 2}L${x + s * 0.6} ${y - s * 0.6}L${x + s * 2} ${y}L${x + s * 0.6} ${y + s * 0.6}L${x} ${y + s * 2}L${x - s * 0.6} ${y + s * 0.6}L${x - s * 2} ${y}L${x - s * 0.6} ${y - s * 0.6}Z`} fill="#fff3c8" opacity={0.55 + 0.45 * wave(t, 2, p)} />)}
      <g transform={`translate(250 230) rotate(${6 * wave(t, 1)})`}><path d="M40 -96A100 100 0 1 0 84 60A82 82 0 1 1 40 -96Z" fill="#0a1230" opacity={0.3} transform="translate(8 9)" /><path d="M40 -96A100 100 0 1 0 84 60A82 82 0 1 1 40 -96Z" fill="#fff0c2" /></g>
      <g transform={`translate(1660 240) rotate(${t * 30})`}>{seq(12, (i) => <path key={i} d="M-15 -112L0 -164L15 -112Z" fill="#f0603f" transform={`rotate(${i * 30})`} />)}<circle r={98} fill="#fff6e6" /><circle r={84} fill="#ff8a2a" /></g>
      {seq(3, (i) => { const x = 1330 + i * 210 + 34 * wave(t, 1, i / 3), y = [880, 150, 720][i]; return <g key={i} transform={`translate(${x} ${y})`}><Sh d="M-90 20Q-96 -18 -54 -18Q-38 -58 6 -44Q44 -64 64 -20Q100 -14 92 20Z" c="#fff6e6" /></g>; })}
      {/* planet */}
      {seq(5, (i) => at(i / 5 + 0.07, tree(0.9 + (i % 3) * 0.16), `t${i}`))}{seq(5, (i) => at(i / 5 + 0.115, tree(0.66), `u${i}`))}{at(0.2, hut, 'h')}{at(0.66, hut, 'h2')}{at(0.95, gate, 'g')}{[0.02, 0.33, 0.45, 0.58, 0.82].map((k, i) => at(k, cp(['#ffd24a', '#ff6b5e', '#4fc1d8', '#ffd24a', '#ff6b5e'][i]), `c${i}`))}
      <g transform={`translate(${CX} ${CY})`}><path d={PL2} fill="#0a1230" opacity={0.3} transform="translate(10 12)" /><g transform={`rotate(${rot})`}><path d={HILL} fill="#f6efe0" transform="scale(1.018)" /><path d={HILL} fill="#4fae74" /><path d={PL} fill="#2f8f66" transform="scale(.9)" /></g>
        <circle r={222} fill="none" stroke="#f6e3b8" strokeWidth={58} /><g transform={`rotate(${rot})`}><circle r={222} fill="none" stroke="#d9924a" strokeWidth={9} strokeDasharray="44 25.74" />{seq(5, (i) => <path key={i} d={pth(torn(30 + (i % 2) * 14, 14, 9, 40 + i))} fill={i % 2 ? '#4fa8d8' : '#7fcb7a'} transform={`rotate(${i * 72}) translate(120 0)`} />)}</g>
        <path d={`M0 ${-R * 1.04}A${R * 1.04} ${R * 1.04} 0 0 0 0 ${R * 1.04}Z`} fill="#121a55" opacity={0.5} />
        {/* pelari = jejak lampu/kon bergerak bertentangan */}{seq(9, (i) => { const a = -TAU * (i / 9 + t), x = Math.cos(a) * 222, y = Math.sin(a) * 222, n = x < 0; return <g key={i} transform={`translate(${x} ${y})`}>{n && <circle r={34} fill="#ffe28a" opacity={0.35} />}<circle r={15} fill={n ? '#fff3b0' : ['#f0603f', '#1a2450', '#ff8a2a'][i % 3]} /><circle r={6} fill={n ? '#ffb400' : '#fff6e6'} /></g>; })}
        <circle r={56} fill="#fff6e6" /><circle r={46} fill="#1a2450" /><path d="M0 0m0 -46a46 46 0 0 1 0 92Z" fill="#ff8a2a" />{seq(12, (i) => <path key={i} d="M0 -40V-32" stroke="#fff6e6" strokeWidth={4} transform={`rotate(${i * 30})`} />)}<path d="M0 8V-34" stroke="#fff6e6" strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 720})`} /><path d="M0 6V-22" stroke="#fff6e6" strokeWidth={8} strokeLinecap="round" transform={`rotate(${rot})`} /><circle r={6} fill="#fff6e6" /></g>
      <path d={sm([[0, H]])} />{void fr}
    </Sv>
  );
};
