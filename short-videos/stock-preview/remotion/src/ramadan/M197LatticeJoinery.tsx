import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kekisi kayu larik tanpa paku: bebola dan batang bertanggam terpisah bergelombang kemudian mengunci semula. */
const NX = 6, NY = 5, D = 172;
const SAW = (() => { const r = mulberry32(12); return Array.from({length: 120}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 5, a: r() * 180, o: 0.2 + r() * 0.4})); })();
const GRW = (() => { const r = mulberry32(22); return Array.from({length: 26}, (_, i) => ({y: i * 44 + r() * 20, b: (r() - 0.5) * 34, w: 2 + r() * 5, o: 0.08 + r() * 0.14})); })();
/** Batang larik sepanjang 112, pasak 13 di setiap hujung. */
const Rod: React.FC<{v?: boolean}> = ({v}) => <g transform={v ? 'rotate(90)' : undefined}>
  <rect x={-69} y={-7} width={138} height={14} rx={4} fill="#e9c58f" stroke="#7a4a22" strokeWidth={2} />
  <path d="M-56 -15H-47C-44 -24 -36 -24 -33 -15C-24 -13 -20 -25 0 -25S24 -13 33 -15C36 -24 44 -24 47 -15H56V15H47C44 24 36 24 33 15C24 13 20 25 0 25S-24 13 -33 15C-36 24 -44 24 -47 15H-56Z" fill={v ? 'url(#rv)' : 'url(#rh)'} stroke="#5e3214" strokeWidth={2.5} />
  <path d="M-46 -14V14M-33 -14V14M33 -14V14M46 -14V14" stroke="#5e3214" strokeWidth={2} opacity={0.6} />{v ? <path d="M-22 -14C-10 -19 10 -19 22 -14" stroke="#ffe7c0" strokeWidth={3.5} fill="none" opacity={0.65} strokeLinecap="round" transform="scale(1 -1)" /> : <path d="M-22 -14C-10 -19 10 -19 22 -14" stroke="#ffe7c0" strokeWidth={3.5} fill="none" opacity={0.65} strokeLinecap="round" />}
</g>;

