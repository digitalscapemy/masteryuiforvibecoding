import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type N = number;
const cl = (x: N, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const es = (x: N) => { const k = cl(x); return k * k * (3 - 2 * k); };
const md = (x: N, m = 1) => ((x % m) + m) % m;
const lp = (a: N, b: N, k: N) => a + (b - a) * k;
const ra = <T,>(n: N, f: (i: N) => T) => Array.from({length: n}, (_, i) => f(i));
/** 0..1 licin antara fasa a dan b; hold = naik a-b, turun c-d. */
const seg = (t: N, a: N, b: N) => es((t - a) / (b - a));
const hold = (t: N, a: N, b: N, c: N, d: N) => seg(t, a, b) - seg(t, c, d);
const mx = (a: string, b: string, k: N) => { const p = (s: string, i: N) => parseInt(s.length < 6 ? s[i + 1] + s[i + 1] : s.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lp(p(a, i), p(b, i), cl(k))).toString(16).padStart(2, '0')).join(''); };
const pg = (p: N[][], close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
const Sv: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const LG: React.FC<{id: string; c: string[]; h?: boolean; o?: N[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string; a?: N; m?: string}> = ({id, c, a = 1, m}) => <radialGradient id={id}><stop offset="0" stopColor={m ?? c} stopOpacity={a} /><stop offset=".45" stopColor={c} stopOpacity={a * 0.4} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>;

/** Tekstur bintik pegun, dilukis sekali. */
const Gr: React.FC<{a?: N; n?: N; c?: string[]; s?: N}> = ({a = 0.07, n = 26000, c = ['#000', '#fff'], s = 1.6}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const g = ref.current!.getContext('2d')!, r = mulberry32(9); g.clearRect(0, 0, W, H); for (let i = 0; i < n; i++) { g.fillStyle = c[i % c.length]; g.globalAlpha = a * (0.4 + r()); const k = s * (0.5 + r()); g.fillRect(r() * W, r() * H, k, k); } }, []);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0}} />;
};

