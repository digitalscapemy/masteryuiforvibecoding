import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kon parti di dua penjuru memancut konfeti geometri Memphis 80-an, tengah lapang untuk teks. */
const PAL = ['#ff5a5f', '#00a6a6', '#ffc145', '#5f4bb6', '#ff8fc7', '#1f2041'];
type C = {side: number; a: number; v: number; p: number; k: number; s: number; c: string; sp: number; b: number};
const CF: C[] = (() => { const r = mulberry32(88); return Array.from({length: 170}, (_, i) => ({side: i % 2, a: 0.62 + r() * 0.72, v: 0.55 + r() * 0.62, p: r() * 0.16, b: Math.floor(i / 2) % 2, k: Math.floor(r() * 7), s: 0.7 + r() * 0.9, c: PAL[Math.floor(r() * 5)], sp: (r() > 0.5 ? 1 : -1) * (1 + Math.floor(r() * 3))})); })();
const ZIG = 'M-26 8L-13 -8L0 8L13 -8L26 8', SQG = 'M-30 0Q-22 -18 -15 0T0 0T15 0T30 0';
const st = 'M' + Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU - Math.PI / 2, q = i % 2 ? 9 : 21; return `${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('L') + 'Z', CR = 'M4 -20A21 21 0 1 0 20 10A17 17 0 1 1 4 -20Z';
const Bit: React.FC<{k: number; c: string}> = ({k, c}) => k === 0 ? <circle r={13} fill={c} /> : k === 1 ? <path d={st} fill={c} /> : k === 2 ? <path d={CR} fill={c} /> : k === 3 ? <path d={ZIG} stroke={c} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" /> : k === 4 ? <path d={SQG} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" /> : k === 5 ? <rect x={-9} y={-16} width={18} height={32} fill={c} /> : <path d="M0 -17L17 13H-17Z" fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" />;

export const M480ConfettiMemphis: React.FC = () => {
  const t = (useT() + 0.13) % 1;
  const kick = (b: number) => { const u = (((t - b * 0.5) % 1) + 1) % 1; return u < 0.3 ? Math.exp(-u * 26) * Math.cos(u * 60) : -0.25 * Math.max(0, Math.sin(((u - 0.86) / 0.14) * Math.PI)) * (u > 0.86 ? 1 : 0); };
  const cone = (side: number) => {
    const d = side ? -1 : 1, x = side ? W - 150 : 150, k = kick(0) + kick(1);
    return (
      <g transform={`translate(${x} ${960}) scale(${d} 1) rotate(42) translate(0 ${k * 40}) scale(${1 + k * 0.08} ${1 - k * 0.1})`}>
        <path d="M-4 190L-112 -90Q0 -140 112 -90Z" fill="#1f2041" transform="translate(16 14)" opacity={0.18} />
        <defs><clipPath id={'cn' + side}><path d="M0 190L-108 -90Q0 -50 108 -90Z" /></clipPath></defs>
        <ellipse cy={-90} rx={108} ry={36} fill="#1f2041" /><path d="M0 190L-108 -90Q0 -50 108 -90Z" fill={side ? '#00a6a6' : '#ff5a5f'} /><g clipPath={`url(#cn${side})`}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M-140 ${-70 + i * 76}L140 ${-120 + i * 76}V${-84 + i * 76}L-140 ${-34 + i * 76}Z`} fill={side ? '#ffc145' : '#fff6e8'} />)}<path d="M20 190L30 -90H120V190Z" fill="#1f2041" opacity={0.14} /></g>
        <path d="M-108 -90Q0 -50 108 -90" stroke="#1f2041" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-108 -90Q0 -134 108 -90" stroke="#1f2041" strokeWidth={5} fill="none" />
      </g>
    );
  };
  const orn: [number, number, number, React.ReactNode][] = [
    [210, 190, 0.1, <g key="a"><circle r={86} fill="#ffc145" /><g fill="#1f2041">{Array.from({length: 21}, (_, i) => <circle key={i} cx={-48 + (i % 5) * 26 + (Math.floor(i / 5) % 2) * 12} cy={-44 + Math.floor(i / 5) * 24} r={4.5} />)}</g></g>],
    [1712, 220, 0.35, <g key="b"><path d="M20 -110A114 114 0 1 0 108 54A94 94 0 1 1 20 -110Z" fill="#5f4bb6" /></g>],
    [560, 110, 0.6, <path key="c" d="M-90 0L-60 -34L-30 0L0 -34L30 0L60 -34L90 0" stroke="#00a6a6" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" />],
    [1330, 116, 0.8, <path key="d" d="M-96 0Q-72 -46 -48 0T0 0T48 0T96 0" stroke="#ff5a5f" strokeWidth={15} fill="none" strokeLinecap="round" />],
    [92, 560, 0.2, <path key="e" d="M0 -66L62 44H-62Z" fill="none" stroke="#ff8fc7" strokeWidth={15} strokeLinejoin="round" />],
    [1822, 590, 0.5, <g key="f"><rect x={-52} y={-52} width={104} height={104} fill="#ff8fc7" transform="rotate(16)" /><g stroke="#1f2041" strokeWidth={6} transform="rotate(16)">{[-34, -12, 10, 32].map((y) => <path key={y} d={`M-52 ${y}H52`} />)}</g></g>],
    [960, 1000, 0.7, <g key="g"><path d="M-120 60A120 120 0 0 1 120 60Z" fill="#00a6a6" /><path d="M-76 60A76 76 0 0 1 76 60Z" fill="#fff1de" /><path d="M-36 60A36 36 0 0 1 36 60Z" fill="#ff5a5f" /></g>],
  ];
  return (
    <AbsoluteFill style={{background: '#fff1de'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="gr" width={48} height={48} patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#1f2041" strokeWidth={1.6} opacity=".1" /></pattern><pattern id="tr" width={90} height={90} patternUnits="userSpaceOnUse"><path d="M14 20l12 6M60 14l-6 12M34 58l13 -4M74 66l4 12M10 78l12 -6" stroke="#1f2041" strokeWidth={5} strokeLinecap="round" /></pattern></defs>
        <rect width={W} height={H} fill="url(#gr)" />
        <path d="M0 0H520L0 420Z" fill="#ffd9e8" /><path d={`M${W} 0V470L1420 0Z`} fill="#c9efe6" /><path d={`M0 ${H}V760Q240 720 420 ${H}Z`} fill="#ffe3a3" /><path d={`M${W} ${H}V740Q1660 720 1490 ${H}Z`} fill="#d9d2f5" />
        <path d="M0 0H520L0 420Z" fill="url(#tr)" opacity={0.14} /><path d={`M${W} 0V470L1420 0Z`} fill="url(#tr)" opacity={0.14} />
        {orn.map(([x, y, p, e], i) => <g key={i} transform={`translate(${x} ${y + 12 * wave(t, 2, p)}) rotate(${9 * wave(t, 1, p)})`}><g transform="translate(12 14)" opacity={0.12} style={{filter: 'brightness(0)'}}>{e}</g>{e}</g>)}
        {CF.map((c, i) => {
          const u = (((t - c.b * 0.5 - c.p) % 1) + 1) % 1, L = 0.8; if (u > L) return null; const q = u / L, d = c.side ? -1 : 1, x0 = c.side ? W - 262 : 262, e = 1 - Math.exp(-3.6 * q);
          const x = x0 + d * Math.cos(c.a) * 1000 * c.v * e + 26 * Math.sin(TAU * (q * 2 + c.p * 5)) * q, y = 830 - Math.sin(c.a) * 1240 * c.v * e + 900 * q * q * (0.75 + c.p * 2), s = c.s * Math.min(1, q * 12) * Math.min(1, (1 - q) * 9);
          return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(360 * c.sp * q + i * 40).toFixed(1)}) scale(${s.toFixed(3)} ${(s * (0.35 + 0.65 * Math.abs(Math.cos(TAU * q * 2 + i)))).toFixed(3)})`}><Bit k={c.k} c={c.c} /></g>;
        })}
        {cone(0)}{cone(1)}
      </svg>
    </AbsoluteFill>
  );
};
