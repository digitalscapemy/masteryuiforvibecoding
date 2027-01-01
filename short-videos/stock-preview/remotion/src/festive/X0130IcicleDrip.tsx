import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;

const IC = [[120, 300, 34, 0.1], [260, 470, 44, 0.55], [390, 250, 26, 0.8], [520, 560, 50, 0.3], [680, 360, 34, 0.68], [820, 640, 56, 0.02], [980, 320, 30, 0.45], [1110, 500, 46, 0.86], [1260, 280, 28, 0.22], [1390, 590, 52, 0.6], [1550, 400, 38, 0.38], [1690, 520, 46, 0.94], [1830, 330, 34, 0.15]];
export const X0130IcicleDrip: React.FC = () => {
  const t = useT();

  const BY = 150;
  return (
    <Svg bg="#7fa3c0">
      <defs><LG id="b" c={['#4f7aa0', '#8fb3cb .5', '#f0d3a8 .85', '#f7c98a']} /><RG id="sn" c={['#fff6d8 0 1', '#ffe0a0 .25 .6', '#ffd08a 1 0']} /><LG id="ic" h c={['#dff3fb 0 .95', '#7fb4d4 .22 .55', '#eefaff .45 .8', '#8fc0da .7 .5', '#ffe9c4 .92 .95', '#ffffff 1 .9']} /><LG id="tp" c={['#ffffff 0 .9', '#ffffff .4 0']} /><LG id="sw" c={['#ffffff', '#dfebf5 .7', '#a9c6de']} /><LG id="wd" c={['#5f4638', '#36251d']} /><RG id="dr" c={['#ffffff', '#bfe3f2 .4', '#4f8fb4 .85', '#2f6a8f']} x={0.35} y={0.3} r={0.8} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={1520} cy={800} r={620} fill="url(#sn)" opacity={0.85 + 0.05 * wave(t, 1)} /><circle cx={1520} cy={800} r={64} fill="#fffbe8" />
      {rg(3, 34, (r, i) => <circle key={i} cx={r() * W + 16 * wave(t, 1, r())} cy={260 + r() * 800} r={14 + r() * 62} fill={i % 2 ? '#fff1cf' : '#dff0fa'} opacity={0.07 + 0.14 * (0.5 + 0.5 * wave(t, 1 + (i % 2), r()))} />)}
      <path d="M0 1000C300 930 620 970 900 1000C1300 1040 1600 970 1920 1010V1080H0Z" fill="#dfe9f2" opacity={0.7} />{rg(6, 12, (r, i) => { const h = 90 + r() * 110, x = r() * W; return <path key={i} d={`M${x} ${1000 - h}l${h * 0.28} ${h}h${-h * 0.56}Z`} fill="#6f8fa8" opacity={0.35} />; })}
      {IC.map(([x, L, w, p], i) => {
        const g = mod(t * 2 + p), ty = BY + L, sw = ss(0, 0.72, g), fall = cl((g - 0.74) / 0.26), s = (5 + 13 * sw) * (w / 46), st = ss(0.55, 0.74, g), n = 7, ed = (k: number) => seq(n + 1).map((j) => { const u = j / n; return [x + k * w * (1 - u) ** 0.72 * (1 + 0.12 * Math.sin(u * 17 + i)) + k * 3, BY + L * u]; });
        return <g key={i}><path d={poly([...ed(-1), ...ed(1).reverse()])} fill="url(#ic)" strokeLinejoin="round" /><path d={poly(seq(8).map((j) => [x - w * 0.34 * (1 - j / 8) ** 0.7, BY + 20 + L * 0.8 * (j / 8)]), false)} stroke="#fff" strokeWidth={w * 0.13} strokeLinecap="round" fill="none" opacity={0.85} /><path d={poly(seq(8).map((j) => [x + w * 0.56 * (1 - j / 8) ** 0.7, BY + 10 + L * 0.85 * (j / 8)]), false)} stroke="#ffdf9e" strokeWidth={w * 0.1} strokeLinecap="round" fill="none" opacity={0.9} />{seq(4).map((j) => <ellipse key={j} cx={x + Math.sin(j * 2.3 + i) * w * 0.22} cy={BY + 50 + j * L * 0.18} rx={3.4} ry={9} fill="#fff" opacity={0.6} />)}
          {[0, 0.5].map((q) => { const v = mod(t * 2 + p + q + 0.3), yy = BY + L * v; return <ellipse key={q} cx={x + Math.sin(v * 8 + i) * w * 0.2 * (1 - v)} cy={yy} rx={w * 0.12 * (1 - v * 0.4)} ry={13} fill="#fff" opacity={0.8 * Math.sin(v * Math.PI)} />; })}
          {g < 0.74 ? <g transform={`translate(${x} ${ty - 2 + s * 0.6 + st * 9})`}><path d={`M0 ${-s * (1.5 + st)}C${s * 0.5} ${-s * 0.5} ${s} ${s * 0.1} ${s} ${s * 0.6}A${s} ${s} 0 0 1 ${-s} ${s * 0.6}C${-s} ${s * 0.1} ${-s * 0.5} ${-s * 0.5} 0 ${-s * (1.5 + st)}Z`} fill="url(#dr)" /><ellipse cx={-s * 0.35} cy={s * 0.25} rx={s * 0.22} ry={s * 0.34} fill="#fff" opacity={0.95} /></g> : <g transform={`translate(${x} ${ty + 20 + fall * fall * (1120 - ty)})`}><path d={`M0 ${-s * 1.9}C${s * 0.45} ${-s * 0.5} ${s * 0.92} ${s * 0.1} ${s * 0.92} ${s * 0.6}A${s * 0.92} ${s * 0.95} 0 0 1 ${-s * 0.92} ${s * 0.6}C${-s * 0.92} ${s * 0.1} ${-s * 0.45} ${-s * 0.5} 0 ${-s * 1.9}Z`} fill="url(#dr)" /><ellipse cx={-s * 0.32} cy={s * 0.2} rx={s * 0.2} ry={s * 0.34} fill="#fff" /></g>}
          {(() => { const k = pulse(mod(t * 2 + p), 0.4, 0.07); return <path transform={`translate(${x + w * 0.3} ${BY + L * 0.4}) scale(${k})`} d="M0 -56Q3 -3 56 0Q3 3 0 56Q-3 3 -56 0Q-3 -3 0 -56Z" fill="#fffbe2" />; })()}</g>; })}
      <rect y={100} width={W} height={62} fill="url(#wd)" /><path d="M0 104H1920" stroke="#8a6a54" strokeWidth={5} /><path d={`M0 0H1920V96C1860 130 1800 108 1740 124C1660 150 1600 112 1510 126C1420 146 1340 110 1250 128C1160 150 1090 108 1000 124C900 148 830 112 740 130C650 150 570 110 480 126C390 146 320 108 230 128C140 148 70 112 0 130Z`} fill="url(#sw)" />{seq(60).map((i) => <circle key={i} cx={(i * 173) % 1920} cy={14 + ((i * 37) % 84)} r={2 + (i % 3)} fill="#fff" opacity={0.4 + 0.6 * Math.max(0, wave(t, 3, i * 0.17))} />)}
    </Svg>
  );
};
