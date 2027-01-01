// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** penyejuk kering bentuk V dengan kipas | kipas berputar, kabut halus turun | bumbung loji | tiga suku | render licin | perak, hijau limau | kiri */
export const U0559DryCoolerV: React.FC = () => {
  const t = useT();
  const N = 5, X0 = 640, dx = 200, Y = 330;
  return (
    <AbsoluteFill style={{background: '#dfe8e2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="bg" d c="#f6faf4,#d3e0d8,#a9bfb4" /><LG id="tp" c="#f7fafb,#c3cdd3" /><LG id="co" h c="#8fa0aa,#d9e1e6,#9fb0ba,#e6ecef,#8697a1" /><LG id="sd" c="#b9c6cd,#6f808a" /><RG id="ms" c="#ffffffcc,#ffffff00" /><LG id="lg" c="#a5dc3a,#6fa81c" /><pattern id="fn" width="9" height="60" patternUnits="userSpaceOnUse"><path d="M2 0V60" stroke="#5d6e79" strokeWidth="2.2" opacity=".65" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 880H1920V1080H0Z" fill="#9fb3a8" opacity={0.5} /><Sh x={1150} y={940} rx={760} ry={60} o={0.4} c="#2b3a30" />
        <path d={`M${X0 - 120} ${Y}H${X0 + dx * N - 20}L${X0 + dx * N + 120} ${Y - 110}H${X0 + 20}Z`} fill="url(#tp)" stroke="#9aa9b2" strokeWidth={3} />
        <path d={`M${X0 + dx * N - 20} ${Y}L${X0 + dx * N + 120} ${Y - 110}V${Y - 30}L${X0 + dx * N + 60} ${860}H${X0 + dx * N + 36}L${X0 + dx * N - 20} ${Y + 70}Z`} fill="url(#sd)" /><path d={`M${X0 + dx * N + 6} ${Y + 60}L${X0 + dx * N + 96} ${Y - 14}L${X0 + dx * N + 52} 760Z`} fill="#3a4750" />
        <path d={`M${X0 - 120} ${Y + 60}H${X0 + dx * N - 20}L${X0 + dx * N + 36} 850H${X0 - 64}Z`} fill="url(#co)" /><path d={`M${X0 - 120} ${Y + 60}H${X0 + dx * N - 20}L${X0 + dx * N + 36} 850H${X0 - 64}Z`} fill="url(#fn)" />{A(6, (i) => <path key={i} d={`M${X0 - 114 + i * 9} ${Y + 110 + i * 72}H${X0 + dx * N - 14 + i * 9}`} stroke="#fff" strokeWidth={4} opacity={0.35} />)}
        <path d={`M${X0 - 130} ${Y - 4}H${X0 + dx * N - 14}V${Y + 66}H${X0 - 130}Z`} fill="url(#tp)" stroke="#9aa9b2" strokeWidth={3} /><path d={`M${X0 - 130} ${Y + 40}H${X0 + dx * N - 14}V${Y + 54}H${X0 - 130}Z`} fill="url(#lg)" />{A(N, (i) => <circle key={i} cx={X0 - 90 + i * dx} cy={Y + 18} r={8} fill="#8fe05a" opacity={0.5 + 0.5 * wave(t, 3, i * 0.2)} />)}
        {A(N, (i) => <g key={i} transform={`translate(${X0 + i * dx + 42} ${Y - 56}) skewX(-50) scale(1 .5)`}><circle r={92} fill="#8fa0aa" /><circle r={84} fill="#1f2930" /><g transform={`rotate(${360 * t * (7 + (i % 2)) + i * 30})`}>{A(7, (j) => <path key={j} d="M4 -14C36 -30 50 -56 38 -80Q10 -88 -10 -80C10 -56 4 -34 -8 -14Z" fill="#c9d4db" transform={`rotate(${j * 51.43})`} />)}</g><circle r={22} fill="url(#lg)" /><circle r={84} fill="none" stroke="#e6ecef" strokeWidth={3} /><circle r={54} fill="none" stroke="#e6ecef" strokeWidth={2.5} opacity={0.7} /><path d="M-84 0H84M0 -84V84" stroke="#e6ecef" strokeWidth={2.5} opacity={0.7} /></g>)}
        {[X0 - 70, X0 + 230, X0 + 560, X0 + dx * N + 20].map((x) => <g key={x}><path d={`M${x} 846h26l8 76h-42Z`} fill="#5d6e79" /><rect x={x - 22} y={916} width={70} height={14} rx={5} fill="#3a4750" /></g>)}<path d={`M${X0 - 64} 838H${X0 + dx * N + 36}V866H${X0 - 62}Z`} fill="#6f808a" /><path d={`M${X0 - 64} 800H420V960M${X0 - 72} 720H350V960`} stroke="#6fa81c" strokeWidth={28} fill="none" strokeLinejoin="round" /><path d={`M${X0 - 64} 794H414V960M${X0 - 72} 714H344V960`} stroke="#c9f07a" strokeWidth={7} fill="none" strokeLinejoin="round" />
        {A(30, (i) => { const r = mulberry32(i + 4), u = fr(r() + t * 2), x = X0 - 90 + r() * dx * N + 50 * u; return <circle key={i} cx={x + 20 * Math.sin(u * 8 + i)} cy={Y + 90 + u * 520} r={22 + 60 * u} fill="url(#ms)" opacity={0.55 * Math.sin(Math.PI * u)} />; })}{A(50, (i) => { const r = mulberry32(i + 90), u = fr(r() + t * 3); return <circle key={i} cx={X0 - 80 + r() * dx * N + 44 * u} cy={Y + 80 + u * 500} r={2.6} fill="#fff" opacity={0.9 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
