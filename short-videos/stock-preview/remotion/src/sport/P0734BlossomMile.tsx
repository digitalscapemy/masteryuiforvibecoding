import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(841), BL = seq(520, () => { const a = r() * TAU, d = Math.sqrt(r()); return [Math.cos(a) * d, Math.sin(a) * d, r(), r()]; }), PT = seq(70, () => [r(), r(), r(), 1 + Math.floor(r() * 2), 7 + r() * 11]), WS = seq(26, () => [r() * W, r() * H, 120 + r() * 260, r()]);
const PK = ['#f7b3c6', '#fbd0da', '#f190ae', '#fde6ea', '#ea7f9f'];
/** Jalan berbunga ceri di tepi sungai, satu titik; cat air. */
export const P0734BlossomMile: React.FC = () => {
  const t = useT(), VX = 1060, VY = 560, N = 8;
  const tree = (k: number, side: number) => { const z = 1 - (k + fr(t * 2) ) / N + 1 / N * 0, u = Math.pow(fr((k + t * 2) / N), 2.3), s = lerp(0.1, 2.1, u), x = VX + side * lerp(64, 1560, u), y = VY + lerp(14, 560, u), sw = 2.2 * wave(t, 2, (k % 2) * 0.4); void z; const o = Math.min(1, fr((k + t * 2) / N) * 6) * Math.min(1, (1 - fr((k + t * 2) / N)) * 9), q0 = (((k % 2) * 53 + (side > 0 ? 260 : 0)) % 300); return {u, el: (
    <g key={`${k}${side}`} transform={`translate(${x} ${y}) scale(${s * (side > 0 ? 1 : -1)} ${s})`} opacity={o}>
      <ellipse cx={0} cy={4} rx={180} ry={22} fill="#e79ab2" opacity={0.3} />
      <path d="M-22 6C-10 -80 -24 -170 -10 -250L-70 -340L-58 -350L0 -276L10 -380H24L24 -270L84 -350L96 -342L30 -236C18 -150 26 -70 34 6Z" fill="#8a5c5f" /><path d="M8 4C14 -80 12 -170 20 -240L30 -236C18 -150 26 -70 34 6Z" fill="#6b4450" opacity={0.7} />
      <g transform={`rotate(${sw} 0 -250)`}>{[[-96, -390, 150], [70, -410, 160], [-10, -500, 170], [-170, -330, 96], [170, -340, 104]].map(([cx, cy, R], i) => <g key={i}><circle cx={cx} cy={cy} r={R} fill={PK[i % 3]} opacity={0.5} /><circle cx={cx + 18} cy={cy + 20} r={R * 0.8} fill={PK[(i + 2) % 5]} opacity={0.35} /></g>)}{BL.slice(q0, q0 + 84).map(([a, b, c, d], i) => { const m = [[-96, -390, 168], [70, -410, 176], [-10, -500, 186], [-170, -330, 112], [170, -340, 118]][i % 5]; return <ellipse key={i} cx={m[0] + a * m[2]} cy={m[1] + b * m[2]} rx={13 + c * 17} ry={10 + c * 13} fill={PK[Math.floor(d * 5)]} opacity={0.8} transform={`rotate(${d * 180} ${m[0] + a * m[2]} ${m[1] + b * m[2]})`} />; })}</g>
    </g>)}; };
  const T = [...seq(N, (k) => tree(k, -1)), ...seq(N, (k) => tree(k + 0.0, 1))].sort((a, b) => a.u - b.u);
  return (
    <Sv bg="#fdf8f2">
      <defs><G id="s" s={[[0, '#a9d3ea'], [0.6, '#dcedf2'], [1, '#fdf1ec']]} /><G id="w" s={[[0, '#bfe0ec'], [1, '#6fb2d2']]} /><G id="p" s={[[0, '#f7e6dc'], [1, '#e9c9bf']]} /></defs>
      <rect width={W} height={600} fill="url(#s)" />{WS.map(([x, y, s, p], i) => <ellipse key={i} cx={x + 20 * wave(t, 1, p)} cy={y * 0.5} rx={s} ry={s * 0.34} fill={p > 0.5 ? '#ffffff' : '#c3e0ee'} opacity={0.3} />)}
      <path d={sm([[-40, 520], [180, 440], [380, 490], [620, 400], [860, 480], [1060, 430], [1320, 490], [1560, 410], [1960, 500]]) + 'V620H-40Z'} fill="#a7c3d9" opacity={0.75} /><path d={sm([[-40, 550], [260, 500], [560, 545], [900, 505], [1240, 548], [1560, 500], [1960, 545]]) + 'V620H-40Z'} fill="#a9c9a4" opacity={0.8} />{seq(30, (i) => <circle key={i} cx={i * 68 - 10} cy={548 + 6 * Math.sin(i * 2)} r={22 + (i % 4) * 5} fill={PK[i % 4]} opacity={0.65} />)}
      {/* sungai kiri, tebing kanan */}
      <path d={`M${VX - 60} 562L-20 562V1100H-20V820Z`} fill="url(#w)" /><path d={`M${VX} 560L-20 1000V562H${VX}Z`} fill="url(#w)" />{seq(20, (i) => { const u = (i + 1) / 20, y = 570 + u * u * 400; return <path key={i} d={`M${fr(i * 0.618 + t * (i % 2 ? 1 : -1) * 0) * 700 * (1 - u * 0.4) + 20 * wave(t, 2, i * 0.3)} ${y * 0.72 + 165}q${30 + u * 60} ${-5 - u * 7} ${70 + u * 130} 0`} stroke="#ffffff" strokeWidth={2 + u * 5} opacity={0.6} fill="none" strokeLinecap="round" />; })}
      <path d={`M${VX - 4} 560L-700 1100H1960V560Z`} fill="#b9d8a0" /><path d={`M${VX - 4} 560L-700 1100H-420Z`} fill="#8fbb86" opacity={0.7} /><path d={`M${VX + 30} 560H1960V1100H1700Z`} fill="#cfe3b0" opacity={0.7} />
      <path d={`M${VX - 12} 560H${VX + 14}L1900 1100H-60Z`} fill="url(#p)" /><path d={`M${VX - 12} 560L-60 1100H30L${VX - 9} 560ZM${VX + 14} 560L1900 1100H1810L${VX + 11} 560Z`} fill="#f9f3ec" />
      {seq(9, (i) => { const a = fr((i + t * 4) / 9), b = Math.pow(a, 2.6), e = Math.pow(Math.min(1, a + 0.05), 2.6), y0 = VY + b * 560, y1 = VY + e * 560, w0 = 1 + b * 20, w1 = 1 + e * 20, x0 = lerp(VX, 920, b), x1 = lerp(VX, 920, e); return <path key={i} d={`M${x0 - w0} ${y0}H${x0 + w0}L${x1 + w1} ${y1}H${x1 - w1}Z`} fill="#fffdf9" />; })}
      {/* kelopak di jalan */}{seq(90, (i) => { const a = fr(i * 0.618 + t * 2 * 1), b = Math.pow(a, 2.4), q = fr(i * 0.377) * 2 - 1; return <ellipse key={i} cx={lerp(VX, 920 + q * 980, b)} cy={VY + 6 + b * 560} rx={1 + b * 17} ry={0.6 + b * 8} fill={PK[i % 5]} opacity={0.85} />; })}
      {/* gerbang kelopak: penanda mil bendera */}
      {T.map((a) => a.el)}
      {seq(6, (i) => { const a = fr((i + t * 2) / 6), b = Math.pow(a, 2.4), s = lerp(0.06, 1.2, b), x = lerp(VX + 24, 1700, b), y = VY + 6 + b * 560; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, (1 - a) * 9)}><path d="M-6 0V-300H6V0Z" fill="#8a5c5f" /><path d={`M6 -296C60 ${-310 + 14 * wave(t, 3, (i % 2) * 0.3)} 90 ${-270 + 12 * wave(t, 3, (i % 2) * 0.3)} 136 ${-286 + 14 * wave(t, 3, (i % 2) * 0.3 + 0.2)}L130 ${-216 + 14 * wave(t, 3, (i % 2) * 0.3 + 0.2)}C90 -200 60 -236 6 -218Z`} fill="#5fa8cf" opacity={0.9} /><circle cx={60} cy={-258} r={17} fill="#fdf8f2" /></g>; })}
      {PT.map(([x, p, q, n, s], i) => { const u = fr(p + t * n), X = x * 2200 - 140 + 90 * Math.sin(TAU * (u + q)) - u * 160, Y = u * 1160 - 40; return <path key={i} d={`M0 ${-s}C${s} ${-s} ${s} ${s * 0.6} 0 ${s}C${-s} ${s * 0.6} ${-s} ${-s} 0 ${-s}Z`} fill={PK[i % 5]} opacity={0.9} transform={`translate(${X} ${Y}) rotate(${360 * (u * 2 + q)}) scale(1 ${0.55 + 0.4 * Math.sin(TAU * (u * 3 + q))})`} />; })}
      <path d={`M0 ${H}`} opacity={0} />
    </Sv>
  );
};
