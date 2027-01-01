import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const star = (x: number, y: number, R: number, r: number, n = 5, a = -Math.PI / 2) => poly(seq(n * 2).map((i) => { const q = i % 2 ? r : R, b = a + (i * Math.PI) / n; return [x + Math.cos(b) * q, y + Math.sin(b) * q]; }));

const CX = 1310;
const Umb: React.FC<{y: number; w: number; o: number; c: string; i: number}> = ({y, w, o, c, i}) => {
  const ww = w * (0.34 + 0.66 * o), h = 74 + w * 0.2 + (1 - o) * w * 0.34, n = 6, dip = 20 * o + 4, px = (k: number) => -ww + (2 * ww * k) / n;
  const edge = seq(n).map((k) => `Q${(px(n - k) + px(n - k - 1)) / 2} ${-dip} ${px(n - k - 1)} 0`).join('');
  return <g transform={`translate(${CX} ${y})`}><path d={`M${-ww} 0C${-ww * 0.9} ${-h * 0.62} ${-ww * 0.4} ${-h} 0 ${-h}C${ww * 0.4} ${-h} ${ww * 0.9} ${-h * 0.62} ${ww} 0${edge}Z`} fill={c} />{seq(n).map((k) => { const a = px(k), b = px(k + 1), m = (k + 0.5) / n; return <path key={k} d={`M${a} 0Q${a * 0.8} ${-h * 0.66} 0 ${-h}Q${b * 0.8} ${-h * 0.66} ${b} 0Q${(a + b) / 2} ${-dip} ${a} 0Z`} fill={m < 0.5 ? '#ffffff' : '#123f3a'} opacity={m < 0.5 ? 0.3 - m * 0.5 : (m - 0.5) * 0.55} />; })}{seq(n + 1).map((k) => <circle key={k} cx={px(k)} cy={2} r={5} fill={(k + i) % 2 ? '#ff8f8a' : '#ffe09a'} />)}<path d={`M0 ${-h}v-16`} stroke="#8f6a52" strokeWidth={7} strokeLinecap="round" /></g>;
};
export const X0016UmbrellaTree: React.FC = () => {
  const t = useT();

  return (
    <Svg bg="#cfdbe2">
      <defs><LG id="b" c={['#b7cad6', '#d9e3e6 .6', '#efe6e2']} /><LG id="fl" c={['#c3cfd6', '#9fb3c0']} /><RG id="g" c={['#fff6d8 0 .8', '#fff6d8 1 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {[[40, 460, 190, '#bccdd6'], [210, 380, 150, '#c6d4db'], [350, 520, 210, '#b9cad4'], [560, 420, 170, '#c3d2da'], [740, 500, 180, '#bccdd6'], [1620, 400, 170, '#c3d2da'], [1770, 480, 180, '#b9cad4']].map(([x, y, w, c], i) => <g key={i}><rect x={x as number} y={y as number} width={w as number} height={480} fill={c as string} /><path d={`M${x} ${y}l${+w / 2} -60l${+w / 2} 60Z`} fill="#adc0cb" />{seq(6).map((k) => <rect key={k} x={+x + 24 + (k % 3) * (+w - 70) / 2} y={+y + 40 + Math.floor(k / 3) * 110} width={24} height={46} rx={12} fill="#fff1c4" opacity={0.45 + 0.4 * (0.5 + 0.5 * wave(t, 1, k * 0.3 + i * 0.2))} />)}</g>)}
      <rect y={880} width={W} height={200} fill="url(#fl)" />{seq(5).map((i) => <path key={i} d={`M0 ${890 + i * i * 11}H${W}`} stroke="#8ea4b2" strokeWidth={2} opacity={0.4} />)}{seq(17).map((i) => <path key={i} d={`M${960 + (i - 8) * 130} 880L${960 + (i - 8) * 330} 1080`} stroke="#8ea4b2" strokeWidth={2} opacity={0.4} />)}
      <ellipse cx={CX} cy={560} rx={620} ry={520} fill="url(#g)" />
      <ellipse cx={CX} cy={984} rx={360} ry={34} fill="#e9f1f4" opacity={0.75} /><ellipse cx={CX} cy={988} rx={250} ry={20} fill="#5aa893" opacity={0.35} />
      <rect x={CX - 8} y={200} width={16} height={770} rx={8} fill="#8f6a52" /><path d={`M${CX - 90} 972Q${CX} 940 ${CX + 90} 972L${CX + 70} 990H${CX - 70}Z`} fill="#7a5745" />
      {[[886, 330, '#2f8f7b'], [758, 272, '#3ba589'], [634, 214, '#4cb897'], [518, 160, '#63c7a5'], [412, 106, '#83d6b7']].map(([y, w, c], i) => <React.Fragment key={i}><ellipse cx={CX} cy={+y + 6} rx={+w * 0.5} ry={14} fill="#123f3a" opacity={0.3} /><Umb y={+y} w={+w} o={1 - 0.92 * pulse(t, 0.3 + i * 0.1, 0.06)} c={c as string} i={i} /></React.Fragment>)}
      <g transform={`translate(${CX} 250) rotate(${8 * wave(t, 1)})`}><path d={star(0, 0, 46, 21)} fill="#ffd477" stroke="#ffd477" strokeWidth={12} strokeLinejoin="round" /></g>
      <path d={rg(4, 130, (r) => { const p = mod(r() + t * (r() > 0.5 ? 6 : 5)), x = r() * (W + 200) - p * 120, y = p * 1150 - 60; return `M${x.toFixed(1)} ${y.toFixed(1)}l-5 44`; }).join('')} stroke="#ffffff" strokeWidth={2.6} strokeLinecap="round" opacity={0.6} />
      {rg(7, 46, (r, i) => { const p = mod(r() + t * 3), x = r() * W, y = 905 + r() * 165, k = (y - 850) / 200; return <ellipse key={i} cx={x} cy={y} rx={p * 60 * k} ry={p * 15 * k} fill="none" stroke="#fff" strokeWidth={2.6} opacity={1 - p} />; })}
    </Svg>
  );
};
