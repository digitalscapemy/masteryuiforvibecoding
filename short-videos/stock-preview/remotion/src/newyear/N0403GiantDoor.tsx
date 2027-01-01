import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {fr, hold, LG, lerp, pg, RG, row, Svg} from './N0401Kit';

/** Pintu kembar 900x700 di padang; daun berputar pada engsel dengan perspektif tepi, cahaya tumpah ikut bukaan. */
const GR = (() => { const r = mulberry32(4); return Array.from({length: 260}, () => { const k = r() ** 1.6; return {x: r() * 2100 - 90, y: 742 + k * 330, s: 6 + k * 34, p: r()}; }).sort((a, b) => a.y - b.y); })();
const L = 760, R = 1680, T = 130, B = 740;
export const N0403GiantDoor: React.FC = () => {
  const t = fr(useT() + 0.5), o = hold(t, 0.06, 0.34, 0.82, 0.98), a = o * 1.82, c = Math.cos(a), s = Math.sin(a), w = (R - L) / 2;
  const leaf = (h: number, d: number) => { const x = h + d * w * c, k = s * 62, q = [[h, T], [x, T - k], [x, B + k], [h, B]], e = (u: number, v: number) => [lerp(h, x, u), lerp(lerp(T, T - k, u), lerp(B, B + k, u), v)]; return <g><polygon points={pg(q)} fill={d > 0 ? 'url(#dl)' : 'url(#dr)'} /><polygon points={pg(q)} fill="#0c1830" opacity={0.35 * s} />{[[0.14, 0.05, 0.86, 0.3], [0.14, 0.36, 0.86, 0.62], [0.14, 0.68, 0.86, 0.95]].map(([x1, y1, x2, y2], i) => <g key={i}><polygon points={pg([e(x1, y1), e(x2, y1), e(x2, y2), e(x1, y2)])} fill="#1c3149" stroke="#8fa9c2" strokeOpacity={0.5} strokeWidth={4} /><polygon points={pg([e(x1 + 0.07, y1 + 0.022), e(x2 - 0.07, y1 + 0.022), e(x2 - 0.07, y2 - 0.022), e(x1 + 0.07, y2 - 0.022)])} fill="#2f4a67" /></g>)}<circle cx={e(0.93, 0.52)[0]} cy={e(0.93, 0.52)[1]} r={13} fill="#f0c56a" /></g>; };
  return (
    <Svg bg="#7f93a8">
      <defs>
        <LG i="sky" s={['#4f6480', '#8499ae@0.55', '#c5cfd6']} /><LG i="gd" s={['#6e7f86', '#39474f']} /><LG i="dl" s={['#3e5a78', '#26405c']} v={[0, 0, 1, 0]} /><LG i="dr" s={['#26405c', '#3e5a78']} v={[0, 0, 1, 0]} />
        <RG i="in" s={['#fffbe6', '#ffe9a8@0.35', '#ffc44d@0.75', '#f08c1e']} c={[0.5, 0.62, 0.75]} /><LG i="spill" s={['#ffe7a0/0.95', '#ffd070/0.4@0.5', '#ffd070/0']} /><RG i="halo" s={['#ffe2a0/0.75', '#ffd27a/0.25@0.5', '#ffd27a/0']} /><LG i="au" s={['#fff3b8', '#e8a51e@0.5', '#8d4a05']} />
      </defs>
      <rect width={1920} height={1080} fill="url(#sky)" />
      {[0, 1, 2].map((i) => <g key={i} fill="#dfe6ea" opacity={0.25}>{[0, 1].map((k) => <ellipse key={k} cx={fr(t + i * 0.37) * 2600 - 2600 * k + 1900 * (k ? 1 : 0) - 340 + (k ? 340 : 0) - (k ? 1560 : 0)} cy={120 + i * 110} rx={k ? 0 : 340 - i * 40} ry={k ? 0 : 34} />)}</g>)}
      <path d="M0 720Q300 640 640 705T1300 690T1920 700V780H0Z" fill="#62747f" /><rect y={738} width={1920} height={342} fill="url(#gd)" />
      <ellipse cx={1220} cy={520} rx={980} ry={640} fill="url(#halo)" opacity={o * 0.85} />
      <polygon points={pg([[L + 20, B], [R - 20, B], [lerp(R - 200, 2250, o), 1080], [lerp(L + 200, 180, o), 1080]])} fill="url(#spill)" opacity={o} />
      <rect x={L - 46} y={T - 54} width={R - L + 92} height={B - T + 62} fill="#d9e1e6" /><rect x={L - 46} y={T - 54} width={R - L + 92} height={16} fill="#fff" /><rect x={L - 14} y={T - 18} width={R - L + 28} height={B - T + 24} fill="#93a5b3" />
      <rect x={L} y={T} width={R - L} height={B - T} fill="url(#in)" />
      {Array.from({length: 14}, (_, i) => { const a1 = Math.PI * (1 + (i + 0.3) / 14) + 0.04 * wave(t, 1, i / 7); return <path key={i} d={`M1220 640L${1220 + 760 * Math.cos(a1)} ${640 + 760 * Math.sin(a1)}L${1220 + 760 * Math.cos(a1 + 0.11)} ${640 + 760 * Math.sin(a1 + 0.11)}Z`} fill="#fff" opacity={0.22} clipPath="url(#op)" />; })}
      <clipPath id="op"><rect x={L} y={T} width={R - L} height={B - T} /></clipPath>
      {row('F', '2028', 1220, 360 - 14 * wave(t, 1), 176, 300, 22).map((g) => <g key={g.i} fillRule="evenodd">{[14, 11, 8, 5, 2].map((k) => <path key={k} d={g.d} fill="#9a5508" transform={`translate(${k * 0.7} ${k})`} />)}<path d={g.d} fill="url(#au)" stroke="#fff6cf" strokeWidth={2} /></g>)}
      <ellipse cx={1220} cy={716} rx={380} ry={16} fill="#a05c0a" opacity={0.35} />
      {leaf(L, 1)}{leaf(R, -1)}
      {GR.map((g, i) => { const b = 7 * wave(t, 2, g.p), l = o * Math.max(0, 1 - Math.abs(g.x - 1220) / (480 + (g.y - 740) * 2)); return <path key={i} d={`M${g.x - g.s * 0.12} ${g.y}Q${g.x + b * 0.3} ${g.y - g.s * 0.6} ${g.x + b + g.s * 0.2} ${g.y - g.s * 1.3}Q${g.x + b * 0.5 + g.s * 0.1} ${g.y - g.s * 0.5} ${g.x + g.s * 0.14} ${g.y}Z`} fill={l > 0.35 ? '#d9a84c' : i % 2 ? '#2f3d45' : '#44545c'} />; })}
      {[0, 1, 2, 3, 4].map((i) => { const u = fr(t + i * 0.06), x = lerp(-120, 2050, u), y = 250 + i * 34 + 40 * Math.sin(TAU * u), f = 16 * wave(t, 20, i * 0.2); return <path key={i} d={`M${x - 26} ${y - f}Q${x - 10} ${y - 8} ${x} ${y}Q${x + 10} ${y - 8} ${x + 26} ${y - f}`} stroke="#26374a" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
    </Svg>
  );
};
