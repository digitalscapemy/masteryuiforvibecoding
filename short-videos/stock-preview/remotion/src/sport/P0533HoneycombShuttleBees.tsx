import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {rnd, arr, F, pts, Shuttle, Svg, LG, RG} from './bm';

const HX = (() => { const o: {x: number; y: number; r: number; c: number; p: number}[] = []; for (let j = -1; j < 9; j++) for (let i = -1; i < 13; i++) { const q = rnd(i * 31 + j * 7 + 99); o.push({x: i * 156 + (j % 2 ? 78 : 0), y: j * 135, r: 84, c: q(), p: q()}); } return o; })();
const hexD = (x: number, y: number, r: number) => pts(arr(6, (k) => [x + Math.cos((k / 6) * TAU + Math.PI / 6) * r, y + Math.sin((k / 6) * TAU + Math.PI / 6) * r]));
export const P0533HoneycombShuttleBees: React.FC = () => {
  const t = useT();
  const Bee: React.FC<{x: number; y: number; r: number; s: number; p: number; load?: boolean}> = ({x, y, r, s, p, load}) => <g transform={`translate(${F(x)} ${F(y)}) rotate(${F(r)}) scale(${s})`}>{[-1, 1].map((d) => <ellipse key={d} cx={-6} cy={d * 46} rx={28} ry={44 * (0.55 + 0.45 * Math.abs(wave(t, 30, p)))} fill="#fff" opacity={0.75} transform={`rotate(${d * -22} -6 0)`} />)}<ellipse cx={-10} cy={0} rx={56} ry={34} fill="#ffc62e" /><path d="M-34 -31Q-44 0 -34 31L-20 34Q-30 0 -20 -34ZM-4 -34Q-12 0 -4 34L12 31Q4 0 12 -31Z" fill="#2a1806" /><circle cx={48} cy={0} r={27} fill="#2a1806" /><circle cx={56} cy={-11} r={6} fill="#fff" /><circle cx={56} cy={11} r={6} fill="#fff" /><path d="M66 -14Q84 -24 92 -18M66 14Q84 24 92 18" stroke="#2a1806" strokeWidth={5} fill="none" strokeLinecap="round" />{load && <g transform="translate(76 0)"><Shuttle x={26} y={0} s={0.66} rot={180} tilt={0.3} spin={0.2} pal={{v: '#fff8e6', v2: '#f0cf8a', ln: '#b57a1c', band: '#2a1806'}} /></g>}</g>;
  return (
    <AbsoluteFill><Svg bg="#c9790f">
      <defs><RG id="h1" cx={0.4} cy={0.3} r={0.9} s={[[0, '#ffe38a'], [0.5, '#ffb52a'], [1, '#d9800f']]} /><RG id="h2" cx={0.5} cy={0.5} r={0.6} s={[[0, '#6b3605'], [1, '#8f4f0a']]} /><LG id="f" x2={1} y2={0} s={[[0, '#2a1806', 0], [0.55, '#2a1806', 0], [1, '#2a1806', 0.55]]} /></defs><rect width={W} height={H} fill="#e8981c" />
      {HX.map((h, i) => { const full = h.c < 0.42, sh = h.c > 0.66 && h.x < 1250, g = 0.5 + 0.5 * wave(t, 1, h.p + h.x / 1900); return <g key={i}><path d={hexD(h.x, h.y, 84)} fill="#f2ab2e" stroke="#c9790f" strokeWidth={9} /><path d={hexD(h.x, h.y, 68)} fill={full ? 'url(#h1)' : 'url(#h2)'} />{full && <g><path d={hexD(h.x, h.y, 68)} fill="#fff3b0" opacity={0.55 * g} /><path d={`M${h.x - 38} ${h.y - 22}Q${h.x - 20} ${h.y - 46} ${h.x + 6} ${h.y - 48}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.75} /></g>}{sh && <g><circle cx={h.x} cy={h.y} r={62} fill="#ffd25c" opacity={0.35 * g} /><Shuttle x={h.x} y={h.y + 22} s={1.05 + 0.05 * g} rot={90} tilt={0.35} spin={h.p * 6 + TAU * t / 16 * 2} pal={{v: '#fffaf0', v2: '#f2cf94', ln: '#b57a1c', band: '#c9790f', cork2: '#d9a95a'}} /></g>}</g>; })}
      <rect width={W} height={H} fill="url(#f)" />{arr(6, (i) => { const a = TAU * (t * (i % 2 ? 1 : 1) + i / 6), rx = 560 + i * 40, ry = 250 + (i % 3) * 50, x = 820 + Math.cos(a) * rx, y = 540 + Math.sin(a * 1) * ry + 50 * Math.sin(a * 3), dx = -Math.sin(a) * rx, dy = Math.cos(a) * ry + 150 * Math.cos(a * 3); return <Bee key={i} x={x} y={y} r={(Math.atan2(dy, dx) * 360) / TAU} s={0.95 + (i % 3) * 0.2} p={i / 6} load={i % 2 === 0} />; })}
    </Svg></AbsoluteFill>
  );
};
