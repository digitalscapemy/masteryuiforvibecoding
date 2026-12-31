import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const MAP = ['.......nnnnnn.......', '.....nnnnnnnnnn.....', '....nnn......nnn....', '...nnn........nnn...', '...nn..........nn...', '...nn..........nn...', '...nn..........nn...', '.rrrrrrrrrrrrrrrrrr.', '.rggggggggggggggggr.', '.rgrrrrrrrrrrrrrrgr.', '.rgrrrrrwwwwrrrrrgr.', '.rgrrrrrwwwwrrrrrgr.', '.rgrrrrrrwwrrrrrrgr.', '.rgrrrrrrwwrrrrrrgr.', '.rgrrrrrrwwrrrrrrgr.', '.rgrrrrrrrrrrrrrrgr.', '.rggggggggggggggggr.', '.rrrrrrrrrrrrrrrrrr.'];
const C: Record<string, [string, string]> = {n: ['#4d6da8', '#2c4678'], r: ['#e05a4e', '#a52f2c'], g: ['#f3c65a', '#c08a22'], w: ['#fffaf0', '#cdbfa6']};
const Q = 38, X0 = 980, Y0 = 200;
const CELL = MAP.flatMap((row, j) => { const a = [...row].map((c, i) => ({c, x: X0 + i * Q, y: Y0 + j * Q})).filter((p) => p.c !== '.'); return j % 2 ? a.reverse() : a; });
const r = mulberry32(2), WEAVE = Array.from({length: 150}, () => [Math.floor(r() * 2), r() * W, r() * H, 120 + r() * 420, r()]);
const N = CELL.length;
/** Sulaman silang mangga: jarum bergerak menjahit baris demi baris, kemudian benang dirungkai berundur. */
export const Y030CrossStitch: React.FC = () => {
  const t = useT(), u = (t + 0.42) % 1;
  const p = u < 0.55 ? u / 0.55 : u < 0.72 ? 1 : 1 - (u - 0.72) / 0.28, n = Math.max(0, Math.min(N - 0.001, (p * p * (3 - 2 * p) * 0.35 + p * 0.65) * N)), hold = u >= 0.55 && u < 0.72;
  const i0 = Math.floor(n), f = n - i0, cur = CELL[i0], q = f < 0.5 ? f * 2 : (f - 0.5) * 2, tx = f < 0.5 ? cur.x + 6 + q * (Q - 12) : cur.x + Q - 6 - q * (Q - 12), ty = cur.y + 6 + q * (Q - 12);
  const col = C[cur.c][0], away = hold ? Math.sin((Math.PI * (u - 0.55)) / 0.17) : 0;
  return (
    <AbsoluteFill style={{background: '#efe5d0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="li" width="19" height="19" patternUnits="userSpaceOnUse"><rect width="19" height="19" fill="#eee3cc" /><rect x="1" y="1" width="8" height="17" rx="3" fill="#f8f0df" /><rect x="10" y="1" width="8" height="17" rx="3" fill="#e6d9bf" /><rect x="1" y="5" width="17" height="4" rx="2" fill="#fbf5e8" opacity="0.8" /><rect x="1" y="14" width="17" height="3" rx="1.5" fill="#d5c6a8" opacity="0.8" /><circle cx="9.5" cy="9.5" r="1.7" fill="#a8977a" opacity="0.75" /></pattern>
          <radialGradient id="v" cx="0.6" cy="0.45" r="0.8"><stop offset="0.3" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#6b5534" stopOpacity="0.38" /></radialGradient>
          <linearGradient id="nd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#b9c3c8" /><stop offset="1" stopColor="#6e7a80" /></linearGradient>
          <linearGradient id="hp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0c792" /><stop offset="0.5" stopColor="#c98d50" /><stop offset="1" stopColor="#8f5a2a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#li)" />
        {WEAVE.map(([d, x, y, l, o], i) => <path key={i} d={d ? `M${x} ${y}h${l}` : `M${x} ${y}v${l}`} stroke={o > 0.5 ? '#fff' : '#bba985'} strokeWidth={3.5} opacity={0.16} />)}
        {/* ram bulat */}
        <circle cx={1360} cy={546} r={560} fill="none" stroke="#5e3f1f" strokeWidth={40} opacity={0.22} transform="translate(12 18)" /><circle cx={1360} cy={546} r={560} fill="none" stroke="url(#hp)" strokeWidth={36} /><circle cx={1360} cy={546} r={573} fill="none" stroke="#ffe7c2" strokeWidth={4} opacity={0.7} /><circle cx={1360} cy={546} r={542} fill="none" stroke="#6f441c" strokeWidth={3} opacity={0.7} />
        {CELL.map((c, i) => {
          const a = i < i0 ? 1 : i === i0 ? Math.min(1, f * 2) : 0, b = i < i0 ? 1 : i === i0 ? Math.max(0, f * 2 - 1) : 0, [l, d] = C[c.c], x = c.x, y = c.y, k = Q - 12;
          if (a <= 0) return <g key={i}><circle cx={x + 6} cy={y + 6} r={1.8} fill="#a8977a" /></g>;
          return <g key={i} strokeLinecap="round"><path d={`M${x + 7} ${y + 9}l${k * a} ${k * a}`} stroke="#5b4526" strokeWidth={12} opacity={0.25} /><path d={`M${x + 6} ${y + 6}l${k * a} ${k * a}`} stroke={d} strokeWidth={11} /><path d={`M${x + 7} ${y + 4}l${(k - 1) * a} ${(k - 1) * a}`} stroke={l} strokeWidth={4.5} opacity={0.6} />{b > 0 && <><path d={`M${x + Q - 6} ${y + 6}l${-k * b} ${k * b}`} stroke={d} strokeWidth={12} /><path d={`M${x + Q - 6} ${y + 5}l${-k * b} ${k * b}`} stroke={l} strokeWidth={8.5} /><path d={`M${x + Q - 9} ${y + 6}l${-(k - 4) * b} ${(k - 4) * b}`} stroke="#fff" strokeWidth={2} opacity={0.5} /></>}</g>;
        })}
        {/* sempadan jahitan lari */}
        <circle cx={1360} cy={546} r={510} fill="none" stroke="#4d6da8" strokeWidth={7} strokeDasharray="22 13.6" strokeLinecap="round" opacity={0.9} />
        {/* benang + jarum */}
        <g transform={`translate(${tx + away * 60} ${ty - away * 40})`}>
          <path d={`M${-away * 60} ${away * 40}C-120 ${120 + 20 * wave(t, 3)} -260 ${-60 + 30 * wave(t, 2)} ${-196} -152`} fill="none" stroke={C[cur.c][1]} strokeWidth={7} opacity={0.3} transform="translate(8 14)" /><path d={`M${-away * 60} ${away * 40}C-120 ${120 + 20 * wave(t, 3)} -260 ${-60 + 30 * wave(t, 2)} ${-196} -152`} fill="none" stroke={col} strokeWidth={6} />
          <g transform={`rotate(${218 + 4 * wave(t, 12)})`}><path d="M0 14L40 5H236Q258 8 258 18T236 30H40Z" fill="#5b4526" opacity={0.28} transform="translate(-12 -26)" /><path d="M0 0L44 -7H232Q256 -7 256 0T232 7H44Z" fill="url(#nd)" stroke="#59656b" strokeWidth={1.5} /><rect x={214} y={-2.6} width={32} height={5.2} rx={2.6} fill="#efe5d0" stroke="#59656b" strokeWidth={1.2} /></g>
        </g>
        {/* gelendong benang */}
        {[['#e05a4e', '#a52f2c'], ['#4d6da8', '#2c4678'], ['#f3c65a', '#c08a22']].map(([a, b], i) => <g key={a} transform={`translate(${190 + i * 190} 880) rotate(${-8 + i * 9})`}><ellipse cx={14} cy={92} rx={78} ry={20} fill="#5b4526" opacity={0.3} /><rect x={-62} y={-92} width={124} height={26} rx={9} fill="url(#hp)" /><rect x={-62} y={66} width={124} height={26} rx={9} fill="url(#hp)" /><rect x={-50} y={-68} width={100} height={136} rx={12} fill={b} />{Array.from({length: 11}, (_, k) => <path key={k} d={`M-50 ${-60 + k * 12}Q0 ${-50 + k * 12} 50 ${-62 + k * 12}`} stroke={a} strokeWidth={8} fill="none" />)}</g>)}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
