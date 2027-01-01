import React from 'react';
import {useT, wave} from '../lib';
import {arr, Bike, C, G, lerp, mod, P2, rnd, S, sh} from './kit1720';

/** Model kayu balsa: litar slopestyle bertingkat di bukit, basikal melompat antara menara. */
const TW: [number, number, number][] = [[150, 250, 210], [650, 420, 200], [1130, 560, 200], [1600, 720, 190]];
/** laluan: atas menara -> bibir -> lompat -> cerun pendaratan */
const pos = (q: number): [number, number, number] => { const s = q * 4, i = Math.min(3, Math.floor(s)), f = s - i, [x, y, w] = TW[i], lip: P2 = [x + w * 0.72, y - 58], nx: P2 = i < 3 ? [TW[i + 1][0] - TW[i + 1][2] * 0.46, TW[i + 1][1]] : [2150, 980]; if (f < 0.34) { const k = f / 0.34, px = lerp(x - w * 0.46, x + w * 0.72, k), r = Math.max(0, (k - 0.55) / 0.45); return [px, y - 58 * r * r, -46 * r]; } const k = (f - 0.34) / 0.66, h = 190; return [lerp(lip[0], nx[0], k), lerp(lip[1], nx[1], k) - 4 * h * k * (1 - k), lerp(-46, i % 2 ? 26 : 26 - 360, k * k * (3 - 2 * k))]; };
export const P0898SlopestyleRamps: React.FC = () => {
  const t = useT(), WD = ['#e6c48d', '#d3a765', '#b98746'];
  return <S bg="#bfe3ef">
    <defs><G id="s" s={[[0, '#8fcbe6'], [1, '#eef6df']]} /><G id="g" s={[[0, '#9ccb6b'], [1, '#5c9443']]} /><G id="w" s={[[0, '#efd3a2'], [1, '#c6965a']]} /></defs>
    <rect width={1920} height={1080} fill="url(#s)" />{[[1100, 150, 1], [1620, 270, 0.8], [620, 110, 0.7]].map(([x, y, k], i) => <g key={i} transform={`translate(${x + 60 * wave(t, 1, i * 0.3)} ${y}) scale(${k})`} fill="#fff"><path d="M-150 40H150C190 30 180 -20 130 -18C120 -70 40 -80 20 -40C-20 -80 -100 -60 -100 -14C-160 -20 -190 30 -150 40Z" /></g>)}
    <path d="M0 560L260 330L430 470L700 250L960 520L1260 360L1560 600L1920 480V1080H0Z" fill="#a5cdb8" /><path d={C([[-20, 420], [300, 480], [700, 640], [1100, 770], [1500, 900], [1940, 990]]) + 'V1100H-20Z'} fill="url(#g)" />
    {rnd(4, 30, (r, i) => { const x = r() * 1920, y = 440 + x * 0.3 + r() * 300, s = 0.5 + r() * 0.6; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -130L44 0H-44Z" fill={i % 2 ? '#3f7f4b' : '#57955a'} /><path d="M0 -130L44 0H10Z" fill="#2c6138" opacity={0.6} /><rect x={-6} y={0} width={12} height={20} fill="#8a5f34" /></g>; }).filter((_, i) => i % 4 !== 3)}
    {/* menara kayu */}
    {TW.map(([x, y, w], i) => { const b = 470 + x * 0.29 + 60; return <g key={i}>
      {[-0.44, 0, 0.44].map((k) => <rect key={k} x={x + w * k - 8} y={y + 8} width={16} height={b - y} fill={WD[2]} />)}{arr(Math.max(1, Math.floor((b - y) / 90)), (j) => <g key={j}><path d={`M${x - w * 0.44} ${y + 24 + j * 90}L${x} ${y + 104 + j * 90}L${x + w * 0.44} ${y + 24 + j * 90}`} stroke={WD[1]} strokeWidth={10} fill="none" /><path d={`M${x - w * 0.46} ${y + 104 + j * 90}H${x + w * 0.46}`} stroke={WD[2]} strokeWidth={9} /></g>)}
      <path d={`M${x - w * 0.9} ${y + 90}L${x - w * 0.46} ${y}V${y + 90}Z`} fill={WD[1]} /><path d={`M${x - w * 0.5} ${y}H${x + w * 0.2}Q${x + w * 0.52} ${y - 4} ${x + w * 0.74} ${y - 62}V${y + 22}H${x - w * 0.5}Z`} fill="url(#w)" stroke={WD[2]} strokeWidth={4} />{arr(9, (j) => <path key={j} d={`M${x - w * 0.42 + j * w * 0.13} ${y + 2}v18`} stroke={WD[2]} strokeWidth={3} />)}
      <path d={`M${x - w * 0.4} ${y}v-120`} stroke={WD[2]} strokeWidth={8} /><path d={`M${x - w * 0.4} ${y - 118}q30 ${-10 + 8 * wave(t, 5, i * 0.2)} 66 ${6 * wave(t, 5, i * 0.2 + 0.2)}v38q-36 ${10 - 6 * wave(t, 5, i * 0.2)} -66 2z`} fill={['#e4572e', '#2a9d8f', '#f4b942', '#3d5a80'][i]} /></g>; })}
    {/* laluan titik + basikal */}
    {arr(56, (i) => { const [x, y] = pos(i / 56); return <circle key={i} cx={x} cy={y - 50} r={4} fill="#fff" opacity={0.55} />; })}
    {arr(4, (i) => { const q = mod(t + i / 4 + 0.1), [x, y, r] = pos(q), o = Math.min(1, q * 40, (1 - q) * 30); return <g key={i} opacity={o}><Bike x={x} y={y} s={0.6} kind="bmx" rot={r} a={q * 360 * 12} k={q * 360 * 3} n={10} c={{f: ['#e4572e', '#3d5a80', '#2a9d8f', '#8a4fbf'][i], tire: '#2b2620', rim: '#f4e7c9', sp: '#f4e7c9', seat: '#2b2620', bar: '#2b2620'}} /></g>; })}
    <path d="M-20 1010C300 990 700 1040 1100 1020S1700 1040 1940 1060V1100H-20Z" fill={sh('#5c9443', -0.2)} />
  </S>;
};
