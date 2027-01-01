import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** jurnal kosong helaian bersilih: halaman terbalik satu demi satu. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0804BlankJournal: React.FC = () => {
  const t = useT();
const pg = (u: number) => { const a = Math.PI * u, c = Math.cos(a), s = Math.sin(a), w = 470, P = rep(13, (i) => { const q = i / 12, b = Math.sin(Math.PI * q) * s * 90; return [960 + c * w * q - s * b * 0.3, -s * w * q * 0.34 - b * 0.9]; }); return {P, c, s}; };
const Page = ({u}: {u: number}) => { const {P, c, s} = pg(u), T = P.map((p) => `${p[0].toFixed(1)} ${(250 + p[1]).toFixed(1)}`), B = [...P].reverse().map((p) => `${p[0].toFixed(1)} ${(870 + p[1] * 0.72).toFixed(1)}`), b = c > 0; return <g><path d={`M${T.join('L')}L${B.join('L')}Z`} fill={b ? 'url(#pr)' : 'url(#pl)'} stroke="#d9d3c2" strokeWidth={2.5} />{rep(13, (i) => { const k = (i + 1.6) / 14.6, A = P[1], Z = P[11], y0 = 250 + A[1] + (620 + A[1] * -0.28) * k, y1 = 250 + Z[1] + (620 + Z[1] * -0.28) * k, m = P[6], ym = 250 + m[1] + (620 + m[1] * -0.28) * k; return <path key={i} d={`M${A[0]} ${y0}Q${m[0]} ${ym * 2 - (y0 + y1) / 2} ${Z[0]} ${y1}`} stroke="#b9c6cf" strokeWidth={2} fill="none" opacity={0.75} />; })}<path d={`M${T.join('L')}L${B.join('L')}Z`} fill="#3a3220" opacity={0.16 * s * (b ? 1 : 0.5)} /></g>; };
  return (
    <AbsoluteFill style={{background: '#dfe6d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="c" s="#e6e0cf #d2cab4" a={40} /><LG id="pr" s="#d9d2bf #fffdf6:0.14 #fffdf6" a={0} /><LG id="pl" s="#fffdf6 #fffdf6:0.86 #d9d2bf" a={0} /><LG id="p" s="#3f5a3c #7fa077:0.3 #4f6f4a:0.7 #2c422a" /></defs><rect {...R(W, H)} fill="url(#c)" />{rep(64, (i) => <path key={i} d={`M${i * 30} 0V1080`} stroke="#c6bda4" strokeWidth={2} opacity={0.35} />)}{rep(36, (i) => <path key={i} d={`M0 ${i * 30}H1920`} stroke="#f2ecdd" strokeWidth={2} opacity={0.5} />)}
<g opacity={0.15} transform={`translate(${16 * wave(t, 1)} ${10 * wave(t, 1, 0.3)})`}>{rep(13, (i) => <path key={i} d="M0 0C60 -60 170 -60 240 0C170 50 60 50 0 0Z" transform={`translate(${60 + (i % 4) * 90} ${30 + i * 86}) rotate(${-40 + (i * 37) % 90})`} fill="#2f3f2a" />)}</g>
<path d="M462 226H1458A26 26 0 0 1 1484 252V884A26 26 0 0 1 1458 910H462A26 26 0 0 1 436 884V252A26 26 0 0 1 462 226Z" fill="#4a3f2a" opacity={0.35} transform="translate(12 18)" /><path d="M462 226H1458A26 26 0 0 1 1484 252V884A26 26 0 0 1 1458 910H462A26 26 0 0 1 436 884V252A26 26 0 0 1 462 226Z" fill="#5f7a55" />
{[5, 4, 3, 2, 1].map((i) => <React.Fragment key={i}><path d={`M960 ${250 + i}H${1430 + i * 4}V${870 + i * 3}H960Z`} fill="#fffdf6" stroke="#d9d3c2" strokeWidth={2} /><path d={`M960 ${250 + i}H${490 - i * 4}V${870 + i * 3}H960Z`} fill="#fffdf6" stroke="#d9d3c2" strokeWidth={2} /></React.Fragment>)}<Page u={0} /><Page u={1} />
{[0, 1, 2, 3].map((i) => ({i, u: md(t * 2 - i * 0.16)})).filter((e) => e.u < 0.42).map((e) => ({...e, v: ss(0, 0.42, e.u)})).sort((a, b) => (a.v < 0.5 ? a.v : 1 - a.v) - (b.v < 0.5 ? b.v : 1 - b.v)).map((e) => <Page key={e.i} u={e.v} />)}
<path d="M940 244H980V878H940Z" fill="#3a3220" opacity={0.08} /><path d={`M1010 250C1020 500 1000 760 1012 900q${6 + 8 * wave(t, 1)} 60 ${-4 + 12 * wave(t, 1, 0.1)} 110`} stroke="#c9663f" strokeWidth={15} fill="none" strokeLinecap="round" />
<g transform="translate(1660 560) rotate(14)"><path d="M-17 -330H17V250L0 300L-17 250Z" fill="#4a3f2a" opacity={0.3} transform="translate(12 16)" /><path d="M-18 -300A18 30 0 0 1 18 -300V220H-18Z" fill="url(#p)" /><path d="M-18 -60H18V-36H-18Z" fill="#d9b35a" /><path d="M-15 220H15L4 292H-4Z" fill="#d9b35a" /><path d="M12 -290H24V-130A7 7 0 0 1 10 -130Z" fill="#d9b35a" /><path d="M-8 -290V-76M-8 -24V210" stroke="#fff" strokeWidth={5} opacity={0.35} /></g>
      </svg>
    </AbsoluteFill>
  );
};
