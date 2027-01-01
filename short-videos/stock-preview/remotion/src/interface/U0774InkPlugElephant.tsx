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

/** gajah dakwat dengan belalai kabel dan palam. */
export const U0774InkPlugElephant: React.FC = () => { const t = useT(); const s1 = wave(t, 1), s2 = wave(t, 2, 0.1), K = '#1d1a1a'; const tip = [610 + s1 * 70, 800 - Math.abs(s1) * 20], tr = `M905 500C800 520 770 620 760 690S${690 + s1 * 40} ${850 + s2 * 10} ${tip[0]} ${tip[1]}`; const Br: React.FC<{d: string; w: N; o?: N; id: N}> = ({d, w, o = 1, id}) => <><path d={d} stroke={K} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} /><path d={d} stroke="#f4ecdc" strokeWidth={w * 0.13} fill="none" strokeLinecap="round" strokeDasharray={`${40 + id * 11} ${60 + id * 17} ${20 + id * 7} ${90 + id * 5}`} opacity={0.4} transform={`translate(0 ${w * 0.22})`} /></>;
  return <><Sv bg="#f4ecdc"><defs><RG id="w" c="#8a8078" m="#a89e94" a={0.34} /><RG id="w2" c="#3a3634" m="#5a5450" a={0.5} /></defs><circle cx={1560} cy={270} r={120} fill="#cf3324" opacity={0.92} /><ellipse cx={1180} cy={920} rx={640} ry={70} fill="url(#w)" /><path d="M420 930C700 912 1000 940 1300 922S1660 930 1790 918" stroke={K} strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" />
    <g transform={`translate(0 ${wave(t, 1, 0.25) * 4})`}><ellipse cx={1260} cy={600} rx={330} ry={230} fill="url(#w2)" /><ellipse cx={1330} cy={690} rx={250} ry={170} fill="url(#w)" /></g>
    {[[1090, 20], [1420, 26]].map(([x, o], i) => <Br key={i} id={i} d={`M${x + 60} 700C${x + 50} 780 ${x + 64} 840 ${x + 54} 905`} w={92} o={0.45} />)}
    <g transform={`translate(0 ${wave(t, 1, 0.25) * 4})`}><path d="M960 420C1040 330 1180 330 1300 352C1460 370 1560 470 1560 610C1560 720 1500 780 1400 780H1120C1000 770 920 700 900 600Z" fill="#4b4543" opacity={0.55} /><Br id={2} d="M1010 385C1120 322 1260 335 1350 362C1480 400 1560 490 1560 620" w={30} /><Br id={3} d="M1130 770C1220 790 1310 788 1400 770" w={22} o={0.8} />
      <path d={`M1560 560C1610 600 ${1620 + s2 * 30} 680 ${1600 + s2 * 50} 740`} stroke={K} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${1600 + s2 * 50} 735l-16 56M${1600 + s2 * 50} 735l4 62M${1600 + s2 * 50} 735l24 50`} stroke={K} strokeWidth={9} strokeLinecap="round" /></g>
    {[[1060, 0], [1400, 1]].map(([x, i]) => <g key={i}><Br id={i + 4} d={`M${x} 690C${x - 10} 780 ${x + 6} 840 ${x - 2} 912`} w={110} /><path d={`M${x - 42} 944h22M${x - 8} 948h22M${x + 26} 944h18`} stroke="#f4ecdc" strokeWidth={8} strokeLinecap="round" transform="translate(-4 -4)" opacity={0.8} /></g>)}
    <g transform={`rotate(${s1 * 1.6} 1040 520)`}><path d="M1040 360C930 350 850 420 850 520C850 590 900 640 960 640C1050 640 1100 560 1100 480C1100 420 1080 380 1040 360Z" fill="#3a3533" /><Br id={6} d="M1030 358C930 350 850 420 850 520" w={22} /><circle cx={912} cy={490} r={12} fill="#f4ecdc" /><circle cx={910} cy={491} r={6} fill={K} /><path d="M884 458q24 -18 48 -4" stroke="#f4ecdc" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" /><path d="M900 600C860 640 850 680 868 716" stroke="#f4ecdc" strokeWidth={28} fill="none" strokeLinecap="round" /><path d="M900 600C860 640 850 680 868 716" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" transform="translate(-15 4)" />
      <g transform={`translate(1040 420) scale(${1 + s2 * 0.06} 1) rotate(${s2 * 4})`}><path d="M-20 -50C90 -90 210 -20 200 110C190 220 90 270 20 210C-40 160 -60 20 -20 -50Z" fill="#6a625e" /><path d="M-20 -50C90 -90 210 -20 200 110C190 220 90 270 20 210" stroke={K} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M40 20C90 30 120 80 110 140" stroke={K} strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" /></g></g>
    <path d={tr} stroke={K} strokeWidth={42} fill="none" strokeLinecap="round" /><path d={tr} stroke="#f4ecdc" strokeWidth={5} fill="none" strokeDasharray="3 24" opacity={0.65} /><g transform={`translate(${tip[0]} ${tip[1]}) rotate(${-28 + s1 * 16})`}><path d="M14 -34H-40Q-72 -34 -72 0T-40 34H14Z" fill="#cf3324" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M-72 -15H-118M-72 15H-118" stroke={K} strokeWidth={13} strokeLinecap="round" />{ra(3, (i) => { const q = md(t * 3 + i / 3); return <path key={i} d={`M${-136 - q * 60} ${(i - 1) * 30}l-26 ${(i - 1) * 10}`} stroke="#cf3324" strokeWidth={8} strokeLinecap="round" opacity={Math.sin(Math.PI * q)} />; })}</g>
    {ra(22, (i) => <circle key={i} cx={440 + md(i * 0.7548) * 1380} cy={940 + md(i * 0.5698) * 90} r={2 + i % 4 * 2} fill={K} opacity={0.4} />)}
  </Sv><Gr a={0.14} s={2} /></>; };
