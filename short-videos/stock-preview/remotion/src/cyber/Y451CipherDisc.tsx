import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro cakera sifer loyang: gelang bertanda titik/garis berpusing bertentangan langkah demi langkah atas baldu hijau. */
const CX = 760, CY = 560, sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const RG = [{a: 452, b: 372, n: 24, d: 1, s: 3}, {a: 364, b: 290, n: 20, d: -1, s: 2}, {a: 282, b: 214, n: 16, d: 1, s: 4}];
const step = (t: number, n: number, s: number, d: number) => { const e = t * 6, i = Math.floor(e), f = sm((e - i - 0.25) / 0.6), k = s * (i + f), tot = s * 6; return d * ((k * 360) / n) * (Math.ceil(tot / n) * n / tot); };
const G: React.FC<{k: number; c: string}> = ({k, c}) => <g fill={c} stroke={c} strokeWidth={5} strokeLinecap="round">{[
  <circle key="a" r={7} />, <path key="b" d="M0 -13V13" />, <g key="c"><circle cy={-10} r={5} stroke="none" /><circle cy={10} r={5} stroke="none" /></g>, <path key="d" d="M-10 -10L10 10" />, <path key="e" d="M-11 0H11M0 -11V11" />, <circle key="f" r={9} fill="none" />, <path key="g" d="M-9 -10V10M9 -10V10" />, <g key="h"><circle cx={-9} cy={8} r={4.5} stroke="none" /><circle cx={9} cy={8} r={4.5} stroke="none" /><circle cy={-9} r={4.5} stroke="none" /></g>, <path key="i" d="M-11 8L0 -10L11 8" fill="none" />, <path key="j" d="M-10 -7H10M-10 7H10" />,
][k % 10]}</g>;
const VEL = (() => { const r = mulberry32(8); return Array.from({length: 240}, () => ({x: r() * W, y: r() * H, l: 20 + r() * 60, a: r() * 40 - 20, o: 0.05 + r() * 0.12})); })();
export const Y451CipherDisc: React.FC = () => {
  const t = useT(), sh = 40 * wave(t, 1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0d2a22'}}>
      <defs>
        <radialGradient id="bg" cx="0.35" cy="0.35" r="0.95"><stop offset="0" stopColor="#1f5a48" /><stop offset="0.55" stopColor="#123c30" /><stop offset="1" stopColor="#051510" /></radialGradient>
        <linearGradient id="b1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.28" stopColor="#d9a848" /><stop offset="0.5" stopColor="#fbe39a" /><stop offset="0.72" stopColor="#a8741f" /><stop offset="1" stopColor="#6a4410" /></linearGradient>
        <linearGradient id="b2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4d487" /><stop offset="0.35" stopColor="#b9862f" /><stop offset="0.6" stopColor="#ecc873" /><stop offset="1" stopColor="#7a5116" /></linearGradient>
        <radialGradient id="sd"><stop offset="0.75" stopColor="#000" stopOpacity="0.7" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <radialGradient id="gm" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#d6fff0" /><stop offset="0.35" stopColor="#2fc48f" /><stop offset="1" stopColor="#05402e" /></radialGradient>
        <linearGradient id="sw" gradientUnits="userSpaceOnUse" x1={CX - 460 + sh} y1={CY - 460} x2={CX + 460 + sh} y2={CY + 460}><stop offset="0.3" stopColor="#fff" stopOpacity="0" /><stop offset="0.42" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.05" /><stop offset="0.6" stopColor="#fff" stopOpacity="0.26" /><stop offset="0.7" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />{VEL.map((v, i) => <path key={i} d={`M${v.x} ${v.y}h${v.l}`} stroke="#6fc4a4" strokeWidth={2} opacity={v.o} transform={`rotate(${v.a} ${v.x} ${v.y})`} />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${1240 + i * 170} -20C${1330 + i * 150} 320 ${1200 + i * 190} 700 ${1380 + i * 150} 1100`} stroke={i % 2 ? '#1f5a48' : '#04100c'} strokeWidth={90 - i * 12} fill="none" opacity={0.33} />)}
      <circle cx={CX + 40} cy={CY + 52} r={590} fill="url(#sd)" />
      {/* rangka luar */}
      <circle cx={CX} cy={CY} r={500} fill="url(#b2)" stroke="#4a2f0a" strokeWidth={5} /><circle cx={CX} cy={CY} r={484} fill="none" stroke="#fff0b8" strokeWidth={3} opacity={0.7} /><circle cx={CX} cy={CY} r={460} fill="#2b1b06" />
      {Array.from({length: 72}, (_, i) => { const a = (i / 72) * TAU, l = i % 6 ? 10 : 18; return <path key={i} d={`M${CX + (480 - l) * Math.cos(a)} ${CY + (480 - l) * Math.sin(a)}L${CX + 480 * Math.cos(a)} ${CY + 480 * Math.sin(a)}`} stroke="#4a2f0a" strokeWidth={i % 6 ? 3 : 6} />; })}
      {RG.map((q, k) => { const a = step(t, q.n, q.s, q.d); return <g key={k}>
        <circle cx={CX} cy={CY} r={q.a} fill={k % 2 ? 'url(#b2)' : 'url(#b1)'} /><circle cx={CX} cy={CY} r={q.a - 3} fill="none" stroke="#fff6cf" strokeWidth={3} opacity={0.8} /><circle cx={CX} cy={CY} r={q.b} fill="#2b1b06" /><circle cx={CX} cy={CY} r={q.b + 4} fill="none" stroke="#5a3a0e" strokeWidth={5} />
        <g transform={`rotate(${a} ${CX} ${CY})`}>{Array.from({length: q.n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / q.n} ${CX} ${CY}) translate(${CX} ${CY - (q.a + q.b) / 2})`}><g transform="translate(1.5 2.5)"><G k={i * 3 + k * 2 + (i >> 1)} c="#fff3c4" /></g><G k={i * 3 + k * 2 + (i >> 1)} c="#3f2708" /></g>)}{Array.from({length: q.n}, (_, i) => <path key={i} d={`M${CX} ${CY - q.a + 4}V${CY - q.b - 5}`} stroke="#6a4410" strokeWidth={2.5} opacity={0.7} transform={`rotate(${((i + 0.5) * 360) / q.n} ${CX} ${CY})`} />)}</g>
      </g>; })}
      {/* cakera tengah */}
      <circle cx={CX} cy={CY} r={206} fill="url(#b1)" stroke="#4a2f0a" strokeWidth={4} /><g transform={`rotate(${-120 * t} ${CX} ${CY})`}>{Array.from({length: 12}, (_, i) => <path key={i} d={`M${CX} ${CY - 60}C${CX + 40} ${CY - 100} ${CX + 26} ${CY - 160} ${CX} ${CY - 186}C${CX - 26} ${CY - 160} ${CX - 40} ${CY - 100} ${CX} ${CY - 60}Z`} fill={i % 4 === 0 ? '#1f6a50' : 'none'} stroke="#5a3a0e" strokeWidth={5} transform={`rotate(${i * 30} ${CX} ${CY})`} />)}</g>
      <circle cx={CX} cy={CY} r={62} fill="url(#b2)" stroke="#4a2f0a" strokeWidth={5} /><circle cx={CX} cy={CY} r={40} fill="url(#gm)" stroke="#5a3a0e" strokeWidth={4} />
      <circle cx={CX} cy={CY} r={498} fill="url(#sw)" />
      {/* tetingkap penunjuk */}
      <g transform={`translate(${CX} ${CY})`}><path d="M-34 -470H34L26 -196H-26Z" fill="#c8fff0" opacity={0.16} /><path d="M-34 -470H34L26 -196H-26Z" fill="none" stroke="#fff6cf" strokeWidth={6} /><path d="M-34 -470H34L26 -196H-26Z" fill="none" stroke="#5a3a0e" strokeWidth={2} /><path d="M-46 -506H46L0 -452Z" fill="#b8301f" stroke="#5a0f08" strokeWidth={4} /></g>
      {Array.from({length: 20}, (_, i) => <circle key={i} cx={1330 + ((i * 97) % 560) + 16 * wave(t, 1, i * 0.17)} cy={80 + ((i * 173) % 920)} r={1.6 + (i % 3)} fill="#f4d487" opacity={0.25 + 0.25 * wave(t, 1 + (i % 3), i * 0.21)} />)}
    </svg>
  );
};
