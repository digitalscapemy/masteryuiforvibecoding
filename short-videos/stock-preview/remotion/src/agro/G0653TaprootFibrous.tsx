import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Plat botani: akar tunjang kiri, akar serabut kanan; akar memanjang dan pudar bergilir. */
const r = mulberry32(33), K = '#4a3220';
const SR = R(22, (i) => { const y = 560 + i * 20, s = i % 2 ? 1 : -1, L = (190 - i * 6) * (0.6 + r() * 0.6); return `M${480 + 5 * Math.sin(y / 50)} ${y}q${s * L * 0.4} ${10 + r() * 20} ${s * L * 0.7} ${40 + r() * 36}t${s * L * 0.3} ${40 + r() * 30}`; });
const FR = R(46, (i) => { const a = (i / 45 - 0.5) * 2, x = a * (330 + r() * 60), y = 320 + (1 - a * a) * 150 + r() * 60; return `M${1440 + a * 24} 520C${1440 + a * 90} ${590 + r() * 40} ${1440 + x * 0.7 + (r() - 0.5) * 60} ${520 + y * 0.45} ${1440 + x} ${520 + y}`; });
export const G0653TaprootFibrous: React.FC = () => {
  const t = useT();
  const gr = (i: number, n: number) => 0.34 + 0.66 * (0.5 - 0.5 * Math.cos(TAU * (t - i / n * 0.35)));
  return (
    <Sv bg="#ecdcb8">
      <defs><G id="p" r c={['#f9efd6', '#ecdbb4', '#c9a872']} u="0.5 0.45 0.78" /><pattern id="h" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V9" stroke={K} strokeWidth="1.6" opacity=".5" /></pattern></defs>
      <rect width={W} height={H} fill="url(#p)" />{R(30, (i) => <circle key={i} cx={(i * 397) % W} cy={(i * 241) % H} r={4 + (i % 6) * 5} fill="#a87a42" opacity={0.07} />)}
      <rect x={50} y={50} width={W - 100} height={H - 100} fill="none" stroke={K} strokeWidth={4} /><rect x={64} y={64} width={W - 128} height={H - 128} fill="none" stroke={K} strokeWidth={1.6} />
      {/* garis tanah */}
      {[[170, 800], [1110, 1770]].map(([a, b], n) => <g key={n}><path d={wl(a, b, 30, (x) => 520 + 5 * Math.sin(x / 31) + 3 * Math.sin(x / 11))} stroke={K} strokeWidth={4.5} fill="none" />{R(40, (i) => { const x = a + 10 + ((i * 61) % (b - a - 20)); return <path key={i} d={`M${x} ${532 + (i % 4) * 9}l${10 + (i % 3) * 7} 3`} stroke={K} strokeWidth={2.4} opacity={0.6} />; })}</g>)}
      {/* akar tunjang */}
      <path d="M452 512C448 640 462 800 482 980C496 800 512 640 508 512Z" fill="#d9b67c" stroke={K} strokeWidth={4.5} /><path d="M484 530C496 640 492 800 483 950C500 800 508 640 504 530Z" fill="url(#h)" />{R(13, (i) => <path key={i} d={`M${458 + i * 0.9} ${548 + i * 27}q20 7 ${42 - i * 2.4} 0`} stroke={K} strokeWidth={2} fill="none" opacity={0.7} />)}
      {SR.map((d, i) => <path key={i} d={d} stroke={K} strokeWidth={3.4 - i * 0.07} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - gr(i, 22)} />)}
      {/* dandelion */}
      <g transform="translate(480 516)">{[-84, -62, -40, 40, 62, 84, -100, 100].map((a, i) => <g key={i} transform={`rotate(${a + 2 * wave(t, 1, i * 0.1)})`}><path d="M0 0C-8 -30 -12 -50 -34 -66L-14 -76C-22 -100 -32 -112 -50 -120L-20 -134C-26 -160 -24 -176 -36 -196L0 -262L36 -196C24 -176 26 -160 20 -134L50 -120C32 -112 22 -100 14 -76L34 -66C12 -50 8 -30 0 0Z" fill="#a9ac6a" stroke={K} strokeWidth={3.5} strokeLinejoin="round" /><path d="M0 0V-240M0 -76L-22 -70M0 -76L22 -70M0 -136L-34 -124M0 -136L34 -124" stroke={K} strokeWidth={2.4} fill="none" /><path d="M0 0C8 -30 12 -50 34 -66L14 -76L50 -120L20 -134L36 -196L0 -262Z" fill="url(#h)" opacity={0.6} /></g>)}
        {[[0, -380, 0], [-100, -300, -16]].map(([x, y], i) => { const s = 7 * wave(t, 1, i * 0.3); return <g key={i}><path d={`M0 0Q${x * 0.2} ${y * 0.6} ${x + s} ${y}`} stroke={K} strokeWidth={13} fill="none" /><path d={`M0 0Q${x * 0.2} ${y * 0.6} ${x + s} ${y}`} stroke="#c9b07a" strokeWidth={7} fill="none" /><g transform={`translate(${x + s} ${y})`}>{R(26, (k) => <path key={k} d="M0 0L-6 -46L0 -52L6 -46Z" fill={k % 2 ? '#e0ab3c' : '#f0c75e'} stroke={K} strokeWidth={1.8} transform={`rotate(${k * 13.85}) scale(${k % 2 ? 1 : 0.8})`} />)}<circle r={13} fill="#c98a24" stroke={K} strokeWidth={2.5} /><path d="M-15 10Q0 34 15 10" fill="#8f9455" stroke={K} strokeWidth={2.5} /></g></g>; })}</g>
      {/* rumput + serabut */}
      {FR.map((d, i) => <g key={i}><path d={d} stroke={K} strokeWidth={3.6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - gr((i * 17) % 46, 46)} /><path d={d} stroke="#e6cd98" strokeWidth={1.2} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - gr((i * 17) % 46, 46)} /></g>)}
      <g transform="translate(1440 522)">{R(19, (i) => { const a = (i - 9) * 7.4, L = 340 - Math.abs(i - 9) * 11, s = 12 * wave(t, 1, i * 0.05); const x = Math.sin((a * Math.PI) / 180) * L + s, y = -Math.cos((a * Math.PI) / 180) * L * (1 - Math.abs(a) / 260); return <g key={i}><path d={`M-6 0Q${x * 0.3 - 7} ${y * 0.7} ${x} ${y}Q${x * 0.3 + 9} ${y * 0.66} 6 0Z`} fill={i % 2 ? '#a9ac6a' : '#bdbb7c'} stroke={K} strokeWidth={2.8} strokeLinejoin="round" /></g>; })}
        {[-46, 20, 78].map((x, i) => { const s = 12 * wave(t, 1, i * 0.2), y = -390 + i * 24; return <g key={i}><path d={`M0 0Q${x * 0.3} ${y * 0.6} ${x + s} ${y}`} stroke={K} strokeWidth={4} fill="none" />{R(9, (k) => <ellipse key={k} cx={x + s + (k % 2 ? 9 : -9)} cy={y - 8 - k * 9 + 40} rx={6.5} ry={12} fill="#d9bb74" stroke={K} strokeWidth={2.4} transform={`rotate(${k % 2 ? 28 : -28} ${x + s + (k % 2 ? 9 : -9)} ${y - 8 - k * 9 + 40})`} />)}</g>; })}</g>
    </Sv>
  );
};
