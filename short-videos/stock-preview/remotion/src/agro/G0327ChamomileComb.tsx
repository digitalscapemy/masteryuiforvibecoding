import React, {useMemo} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0327ChamomileComb: React.FC = () => {
  const t = useT(), SP = 1920, off = t * SP;
  const Fl = ({s, a, hd = 1}: {s: number; a: number; hd?: number}) => <g transform={`scale(${s * hd}) rotate(${a})`}>{R(11).map((i) => <path key={i} d="M0 -8C-13 -24 -11 -56 0 -62C11 -56 13 -24 0 -8Z" transform={`rotate(${i * 32.73})`} fill="#fff" stroke="#d3e3ee" strokeWidth={2} />)}<circle r={19} fill="#ffc933" /><path d="M-10 -6A12 12 0 0 1 4 -12" stroke="#fff0a8" strokeWidth={4} strokeLinecap="round" fill="none" /></g>;
  const fl = useMemo(() => { const r = mulberry32(53); return R(3).map((l) => R(l === 1 ? 24 : 22).map((i) => [i * (SP / (l === 1 ? 24 : 22)) + r() * 20, r(), r()])); }, []);
  const cX = 1080, cY = 690;
  const St = ({x, y, h, k, c}: {x: number; y: number; h: number; k: number; c: string}) => { const sw = wave(t, 2, k) * 8; return <g><path d={`M${x} ${y}Q${x - 8} ${y - h * 0.5} ${x + sw} ${y - h}`} stroke={c} strokeWidth={5} fill="none" />{[0.3, 0.5, 0.7].map((u, i) => <path key={i} d={`M${x - 3 + sw * u * u} ${y - h * u}l${(i % 2 ? 1 : -1) * 26} -18m${(i % 2 ? -1 : 1) * 13} 9l${(i % 2 ? 1 : -1) * 4} -17m${(i % 2 ? -1 : 1) * 4} 17l${(i % 2 ? 1 : -1) * 15} 3`} stroke={c} strokeWidth={3.4} strokeLinecap="round" fill="none" />)}</g>; };
  return (
    <Svg bg="#a9d3ea">
      <circle cx={360} cy={260} r={120} fill="#fff3c9" />{R(3).map((i) => <g key={i} transform={`translate(${fr(i / 3 - t) * 2500 - 300} ${150 + i * 80})`}><path d="M-120 20a40 40 0 0 1 60 -34a56 56 0 0 1 104 4a36 36 0 0 1 56 30Z" fill="#fff" opacity={0.85} /></g>)}
      <g transform={`translate(${-off * 0.5} 0)`}>{[0, 960, 1920].map((o) => <path key={o} d={`M${o} 1080V600C${o + 160} 540 ${o + 320} 540 ${o + 480} 600S${o + 800} 660 ${o + 960} 600V1080Z`} fill="#7fb5c9" />)}</g><path d="M0 690H1920V1080H0Z" fill="#8fc6a0" />
      {[-SP * 0, SP].map((o) => <g key={o} transform={`translate(${o - off} 0)`}>{fl[0].map(([x, k, z], i) => <g key={i}><St x={x} y={900} h={190 + k * 50} k={z} c="#5fa57c" /><g transform={`translate(${x + wave(t, 2, z) * 8} ${900 - 190 - k * 50})`}><Fl s={0.62} a={k * 90} /></g></g>)}</g>)}
      <path d="M0 860H1920V1080H0Z" fill="#6fb58a" />
      {[0, SP].map((o) => fl[1].map(([x, k, z], i) => { const X = x + o - off, h = 250 + k * 40, d = cX - 250 - X, cut = X < cX - 236; if (X < -80 || X > 2000) return null; const hx = X + wave(t, 2, z) * 8, hy = 1010 - h; return <g key={`${o}${i}`}><St x={X} y={1010} h={cut ? h - 24 : h} k={z} c="#3f8a63" />{cut ? null : <g transform={`translate(${hx} ${hy})`}><Fl s={0.86} a={k * 90} /></g>}{d > 0 && d < 150 ? <g transform={`translate(${lerp(cX - 236, cX + 60 + k * 110, d / 150)} ${lerp(hy, cY - 20 + z * 40, d / 150) - Math.sin((d / 150) * Math.PI) * 90}) rotate(${d * 2})`}><Fl s={0.8} a={k * 90} /></g> : null}</g>; }))}
      <g transform={`translate(${cX} ${cY + wave(t, 4) * 7}) rotate(${wave(t, 4, 0.2) * 1.6})`}>
        <path d="M-60 -74C-40 -250 180 -250 220 -74" stroke="#8a5a34" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M-60 -74C-40 -250 180 -250 220 -74" stroke="#c98f5c" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M-120 -40H290V100H-60Z" fill="#a8703f" />{R(15).map((i) => <g key={i} transform={`translate(${-76 + (i * 83) % 330} ${-44 - (i * 29) % 30 - Math.abs(wave(t, 8, i * 0.17)) * 6})`}><Fl s={0.66} a={i * 40} /></g>)}<path d="M-130 -20H300L270 120H-70Z" fill="#d9a066" /><path d="M-130 -20H300L296 0H-118Z" fill="#f0c48a" /><path d="M120 20C138 2 156 2 160 20C164 2 182 2 200 20C196 44 176 56 160 66C144 56 124 44 120 20Z" fill="#c9503a" /><path d="M30 60q20 -30 40 0t40 0" stroke="#fff6e0" strokeWidth={6} fill="none" strokeLinecap="round" />
        {R(13).map((i) => <path key={i} d={`M${-124 + i * 4.4} ${-14 + i * 10.4}L-262 ${-26 + i * 11.4}L-264 ${-20 + i * 11.4}L${-120 + i * 4.4} ${-6 + i * 10.4}Z`} fill={i % 2 ? '#8a5a34' : '#c98f5c'} />)}
      </g>
      {[0, SP].map((o) => <g key={o} transform={`translate(${o - off} 0)`}>{fl[2].map(([x, k, z], i) => <g key={i}><path d={leaf(110 + k * 50, 15)} transform={`translate(${x} 1090) rotate(${(k - 0.5) * 50 + wave(t, 2, z) * 6})`} fill="#3f8a63" /><path d={leaf(90 + z * 40, 13)} transform={`translate(${x + 34} 1090) rotate(${(z - 0.5) * 60 + wave(t, 2, k) * 6})`} fill="#2f7355" /></g>)}</g>)}
    </Svg>
  );
};
