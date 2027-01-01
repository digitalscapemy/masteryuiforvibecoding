import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Svg, clamp} from './kit0104';
/** Jam kolaj kertas gaya konstruktivis: jarum berdetik ke tengah malam, sinar kertas berputar. */
export const N0191PaperClock: React.FC = () => {
  const t = useT(), CX = 1260, CY = 540, tk = (n: number) => { const u = t * n, f = Math.floor(u), q = clamp((u - f) / 0.22), e = q >= 1 ? 1 : 1 + 2.4 * (q - 1) ** 3 + 1.4 * (q - 1) ** 2; return (f + e) / n; };
  const sec = tk(24) * 360, mn = tk(12) * 360, gr = (r: number, n: number, k: string, a: number, x: number, y: number) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={Array.from({length: n}, (_, i) => { const b = (i / n) * TAU, w = TAU / n; return [[b, r], [b + w * 0.2, r + 26], [b + w * 0.5, r + 26], [b + w * 0.7, r]].map(([q, z]) => `${Math.cos(q) * z} ${Math.sin(q) * z}`).join('L'); }).map((s, i) => (i ? 'L' : 'M') + s).join('') + 'Z'} fill={k} /><circle r={r * 0.62} fill="#f3e6cb" /><circle r={r * 0.22} fill={k} /></g>;
  return (
    <AbsoluteFill style={{background: '#f3e6cb'}}>
      <Svg>
        <defs><filter id="p191" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves={3} seed={4} /><feColorMatrix values="0 0 0 0 .25 0 0 0 0 .14 0 0 0 0 .06 .55 0 0 0 -.16" /></filter></defs>
        <g transform={`translate(${CX} ${CY}) rotate(${(t * 360) / 6})`}>{Array.from({length: 24}, (_, i) => i % 2 ? null : <path key={i} d="M0 0L-150 -1700L150 -1700Z" fill={i % 4 ? '#e9d3a8' : '#d8342a'} transform={`rotate(${i * 15}) scale(.98 1)`} opacity={i % 4 ? 1 : 0.94} />)}</g>
        <path d="M0 0H470L250 1080H0Z" fill="#17161a" /><path d="M470 0H530L310 1080H250Z" fill="#d8342a" />
        <g opacity={0.3} transform="translate(14 20)"><circle cx={CX} cy={CY} r={452} fill="#1b0f08" /></g><circle cx={CX} cy={CY} r={452} fill="#17161a" /><circle cx={CX} cy={CY} r={410} fill="#f3e6cb" /><path d={`M${CX} ${CY}V${CY - 410}A410 410 0 0 1 ${CX + 410} ${CY}Z`} fill="#e9d3a8" /><path d={`M${CX} ${CY}V${CY + 410}A410 410 0 0 1 ${CX - 410} ${CY}Z`} fill="#e9d3a8" />
        {Array.from({length: 60}, (_, i) => <rect key={i} x={i % 15 === 0 ? -19 : i % 5 === 0 ? -11 : -4} y={-392} width={i % 15 === 0 ? 38 : i % 5 === 0 ? 22 : 8} height={i % 15 === 0 ? 92 : i % 5 === 0 ? 58 : 26} fill={i % 15 === 0 ? '#d8342a' : '#17161a'} transform={`translate(${CX} ${CY}) rotate(${i * 6})`} />)}
        {gr(86, 14, '#17161a', mn, CX - 120, CY + 150)}{gr(60, 10, '#d8342a', -mn - 9, CX + 20, CY + 205)}
        {([[mn, 62, 340, '#17161a', 0], [sec, 20, 372, '#d8342a', 1]] as [number, number, number, string, number][]).map(([a, w, l, k, z]) => <g key={z}><g transform={`translate(${CX + 9} ${CY + 14}) rotate(${a})`} opacity={0.28}><path d={`M${-w / 2} 60L${-w / 4} ${-l}H${w / 4}L${w / 2} 60Z`} fill="#1b0f08" /></g><g transform={`translate(${CX} ${CY}) rotate(${a})`}><path d={`M${-w / 2} 60L${-w / 4} ${-l}H${w / 4}L${w / 2} 60Z`} fill={k} />{z ? <circle cy={-l + 60} r={28} fill={k} /> : <path d={`M-34 ${-l + 40}L0 ${-l - 30}L34 ${-l + 40}Z`} fill={k} />}</g></g>)}
        <g transform={`translate(${CX} ${CY}) rotate(${-30 + 3 * Math.sin(TAU * t)})`}><path d="M-36 40L-26 -220H26L36 40Z" fill="#17161a" /><path d="M-52 -206L0 -276L52 -206Z" fill="#17161a" /></g><circle cx={CX} cy={CY} r={46} fill="#d8342a" /><circle cx={CX} cy={CY} r={19} fill="#f3e6cb" />
        {gr(120, 18, '#d8342a', mn, 190, 830)}{gr(82, 12, '#f3e6cb', -mn, 356, 694)}{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={60} y={110 + i * 62} width={230 - i * 34 + 24 * wave(t, 1, i * 0.12)} height={30} fill={i % 2 ? '#d8342a' : '#f3e6cb'} />)}
        <rect width={W} height={H} filter="url(#p191)" opacity={0.3} />
      </Svg>
    </AbsoluteFill>
  );
};
