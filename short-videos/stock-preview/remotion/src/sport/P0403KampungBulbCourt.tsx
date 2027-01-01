import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {lerp, rnd, arr, F, pts, Shuttle, camera, d3, linesD, floorD, netD, at3, Svg, LG, RG, V3} from './bm';

const cam = camera([-11, 0.4, 3.1], [0, 0, 1.9], 50);
const ST = (() => { const q = rnd(8); return arr(90, () => [q() * W, q() * 520, 0.8 + q() * 1.8, q()]); })();
const MO = (() => { const q = rnd(2); return arr(16, (i) => ({i: i % 8, r: 18 + q() * 42, k: 2 + Math.floor(q() * 4), p: q(), e: 0.3 + q() * 0.6})); })();
const Palm: React.FC<{x: number; y: number; s: number; t: number; p: number; c: string}> = ({x, y, s, t, p, c}) => { const w = wave(t, 1, p) * 8; return <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}><path d={`M-9 0C-16 -150 10 -290 ${40 + w} -400L${54 + w} -398C30 -280 8 -150 12 0Z`} /><g transform={`translate(${47 + w} -400)`}>{[-195, -165, -128, -95, -60, -28, 8, 32].map((a, i) => <g key={i} transform={`rotate(${a + 4 * wave(t, 2, p + i * 0.11)})`}><path d="M0 -5C60 -42 130 -38 196 30C150 18 150 30 138 12C132 28 120 24 112 4C104 22 92 18 84 0C76 18 62 14 56 -2C46 14 30 10 0 6Z" /></g>)}<circle r={13} cx={-10} cy={10} /><circle r={13} cx={12} cy={12} /></g></g>; };
export const P0403KampungBulbCourt: React.FC = () => {
  const t = useT(), n = netD(cam, (u, v) => 0.05 * wave(t, 1, u) * v, 44, 7);
  const poles: V3[] = [[-4.4, 4.5, 0], [5.8, 4.3, 0], [5.8, -4.3, 0], [-4.4, -4.5, 0]];
  const top = poles.map((p) => cam.p([p[0], p[1], 3.5]));
  const wire = (a: number[], b: number[], u: number, k: number) => [lerp(a[0], b[0], u) + 5 * wave(t, 1, k) * Math.sin(Math.PI * u), lerp(a[1], b[1], u) + Math.sin(Math.PI * u) * 72];
  const runs = [[3, 2], [2, 1], [1, 0]] as const;
  const bulbs = runs.flatMap(([a, b], k) => arr(k === 1 ? 4 : 6, (i) => wire(top[a], top[b], (i + 0.6) / (k === 1 ? 4.2 : 6.2), k / 3)));
  return (
    <AbsoluteFill><Svg>
      <defs><LG id="s" s={[[0, '#0c1238'], [0.6, '#25306b'], [1, '#5a4f86']]} /><LG id="e" s={[[0, '#6d4a2e'], [1, '#a8713c']]} /><RG id="b" s={[[0, '#fff3c4', 1], [0.18, '#ffd36b', 0.65], [1, '#ffb43d', 0]]} /><RG id="l" s={[[0, '#ffdf8a', 0.75], [1, '#ffb850', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {ST.map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={s[2]} fill="#fff" opacity={0.45 + 0.4 * wave(t, 1 + (i % 3), s[3])} />)}
      <circle cx={1610} cy={170} r={58} fill="#fff4d6" /><circle cx={1588} cy={158} r={52} fill="#131a48" opacity={0.92} />
      <path d={`M0 640C200 560 420 600 640 570C900 540 1120 600 1400 560C1620 530 1800 590 ${W} 560V800H0Z`} fill="#1a2250" />
      <Palm x={150} y={800} s={1.25} t={t} p={0} c="#0d1436" /><Palm x={400} y={770} s={0.85} t={t} p={0.3} c="#141c46" /><Palm x={1790} y={790} s={1.15} t={t} p={0.55} c="#0d1436" /><Palm x={1180} y={720} s={0.62} t={t} p={0.8} c="#182050" />
      <g transform="translate(1360 560)"><path d="M10 150V210M70 150V210M150 150V210M230 150V210M290 150V210" stroke="#1b1630" strokeWidth={11} /><path d="M-6 40H306V156H-6Z" fill="#4b2f3c" /><path d={arr(8, (i) => `M-6 ${54 + i * 14}H306`).join('')} stroke="#38222f" strokeWidth={3} /><path d="M-40 46L60 -56H250L344 46Z" fill="#2a1e38" /><path d="M60 -56H250L262 -44H50Z" fill="#413154" />{[30, 120, 226].map((x, i) => <g key={i}><rect x={x} y={66} width={46} height={62} fill="#ffc65c" opacity={0.85 + 0.1 * wave(t, 2, i / 3)} /><path d={`M${x + 23} 66V128M${x} 97H${x + 46}`} stroke="#4b2f3c" strokeWidth={4} /></g>)}</g>
      <path d={`M0 745C400 715 1500 715 ${W} 745V${H}H0Z`} fill="#3b3a2c" /><path d={floorD(cam, 1.6)} fill="url(#e)" />
      <ellipse cx={W / 2} cy={850} rx={980} ry={210} fill="url(#l)" /><path d={linesD(cam, 1.5)} fill="#fff2da" opacity={0.9} />
      {poles.slice(1, 3).map((p, i) => <path key={i} d={d3(cam, [p, [p[0], p[1], 3.5]], false)} stroke="#b58a45" strokeWidth={cam.px(p) * 0.09} />)}
      <path d={n.mesh} stroke="#f5e9cf" strokeWidth={1.1} opacity={0.65} fill="none" /><path d={n.post} stroke="#c99b52" strokeWidth={n.pw * 1.7} strokeLinecap="round" /><path d={n.tape} fill="#fffaf0" />
      {[poles[0], poles[3]].map((p, i) => <path key={i} d={d3(cam, [p, [p[0], p[1], 3.55]], false)} stroke="#d0a057" strokeWidth={cam.px(p) * 0.09} strokeLinecap="round" />)}
      {runs.map(([a, b], k) => <path key={k} d={pts(arr(21, (i) => wire(top[a], top[b], i / 20, k / 3)), false)} stroke="#0a0c20" strokeWidth={3} fill="none" />)}
      {bulbs.map((b, i) => <g key={i}><circle cx={b[0]} cy={b[1] + 16} r={112 + 5 * wave(t, 3, i * 0.21)} fill="url(#b)" /><rect x={b[0] - 5} y={b[1] - 2} width={10} height={10} fill="#3a2a20" /><circle cx={b[0]} cy={b[1] + 17} r={11} fill="#fffbe8" /></g>)}
      {MO.map((m, i) => { const b = bulbs[(m.i * 2) % bulbs.length], a = TAU * (m.k * t + m.p), x = b[0] + Math.cos(a) * m.r, y = b[1] + 16 + Math.sin(a) * m.r * m.e; return <path key={i} d={`M${F(x)} ${F(y)}l-8 ${F(-5 - 4 * wave(t, 40, m.p))}l3 7ZM${F(x)} ${F(y)}l8 ${F(-5 - 4 * wave(t, 40, m.p))}l-3 7Z`} fill="#fff3d0" />; })}
      <Shuttle {...at3(cam, [-5.4, 1.5, 0.1], [0.3, 1, -0.45], 3.4)} spin={0.3} pal={{v: '#fff6de', v2: '#c9a877', band: '#c8402e'}} />
    </Svg></AbsoluteFill>
  );
};
