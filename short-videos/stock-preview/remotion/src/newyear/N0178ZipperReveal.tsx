import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {Dig, Svg, hold, mix, sm, word} from './kit0104';
/** Zip jaket kuning turun membuka lapisan hitam dan mendedahkan 2028, kemudian naik semula. */
const G = word({y: 388, h: 320, font: 'block', gap: 46, cx: 790}), TE = Array.from({length: 66}, (_, i) => -30 + i * 30);
export const N0178ZipperReveal: React.FC = () => {
  const t = useT(), o = 1 - hold(t, 0.22, 0.48, 0.56, 0.86), px = mix(-60, 1800, o), A = 285;
  const gap = (x: number) => { const u = (px - x) / 520; return u <= 0 ? 0 : A * (1 - Math.exp(-u * 2.6)) * (u > 0 ? 1 : 0) * sm(0, 0.12, u) + 0; };
  const pth = (s: number, off: number) => { const p: string[] = []; for (let x = -40; x <= 1960; x += 20) p.push(`${x} ${540 + s * (gap(x) + off)}`); return p; };
  const fab = (s: number) => `M${pth(s, 26).join('L')}L1960 ${s < 0 ? -20 : 1100}L-40 ${s < 0 ? -20 : 1100}Z`;
  return (
    <AbsoluteFill style={{background: '#16171c'}}>
      <Svg>
        <defs><pattern id="q178" width={90} height={90} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={90} height={90} fill="#1b1c22" /><path d="M0 0H90M0 0V90" stroke="#30323b" strokeWidth={4} strokeDasharray="10 7" /></pattern><linearGradient id="f178" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf1f" /><stop offset="1" stopColor="#f5b400" /></linearGradient><linearGradient id="m178" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbfcff" /><stop offset=".5" stopColor="#aab0bb" /><stop offset="1" stopColor="#666c78" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#q178)" /><Dig g={G} w={86} c="#000" dx={10} dy={14} opacity={0.5} /><Dig g={G} w={84} c="#fff8e0" /><Dig g={G} w={56} c="#ffcf1f" /><Dig g={G} w={5} c="#16171c" strokeDasharray="20 14" strokeDashoffset={-34 * 3 * t} />
        {[-1, 1].map((s) => <g key={s}><path d={fab(s)} fill="#000" opacity={0.42} transform={`translate(0 ${s < 0 ? 18 : -4})`} /><path d={fab(s)} fill="url(#f178)" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${-40 + k * 480} ${s < 0 ? 0 : 1080}q${160 + 16 * wave(t, 1, k * 0.2)} ${-s * 70} 330 ${-s * 36}`} stroke="#d99400" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.55} />)}<path d={`M${pth(s, 78).join('L')}`} stroke="#b97800" strokeWidth={5} strokeDasharray="22 13" fill="none" /><path d={`M${pth(s, 92).join('L')}`} stroke="#fff0b0" strokeWidth={4} strokeDasharray="22 13" fill="none" opacity={0.8} /><path d={`M${pth(s, 22).join('L')}`} stroke="#22242b" strokeWidth={40} fill="none" /><path d={`M${pth(s, 32).join('L')}`} stroke="#3b3e49" strokeWidth={4} fill="none" strokeDasharray="6 6" /></g>)}
        {TE.map((x, i) => [-1, 1].map((s) => { const X = x + (s > 0 ? 15 : 0), g0 = gap(X), sl = (gap(X + 8) - gap(X - 8)) / 16; return <g key={`${i}${s}`} transform={`translate(${X} ${540 + s * g0}) rotate(${(Math.atan(s * sl) * 180) / Math.PI})`}><rect x={-9} y={s < 0 ? -20 : -7} width={18} height={27} rx={5} fill="url(#m178)" stroke="#3a3d46" strokeWidth={2} /></g>; }))}
        <g transform={`translate(${px} 540)`}><path d="M-64 -46Q0 -62 66 -32V32Q0 62 -64 46Q-36 0 -64 -46Z" fill="#000" opacity={0.45} transform="translate(8 14)" /><path d="M-64 -46Q0 -62 66 -32V32Q0 62 -64 46Q-36 0 -64 -46Z" fill="url(#m178)" stroke="#3a3d46" strokeWidth={5} /><rect x={-24} y={-15} width={66} height={30} rx={13} fill="#7d8490" stroke="#3a3d46" strokeWidth={4} /><g transform={`rotate(${62 + 13 * wave(t, 2) + 24 * (hold(t, 0.22, 0.3, 0.4, 0.5) - hold(t, 0.56, 0.64, 0.78, 0.9))})`}><rect x={10} y={-20} width={44} height={40} rx={18} fill="none" stroke="#aab0bb" strokeWidth={11} /><rect x={46} y={-28} width={148} height={56} rx={20} fill="#d93a2b" stroke="#7c160c" strokeWidth={5} /><path d="M66 -14H172" stroke="#ff8a78" strokeWidth={7} strokeLinecap="round" /></g></g>
      </Svg>
    </AbsoluteFill>
  );
};
