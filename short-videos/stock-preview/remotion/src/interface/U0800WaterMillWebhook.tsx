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

/** titis hujan memenuhi buluh berengsel yang mengetuk batu. */
export const U0800WaterMillWebhook: React.FC = () => { const t = md(useT() + 0.33); const v = md(t * 2), tip = hold(v, 0.52, 0.62, 0.68, 0.84), kn = v > 0.84 ? Math.exp(-(v - 0.84) * 40) * Math.sin((v - 0.84) * 210) * 3 : 0, an = lp(15, -21, tip) + kn, px = 1230, py = 560, lv = v < 0.56 ? cl(v / 0.52) : 1 - cl((v - 0.6) / 0.12), pour = hold(v, 0.58, 0.62, 0.72, 0.8); const Bam = ({x, y, l, w = 46, r = 0}: {x: N; y: N; l: N; w?: N; r?: N}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={0} y={-w / 2} width={l} height={w} rx={w * 0.2} fill="url(#bm)" />{ra(Math.floor((l - 52) / 150) + 1, (i) => <g key={i}><rect x={i * 150 + 40} y={-w / 2 - 3} width={11} height={w + 6} rx={5} fill="#56752f" /><path d={`M${i * 150 + 56} ${-w / 2 + 2}V${w / 2 - 2}`} stroke="#d9e8a0" strokeWidth={3} opacity={0.6} /></g>)}</g>;
  const tp = [px - 320 * Math.cos(an / 57.3), py - 320 * Math.sin(an / 57.3)];
  return <><Sv><defs><LG id="s" c={['#f3eee2', '#e9e2d0', '#dcd3bd']} /><LG id="bm" c={['#b9cc74', '#8aa84a', '#5f7f34']} /><LG id="st" c={['#a9a79f', '#7f7d77', '#55544f']} /><LG id="wt" c={['#9fc4bd', '#6a9c98', '#47797a']} /><RG id="g" c="#ffffff" a={0.8} /></defs><rect width={W} height={H} fill="url(#s)" /><circle cx={1180} cy={330} r={250} fill="#fbf8ef" /><circle cx={1180} cy={330} r={250} fill="url(#g)" />{[0, 1, 2].map((i) => <path key={i} d={`M-20 ${740 + i * 34}Q500 ${700 + i * 34} 1000 ${736 + i * 34}T1940 ${726 + i * 34}V1100H-20Z`} fill={['#cfc7ae', '#c5bda2', '#bcb497'][i]} />)}{ra(9, (i) => <path key={i} d={`M-20 ${846 + i * 28}Q480 ${812 + i * 28} 940 ${846 + i * 28}T1940 ${838 + i * 28}`} stroke="#a39b7e" strokeWidth={4} fill="none" opacity={0.5} />)}
    {[1700, 1776, 1842].map((x, i) => <g key={x}><rect x={x} y={-20} width={34 - i * 5} height={820} fill="url(#bm)" opacity={0.55} />{ra(6, (k) => <rect key={k} x={x - 3} y={60 + k * 140 + i * 40} width={40 - i * 5} height={8} rx={4} fill="#56752f" opacity={0.6} />)}{ra(5, (k) => <path key={'l' + k} d="M0 0Q-50 -14 -110 20Q-50 24 0 0Z" fill="#6f9440" opacity={0.75} transform={`translate(${x + 6} ${90 + k * 130 + i * 50}) rotate(${-20 + k * 17 + wave(t, 1, i * 0.2 + k * 0.1) * 5})`} />)}</g>)}
    <ellipse cx={960} cy={946} rx={330} ry={74} fill="#55544f" /><ellipse cx={960} cy={930} rx={330} ry={74} fill="url(#st)" /><ellipse cx={960} cy={926} rx={286} ry={58} fill="url(#wt)" />{ra(3, (i) => { const q = md(t * 2 + i / 3); return <ellipse key={i} cx={900} cy={926} rx={20 + q * 230} ry={4 + q * 44} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.sin(Math.PI * q) * 0.45} />; })}{pour > 0 && ra(3, (i) => { const q = md(t * 8 + i / 3); return <ellipse key={'p' + i} cx={tp[0] - 12} cy={918} rx={10 + q * 90} ry={3 + q * 17} fill="none" stroke="#fff" strokeWidth={6} opacity={pour * (1 - q)} />; })}
    <g transform="translate(0 -44)"><path d="M1420 860Q1400 740 1500 716T1660 770Q1700 850 1640 880H1450Q1424 880 1420 860Z" fill="url(#st)" /><path d="M1440 770Q1470 726 1540 724" stroke="#d9d6cc" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} /><path d="M1560 880Q1600 800 1680 840T1720 880Z" fill="#7f9a55" /></g>
    {ra(3, (i) => { const q = (v - 0.84 - i * 0.012) / 0.12; return q > 0 && q < 1 ? <path key={i} d={`M${1500 - q * 30} ${650 - q * 26 - i * 16}Q1540 ${624 - q * 40 - i * 20} ${1580 + q * 30} ${650 - q * 26 - i * 16}`} stroke="#6a5f48" strokeWidth={8 * (1 - q)} fill="none" strokeLinecap="round" /> : null; })}
    <g transform="translate(1700 0)"><rect x={-64} y={370} width={44} height={440} fill="url(#bm)" /></g><path d="M470 332H430Q414 350 430 368H470Z" fill="#5f7f34" opacity={0} /><Bam x={960} y={352} l={740} w={44} r={4} /><ellipse cx={962} cy={353} rx={11} ry={20} fill="#3a4f20" />
    <rect x={px - 9} y={520} width={18} height={340} fill="#6a5230" /><g transform={`translate(${px} ${py}) rotate(${an})`}><g transform="translate(-320 0)"><path d="M0 30L64 -30H640Q650 0 640 30Z" fill="url(#bm)" /><path d="M0 30L64 -30H92L34 30Z" fill="#3a4f20" /><path d={`M${34} 24L${70} -14H${70 + lv * 190}L${40 + lv * 200} 24Z`} fill="#9fd6e0" opacity={lv * 0.85} />{[190, 340, 490, 620].map((x) => <rect key={x} x={x} y={-34} width={12} height={68} rx={5} fill="#56752f" />)}<path d="M110 -20H630" stroke="#e6f0b5" strokeWidth={6} strokeLinecap="round" opacity={0.6} /></g></g><circle cx={px} cy={py} r={17} fill="#6a5230" /><circle cx={px} cy={py} r={7} fill="#c9ab74" />
    {ra(6, (i) => { const q = md(t * 12 + i / 6), y = lp(366, tip > 0.3 ? 920 : 478, q * q); return <path key={i} d="M0 -17C7 -6 10 0 10 6A10 10 0 0 1 -10 6C-10 0 -7 -6 0 -17Z" fill="#7fc0cf" transform={`translate(${958 - q * 8} ${y})`} opacity={Math.min(1, q * 6)} />; })}{pour > 0 && <path d={`M${tp[0]} ${tp[1] + 4}Q${tp[0] - 24} ${tp[1] + 90} ${tp[0] - 22} 918H${tp[0] - 4 + 8}Q${tp[0] + 8} ${tp[1] + 90} ${tp[0] + 24} ${tp[1] + 20}Z`} fill="#8fcbd6" opacity={pour * 0.9} />}
  </Sv><Gr a={0.08} /></>; };
