import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pelan biru: perisai dilukis garis demi garis dengan jangka lukis dan pembaris dimensi, kemudian dipadam lembut. */
const X = 1220, Y = 540, L = '#e4f1ff', F = '#8fbdf0', A = '#ffcf6b';
const SH = 'M0 -330C90 -276 180 -262 270 -270C290 -70 236 180 0 350C-236 180 -290 -70 -270 -270C-180 -262 -90 -276 0 -330Z';
const cl = (u: number) => Math.min(1, Math.max(0, u)), ss = (u: number) => { const x = cl(u); return x * x * (3 - 2 * x); };

export const Y280ShieldBlueprint: React.FC = () => {
  const t = (useT() + 0.7) % 1, out = 1 - ss((t - 0.9) / 0.09);
  const k = (a: number, d: number) => ss((t - a) / d);
  const D: React.FC<{d: string; a: number; dur: number; len: number; c?: string; w?: number}> = ({d, a, dur, len, c = L, w = 5}) => { const q = k(a, dur); return q > 0 ? <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={`${len} ${len * 2}`} strokeDashoffset={len * (1 - q)} strokeLinejoin="round" strokeLinecap="round" /> : null; };
  // jangka lukis: melukis bulatan r=300 pada .04-.26
  const ca = k(0.05, 0.22), an = -Math.PI / 2 + ca * TAU, cin = ss((t - 0.0) / 0.05) - ss((t - 0.29) / 0.06), px = X + Math.cos(an) * 300, py = Y + Math.sin(an) * 300, hx = (X + px) / 2 + 40, hy = (Y + py) / 2 - 220;
  const pen = k(0.3, 0.24), scan = (t - 0.62) / 0.2;
  return (
    <AbsoluteFill style={{background: '#15509e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.6" cy="0.5" r="0.85"><stop offset="0" stopColor="#2168bd" /><stop offset="1" stopColor="#0c3875" /></radialGradient>
          <pattern id="g1" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="#8fc0f2" strokeWidth="1" fill="none" opacity="0.24" /></pattern><pattern id="g2" width="160" height="160" patternUnits="userSpaceOnUse"><path d="M160 0H0V160" stroke="#a9d0f8" strokeWidth="2.2" fill="none" opacity="0.3" /></pattern>
          <pattern id="hh" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V16" stroke={F} strokeWidth="3.4" opacity="0.7" /></pattern>
          <clipPath id="sc"><path d={SH} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        {/* lipatan kertas */}
        <path d="M640 0V1080M1280 0V1080M0 540H1920" stroke="#fff" strokeWidth={5} opacity={0.05} /><path d="M646 0V1080M1286 0V1080M0 546H1920" stroke="#062048" strokeWidth={6} opacity={0.14} />
        <g opacity={out}>
          <g transform={`translate(${X} ${Y})`}>
            {/* garis paksi */}
            <path d="M0 -430V440M-440 0H440" stroke={F} strokeWidth={2.4} strokeDasharray="44 10 8 10" opacity={k(0.0, 0.05)} />
            <circle r={300} fill="none" stroke={F} strokeWidth={3} strokeDasharray={`${TAU * 300} 4000`} strokeDashoffset={TAU * 300 * (1 - ca)} transform="rotate(-90)" />
            <D d="M-270 -270H270" a={0.24} dur={0.05} len={560} c={F} w={2.6} /><D d="M-270 -330V350" a={0.26} dur={0.05} len={700} c={F} w={2.6} /><D d="M270 -330V350" a={0.26} dur={0.05} len={700} c={F} w={2.6} />
            <g clipPath="url(#sc)"><path d="M0 -340H300V360H0Z" fill="url(#hh)" opacity={0.8 * k(0.56, 0.08)} /></g>
            <D d={SH} a={0.3} dur={0.24} len={2130} w={9} /><g transform="scale(0.84)"><D d={SH} a={0.4} dur={0.18} len={2130} w={4.5} /></g>
            <D d="M-104 4L-30 82L122 -86" a={0.53} dur={0.08} len={360} c={A} w={13} />
            {[[-190, -212], [190, -212], [0, -270], [-212, -40], [212, -40], [-130, 158], [130, 158], [0, 290]].map(([x, y], i) => { const q = k(0.54 + i * 0.008, 0.03); return <g key={i} transform={`translate(${x} ${y}) scale(${q})`}><circle r={13} fill="#1b5cad" stroke={L} strokeWidth={4} /><path d="M-19 0H19M0 -19V19" stroke={L} strokeWidth={2} /></g>; })}
            {/* sapuan semakan */}
            {scan > 0 && scan < 1 ? <g clipPath="url(#sc)"><rect x={-300} y={-360 + 720 * scan - 90} width={600} height={90} fill={A} opacity={0.2} /><path d={`M-300 ${-360 + 720 * scan}H300`} stroke={A} strokeWidth={6} /></g> : null}
            {/* dimensi */}
            <g opacity={k(0.46, 0.06)} stroke={F} strokeWidth={3} fill="none"><path d={`M${-270 * k(0.46, 0.09)} -390H${270 * k(0.46, 0.09)}`} /><path d="M-270 -410V-280M270 -410V-280M-250 -398L-270 -390L-250 -382M250 -398L270 -390L250 -382" /><path d={`M370 ${10 - 340 * k(0.48, 0.09)}V${10 + 340 * k(0.48, 0.09)}`} /><path d="M20 -330H390M20 350H390M362 -310L370 -330L378 -310M362 330L370 350L378 330" /></g>
            <g opacity={k(0.52, 0.05)}><rect x={-46} y={-408} width={92} height={36} fill="#1b5cad" /><path d="M-32 -390H32" stroke={L} strokeWidth={9} strokeDasharray="13 8" /><rect x={352} y={-40} width={36} height={92} fill="#1b5cad" /><path d="M370 -26V38" stroke={L} strokeWidth={9} strokeDasharray="13 8" /></g>
          </g>
          {/* butiran sisi: keratan lapisan dan ikon */}
          <g transform="translate(250 330)" fill="none" stroke={L} strokeWidth={4}>{[0, 1, 2, 3].map((i) => { const q = k(0.5 + i * 0.03, 0.05); return <g key={i} opacity={q} transform={`translate(${-30 * (1 - q)} ${i * 46})`}><path d="M0 0L150 -44L300 0L150 44Z" fill={i % 2 ? 'url(#hh)' : '#1b5cad'} /><path d={`M312 0H${360 + 70 * q}`} stroke={F} strokeWidth={2.6} /><circle cx={360 + 70 * q} r={6} fill={A} stroke="none" /></g>; })}</g>
          <g transform="translate(270 720)" fill="none" stroke={L} strokeWidth={4}>{[0, 1, 2].map((i) => { const q = k(0.6 + i * 0.03, 0.05); return <g key={i} transform={`translate(${i * 150} 0) scale(${q})`}><circle r={54} /><path d={['M-20 -4H20V24H-20ZM-12 -4V-14A12 12 0 0 1 12 -14V-4', 'M-24 -20H24L6 4V24L-6 16V4Z', 'M-26 12A26 26 0 0 1 26 12M-13 14A13 13 0 0 1 13 14M0 16V17'][i]} strokeLinejoin="round" strokeLinecap="round" /></g>; })}</g>
          <path d="M200 850H620M200 880H500" stroke={F} strokeWidth={8} strokeDasharray="34 12" opacity={k(0.66, 0.06)} />
        </g>
        {/* pensel mengikut garis perisai */}
        {pen > 0 && pen < 1 ? (() => { const u = pen, th = u * TAU - Math.PI / 2, x = X + 285 * Math.cos(th) * (Math.sin(th) > 0 ? 1 - 0.42 * Math.sin(th) : 1), y = Y + (Math.sin(th) > 0 ? 350 : 285) * Math.sin(th); const o = Math.min(1, u * 14, (1 - u) * 14); return <g transform={`translate(${x} ${y}) rotate(38)`} opacity={o}><path d="M0 0L-15 -44H15Z" fill="#f4dcb0" /><path d="M0 0L-5 -15H5Z" fill="#26323f" /><rect x={-15} y={-300} width={30} height={256} fill="#ffb84a" /><rect x={5} y={-300} width={10} height={256} fill="#d98f26" /><rect x={-15} y={-316} width={30} height={20} fill="#d3dbe4" /><rect x={-15} y={-344} width={30} height={30} rx={8} fill="#f58a8a" /></g>; })() : null}
        {/* jangka lukis */}
        {cin > 0.01 ? <g opacity={cin} strokeLinecap="round"><path d={`M${X} ${Y}L${hx} ${hy}L${px} ${py}`} stroke="#062048" strokeWidth={24} fill="none" opacity={0.25} transform="translate(16 24)" strokeLinejoin="round" /><path d={`M${X} ${Y}L${hx} ${hy}`} stroke="#dfe8f0" strokeWidth={19} /><path d={`M${px} ${py}L${hx} ${hy}`} stroke="#aebccb" strokeWidth={19} /><path d={`M${X} ${Y}L${X + (hx - X) * 0.16} ${Y + (hy - Y) * 0.16}M${px} ${py}L${px + (hx - px) * 0.16} ${py + (hy - py) * 0.16}`} stroke="#3a4a5a" strokeWidth={10} /><circle cx={hx} cy={hy} r={27} fill="#ffb84a" stroke="#b97a1f" strokeWidth={6} /><path d={`M${hx} ${hy - 26}V${hy - 70}`} stroke="#aebccb" strokeWidth={17} /></g> : null}
        <path d="M40 40H1880V1040H40Z" stroke={L} strokeWidth={5} fill="none" /><path d="M56 56H1864V1024H56Z" stroke={F} strokeWidth={2} fill="none" />
        <circle cx={96} cy={96} r={14} fill="none" stroke={F} strokeWidth={3} opacity={0.7 + 0.3 * wave(t, 2)} />
      </svg>
    </AbsoluteFill>
  );
};
