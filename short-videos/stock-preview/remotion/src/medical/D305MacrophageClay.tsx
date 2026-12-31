import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Plastisin: makrofaj menganga, bakteria hijau ditarik masuk, mulut menutup, dicerna, buka semula. */
const r = mulberry32(305);
const CX = 660, CY = 570;
const smooth = (p: number[][]) => p.map(([x, y], i) => { const b = p[(i + 1) % p.length]; return `${i ? `Q${x.toFixed(1)} ${y.toFixed(1)} ` : 'M'}${((x + b[0]) / 2).toFixed(1)} ${((y + b[1]) / 2).toFixed(1)}`; }).join('') + `Q${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} ${((p[0][0] + p[1][0]) / 2).toFixed(1)} ${((p[0][1] + p[1][1]) / 2).toFixed(1)}Z`;
const DENT = Array.from({length: 46}, () => { const a = r() * TAU, d = 90 + r() * 240; return {x: Math.cos(a) * d, y: Math.sin(a) * d, s: 10 + r() * 26, a: r() * 180}; });
const RBC = [[1500, 200, 0.95, 20], [1770, 480, 0.75, -30], [180, 160, 0.7, 40], [1240, 985, 0.8, 10], [120, 960, 0.9, -20], [1760, 930, 1.05, 35]];
const Bug: React.FC<{c: string; d: string}> = ({c, d}) => (<g>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-70 + i * 17.5} ${i % 2 ? 36 : -36}l${i % 2 ? 6 : -4} ${i % 2 ? 26 : -26}`} stroke={d} strokeWidth={9} strokeLinecap="round" />)}<rect x={-92} y={-42} width={184} height={84} rx={42} fill={d} /><rect x={-90} y={-43} width={176} height={74} rx={37} fill={c} /><ellipse cx={-20} cy={-22} rx={52} ry={9} fill="#fff" opacity={0.4} /><circle cx={34} cy={2} r={11} fill={d} opacity={0.7} /><circle cx={-30} cy={8} r={14} fill={d} opacity={0.6} /><circle cx={2} cy={-2} r={7} fill={d} opacity={0.6} /></g>);

export const D305MacrophageClay: React.FC = () => {
  const t = useT(), s = t;
  const ez = (a: number, b: number) => { const u = Math.max(0, Math.min(1, (s - a) / (b - a))); return u * u * (3 - 2 * u); };
  const open = 1 - ez(0.3, 0.44) + ez(0.8, 0.96), go = ez(0.06, 0.4), dig = ez(0.48, 0.74);
  const back = ez(0.8, 0.95), come = ez(0.82, 1), isNew = s > 0.82, pull = dig * (1 - back);
  const bx = isNew ? 1500 - come * 860 : 640 - go * 500, by = isNew ? -30 + 12 * wave(s, 3) : -30 + go * 40 + 12 * wave(s, 3) * (1 - go);
  const pts = Array.from({length: 56}, (_, i) => {
    const a = (i / 56) * TAU, da = Math.atan2(Math.sin(a + 0.05), Math.cos(a + 0.05));
    let d = 330 + 18 * Math.sin(a * 5 + TAU * s) + 12 * Math.sin(a * 3 - TAU * 2 * s);
    d += open * (150 * Math.exp(-(((Math.abs(da) - 0.52) / 0.17) ** 2)) - 215 * Math.exp(-((da / 0.3) ** 2)));
    d += 60 * Math.exp(-(((Math.abs(da - 2.5)) / 0.16) ** 2)) * (0.6 + 0.4 * wave(s, 1, 0.3)) + 66 * Math.exp(-((Math.abs(da + 2.2) / 0.15) ** 2)) * (0.6 + 0.4 * wave(s, 1, 0.8)) + 54 * Math.exp(-((Math.abs(da - 1.5) / 0.14) ** 2)) * (0.6 + 0.4 * wave(s, 2, 0.1));
    return [Math.cos(a) * d * 1.05, Math.sin(a) * d];
  });
  const body = smooth(pts);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.35" cy="0.4" r="0.9"><stop offset="0" stopColor="#ffd9c9" /><stop offset="0.6" stopColor="#f7a99b" /><stop offset="1" stopColor="#d6716f" /></radialGradient>
        <radialGradient id="b" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor="#fff4f6" /><stop offset="0.5" stopColor="#f6c9d8" /><stop offset="1" stopColor="#cf87a8" /></radialGradient>
        <radialGradient id="n" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#b58be0" /><stop offset="1" stopColor="#6a3fa0" /></radialGradient>
        <radialGradient id="c" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff8d7e" /><stop offset="0.7" stopColor="#d8453f" /><stop offset="1" stopColor="#9d2a30" /></radialGradient>
        <radialGradient id="sh"><stop offset="0.6" stopColor="#7d2f3c" stopOpacity="0.4" /><stop offset="1" stopColor="#7d2f3c" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      {RBC.map(([x, y, k, a], i) => <g key={i} transform={`translate(${x + 20 * wave(s, 1, i * 0.23)} ${y + 16 * wave(s, 1, i * 0.37)}) rotate(${a + 14 * wave(s, 1, i * 0.17)}) scale(${k})`}><ellipse cx={14} cy={26} rx={118} ry={92} fill="url(#sh)" /><ellipse rx={98} ry={74} fill="url(#c)" /><ellipse cx={4} cy={4} rx={48} ry={31} fill="#a93034" /><ellipse cx={8} cy={9} rx={42} ry={25} fill="#e2605a" /><path d="M-70 -28Q-40 -58 6 -60" stroke="#ffc9bb" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} /></g>)}
      <g transform={`translate(${CX} ${CY})`}>
        <path d={body} fill="#8a3550" opacity={0.3} transform="translate(26 40) scale(1.02)" />
        <path d={body} fill="#b5658a" transform="translate(7 12)" /><path d={body} fill="url(#b)" />
        {DENT.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={d.s} ry={d.s * 0.45} transform={`rotate(${d.a} ${d.x} ${d.y})`} fill={i % 2 ? '#fff' : '#b5658a'} opacity={d.x > 90 && open > 0.3 ? 0 : 0.13} />)}
        <g transform={`translate(-150 30) rotate(${6 * wave(s, 1)}) scale(${1 + 0.03 * wave(s, 2)})`}><path d="M-110 -40C-120 -130 -20 -130 0 -70C20 -140 130 -110 104 -10C130 70 30 120 -10 66C-50 130 -140 70 -110 -40Z" fill="#53307f" transform="translate(8 12)" /><path d="M-110 -40C-120 -130 -20 -130 0 -70C20 -140 130 -110 104 -10C130 70 30 120 -10 66C-50 130 -140 70 -110 -40Z" fill="url(#n)" /><path d="M-78 -62Q-50 -100 -22 -76M34 -74Q66 -88 80 -58" stroke="#e2cdf7" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.7} /></g>
        {/* vakuol mencerna */}
        <g transform="translate(140 10)" opacity={ez(0.36, 0.44) * (1 - ez(0.74, 0.82))}><ellipse cx={5} cy={8} rx={132} ry={98} fill="#a34e78" opacity={0.6} /><ellipse rx={128} ry={92} fill="#ffe9c9" /></g>
        {[[-60, -210], [40, -190], [-200, -150], [-30, 220], [80, 190], [-250, 130]].map(([x, y], i) => <g key={i} transform={`translate(${x + (140 - x) * pull * 0.45 + 6 * wave(s, 2, i * 0.2)} ${y + (0 - y) * pull * 0.45})`}><circle cx={3} cy={6} r={26} fill="#a34e78" opacity={0.5} /><circle r={25} fill={i % 2 ? '#ffb84d' : '#ff9270'} /><ellipse cx={-7} cy={-9} rx={8} ry={5} fill="#fff" opacity={0.7} /></g>)}
        {(dig < 0.98 || isNew) && <g transform={`translate(${bx} ${by}) rotate(${isNew ? -14 + 5 * wave(s, 4) : -14 + go * 20 + 5 * wave(s, 4) * (1 - dig)}) scale(${isNew ? 1 : 1 - dig * 0.9})`}><Bug c="#86c65a" d="#4b8a35" /></g>}
        {dig > 0.2 && s < 0.86 && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={140 + Math.cos(i * 1.05) * 66 * dig} cy={10 + Math.sin(i * 1.05) * 42 * dig} r={13 * (1 - ez(0.66, 0.84))} fill="#6fae48" />)}
      </g>
      {[[1390, 880, 24, 0], [1600, 800, -30, 0.4], [1240, 250, 60, 0.7]].map(([x, y, a, p], i) => <g key={i} transform={`translate(${x + 26 * wave(s, 1, p)} ${y + 20 * wave(s, 2, p)}) rotate(${a + 12 * wave(s, 1, p + 0.2)}) scale(${0.5 + i * 0.06})`} opacity={0.9}><rect x={-80} y={-30} width={190} height={90} rx={45} fill="#7d2f3c" opacity={0.25} /><Bug c="#86c65a" d="#4b8a35" /></g>)}
    </svg>
  );
};
