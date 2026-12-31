import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Kain perca: petak ladang dari udara berpusing satu demi satu, menukar tanaman mengikut giliran musim. */
const S = 240, C = 8, RW = 5;
const PAL = [['#7d9a3c', '#a9c25a', '#5b7527'], ['#e0a83a', '#f2c968', '#b57d1f'], ['#c4603a', '#e08a5c', '#93402a'], ['#5a8a72', '#8db79a', '#3c6451'], ['#efe0bd', '#fff4d8', '#cfb988'], ['#8a5a86', '#b588ae', '#643c62']];
const Tile: React.FC<{k: number; r: number}> = ({k, r}) => {
  const [a, b, c] = PAL[k % 6], h = S / 2, m = k % 7, st = (d: string) => <path d={d} stroke="#fff7e0" strokeWidth={3} strokeDasharray="11 8" fill="none" opacity={0.85} strokeLinecap="round" />;
  return (
    <g transform={`rotate(${r * 90})`}><rect x={-h} y={-h} width={S} height={S} fill={a} />
      {m === 0 && <g>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-h} ${-h + 20 + i * 40}q30 -14 60 0t60 0t60 0t60 0v18q-30 14 -60 0t-60 0t-60 0t-60 0z`} fill={i % 2 ? b : c} />)}</g>}
      {m === 1 && <g><path d={`M${-h} ${-h}L${h} ${h}H${-h}Z`} fill={b} />{[0, 1, 2, 3].map((i) => <g key={i}>{st(`M${-h + 20 + i * 44} ${h}L${-h} ${h - 20 - i * 44}`)}{st(`M${h - 20 - i * 44} ${-h}L${h} ${-h + 20 + i * 44}`)}</g>)}</g>}
      {m === 2 && <g>{[108, 82, 56, 30].map((q, i) => <circle key={q} r={q} fill={i % 2 ? c : b} />)}{st('M0 -96A96 96 0 1 1 -1 -96M0 -44A44 44 0 1 1 -1 -44')}</g>}
      {m === 3 && <g>{[0, 1, 2, 3].map((x) => [0, 1, 2, 3].map((y) => <g key={`${x}${y}`} transform={`translate(${-90 + x * 60} ${-90 + y * 60})`}><circle r={22} fill={c} cx={3} cy={4} opacity={0.6} /><circle r={21} fill={b} /><circle r={10} cx={-4} cy={-4} fill="#fff7e0" opacity={0.35} /></g>))}</g>}
      {m === 4 && <g>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-h + i * 48} ${-h}h24v${S}h-24z`} fill={i % 2 ? b : c} />)}{[0, 1, 2, 3, 4].map((i) => <g key={i}>{st(`M${-h + 36 + i * 48} ${-h}V${h}`)}</g>)}</g>}
      {m === 5 && <g><path d="M0 -96C70 -60 70 60 0 100C-70 60 -70 -60 0 -96Z" fill={b} /><path d="M0 -80V92M0 -40L30 -66M0 -40L-30 -66M0 0L42 -34M0 0L-42 -34M0 42L36 10M0 42L-36 10" stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />{st('M0 -112C88 -66 88 66 0 114C-88 66 -88 -66 0 -112Z')}</g>}
      {m === 6 && <g>{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 0L${h} ${-h}V0Z`} fill={i % 2 ? b : c} transform={`rotate(${i * 90})`} />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 0L${h} 0V${h}Z`} fill={i % 2 ? c : b} opacity={0.6} transform={`rotate(${i * 90})`} />)}{st(`M${-h} 0H${h}M0 ${-h}V${h}`)}</g>}
      <rect x={-h} y={-h} width={S} height={S} fill="url(#wv)" />
    </g>
  );
};
const ss = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };

export const F478QuiltFields: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#4b3322'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="wv" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 2H8M0 6H8" stroke="#fff" strokeWidth="1.2" opacity="0.13" /><path d="M2 0V8M6 0V8" stroke="#3a2412" strokeWidth="1.2" opacity="0.14" /></pattern>
          <radialGradient id="pf" cx="0.4" cy="0.36" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.2" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#2a1608" stopOpacity="0.42" /></radialGradient>
          <radialGradient id="vg" cx="0.35" cy="0.3" r="0.95"><stop offset="0.3" stopColor="#fff3d0" stopOpacity="0.16" /><stop offset="1" stopColor="#2a1608" stopOpacity="0.38" /></radialGradient></defs>
        {Array.from({length: C * RW}, (_, i) => {
          const x = i % C, y = Math.floor(i / C), p = ((x + y * 1.35) / 13.4) * 0.5, q = (((t - p) % 1) + 1) % 1; // dua kali balik setiap loop
          const f1 = ss(q / 0.13), f2 = ss((q - 0.5) / 0.13), a = (f1 + f2) * Math.PI, c = Math.cos(a), B = c < 0, dir = (x + y) % 2, sc = Math.max(0.001, Math.abs(c)), up = Math.abs(Math.sin(a));
          const k1 = (x * 3 + y * 5) % 42, k2 = (x * 5 + y * 3 + 17) % 42;
          return (
            <g key={i} transform={`translate(${x * S + S / 2} ${y * S + S / 2 - 60})`}>
              <rect x={-S / 2 + 4} y={-S / 2 + 4} width={S - 8} height={S - 8} fill="#3a2414" />
              <g transform={`translate(${10 * up} ${16 * up}) scale(${dir ? sc : 1} ${dir ? 1 : sc})`}><rect x={-S / 2} y={-S / 2} width={S} height={S} rx={14} fill="#1c0f06" opacity={0.4 * up} /></g>
              <g transform={`scale(${1 + 0.1 * up}) scale(${dir ? sc : 1} ${dir ? 1 : sc})`}><clipPath id={`c${i}`}><rect x={-S / 2 + 3} y={-S / 2 + 3} width={S - 6} height={S - 6} rx={13} /></clipPath><g clipPath={`url(#c${i})`}><Tile k={B ? k2 : k1} r={(x + y * 2) % 4} /><rect x={-S / 2} y={-S / 2} width={S} height={S} fill="url(#pf)" /><rect x={-S / 2} y={-S / 2} width={S} height={S} fill="#1c0f06" opacity={0.35 * up} /></g>
                <rect x={-S / 2 + 11} y={-S / 2 + 11} width={S - 22} height={S - 22} rx={8} fill="none" stroke="#fff7e0" strokeWidth={3.2} strokeDasharray="13 9" strokeLinecap="round" opacity={0.8} /></g>
            </g>);
        })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
