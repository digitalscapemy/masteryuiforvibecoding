import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, fr, G, lerp, mix, seq, sm, Sv} from './P0601StartCorral';

/** Buku terowong kertas: lapisan lembah dengan laluan, bergerak parallax. */
export const P0768ValleyRouteTunnel: React.FC = () => {
  const t = useT(), px = Math.sin(TAU * t), py = Math.sin(TAU * t + 1.2), N = 7;
  // setiap lapisan: kertas berlubang; tepi lubang = bukit/pokok
  const hole = (k: number) => { const q = mulberry32(60 + k), f = k / (N - 1), rx = lerp(330, 860, f), ry = lerp(190, 470, f), cy = lerp(520, 540, f); return seq(44, (i) => { const a = (i / 44) * TAU, b = 1 + 0.07 * Math.sin(a * 3 + k * 1.7) + 0.05 * Math.sin(a * 7 + k) + (q() - 0.5) * 0.03, s = Math.sin(a); return [960 + Math.cos(a) * rx * b, cy + s * ry * b * (s > 0 ? 0.74 : 1)]; }); };
  const COL = ['#a9d9a0', '#7cc08a', '#4fa676', '#2f8a68', '#1f6e5a', '#175648', '#103f38'];
  const layer = (k: number) => { const f = (k + 1) / N, dx = -px * f * 46, dy = -py * f * 15, h = hole(k), d = `M-200 -200H2120V1280H-200Z` + sm(h, true), q = mulberry32(90 + k), e = h.filter((_, i) => i > 3 && i < 19), tree = (x: number, y: number, s: number, i: number, w: number) => <g key={i} transform={`translate(${x} ${y + 12}) rotate(${w}) scale(${s})`}><path d={i % 3 ? 'M-7 10V-26H7V10ZM-44 -20L0 -128L44 -20Z' : 'M-7 10V-40H7V10ZM0 -120C44 -120 50 -40 0 -34C-50 -40 -44 -120 0 -120Z'} /></g>; const T = <g fill={COL[k]}>{e.map(([x, y], i) => (k > 0 && i % 2 === k % 2 && Math.abs(x - 960) > lerp(150, 330, f)) ? tree(x, y, lerp(0.45, 1.5, f) * (0.8 + q() * 0.5), i, 2 * wave(t, 2, i * 0.2 + k * 0.1)) : null)}</g>; return <g key={k} transform={`translate(${dx} ${dy})`}><g transform={`translate(${5 + k * 2} ${9 + k * 3})`} fill="#07241f" opacity={0.3}><path d={d} fillRule="evenodd" /><g style={{}}>{e.map(() => null)}</g></g><path d={d} fillRule="evenodd" fill={COL[k]} />{T}<path d={sm(h, true)} fill="none" stroke={mix(COL[k], '#ffffff', 0.4)} strokeWidth={4} />
    {k > 0 && k < 6 && (() => { const s = k % 2 ? -1 : 1, i = s > 0 ? 9 : 14, [x, y] = h[i], z = lerp(0.5, 1.5, f); return <g transform={`translate(${x} ${y + 6}) scale(${z})`}><path d="M-4 8V-110H4V8Z" fill="#fbf1da" /><path d={`M4 -110Q34 ${-120 + 7 * wave(t, 3, k * 0.2)} 70 ${-102 + 7 * wave(t, 3, k * 0.2)}L4 -62Z`} fill="#e0452f" /></g>; })()}</g>; };
  const road = (u: number, e: number): [number, number] => { const k = Math.pow(u, 1.6); return [960 + 210 * Math.sin(u * 8 + 0.4) * (0.2 + k * 0.8) + e * (8 + 120 * k) - px * u * 34, 540 + k * 430 - py * u * 11]; }, R = (e: number) => seq(41, (i) => road(i / 40, e));
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#fbe3b0'], [0.5, '#fdf1d6'], [1, '#f5d9a8']]} /><G id="li" r a={[0.5, 0.45, 0.7]} s={[[0, '#fff3cf', 0.28], [0.6, '#fff3cf', 0], [1, '#04140f', 0.35]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={1060 + px * 6} cy={430} r={104} fill="#07241f" opacity={0.12} transform="translate(6 9)" /><circle cx={1060 + px * 6} cy={430} r={104} fill="#e0452f" /><circle cx={1060 + px * 6} cy={430} r={76} fill="#f07a55" />
      {seq(3, (i) => { const u = fr(t + i / 3), x = 500 + u * 900; return <g key={i} opacity={clamp(Math.sin(Math.PI * u) * 3)}><path d={`M${x} ${380 + i * 44}q-24 -2 -20 -20q6 -16 26 -12q14 -26 46 -16q28 -8 38 16q30 0 28 22q-4 10 -20 10Z`} fill="#fffaf0" stroke="#e9d3a4" strokeWidth={3} /></g>; })}
      <g transform={`translate(${px * 9} 0)`}><path d="M500 640L660 440L740 520L860 400L1000 560L1120 470L1400 640Z" fill="#8fb7a8" /><path d="M860 400L820 446L850 462L870 444L900 466L906 448ZM660 440L630 478L658 490L684 466Z" fill="#fffaf0" /></g>
      <path d={sm([[400, 600], [700, 560], [960, 580], [1250, 555], [1560, 610]]) + 'V1100H400Z'} fill="#c9e6ae" />
      {/* laluan kertas krim */}<path d={sm(R(-1)) + 'L' + sm(R(1).reverse()).slice(1) + 'Z'} fill="#07241f" opacity={0.25} transform="translate(5 9)" /><path d={sm(R(-1)) + 'L' + sm(R(1).reverse()).slice(1) + 'Z'} fill="#fbf1da" />{seq(13, (i) => { const u = fr((i + t * 4) / 13), e = Math.min(1, u + 0.028), a = road(u, -0.07), b = road(u, 0.07), c = road(e, 0.07), d = road(e, -0.07); return <path key={i} d={`M${a}L${b}L${c}L${d}Z`} fill="#e0452f" />; })}
      {seq(N, layer)}
      <rect width={W} height={H} fill="url(#li)" />
    </Sv>
  );
};
