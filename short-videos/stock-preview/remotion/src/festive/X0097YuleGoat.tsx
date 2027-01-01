import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const poly = (p: number[][], z = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; x?: number; y?: number; r?: number}> = ({id, c, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{stops(c)}</radialGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const ST = (x0: number, y0: number, x1: number, y1: number, w: number, s: number, n = 16) => rg(s, n, (r, i) => { const v = (i / (n - 1) - 0.5) * 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, b = w * v * (1 + (r() - 0.5) * 0.1); return {d: `M${x0 + nx * b * 0.92} ${y0 + ny * b * 0.92}Q${(x0 + x1) / 2 + nx * b * 1.16} ${(y0 + y1) / 2 + ny * b * 1.16} ${x1 + nx * b * 0.9 + (r() - 0.5) * 14} ${y1 + ny * b * 0.9 + (r() - 0.5) * 14}`, c: ['#e0b45a', '#f0cc7a', '#c99640', '#f7dc98', '#b8842f'][Math.floor(r() * 5)], w: (w * 2.5) / n}; });
const PT = {bl: [ST(420, 640, 400, 930, 34, 2), ST(770, 640, 800, 930, 34, 3)], bd: [ST(360, 560, 830, 550, 100, 4, 34)], fl: [ST(470, 640, 470, 940, 36, 5), ST(720, 640, 716, 940, 36, 6)], nk: [ST(770, 560, 880, 350, 62, 7, 22)], hd: [ST(850, 330, 1000, 400, 44, 8, 16)], tl: [ST(370, 520, 300, 430, 24, 9, 10)], br: [ST(930, 420, 920, 520, 20, 10, 8)]};
const HN = (s: number) => poly(seq(40).map((i) => { const u = i / 39, a = 0.8 - u * 4.5, R = 138 - u * 66; return [768 + s - u * 26 + Math.cos(a) * R, 238 + Math.sin(a) * R]; }), false);
const Rb: React.FC<{x0: number; y0: number; x1: number; y1: number; n?: number}> = ({x0, y0, x1, y1, n = 1}) => <g>{seq(n).map((i) => <path key={i} d={`M${x0} ${y0 + i * 22}Q${(x0 + x1) / 2 + 8} ${(y0 + y1) / 2 + i * 22 + 10} ${x1} ${y1 + i * 22}`} stroke="#c9302f" strokeWidth={17} fill="none" strokeLinecap="round" />)}</g>;
export const X0097YuleGoat: React.FC = () => {
  const t = useT();

  const G = (a: typeof PT.bl[0]) => a.map((s, i) => <path key={i} d={s.d} stroke={s.c} strokeWidth={s.w} fill="none" strokeLinecap="round" />), fl = (x: number, y: number, L: number, p: number) => { const q = (k: number) => seq(9).map((i) => { const u = i / 8; return [x - u * L, y + u * 54 + Math.sin(u * 6 - TAU * (3 * t + p)) * 22 * u + k]; }); return <path d={poly([...q(-9), ...q(9).reverse()])} fill="#c9302f" />; };
  return (
    <Svg bg="#8fa6cf">
      <defs><LG id="s" c={['#4a5f9a', '#8f9fce .5', '#f3b9a4 .85', '#fbd8b4']} /><LG id="sn" c={['#f1f5fd', '#b9c8e6']} /><RG id="g" c={['#ffdf9a 0 .8', '#ffc06a .5 .2', '#ffc06a 1 0']} /></defs>
      <rect width={W} height={800} fill="url(#s)" />
      {[[30, 300, 190, '#c9604a'], [215, 250, 160, '#e9c98a'], [370, 320, 180, '#7f93a8'], [545, 270, 150, '#d98a5a'], [690, 330, 190, '#e6ddcf'], [875, 260, 160, '#b8554a'], [1030, 310, 180, '#dcb878'], [1205, 250, 170, '#8fa08f'], [1370, 320, 170, '#cf7f5f'], [1535, 270, 180, '#e9d9b8'], [1710, 310, 210, '#b8665a']].map(([x, h, w, c], i) => { const X = +x, Y = 800 - +h, Wd = +w; return <g key={i}><rect x={X} y={Y} width={Wd} height={+h} fill={mix(c as string, '#7d86b8', 0.34)} />{i % 2 ? <path d={`M${X - 8} ${Y}L${X + Wd / 2} ${Y - 84}L${X + Wd + 8} ${Y}Z`} fill="#eef3fc" /> : <path d={`M${X} ${Y}V${Y - 34}H${X + Wd * 0.2}V${Y - 64}H${X + Wd * 0.38}V${Y - 92}H${X + Wd * 0.62}V${Y - 64}H${X + Wd * 0.8}V${Y - 34}H${X + Wd}V${Y}Z`} fill={mix(c as string, '#7d86b8', 0.28)} />}{seq(6).map((k) => <g key={k}><rect x={X + 24 + (k % 3) * (Wd - 76) / 2} y={Y + 34 + Math.floor(k / 3) * 84} width={28} height={46} fill={mix('#6b75a8', '#ffd98a', 0.4 + 0.6 * (0.5 + 0.5 * wave(t, 1, i * 0.3 + k * 0.17)))} /><path d={`M${X + 38 + (k % 3) * (Wd - 76) / 2} ${Y + 34 + Math.floor(k / 3) * 84}v46`} stroke="#fff" strokeWidth={3} /></g>)}</g>; })}
      <path d="M0 790C500 770 1400 780 1920 792V1080H0Z" fill="url(#sn)" /><path d="M0 860C600 840 1300 850 1920 866V1080H0Z" fill="#fff" opacity={0.5} /><ellipse cx={650} cy={950} rx={440} ry={40} fill="#7f92c4" opacity={0.5} /><circle cx={640} cy={560} r={620} fill="url(#g)" opacity={0.34} />
      {[[1180, 866], [1500, 880], [1800, 870]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y}V${y - 190}`} stroke="#3a3f5c" strokeWidth={11} /><path d={`M${x - 24} ${y - 190}H${x + 24}L${x + 17} ${y - 244}H${x - 17}Z`} fill="#ffe0a0" /><path d={`M${x - 28} ${y - 244}L${x} ${y - 274}L${x + 28} ${y - 244}Z`} fill="#3a3f5c" /><circle cx={x} cy={y - 216} r={120} fill="url(#g)" opacity={0.7 + 0.1 * wave(t, 3, i / 3)} /></g>)}
      {PT.bl.map((p, i) => <g key={i} opacity={0.999}>{G(p).map((e) => e)}</g>)}<Rb x0={372} y0={860} x1={434} y1={860} /><Rb x0={764} y0={860} x1={828} y1={862} />
      {fl(330, 470, 130, 0.2)}{G(PT.tl[0])}<Rb x0={336} y0={496} x1={366} y1={466} /><path d={HN(40)} stroke="#b8842f" strokeWidth={28} fill="none" strokeLinecap="round" />{G(PT.bd[0])}{G(PT.fl[0])}{G(PT.fl[1])}
      <Rb x0={470} y0={462} x1={470} y1={654} /><Rb x0={500} y0={460} x1={500} y1={656} /><Rb x0={690} y0={456} x1={690} y1={650} /><Rb x0={720} y0={456} x1={720} y1={648} /><Rb x0={432} y0={870} x1={508} y1={870} n={2} /><Rb x0={680} y0={870} x1={756} y1={870} n={2} /><Rb x0={440} y0={712} x1={504} y1={712} /><Rb x0={688} y0={712} x1={752} y1={712} />
      {G(PT.nk[0])}{fl(770, 440, 210, 0)}{fl(780, 470, 170, 0.35)}<Rb x0={766} y0={432} x1={884} y1={486} n={2} />{G(PT.br[0])}{G(PT.hd[0])}<path d={HN(0)} stroke="#e0b45a" strokeWidth={30} fill="none" strokeLinecap="round" /><path d={HN(-4)} stroke="#f7dc98" strokeWidth={8} fill="none" strokeLinecap="round" transform="translate(-2 -6)" /><path d={HN(0)} stroke="#c9302f" strokeWidth={30} fill="none" strokeDasharray="13 84" strokeDashoffset={-30} />
      <path d="M846 318L796 300L838 352Z" fill="#f0cc7a" stroke="#b8842f" strokeWidth={4} /><circle cx={908} cy={352} r={9} fill="#3a2414" /><Rb x0={966} y0={350} x1={948} y1={424} />
      <path d="M200 965C360 930 420 950 560 946C700 940 860 940 1040 972C900 1010 360 1010 200 965Z" fill="#fff" /><Snow t={t} n={130} s={7} r={[2, 7]} />
    </Svg>
  );
};
