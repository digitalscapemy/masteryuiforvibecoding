// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;
/** Bayang sentuh lembut. */
const Sh: any = ({x, y, rx, ry, o = 0.35, c = '#000'}: any) => { const id = `s${Math.round(x)}_${Math.round(y)}_${Math.round(rx)}`; return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>; };

/** mesin basuh dengan tombol antara muka | pakaian berpusar, cincin masa berjalan | bilik dobi | depan | kartun rata | biru muda, kuning | kiri */
export const U0426WasherKnob: React.FC = () => {
  const t = useT();
  const X = 1290, Y = 620, a = 360 * (t * 3) ;
  return (
    <AbsoluteFill style={{background: '#bfe6f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="gl" cx="0.35" cy="0.3" r="0.9" c="#e8fbff,#8fd3ea,#3f95b8" /><clipPath id="dr"><circle cx={X} cy={Y} r={186} /></clipPath><LG id="wl" c="#d2eefa,#a9dbef" /></defs>
        <rect width={W} height={H} fill="url(#wl)" />{A(16, (i) => <rect key={i} x={i * 130} width={65} height={900} fill="#fff" opacity={0.18} />)}<rect y={900} width={W} height={180} fill="#f0c14b" />{A(9, (i) => <path key={i} d={`M${i * 260 - 100} 1080L${i * 240 + 60} 900`} stroke="#d9a52f" strokeWidth={7} />)}<path d="M0 900H1920" stroke="#fff" strokeWidth={18} />
        <Sh x={X} y={975} rx={420} ry={36} o={0.35} c="#7a5510" />
        <g transform={`translate(${1.6 * wave(t, 24)} 0)`}><rect x={X - 330} y={170} width={660} height={790} rx={40} fill="#fff" /><rect x={X + 250} y={170} width={80} height={790} rx={40} fill="#dfe9f0" /><rect x={X - 330} y={170} width={620} height={790} rx={40} fill="#fff" /><path d={`M${X - 330} 350H${X + 330}`} stroke="#cfdde6" strokeWidth={6} />
          <rect x={X - 290} y={210} width={170} height={100} rx={18} fill="#eef5f9" stroke="#cfdde6" strokeWidth={5} /><rect x={X - 240} y={282} width={70} height={10} rx={5} fill="#b9ccd8" />
          <g transform={`translate(${X} 260)`}><circle r={66} fill="#eef5f9" /><circle r={56} fill="none" stroke="#d3e1ea" strokeWidth={10} /><circle r={56} fill="none" stroke="#f0a92b" strokeWidth={10} strokeLinecap="round" strokeDasharray={`${352 * (0.5 - 0.48 * Math.cos(TAU * t))} 400`} transform="rotate(-90)" /><circle r={38} fill="#3f7fa6" /><path d="M0 -12V-30" stroke="#fff" strokeWidth={8} strokeLinecap="round" transform={`rotate(${360 * (0.5 - 0.48 * Math.cos(TAU * t))})`} /></g>
          <rect x={X + 110} y={214} width={190} height={92} rx={18} fill="#1e3e55" />{A(6, (i) => <rect key={i} x={X + 128 + i * 27} y={288 - 20 - 34 * (0.5 + 0.5 * wave(t, 3, i * 0.17))} width={16} height={20 + 34 * (0.5 + 0.5 * wave(t, 3, i * 0.17))} rx={6} fill="#6fe0f2" />)}
          <circle cx={X} cy={Y} r={246} fill="#cfdde6" /><circle cx={X} cy={Y} r={228} fill="#f8fbfd" /><circle cx={X} cy={Y} r={192} fill="#2c6f92" /><circle cx={X} cy={Y} r={186} fill="url(#gl)" />
          <g clipPath="url(#dr)"><g transform={`rotate(${a} ${X} ${Y})`}>{['#ff7a6b', '#ffd25c', '#7a6be0', '#4cc28a', '#ff9fc0', '#ffffff'].map((c, i) => <path key={i} d={`M${X} ${Y}C${X + 40} ${Y - 70} ${X + 150} ${Y - 90} ${X + 176} ${Y - 30}C${X + 190} ${Y + 40} ${X + 90} ${Y + 20} ${X} ${Y}Z`} fill={c} transform={`rotate(${i * 60} ${X} ${Y})`} />)}{['#fff', '#ffd25c'].map((c, i) => <path key={i} d={`M${X - 20} ${Y - 60}q60 -50 90 10t-60 70Z`} fill={c} opacity={0.85} transform={`rotate(${i * 180} ${X} ${Y})`} />)}</g>
            {A(16, (i) => { const r = mulberry32(i + 7), k = fr(r() + t * 2); return <circle key={i} cx={X - 150 + r() * 300 + 16 * wave(t, 2, r())} cy={Y + 180 - k * 330} r={8 + r() * 18} fill="#fff" opacity={0.75 * Math.sin(Math.PI * k)} />; })}<path d={`M${X - 200} ${Y + 90}Q${X - 100} ${Y + 70 + 14 * wave(t, 4)} ${X} ${Y + 90}T${X + 200} ${Y + 90}V${Y + 200}H${X - 200}Z`} fill="#bdefff" opacity={0.55} /></g>
          <path d={`M${X - 140} ${Y - 60}Q${X - 110} ${Y - 130} ${X - 40} ${Y - 150}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.75} /><rect x={X + 200} y={Y - 40} width={34} height={80} rx={14} fill="#9fb6c4" /></g>
        <g><path d="M700 960L670 800H900L870 960Z" fill="#e9884f" /><path d="M676 830H894M682 870H888M690 912H880" stroke="#c96a35" strokeWidth={9} /><path d="M680 800Q700 730 760 760Q800 700 840 760Q900 740 892 800Z" fill="#fff" /><path d="M740 800Q760 740 810 780L830 800Z" fill="#7a6be0" /></g>
        {A(7, (i) => { const r = mulberry32(i + 60), k = fr(r() + t); return <g key={i} opacity={Math.sin(Math.PI * k)}><circle cx={1000 + r() * 700 + 40 * wave(t, 1, r())} cy={400 - k * 380} r={20 + r() * 26} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={4} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
