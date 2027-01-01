import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0258WildRiceLake: React.FC = () => {
  const t = useT(), cx = 960 + 190 * wave(t, 1), cy = 742 + wave(t, 3) * 4;
  const Rc = ({x, y, s, ph, c, o}: {x: number; y: number; s: number; ph: number; c: string; o: number}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{[1, -0.45].map((f) => <g key={f} transform={`scale(1 ${f})`} opacity={f > 0 ? 1 : 0.35}>{R(5).map((i) => { const a = (i - 2) * 7 + wave(t, 1, ph + i * 0.06) * 4, h = 320 - Math.abs(i - 2) * 34; return <g key={i} transform={`translate(${(i - 2) * 9} 0) rotate(${a})`}><path d={`M0 0V-${h}`} stroke={c} strokeWidth={5} /><path d={leaf(h * 0.7, 9)} transform={`translate(0 ${-h * 0.25}) rotate(${i % 2 ? 24 : -26})`} fill={c} />{R(9).map((j) => <path key={j} d={`M0 ${-h + j * 11}l${(j % 2 ? 1 : -1) * (7 + j * 2.6)} ${-26 + j * 1.5}`} stroke={c} strokeWidth={4.6} strokeLinecap="round" />)}<path d={`M0 ${-h}V-${h + 46}`} stroke={c} strokeWidth={4} /></g>; })}</g>)}</g>;
  return (
    <Svg>
      <defs><Lg id="s" c={['#6d7fa0', '#c7a5b5', '#f6c6ae', '#fde6c0']} /><Lg id="w" c={['#fbdcbf', '#d9a6ac', '#7f7f9f', '#3d4a68']} /><Rg id="m" c={['#fff3e6', '#fff3e6']} o={[0.8, 0]} /><Lg id="c" c={['#c96a3c', '#7d3620']} /></defs>
      <rect width={W} height={590} fill="url(#s)" /><circle cx={1380} cy={500} r={86} fill="#fff4d2" />
      {[['#9a91a8', 470, 60, 31], ['#6e7390', 520, 84, 23], ['#4b5674', 560, 100, 17]].map(([c, y, h, w], k) => <path key={k} d={`M0 590V${y}` + R(Math.ceil(1920 / +w) + 1).map((i) => `L${i * +w} ${+y - ((i * 37 + k * 11) % 10) / 10 * +h * (i % 2 ? 1 : 0.25) + Math.sin(i / 7) * 20}`).join('') + 'V590Z'} fill={c as string} />)}
      <rect y={588} width={W} height={492} fill="url(#w)" /><ellipse cx={1380} cy={690} rx={70} ry={100} fill="#fff4d2" opacity={0.5} />
      {R(26).map((i) => { const y = 606 + i * 18, w = 60 + i * 10; return <path key={i} d={`M${((i * 331) % 1900) + wave(t, 1 + (i % 2), i * 0.13) * 40} ${y}h${w}`} stroke="#fff6e8" strokeOpacity={0.35} strokeWidth={2 + i * 0.12} strokeLinecap="round" />; })}
      {R(9).map((i) => <Rc key={i} x={120 + i * 215} y={664 + (i % 3) * 8} s={0.5} ph={i * 0.1} c="#7d7f93" o={0.8} />)}
      {R(4).map((i) => { const q = fr(i / 4 + t); return <ellipse key={i} cx={q * 2900 - 500} cy={620 + (i % 2) * 46} rx={520} ry={44} fill="url(#m)" opacity={Math.sin(q * Math.PI)} />; })}
      {R(6).map((i) => <Rc key={i} x={[90, 300, 1420, 1640, 1850, 520][i]} y={740 + (i % 3) * 14} s={0.82} ph={i * 0.16 + 0.3} c="#5c6650" o={0.95} />)}
      <g transform={`translate(${cx} ${cy}) rotate(${wave(t, 2) * 0.9})`}>{R(3).map((i) => { const q = fr(t * 2 + i / 3); return <ellipse key={i} cy={34} rx={260 + q * 130} ry={16 + q * 20} fill="none" stroke="#fff6e8" strokeWidth={3} opacity={(1 - q) * 0.5} />; })}<path d="M-290 -44C-220 20 220 20 290 -44C250 60 -250 60 -290 -44Z" transform="translate(0 72) scale(1 -.5)" fill="#5d2f26" opacity={0.35} /><path d="M-292 -52C-210 4 210 4 292 -52C268 40 180 44 0 44S-268 40 -292 -52Z" fill="url(#c)" /><path d="M-292 -52C-210 4 210 4 292 -52C210 -12 -210 -12 -292 -52Z" fill="#3c1a12" /><path d="M-170 -24C-60 -66 60 -66 170 -24C60 -8 -60 -8 -170 -24Z" fill="#c9a04c" />{R(40).map((i) => <path key={i} d={`M${-130 + (i * 67) % 260} ${-26 - ((i * 31) % 20) * Math.cos(((i * 67) % 260 - 130) / 100)}l10 -4`} stroke={i % 2 ? '#6b4a20' : '#e6c67a'} strokeWidth={4} strokeLinecap="round" />)}<path d="M-292 -52C-210 4 210 4 292 -52" stroke="#e39a68" strokeWidth={6} fill="none" /><path d="M110 -20L250 -120" stroke="#d9a26a" strokeWidth={9} strokeLinecap="round" /><path d="M240 -112L300 -156L312 -140L256 -98Z" fill="#d9a26a" /></g>
      {[[40, 1.5], [230, 1.25], [1560, 1.3], [1760, 1.55], [1900, 1.3], [420, 1.05], [1390, 1.0]].map(([x, s], i) => <Rc key={i} x={x} y={1010 - (i % 2) * 40} s={s} ph={i * 0.14 + 0.6} c={i % 2 ? '#3f5138' : '#2f3f33'} o={1} />)}
      {R(18).map((i) => { const q = fr(t * 2 + i / 18 * 1 + (i % 3) * 0.21), x = i % 2 ? 1380 + (i * 47) % 500 : 30 + (i * 53) % 440; return <path key={i} d="M-9 0Q0 -5 9 0Q0 5 -9 0Z" transform={`translate(${x + q * 30} ${560 + q * 380}) rotate(${q * 400})`} fill="#4a3318" opacity={Math.sin(q * Math.PI)} />; })}
    </Svg>
  );
};
