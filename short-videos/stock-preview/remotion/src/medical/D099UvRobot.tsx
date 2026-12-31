import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
/** Kotak isometrik: sudut x,y,z, saiz w (x), d (y), h (z); c = [atas, kiri, kanan]. */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string[]; o?: number}> = ({x, y, z = 0, w, d, h, c, o}) => (
  <g opacity={o}>
    <path d={P([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[1]} stroke={c[1]} strokeWidth={0.7} />
    <path d={P([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={c[2]} stroke={c[2]} strokeWidth={0.7} />
    <path d={P([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={c[0]} stroke={c[0]} strokeWidth={0.7} />
  </g>
);

/** Robot pembasmi kuman UV meluncur antara dua baris katil; sinar ungu menerangi objek berhampiran. */
export const D099UvRobot: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(TAU * t), rx = 330, ry = 130 + 430 * u, [px, py] = iso(rx, ry), lit = (x: number, y: number) => Math.exp(-((x - rx) ** 2 + (y - ry) ** 2) / 42000), v = 0.85 + 0.15 * wave(t, 12);
  const Bd: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => { const l = lit(x + 100, y + 50), c = (a: string) => mix(a, '#c79bff', 0.75 * l); return <g>{[[8, 8], [180, 8], [8, 84], [180, 84]].map(([a, b], i) => <Bx key={i} x={x + a} y={y + b} w={9} d={9} h={34} c={[c('#3f4a86'), c('#2c3568'), c('#222a56')]} />)}<Bx x={x} y={y} z={34} w={200} d={100} h={12} c={[c('#5a68b0'), c('#3a4584'), c('#2c3568')]} /><Bx x={x + 4} y={y + 4} z={46} w={192} d={92} h={18} c={[c('#8f9fe0'), c('#5f6fb8'), c('#4a5898')]} /><Bx x={x + (f ? 140 : 10)} y={y + 18} z={64} w={46} d={64} h={13} c={[c('#b5c2f5'), c('#7f8fd0'), c('#6675b5')]} /><Bx x={x + (f ? 4 : 66)} y={y + 2} z={64} w={130} d={96} h={9} c={[c('#4f8fc0'), c('#356a98'), c('#29567e')]} /><Bx x={x + (f ? 196 : -8)} y={y} z={34} w={9} d={100} h={78} c={[c('#8f9fe0'), c('#3a4584'), c('#4a5898')]} /></g>; };
  const items = [...N(4).flatMap((i) => [{k: 100 + i * 180 + 0, el: <Bd key={`a${i}`} x={0} y={40 + i * 170} f={0} />}, {k: 560 + i * 180, el: <Bd key={`b${i}`} x={470} y={40 + i * 170} f={1} />}]), {k: rx + ry + 40, el: null as React.ReactNode}];
  const Robot = <g key="r" transform={`translate(${px} ${py})`}>
    <ellipse cx={0} cy={6} rx={74} ry={40} fill="#0a0618" opacity={0.6} /><path d="M-60 -14V6Q-58 34 0 38Q58 34 60 6V-14Z" fill="#c9c4e8" /><ellipse cx={0} cy={-14} rx={60} ry={32} fill="#f4f1ff" /><path d="M-60 -2Q-56 26 0 30Q56 26 60 -2" stroke="#8a5cff" strokeWidth={7} fill="none" /><circle cx={26} cy={12} r={6} fill="#6dffd0" opacity={0.4 + 0.6 * pulse(mod(t * 5), 0.5, 0.2)} />
    <rect x={-15} y={-250} width={30} height={236} rx={9} fill="#d5cfee" />{[-31, -17, 0, 17, 31].map((x, i) => <g key={i}><rect x={x - 6} y={-240 + Math.abs(i - 2) * -5} width={12} height={216} rx={6} fill="#e9d5ff" /><rect x={x - 3} y={-236 + Math.abs(i - 2) * -5} width={5} height={208} rx={3} fill="#fff" /></g>)}<ellipse cx={0} cy={-250} rx={44} ry={20} fill="#f4f1ff" /><path d="M-44 -262V-250A44 20 0 0 0 44 -250V-262Z" fill="#c9c4e8" /><ellipse cx={0} cy={-264} rx={44} ry={20} fill="#fff" /><ellipse cx={0} cy={-278} rx={17} ry={8} fill="#8a5cff" /></g>;
  return (
    <Sv bg="#0d0a26">
      <defs><R id="bg" cx={0.5} cy={0.45} r={0.8} s="0 #2a1f66, .55 #171240, 1 #0a0820" /><R id="uv" s="0 #d9b0ff .95, .25 #a05cff .6, .6 #6a2cff .22, 1 #6a2cff 0" /><R id="fl" s="0 #e2c4ff .9, .4 #9a5cff .5, 1 #6a2cff 0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <g transform="translate(960 250) scale(1.12)">
        <path d={P([iso(-40, 0), iso(720, 0), iso(720, 740), iso(-40, 740)])} fill="#0a0820" transform="translate(0 26)" /><path d={P([iso(-40, 0), iso(720, 0), iso(720, 740), iso(-40, 740)])} fill="#231b58" />{N(11).map((i) => <path key={i} d={`M${iso(-40 + i * 76, 0).join(' ')}L${iso(-40 + i * 76, 740).join(' ')}M${iso(-40, i * 74).join(' ')}L${iso(720, i * 74).join(' ')}`} stroke="#3a2f86" strokeWidth={2} />)}
        <Bx x={-60} y={-20} w={20} d={760} h={150} c={['#4a3fa0', '#2a2270', '#33297f']} /><Bx x={-40} y={-20} w={760} d={20} h={150} c={['#4a3fa0', '#33297f', '#2a2270']} />{[60, 230, 400, 570].map((y, i) => <path key={i} d={P([iso(-39, y, 60), iso(-39, y + 90, 60), iso(-39, y + 90, 116), iso(-39, y, 116)])} fill={mix('#141040', '#a05cff', 0.6 * lit(60, y))} />)}
        <path d={`M${iso(330, 60).join(' ')}L${iso(330, 640).join(' ')}`} stroke="#8a5cff" strokeWidth={6} strokeDasharray="16 16" strokeDashoffset={-t * 32 * 10} opacity={0.6} strokeLinecap="round" />
        <ellipse cx={px} cy={py + 6} rx={430} ry={240} fill="url(#fl)" opacity={0.75 * v} />
        {items.map((q) => q.el ? q : {...q, el: Robot}).sort((a, b) => a.k - b.k).map((q, i) => <g key={i}>{q.el}</g>)}
        <circle cx={px} cy={py - 130} r={420} fill="url(#uv)" opacity={0.55 * v} />
      </g>
      {L(44, 8, (r, i) => { const p = mod(r() + t * (1 + (i % 2))), x = r() * W, y = 1000 - p * 900, d = Math.hypot(x - 960 - px * 1.12, y - 250 - py * 1.12 + 140); return <circle key={i} cx={x} cy={y} r={2 + r() * 3} fill="#e2c4ff" opacity={0.85 * Math.exp(-((d / 420) ** 2)) * Math.sin(Math.PI * p)} />; })}
    </Sv>
  );
};