export const M197LatticeJoinery: React.FC = () => {
  const t = useT(), gap = (k: number, ph: number) => { const c = 0.5 + 0.5 * Math.cos(TAU * (t - k * 0.045 - ph)); return c * c * (3 - 2 * c) * 30; };
  const xs: number[] = [0], ys: number[] = [0]; for (let i = 1; i < NX; i++) xs.push(xs[i - 1] + D * 0.92 + gap(i, 0)); for (let j = 1; j < NY; j++) ys.push(ys[j - 1] + D * 0.92 + gap(j, 0.05));
  const ox = 1330 - xs[NX - 1] / 2, oy = 540 - ys[NY - 1] / 2;
  const items = (sh: boolean) => <>
    {ys.map((y, j) => xs.slice(0, -1).map((x, i) => <g key={`h${i}_${j}`} transform={`translate(${(x + xs[i + 1]) / 2} ${y})`}>{sh ? <rect x={-69} y={-20} width={138} height={40} rx={18} /> : <Rod />}</g>))}
    {xs.map((x, i) => ys.slice(0, -1).map((y, j) => <g key={`v${i}_${j}`} transform={`translate(${x} ${(y + ys[j + 1]) / 2})`}>{sh ? <rect x={-20} y={-69} width={40} height={138} rx={18} /> : <Rod v />}</g>))}
    {ys.map((y, j) => xs.map((x, i) => <g key={`b${i}_${j}`} transform={`translate(${x} ${y})`}>{sh ? <circle r={41} /> : <><path d="M-39 -10V10M39 -10V10M-10 -39H10M-10 39H10" stroke="#2f1606" strokeWidth={9} strokeLinecap="round" /><circle r={39} fill={(i + j) % 2 ? 'url(#b1)' : 'url(#b2)'} stroke="#4a230c" strokeWidth={2.5} /><g transform={`rotate(${22.5 + wave(t, 1, (i + j) * 0.05) * 22})`}><path d={`M${Array.from({length: 16}, (_, k) => { const a = (k * TAU) / 16, r = k % 2 ? 11 : 21; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L')}Z`} fill={(i + j) % 2 ? '#f3d7a4' : '#5e2c10'} stroke="#3a1a08" strokeWidth={1.6} /><circle r={5} fill={(i + j) % 2 ? '#5e2c10' : '#f3d7a4'} /></g><path d="M-27 -12A30 30 0 0 1 -10 -28" stroke="#fff3da" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} /></>}</g>))}</>;
  return (
    <AbsoluteFill style={{background: '#c9ccbf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfe3d6" /><stop offset="1" stopColor="#8fa08f" /></linearGradient>
          <linearGradient id="rh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0bb7a" /><stop offset="0.45" stopColor="#c98544" /><stop offset="1" stopColor="#7a4319" /></linearGradient>
          <linearGradient id="rv" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f0bb7a" /><stop offset="0.45" stopColor="#c98544" /><stop offset="1" stopColor="#7a4319" /></linearGradient>
          <radialGradient id="b1" cx="0.35" cy="0.32" r="0.75"><stop offset="0" stopColor="#b0683a" /><stop offset="0.6" stopColor="#6f3818" /><stop offset="1" stopColor="#3a1a08" /></radialGradient>
          <radialGradient id="b2" cx="0.35" cy="0.32" r="0.75"><stop offset="0" stopColor="#ffe3b2" /><stop offset="0.6" stopColor="#e0a862" /><stop offset="1" stopColor="#94602c" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{GRW.map((g, i) => <path key={i} d={`M0 ${g.y}C500 ${g.y + g.b} 1200 ${g.y - g.b} ${W} ${g.y + g.b * 0.4}`} stroke="#5c6f60" strokeWidth={g.w} opacity={g.o} fill="none" />)}<rect width={W} height={H} fill="url(#fd)" />
        {SAW.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} d={`M0 0q${s.s} ${-s.s} ${s.s * 2} 0`} stroke="#c98f52" strokeWidth={2.6} fill="none" opacity={s.o} strokeLinecap="round" />)}
        <g transform={`translate(${ox + 26} ${oy + 34})`} fill="#24352a" opacity={0.3}>{items(true)}</g>
        <g transform={`translate(${ox} ${oy})`}>{items(false)}</g>
        {/* tukul kayu + bahagian longgar */}
        <g transform="translate(330 880) rotate(-24)"><g fill="#24352a" opacity={0.3} transform="translate(14 20)"><rect x={-130} y={-17} width={360} height={34} rx={14} /><rect x={-210} y={-78} width={110} height={156} rx={16} /></g><rect x={-130} y={-17} width={360} height={34} rx={14} fill="url(#rh)" stroke="#5e3214" strokeWidth={3} /><rect x={-210} y={-78} width={110} height={156} rx={16} fill="url(#b1)" stroke="#3a1a08" strokeWidth={3} /><path d="M-194 -62V62M-116 -62V62" stroke="#c98544" strokeWidth={5} opacity={0.5} /><path d="M-90 -8H210" stroke="#ffe7c0" strokeWidth={5} opacity={0.5} strokeLinecap="round" /></g>
        <g transform="translate(600 960) rotate(18)"><rect x={-60} y={-12} width={138} height={42} rx={18} fill="#24352a" opacity={0.3} /><Rod /></g><g transform="translate(690 770)"><circle cx={12} cy={16} r={38} fill="#24352a" opacity={0.3} /><circle r={36} fill="url(#b2)" stroke="#4a230c" strokeWidth={2.5} /><circle r={10} fill="#3a1a08" /></g>
      </svg>
    </AbsoluteFill>
  );
};
