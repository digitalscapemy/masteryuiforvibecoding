// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** suis pil gergasi dengan langit di dalam | tombol matahari bergolek jadi bulan | latar lembut | depan | neumorfik | biru, ungu | atas */
export const U0451DayNightPill: React.FC = () => {
  const t = useT();
  const k = ss(0.16, 0.34, t) - ss(0.66, 0.84, t), X = 960, Y = 610, w = 920, h = 360, cx = mx(X - w / 2 + 180, X + w / 2 - 180, k), bg = col('#e6ebf6', '#2a2c4d', k);
  const cloud = (x, y, s, o) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity={o}><circle cx={-60} r={44} /><circle cy={-26} r={60} /><circle cx={66} cy={-4} r={48} /><rect x={-104} width={218} height={44} rx={22} /></g>;
  return (
    <AbsoluteFill style={{background: '#e3e8f4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="o" c="#aeb9d4,#ffffff" /><LG id="o2" c="#14152b,#4a4d80" /><LG id="dy" c="#4aa8f5,#a8dcff" /><LG id="ng" c="#15163f,#4b3f8f" /><RG id="sn" cx="0.35" cy="0.3" r="0.9" c="#fff6c4,#ffce4a,#f29a1f" /><RG id="mn" cx="0.35" cy="0.3" r="0.9" c="#ffffff,#d6d9ee,#9297bd" /><clipPath id="c"><rect x={X - w / 2} y={Y - h / 2} width={w} height={h} rx={h / 2} /></clipPath><LG id="in" c="#0008,#0000,#0000" /></defs>
        <rect width={W} height={H} fill={bg} />
        <Sh x={X + 40} y={Y + 190} rx={700} ry={230} o={0.3} c="#3a4672" /><Sh x={X - 60} y={Y - 170} rx={720} ry={220} o={0.9 * (1 - k)} c="#ffffff" />
        <rect x={X - w / 2 - 26} y={Y - h / 2 - 26} width={w + 52} height={h + 52} rx={h / 2 + 26} fill="url(#o)" opacity={1 - k} /><rect x={X - w / 2 - 26} y={Y - h / 2 - 26} width={w + 52} height={h + 52} rx={h / 2 + 26} fill="url(#o2)" opacity={k} />
        <g clipPath="url(#c)"><rect x={X - w / 2} y={Y - h / 2} width={w} height={h} fill="url(#dy)" /><rect x={X - w / 2} y={Y - h / 2} width={w} height={h} fill="url(#ng)" opacity={k} />
          {[300, 420, 560].map((r, i) => <circle key={r} cx={cx} cy={Y} r={r} fill="#fff" opacity={0.1} />)}
          <g transform={`translate(0 ${260 * k})`}>{cloud(X + 130 + 14 * wave(t, 1), Y + 120, 1.3, 0.75)}{cloud(X + 320 + 20 * wave(t, 1, 0.3), Y + 60, 1.5, 1)}{cloud(X - 40 + 16 * wave(t, 1, 0.6), Y + 170, 1.5, 1)}</g>
          <g transform={`translate(0 ${-280 * (1 - k)})`}>{A(22, (i) => { const r = mulberry32(i + 4), s = 0.5 + r() * 1.5; return <path key={i} d="M0 -12L2.6 -2.6L12 0L2.6 2.6L0 12L-2.6 2.6L-12 0L-2.6 -2.6Z" fill="#fff" opacity={0.6 + 0.4 * wave(t, 2, r())} transform={`translate(${X - 420 + r() * 560} ${Y - 150 + r() * 300}) scale(${s})`} />; })}</g>
          <rect x={X - w / 2} y={Y - h / 2} width={w} height={h * 0.5} fill="url(#in)" opacity={0.55} /></g>
        <circle cx={cx + 8} cy={Y + 18} r={150} fill="#101840" opacity={0.35} /><g transform={`translate(${cx} ${Y}) rotate(${250 * k})`}><circle r={146} fill="url(#sn)" /><g opacity={k}><circle r={146} fill="url(#mn)" />{[[-50, -40, 34], [46, 20, 46], [-36, 66, 22], [30, -76, 18]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill="#8c91b8" opacity={0.6} /><circle cx={x + 4} cy={y + 4} r={r - 5} fill="#b9bdd8" opacity={0.7} /></g>)}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
