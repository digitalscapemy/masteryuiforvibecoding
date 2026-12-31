import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Injap sehala vena kaki: otot kiri kanan menghimpit, injap terbuka, sel naik; kemudian injap tertutup menahan arus balik. */
const K = 5; // himpitan setiap loop
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const R = mulberry32(111);
const CELLS = Array.from({length: 40}, (_, i) => ({o: i / 40, x: R() * 2 - 1, r: R() * 360}));
const GRAIN = Array.from({length: 420}, () => [R() * W, R() * H, R() * 1.8 + 0.6, R()]);
export const D111VeinValves: React.FC = () => {
  const t = useT(), u = (t * K) % 1, sq = ss(u / 0.28) * (1 - ss((u - 0.38) / 0.4)), open = ss(u / 0.16) * (1 - ss((u - 0.36) / 0.16));
  const adv = (Math.floor(t * K + 1e-9) + ss((u - 0.02) / 0.5) + 0.035 * Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.52) / 0.48))) * -1) / K;
  const cx = 1310, vy = [250, 590, 930];
  const half = (y: number) => 128 + 44 * Math.max(...vy.map((v) => Math.exp(-(((y - v + 62) / 58) ** 2)))) - 26 * sq * Math.exp(-((((y % 340) - 80) / 90) ** 2));
  const pts = Array.from({length: 61}, (_, i) => -40 + i * 20), hw = pts.map((y) => half(((y % 1160) + 1160) % 1160));
  const side = (k: number, add: number) => pts.map((y, i) => `${i ? 'L' : 'M'}${cx + k * (hw[i] + add)} ${y}`).join('');
  const shape = (add: number) => side(-1, add) + pts.map((_, i) => { const j = pts.length - 1 - i; return `L${cx + hw[j] + add} ${pts[j]}`; }).join('') + 'Z';
  const muscle = (k: number) => {
    const b = (y: number) => 62 * sq * Math.sin(Math.PI * Math.min(1, Math.max(0, (y + 100) / 1280)));
    return Array.from({length: 7}, (_, i) => { const x0 = cx + k * (212 + i * 62), f = (y: number) => x0 - k * b(y) * (1 - i * 0.08) + k * 26 * Math.sin((y / H) * Math.PI) * (i - 2) * 0.4; return <path key={i} d={`M${f(-20)} -20C${f(300)} 300 ${f(760)} 760 ${f(1100)} 1100`} stroke={i % 2 ? '#e58d86' : '#d9756f'} strokeWidth={56} fill="none" />; });
  };
  const leaf = (y: number, k: number) => { const w = half(y) - 4, tipx = cx + k * (6 + open * (w - 34)), tipy = y - 92 - open * 34; return <path key={k} d={`M${cx + k * w} ${y + 34}C${cx + k * w} ${y - 30} ${tipx + k * 34} ${y - 40 - open * 20} ${tipx} ${tipy}C${tipx + k * (26 - 6 * open)} ${y - 6} ${cx + k * (w - 34)} ${y + 38} ${cx + k * w} ${y + 62}Z`} fill="#fbe3ee" stroke="#8f6fae" strokeWidth={6} strokeLinejoin="round" />; };
  return (
    <AbsoluteFill style={{background: '#f7e6dd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fdf3ec" /><stop offset="0.5" stopColor="#f9e2da" /><stop offset="1" stopColor="#f0c4bd" /></linearGradient>
          <linearGradient id="v" x1={cx - 170} x2={cx + 170} y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a6fc0" /><stop offset="0.3" stopColor="#8fa6e8" /><stop offset="0.7" stopColor="#7d92dc" /><stop offset="1" stopColor="#4c5caa" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {muscle(1).reverse()}{muscle(-1).reverse()}
        <path d={shape(26)} fill="#7a5a9d" /><path d={shape(18)} fill="#b89ad0" /><path d={shape(0)} fill="url(#v)" />
        <path d={side(-1, -26)} stroke="#cfdcff" strokeWidth={9} fill="none" opacity={0.45} />
        {CELLS.map((c, i) => {
          const p = ((c.o + adv * 1) % 1 + 1) % 1, y = 1130 - p * 1180, nv = Math.min(...vy.map((v) => Math.abs(y - (v - 88)))), pinch = Math.exp(-((nv / 60) ** 2)), x = cx + c.x * (half(((y % 1160) + 1160) % 1160) - 42) * (1 - 0.72 * pinch * (1 - 0.25 * open));
          return <g key={i} transform={`translate(${x} ${y}) rotate(${c.r + 360 * t * (i % 2 ? 1 : -1)})`}><ellipse rx={25} ry={19} fill="#4a2f7c" /><ellipse cx={-1} cy={-2} rx={22} ry={15.5} fill="#8b62b5" /><ellipse rx={10} ry={6.5} fill="#5d3c8f" /></g>;
        })}
        {vy.map((y) => <g key={y}>{leaf(y, -1)}{leaf(y, 1)}</g>)}
        {/* anak panah naik menyala semasa mengalir */}
        {[0, 1, 2].map((i) => <path key={i} d={`M260 ${640 - i * 74}l58 -46l58 46`} transform={`translate(0 ${-26 * open})`} stroke="#6f86d6" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.22 + 0.75 * Math.max(0, Math.min(1, open * 1.6 - i * 0.28))} />)}
        {GRAIN.map((g, i) => <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} fill={g[3] > 0.5 ? '#a0605c' : '#fff'} opacity={0.16} />)}
      </svg>
    </AbsoluteFill>
  );
};
