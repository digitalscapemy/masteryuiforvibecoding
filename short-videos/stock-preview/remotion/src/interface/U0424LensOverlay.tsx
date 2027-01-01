// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

const BK = A(54, (i) => { const r = mulberry32(i * 3 + 11); return {x: r() * 2100 - 90, y: 120 + r() * 700, r: 26 + r() * 74, c: ['#ff4fa3', '#5b8cff', '#ffb35c', '#3fd7ff', '#b06bff'][Math.floor(r() * 5)], p: r(), k: 1 + Math.floor(r() * 2)}; });

/** cermin mata pintar dengan grafik kecil dalam kanta | grafik berlari dalam kanta, bokeh bandar | malam kota | makro | bokeh | magenta, biru | atas */
export const U0424LensOverlay: React.FC = () => {
  const t = useT();
  const L = 'M-250 -96Q-250 -140 -200 -142H150Q226 -140 226 -66Q220 60 168 112Q140 136 60 136H-120Q-200 134 -226 60Q-250 -20 -250 -96Z';
  return (
    <AbsoluteFill style={{background: '#120a2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" c="#1b1046,#3a1a5e,#170b33" /><LG id="fr" c="#4b4560,#15121f,#2a2538" /><LG id="ln" d c="#6fd8ff38,#a06bff22,#ff6fb52e" /><clipPath id="cl"><path d={L} /></clipPath><LG id="ar" c="#58f0ff88,#58f0ff00" /><LG id="tb" c="#2a1b4d,#0d0720" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{BK.map((b, i) => <g key={i} opacity={0.3 + 0.22 * wave(t, b.k, b.p)}><circle cx={b.x + 24 * wave(t, 1, b.p)} cy={b.y} r={b.r} fill={b.c} opacity={0.7} /><circle cx={b.x + 24 * wave(t, 1, b.p)} cy={b.y} r={b.r - 2} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} /></g>)}
        <path d="M0 860H1920V1080H0Z" fill="url(#tb)" /><Sh x={960} y={900} rx={700} ry={50} o={0.8} />
        <g transform={`translate(960 ${690 + 6 * wave(t, 1)})`}>
          <path d="M-566 -90L-640 -130Q-700 -140 -720 -60L-760 190M566 -90L640 -130Q700 -140 720 -60L760 190" stroke="url(#fr)" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 310} 0) scale(${-s} 1)`}><path d={L} fill="url(#ln)" /><g clipPath="url(#cl)"><path d="M-260 140L-60 -160H40L-160 140Z" fill="#fff" opacity={0.09} /><g transform={`scale(${-s} 1)`} >
            {s < 0 ? <><path d={'M-170 90' + A(35, (i) => `L${-170 + i * 10} ${(20 - 34 * Math.sin(i * 0.32 - TAU * t * 2) - 16 * Math.sin(i * 0.75 + TAU * t) ).toFixed(1)}`).join('') + 'V90Z'} fill="url(#ar)" /><path d={'M' + A(35, (i) => `${-170 + i * 10} ${(20 - 34 * Math.sin(i * 0.32 - TAU * t * 2) - 16 * Math.sin(i * 0.75 + TAU * t)).toFixed(1)}`).join('L')} fill="none" stroke="#8ff6ff" strokeWidth={6} />{A(4, (i) => <rect key={i} x={-170 + i * 60} y={-100} width={40} height={8} rx={4} fill="#fff" opacity={0.8} />)}</>
            : <><circle cx={0} cy={0} r={84} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} strokeDasharray="5 12" transform={`rotate(${360 * t})`} /><circle cx={0} cy={0} r={64} fill="none" stroke="#ffd36e" strokeWidth={9} strokeDasharray={`${200 + 120 * wave(t, 1)} 500`} strokeLinecap="round" transform="rotate(-90)" /><path d="M0 -34L26 30L0 16L-26 30Z" fill="#fff" transform={`rotate(${40 * wave(t, 1, 0.2)})`} />{A(3, (i) => <circle key={i} cx={130} cy={-50 + i * 50} r={11} fill={['#ff6fb5', '#8ff6ff', '#9dffb0'][i]} opacity={0.5 + 0.5 * wave(t, 2, -i / 3)} />)}</>}</g></g>
            <path d={L} fill="none" stroke="url(#fr)" strokeWidth={30} strokeLinejoin="round" /><path d="M-236 -120Q-226 -150 -190 -152H140" fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" /></g>)}
          <path d="M-72 -70Q0 -130 72 -70" fill="none" stroke="url(#fr)" strokeWidth={28} /><circle cx={-556} cy={-112} r={9} fill="#8ff6ff" opacity={0.6 + 0.4 * wave(t, 3)} /></g>
      </svg>
    </AbsoluteFill>
  );
};