/** paip menitis pada kadar tetap ke dulang. */
export const U0770DripRateValve: React.FC = () => { const t = md(useT() + 0.12); const v = md(t * 4), cx = 1180, ty = 330, wy = 830; const gr = cl(v / 0.42), fa = cl((v - 0.42) / 0.3), dy = ty + 26 + fa * fa * (wy - ty - 26), hit = (v - 0.72 + 1) % 1; const rip = (o: N) => md(v - 0.72 + o); return <><Sv><defs><LG id="s" c={['#ffffff', '#eef4f8', '#dbe8f0']} /><LG id="w" c={['#a9d6ec', '#5fa9d0', '#3f86b5']} /><LG id="c" c={['#8f9fae', '#ffffff', '#c3ced8', '#6f7f8f', '#e9eff4', '#9aa8b5']} o={[0, 0.2, 0.4, 0.62, 0.82, 1]} /><LG id="ch" c={['#8f9fae', '#ffffff', '#c3ced8', '#6f7f8f', '#e9eff4']} h /><radialGradient id="d" cx=".38" cy=".6"><stop offset="0" stopColor="#ffffff" /><stop offset=".45" stopColor="#9fd6f0" /><stop offset="1" stopColor="#2f7fae" /></radialGradient><RG id="sh" c="#7f97a8" a={0.4} /></defs><rect width={W} height={H} fill="url(#s)" />{ra(7, (i) => <path key={i} d={`M${i * 320} 0V700`} stroke="#dfe9ef" strokeWidth={4} />)}{[170, 390, 610].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#dfe9ef" strokeWidth={4} />)}
    <rect y={700} width={W} height={380} fill="url(#w)" /><path d="M0 700H1920" stroke="#fff" strokeWidth={7} opacity={0.8} />{ra(26, (i) => <path key={i} d={`M${md(i * 0.7548) * 1920 + wave(t, 1, i * 0.2) * 20} ${740 + md(i * 0.5698) * 320}h${80 + i % 5 * 40}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.22} />)}
    {ra(4, (i) => { const q = (rip(0) + i) / 4; return <g key={i}><ellipse cx={cx} cy={wy} rx={18 + q * 620} ry={5 + q * 130} fill="none" stroke="#fff" strokeWidth={lp(13, 2, q)} opacity={(1 - q) * 0.9} /><ellipse cx={cx} cy={wy + 5} rx={18 + q * 612} ry={5 + q * 127} fill="none" stroke="#2f6f9a" strokeWidth={lp(7, 1, q)} opacity={(1 - q) * 0.35} /></g>; })}{hit < 0.24 && <g>{(() => { const q = hit / 0.24, h = Math.sin(Math.PI * q) * 90; return <><path d={`M${cx - 26} ${wy}Q${cx - 8} ${wy - h * 0.5} ${cx - 6} ${wy - h}H${cx + 6}Q${cx + 8} ${wy - h * 0.5} ${cx + 26} ${wy}Z`} fill="#7fc0e0" /><circle cx={cx} cy={wy - h - 6} r={11} fill="url(#d)" />{ra(6, (i) => { const a = -0.5 - i * 0.43; return <circle key={i} cx={cx + Math.cos(a) * q * 120} cy={wy + Math.sin(a) * q * 110 + q * q * 90} r={7 * (1 - q) + 1} fill="#7fc0e0" />; })}</>; })()}</g>}
    <path d="M1920 120H1380Q1250 120 1230 190L1228 290H1132L1134 180Q1150 20 1350 20H1920Z" fill="url(#c)" stroke="#7f8fa0" strokeWidth={3} /><path d="M1390 46H1920" stroke="#fff" strokeWidth={9} opacity={0.9} /><rect x={1118} y={282} width={124} height={34} rx={10} fill="url(#ch)" stroke="#7f8fa0" strokeWidth={3} /><ellipse cx={cx} cy={318} rx={40} ry={8} fill="#5f6f7f" />
    <g transform="translate(1560 20)"><rect x={-34} y={-60} width={68} height={70} fill="url(#ch)" /></g><g transform={`translate(1690 70)`}><circle r={112} fill="url(#sh)" cx={10} cy={16} /><g transform={`rotate(${wave(t, 1) * 10 + 20})`}>{ra(4, (i) => <rect key={i} x={-22} y={-122} width={44} height={122} rx={20} fill="url(#ch)" stroke="#7f8fa0" strokeWidth={3} transform={`rotate(${i * 90})`} />)}<circle r={54} fill="url(#c)" stroke="#7f8fa0" strokeWidth={3} /></g><circle r={26} fill="#3f9fd0" /><circle cx={-8} cy={-8} r={7} fill="#fff" opacity={0.8} /></g>
    {v < 0.42 ? <path d={`M${cx - 15 * gr} ${318}C${cx - 22 * gr} ${330 + gr * 14} ${cx - 23 * gr} ${344 + gr * 22} ${cx} ${346 + gr * 26}C${cx + 23 * gr} ${344 + gr * 22} ${cx + 22 * gr} ${330 + gr * 14} ${cx + 15 * gr} 318Z`} fill="url(#d)" /> : fa < 1 ? <g transform={`translate(${cx} ${dy}) scale(1 ${1 + fa * 0.25})`}><path d="M0 -42C16 -14 24 0 24 16A24 24 0 0 1 -24 16C-24 0 -16 -14 0 -42Z" fill="url(#d)" /><path d="M-11 12a12 12 0 0 0 7 14" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g> : null}
    <g transform="translate(330 800)">{ra(4, (i) => { const on = Math.floor(t * 4 + 0.28) % 4 >= i || false; const p = pulse(md(t * 4), 0.72, 0.1) * (md(Math.floor(t * 4), 4) === i ? 1 : 0); return <g key={i} transform={`translate(${i * 92} 0)`}><circle r={30 + p * 9} fill="#fff" opacity={0.95} /><circle r={20 + p * 7} fill={on ? '#3f9fd0' : '#dbe8f0'} /></g>; })}</g>
  </Sv><Gr a={0.03} /></>; };
