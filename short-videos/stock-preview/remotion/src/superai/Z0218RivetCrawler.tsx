// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Y = (x) => 560 - x * 0.1, RW = [-250, -90, 70, 230, 390], PX = 320;
/** Robot beroda magnet merangkak memaku rivet pada badan kapal, cetakan risograph. */
export const Z0218RivetCrawler: React.FC = () => {
  const t = useT();
  const sc = t * PX * 4, beat = (t * 32) % 1, hit = Math.exp(-(((beat - 0.5) / 0.13) ** 2)), R0 = 78, rx = 1010;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><pattern id="d" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx={6} cy={6} r={3.3} fill="#173a8f" /></pattern><pattern id="d1" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx={5} cy={5} r={2.2} fill="#173a8f" /></pattern><pattern id="d2" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx={6} cy={6} r={2.6} fill="#f2503b" /></pattern><clipPath id="h"><path d="M-10 480L1930 290V1090H-10Z" /></clipPath></defs>
<rect width={W} height={H} fill="#f6efdf" /><circle cx={420} cy={250} r={176} fill="#f2503b" /><circle cx={428} cy={257} r={176} fill="url(#d2)" opacity={0.7} />
{[0, 1].map((k) => <g key={k} opacity={0.9}>{Array.from({length: 4}, (_, i) => { const x = ((i * 620 + 240 * k - t * 620 * (k + 1)) % 2480 + 2480) % 2480 - 300; return <g key={i} transform={`translate(${x} ${[170, 90][k] + (i % 2) * 90})`}><path d="M0 0h250a24 24 0 0 0 0 -44q-20 -56 -84 -40q-60 -46 -106 20q-70 -4 -60 64Z" fill={k ? '#fff' : 'url(#d1)'} opacity={0.75} /></g>; })}</g>)}
<g stroke="#173a8f" fill="none" strokeWidth={9}>{[1480, 1700].map((x, i) => <g key={x}><path d={`M${x} 420V60L${x - 300} 130V210`} /><path d={`M${x} 60L${x + 260} 120M${x - 150} 95L${x} 180`} strokeWidth={5} /><path d={`M${x - 300} 210v${60 + 20 * wave(t, 2, i * 0.3)}`} strokeWidth={4} /></g>)}</g>
<path d="M-10 480L1930 290V1090H-10Z" fill="#f2503b" /><g clipPath="url(#h)"><path d="M-10 860L1930 700V1090H-10Z" fill="url(#d)" opacity={0.85} /><path d="M-10 480L1930 290V330L-10 522Z" fill="#173a8f" />
{RW.map((o, k) => <path key={k} d={`M-10 ${Y(-10) + o + 90}L1930 ${Y(1930) + o + 90}`} stroke="#173a8f" strokeWidth={5} />)}
{Array.from({length: 9}, (_, i) => { const x = ((i * PX - sc) % (PX * 9) + PX * 9) % (PX * 9) - PX; return RW.map((o, k) => { const xx = x + (k % 2 ? PX / 2 : 0); return <path key={i + '-' + k} d={`M${xx} ${Y(xx) + o + 90}V${Y(xx) + o + 250}`} stroke="#173a8f" strokeWidth={5} />; }); })}
{Array.from({length: 62}, (_, i) => { const x = ((i * 40 - sc) % 2480 + 2480) % 2480 - 200; return RW.slice(0, 5).map((o, k) => (k !== 1 || x < rx + 20) && <g key={i + '-' + k} transform={`translate(${x} ${Y(x) + o + 72})`}><circle r={7} fill="#f6efdf" stroke="#173a8f" strokeWidth={3} />{k === 1 && x > rx - 260 && <circle r={13 + (x - rx + 260) * 0.02} fill="#ffd34d" opacity={(x - rx + 260) / 280} />}</g>); })}</g>
<g transform={`translate(${rx} ${Y(rx) - 104}) rotate(-5.6)`}><path d={`M-170 0Q-330 -60 -420 40T-700 -${10}`} stroke="#173a8f" strokeWidth={11} fill="none" /><g transform="translate(9 8)" opacity={0.9}><path d="M-170 46V-50Q-170 -96 -120 -96H70L160 -30V46Z" fill="url(#d)" /></g><path d="M-170 46V-50Q-170 -96 -120 -96H70L160 -30V46Z" fill="#ffd34d" stroke="#173a8f" strokeWidth={8} strokeLinejoin="round" /><path d="M-130 -30H20M-130 -4H-20" stroke="#173a8f" strokeWidth={8} /><circle cx={84} cy={-30} r={27} fill="#f6efdf" stroke="#173a8f" strokeWidth={8} /><circle cx={88} cy={-28} r={10} fill="#f2503b" /><path d={`M-60 -96v-46`} stroke="#173a8f" strokeWidth={8} /><circle cx={-60} cy={-150} r={14} fill={pulse(beat, 0.5, 0.2) > 0.5 ? '#f2503b' : '#f6efdf'} stroke="#173a8f" strokeWidth={6} />
{[-110, 92].map((x) => <g key={x} transform={`translate(${x} 74) rotate(${t * 936})`}><circle r={60} fill="#173a8f" />{Array.from({length: 10}, (_, j) => <rect key={j} x={-9} y={-72} width={18} height={20} fill="#173a8f" transform={`rotate(${j * 36})`} />)}<circle r={34} fill="#f6efdf" /><circle r={12} fill="#f2503b" />{[0, 72, 144, 216, 288].map((j) => <path key={j} d="M0 -14V-34" stroke="#173a8f" strokeWidth={7} transform={`rotate(${j})`} />)}</g>)}
<path d="M-10 20V86" stroke="#173a8f" strokeWidth={60} /><path d={`M-10 86V${104 + hit * 50}`} stroke="#f6efdf" strokeWidth={34} /><path d={`M-10 ${100 + hit * 50}v34`} stroke="#f2503b" strokeWidth={50} /></g>
{hit > 0.1 && Array.from({length: 9}, (_, i) => { const a = (i / 9) * TAU; return <path key={i} d={`M${Math.cos(a) * 40} ${Math.sin(a) * 40}L${Math.cos(a) * (50 + hit * 56)} ${Math.sin(a) * (50 + hit * 56)}`} transform={`translate(${rx + 8} ${Y(rx) + 64})`} stroke="#ffd34d" strokeWidth={9} strokeLinecap="round" opacity={hit} />; })}
    </svg></AbsoluteFill>
  );
};
