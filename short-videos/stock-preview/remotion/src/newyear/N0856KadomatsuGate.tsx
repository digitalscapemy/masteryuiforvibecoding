import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** hiasan buluh dan pain di pintu Jepun: salji turun, daun pain bergetar. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0856KadomatsuGate: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#c94b3a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="g" s="#8fc46a #5d9a3f:0.3 #3a7028" a={0} /><LG id="d" s="#3a2a22 #241812" /><LG id="k" s="#dbe6ea #aebfc8" /></defs>
<rect {...R(W, H)} fill="url(#k)" /><path d="M0 0H1920V210L1700 250H220L0 210Z" fill="#3a4750" /><path d="M0 190L220 234H1700L1920 190V226L1700 268H220L0 226Z" fill="#fff" />{rep(33, (i) => <path key={i} d={`M${i * 60} 0V${200 + 30 * Math.min(1, Math.min(i, 32 - i) / 4)}`} stroke="#2c373f" strokeWidth={6} />)}
<path d="M220 268H1700V900H220Z" fill="#efe3cb" /><path d="M220 268H1700V300H220ZM220 300H256V900H220ZM1664 300H1700V900H1664ZM520 300H556V900H520ZM1364 300H1400V900H1364Z" fill="#5b3d28" />
<rect x={556} y={300} width={808} height={600} fill="url(#d)" />{rep(2, (k) => <g key={k} transform={`translate(${572 + k * 396} 320)`}><rect width={380} height={570} fill="#fff3d6" opacity={0.95} /><path d={rep(7, (i) => `M${i * 63.3} 0V570`).join('') + rep(6, (i) => `M0 ${i * 114}H380`).join('')} stroke="#4a3222" strokeWidth={7} /></g>)}<rect x={556} y={300} width={808} height={600} fill="#ffce7a" opacity={0.12 + 0.06 * wave(t, 2)} />
<g transform={`translate(960 330) rotate(${1.6 * wave(t, 1)})`}><path d="M-250 0C-160 60 160 60 250 0L240 46C150 110 -150 110 -240 46Z" fill="#d9b25f" /><path d={rep(21, (i) => `M${-240 + i * 24} ${10 + 48 * (1 - ((i - 10) / 10) ** 2)}l16 44`).join('')} stroke="#a8803a" strokeWidth={6} />{[-150, -50, 50, 150].map((x, i) => <path key={i} d={`M${x} 66l26 10l-20 38l26 8l-22 46l-22 -8l12 -36l-24 -8z`} fill="#fff" stroke="#d9d2c4" strokeWidth={2.5} transform={`rotate(${4 * wave(t, 2, i * 0.15)} ${x} 66)`} />)}<circle cy={64} r={40} fill="#f28c28" /><path d="M0 26C20 0 50 0 64 12C44 30 20 34 0 26Z" fill="#3a7028" /></g>
<path d="M0 890H1920V1080H0Z" fill="#9aa9b0" /><path d="M0 890q240 -30 480 0t480 -4t480 6t480 -4v30H0Z" fill="#fff" /><path d="M640 900H1280L1400 1080H520Z" fill="#7f8f97" />{rep(4, (i) => <path key={i} d={`M${630 - i * 30} ${930 + i * 44}H${1290 + i * 30}`} stroke="#6b7a82" strokeWidth={5} />)}
{[380, 1540].map((cx, k) => <g key={k} transform={`translate(${cx} 960)`}><Sh x={0} y={50} rx={210} ry={30} o={0.5} />
{rep(9, (i) => { const a = (i - 4) * 17; return <g key={i} transform={`translate(0 -170) rotate(${a + 2.5 * wave(t, 1, i * 0.12 + k * 0.3)})`}>{rep(13, (q) => <path key={q} d={`M0 ${-60 - q * 12}L${-56 + q * 2} ${-96 - q * 13}M0 ${-60 - q * 12}L${56 - q * 2} ${-96 - q * 13}`} stroke={q % 2 ? '#2f6b45' : '#3f8555'} strokeWidth={6} strokeLinecap="round" />)}<path d="M0 0V-220" stroke="#5b3d28" strokeWidth={9} /></g>; })}
{[[-74, 430, 0], [74, 360, 1], [0, 560, 2]].map(([x, h, i]) => <g key={i}><rect x={x - 42} y={-h} width={84} height={h} fill="url(#g)" /><path d={`M${x - 42} ${-h + 1}V${-h - 20}L${x + 42} ${-h - 130}V${-h + 1}Z`} fill="url(#g)" /><path d={`M${x - 42} ${-h - 20}C${x - 20} ${-h - 90} ${x + 20} ${-h - 130} ${x + 42} ${-h - 130}C${x + 30} ${-h - 70} ${x} ${-h - 20} ${x - 42} ${-h - 20}Z`} fill="#f3ecc8" stroke="#c9d59a" strokeWidth={5} />{[0.35, 0.7].map((q) => <path key={q} d={`M${x - 44} ${-h * q}H${x + 44}`} stroke="#2f5a1f" strokeWidth={9} />)}</g>)}
<path d="M-130 -190H130L112 50H-112Z" fill="#d9b25f" />{rep(13, (i) => <path key={i} d={`M${-124 + i * 20.5} -186L${-106 + i * 17.6} 46`} stroke="#b08a40" strokeWidth={4} />)}{[-150, -80, -10].map((y) => <path key={y} d={`M${-134 - y * 0.02} ${y}q134 20 ${268} 0v26q-134 20 -268 0z`} fill="#e9cf8d" stroke="#a8803a" strokeWidth={4} />)}
{[[-96, -214], [-40, -196], [30, -206], [96, -216]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{rep(5, (q) => <circle key={q} cx={Math.cos(q * 1.257) * 15} cy={Math.sin(q * 1.257) * 15} r={13} fill={i % 2 ? '#fff' : '#e0455f'} />)}<circle r={7} fill="#f6cf5a" /></g>)}</g>)}
{rnd(6, 90, 4).map((s, i) => { const q = md(s[1] + t * (1 + Math.floor(s[2] * 2))); return <circle key={i} cx={s[0] * W + 26 * wave(t, 1, s[3])} cy={-20 + q * 1120} r={3 + s[2] * 6} fill="#fff" opacity={0.92} />; })}
      </svg>
    </AbsoluteFill>
  );
};
