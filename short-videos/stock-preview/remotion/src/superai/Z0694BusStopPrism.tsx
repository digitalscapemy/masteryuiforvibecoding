import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** hentian bas pintar dengan dinding hijau dan bas elektrik | bas tiba pergi */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const St: React.FC<{d: string; f: string; i: string; a?: number; w?: number}> = ({d, f, i, a = 0, w = 7}) => <><defs><pattern id={`t${i}`} width={26} height={w * 2} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><rect width={26} height={w * 2} fill={sh(f, -0.16)} /><path d={`M2 ${w / 2}H23M-11 ${w * 1.5}H10M15 ${w * 1.5}H36`} stroke={f} strokeWidth={w * 0.82} strokeLinecap="round" /><path d={`M3 ${w / 2 - 1.6}H20M17 ${w * 1.5 - 1.6}H34M-9 ${w * 1.5 - 1.6}H8`} stroke={sh(f, 0.28)} strokeWidth={w * 0.2} strokeLinecap="round" /></pattern></defs><path d={d} fill={`url(#t${i})`} stroke={sh(f, -0.3)} strokeWidth={5} strokeDasharray="15 5" strokeLinejoin="round" strokeLinecap="round" /></>;
const S0: React.FC = () => {
  const t = useT();
const k = mod(t), x = k < 0.5 ? mix(-760, 1010, ss(0, 0.42, k) ** 0.8) : mix(1010, 2720, ss(0.6, 1, k) ** 1.4), mv = k < 0.42 || k > 0.6, door = trap(k, 0.43, 0.47, 0.55, 0.59);
return <>
  <rect width={W} height={H} fill="#efe4cf" /><path d={N(90).map((i) => `M0 ${i * 12}H1920`).join('')} stroke="#e2d4b9" strokeWidth={4} /><path d={N(160).map((i) => `M${i * 12} 0V1080`).join('')} stroke="#f7efdf" strokeWidth={3} opacity={0.7} />
  {[[140, 470, 190], [350, 400, 150], [1290, 430, 170], [1480, 360, 200], [1700, 470, 180]].map(([a, b, w], i) => <g key={i}><St i={`b${i}`} a={90} d={`M${a} 820V${b}H${a + w}V820Z`} f={['#8fb3c9', '#e9b7a6', '#c9b6d9', '#8fb3c9', '#e9c98a'][i]} />{N(6).map((j) => <rect key={j} x={a + 26 + (j % 2) * (w * 0.45)} y={b + 36 + Math.floor(j / 2) * 90} width={w * 0.28} height={46} fill="#fff4dc" stroke="#b08a5c" strokeWidth={5} strokeDasharray="10 5" />)}</g>)}
  <circle cx={960} cy={220} r={84} fill="#f4b04a" stroke="#d98a2a" strokeWidth={6} strokeDasharray="12 6" />{N(16).map((i) => <path key={i} d="M0 -106V-142" stroke="#f4b04a" strokeWidth={10} strokeLinecap="round" transform={`translate(960 220) rotate(${i * 22.5 + t * 45})`} />)}
  <St i="gd" a={0} d="M-20 820H1940V1100H-20Z" f="#7c8792" /><path d="M0 1000H1920" stroke="#fff4dc" strokeWidth={13} strokeDasharray="70 46" strokeLinecap="round" /><St i="kb" d="M-20 806H1940V838H-20Z" f="#d9c6a4" />
  <g>{[620, 1180].map((q) => <path key={q} d={`M${q} 810V470`} stroke="#4f7f6a" strokeWidth={17} strokeDasharray="16 4" />)}<rect x={636} y={500} width={530} height={300} fill="#bfe0e6" opacity={0.65} stroke="#7fb0ba" strokeWidth={6} strokeDasharray="14 6" /><St i="bn" d="M700 720H1040V746H700Z" f="#c98a5c" /><path d="M730 746V806M1010 746V806" stroke="#8a5a36" strokeWidth={12} /><St i="rf" a={90} d="M580 470Q900 400 1220 470V496H580Z" f="#5fa06a" />{N(19).map((i) => { const X = 600 + i * 33, y = 462 - 34 * Math.sin((i / 18) * Math.PI); return <g key={i} transform={`translate(${X} ${y}) rotate(${6 * wave(t, 2, i * 0.11)})`}><path d="M0 0V-44" stroke="#3f7a4a" strokeWidth={6} />{i % 3 === 0 ? N(5).map((j) => <ellipse key={j} cy={-13} rx={8} ry={13} fill={['#e8607a', '#f4b04a', '#b06bc9'][i / 3 % 3]} transform={`translate(0 -52) rotate(${j * 72})`} />) : <path d="M0 -8Q-20 -20 -14 -36Q0 -26 0 -8Q20 -20 14 -40Q0 -28 0 -8Z" fill="#7cb86a" />}</g>; })}</g>
  <g transform={`translate(${x} ${mv ? 2.5 * wave(t, 24) : 0})`}><ellipse cx={0} cy={962} rx={420} ry={16} fill="#3a2f22" opacity={0.25} /><St i="bs" a={0} w={8} d="M-400 930V600Q-400 560 -360 560H340Q392 560 402 610L420 800V930Z" f="#e8607a" /><St i="bt" a={0} d="M-400 850H420V930H-400Z" f="#f7e8d2" />{N(5).map((i) => <rect key={i} x={-368 + i * 124} y={606} width={104} height={126} rx={14} fill="#cfeaf0" stroke="#7a3a48" strokeWidth={7} strokeDasharray="14 5" opacity={i === 3 ? 0 : 1} />)}<g><rect x={0} y={596} width={118} height={320} fill="#7a3a48" /><rect x={4 - 40 * door} y={600} width={54} height={312} rx={6} fill="#cfeaf0" stroke="#7a3a48" strokeWidth={7} /><rect x={60 + 40 * door} y={600} width={54} height={312} rx={6} fill="#cfeaf0" stroke="#7a3a48" strokeWidth={7} /></g><path d="M268 606H352Q372 606 376 630L392 760H268Z" fill="#cfeaf0" stroke="#7a3a48" strokeWidth={7} strokeDasharray="14 5" /><path d="M-330 790l28 -40v28h26l-28 42v-30Z" fill="#fff4dc" /><circle cx={406} cy={860} r={15} fill="#ffe08a" stroke="#7a3a48" strokeWidth={5} />
    {[-260, 250].map((w) => <g key={w} transform={`translate(${w} 926) rotate(${x * 0.95})`}><circle r={50} fill="#3a3f48" stroke="#22262c" strokeWidth={6} strokeDasharray="10 5" /><circle r={24} fill="#f7e8d2" />{N(5).map((i) => <path key={i} d="M0 0V-20" stroke="#3a3f48" strokeWidth={6} transform={`rotate(${i * 72})`} />)}</g>)}</g>
</>;
};

export const Z0694BusStopPrism: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
