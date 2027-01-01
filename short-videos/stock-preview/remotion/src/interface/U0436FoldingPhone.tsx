// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** telefon lipat terbuka jadi tablet | engsel membuka, kad merentas lipatan | studio | tiga suku | gradien 3D | biru, pic | kiri */
export const U0436FoldingPhone: React.FC = () => {
  const t = useT();
  const k = hump(t, 0.1, 0.38, 0.62, 0.9), a = Math.PI * (1 - k), ca = Math.cos(a), w = 360, h = 640, X = mx(1400, 1290, k), Y = 540, per = 0.24 * Math.sin(a);
  const lx = -w * ca, top = per * 190, back = ca < 0;
  const wd = (x, y, W0, h0, ch) => <g transform={`translate(${x} ${y})`}><rect width={W0} height={h0} rx={24} fill="#fff" opacity={0.92} />{ch}</g>;
  const scr = <><rect width={w} height={h} fill="url(#sc)" />{wd(26, 34, 308, 170, <><circle cx={60} cy={60} r={30} fill="#ff9f80" /><rect x={110} y={44} width={150} height={14} rx={7} fill="#3a4a8a" /><rect x={110} y={72} width={100} height={11} rx={5} fill="#a9b4dd" />{A(9, (i) => <rect key={i} x={26 + i * 30} y={150 - 16 - 24 * (0.5 + 0.5 * wave(t, 2, i * 0.12))} width={16} height={16 + 24 * (0.5 + 0.5 * wave(t, 2, i * 0.12))} rx={5} fill="#6f86ff" />)}</>)}{wd(26, 224, 144, 150, <><circle cx={72} cy={75} r={42} fill="none" stroke="#dfe5ff" strokeWidth={15} /><circle cx={72} cy={75} r={42} fill="none" stroke="#6f86ff" strokeWidth={15} strokeLinecap="round" strokeDasharray={`${150 + 60 * wave(t, 1)} 300`} transform="rotate(-90 72 75)" /></>)}{wd(190, 224, 144, 150, <path d="M20 120L54 70L80 96L122 36" fill="none" stroke="#ff9f80" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />)}{wd(26, 394, 308, 212, <>{[0, 1, 2].map((i) => <g key={i}><rect x={24} y={26 + i * 60} width={44} height={44} rx={14} fill={['#ffcf8a', '#8fd8c4', '#c3a8ff'][i]} /><rect x={86} y={34 + i * 60} width={180 - i * 24} height={12} rx={6} fill="#3a4a8a" opacity={0.8} /><rect x={86} y={54 + i * 60} width={110} height={10} rx={5} fill="#a9b4dd" /></g>)}</>)}</>;
  return (
    <AbsoluteFill style={{background: '#cfd9ff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" d c="#a9baff,#d6dcff,#ffe1d2,#ffc2a3" /><LG id="sc" c="#8fa3ff,#dcc3f5,#ffc7ae" /><LG id="bk" d c="#5266c9,#2b3a8c,#4458b8" /><LG id="fr" h c="#3a3f55,#8d94b3,#2a2e40" /><clipPath id="s"><rect width={w} height={h} rx={34} /></clipPath><LG id="sh" h c="#0000,#0006" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1300} cy={540} r={480} fill="#fff" opacity={0.22} /><Sh x={X + (lx < 0 ? lx / 2 : 0) + 100} y={940} rx={300 + 240 * k} ry={44} o={0.4} c="#26336f" />
        <g transform={`translate(${X} ${Y - h / 2})`}><rect x={-6} y={-12} width={w + 18} height={h + 24} rx={42} fill="url(#fr)" /><g clipPath="url(#s)">{scr}</g><rect width={w} height={h} rx={34} fill="url(#sh)" opacity={0.35 * (1 - k)} transform={`scale(-1 1) translate(${-w} 0)`} />
          {(() => { const q = `matrix(${-ca} ${-per * (back ? 1 : 1) * 1} 0 1 0 0)`; return <g transform={`matrix(${ca} ${per} 0 1 0 0) translate(${-w} 0)`}>
            <rect x={-12} y={-12} width={w + 14} height={h + 24} rx={42} fill={back ? 'url(#bk)' : 'url(#fr)'} />{back ? <g><rect x={38} y={40} width={110} height={150} rx={36} fill="#22306f" />{[0, 1].map((i) => <g key={i}><circle cx={93} cy={80 + i * 68} r={26} fill="#0e1538" /><circle cx={93} cy={80 + i * 68} r={12} fill="#5d76e8" /></g>)}</g> : <><g clipPath="url(#s)"><rect width={w} height={h} fill="url(#sc)" /><path d={'M0 640V470' + A(13, (i) => `L${i * 30} ${440 + 30 * Math.sin(i * 0.6 + TAU * t)}`).join('') + 'V640Z'} fill="#fff" opacity={0.5} />{wd(26, 34, 308, 340, <><rect x={22} y={22} width={264} height={190} rx={18} fill="#ffcfb8" /><circle cx={220} cy={74} r={28} fill="#fff3cf" /><path d="M22 212L110 110L170 170L214 126L286 212Z" fill="#6f86ff" /><rect x={22} y={238} width={200} height={15} rx={7} fill="#3a4a8a" /><rect x={22} y={268} width={250} height={11} rx={5} fill="#a9b4dd" /><rect x={22} y={292} width={170} height={11} rx={5} fill="#a9b4dd" /></>)}{[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 80} y={530} width={60} height={60} rx={18} fill={['#ff9f80', '#6f86ff', '#8fd8c4', '#ffcf8a'][i]} />)}</g></>}</g>; })()}
          <rect x={-8} y={-10} width={16} height={h + 20} rx={6} fill="url(#fr)" opacity={0.85 - 0.6 * ss(0.8, 1, k)} /></g>
      </svg>
    </AbsoluteFill>
  );
};
