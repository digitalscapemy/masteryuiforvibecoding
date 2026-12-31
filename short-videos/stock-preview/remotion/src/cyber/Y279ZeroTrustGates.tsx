import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Papercut: kamera bergerak melalui gerbang kertas berlapis ("zero trust"); setiap pintu terbuka hanya selepas disahkan. */
const COL = [['#0f5e5a', '#178a7e'], ['#e2a83a', '#f3c767'], ['#26408c', '#3f63bf'], ['#c4553f', '#e27a5c'], ['#1c7f74', '#33a895'], ['#5a2f7f', '#8250ad']];
const N = 12, ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
// 6 gaya bukaan
const HOLE = [
  'M-150 200V-60A150 150 0 0 1 150 -60V200Z',
  'M-160 200V-40C-160 -130 -70 -140 0 -230C70 -140 160 -130 160 -40V200Z',
  'M-140 200V-150H-100V-190H-50V-215H50V-190H100V-150H140V200Z',
  'M-150 200V-20C-190 -110 -120 -210 0 -210C120 -210 190 -110 150 -20V200Z',
  'M-160 200V-110L-80 -200H80L160 -110V200Z',
  'M-145 200V-90C-145 -150 -100 -150 -100 -190C-60 -190 -50 -225 0 -225C50 -225 60 -190 100 -190C100 -150 145 -150 145 -90V200Z',
];
const DECO = Array.from({length: 24}, (_, i) => { const a = (i / 24) * 6.2832; return [Math.cos(a), Math.sin(a)]; });

export const Y279ZeroTrustGates: React.FC = () => {
  const t = useT(), adv = t * 6; // enam pintu setiap loop = satu pusingan gaya
  const L = Array.from({length: N}, (_, i) => { const z = i + 1 - (adv % 1), id = (i + Math.floor(adv)) % 6; return {z, id, s: 2.15 / z ** 1.12}; }).reverse();
  return (
    <AbsoluteFill style={{background: '#fff0c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="gl"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.5" stopColor="#ffe9a6" /><stop offset="1" stopColor="#ffcf6b" /></radialGradient><pattern id="pp" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9L9 0" stroke="#fff" strokeWidth="1" opacity="0.13" /></pattern></defs>
        <rect width={W} height={H} fill="url(#gl)" />
        <g transform="translate(960 560)">
          {Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + 22.5 * t})`} d="M0 0L-16 -220H16Z" fill="#fff" opacity={0.7} />)}
          {/* teras data di hujung */}
          <g transform={`scale(${0.42 + 0.02 * wave(t, 3)})`}><path d="M-60 -46C-60 -76 60 -76 60 -46V46C60 76 -60 76 -60 46Z" fill="#1c7f74" /><ellipse cy={-46} rx={60} ry={22} fill="#7fe0cb" /><path d="M-60 -14C-60 16 60 16 60 -14M-60 18C-60 48 60 48 60 18" stroke="#fff0c4" strokeWidth={8} fill="none" /></g>
        </g>
        {L.map((g) => {
          const [d, l] = COL[g.id], open = ss((2.9 - g.z) / 1.15), ok = g.z < 3.25, o = g.z < 0.34 ? Math.max(0, (g.z - 0.06) / 0.28) : 1, far = Math.max(0, Math.min(1, (g.z - 2) / 10)), s = g.s, sw = 1000;
          if (o <= 0 || s > 26) return null;
          return (
            <g key={`${g.id}-${Math.floor(adv) + Math.round(g.z + (adv % 1))}`} transform={`translate(960 ${560 + 14 * s * 0}) scale(${s})`} opacity={o}>
              {/* daun pintu gelongsor di belakang dinding */}
              <clipPath id={`c${g.id}${Math.round(g.z * 1000)}`}><path d={HOLE[g.id]} /></clipPath>
              {open < 0.995 ? <g clipPath={`url(#c${g.id}${Math.round(g.z * 1000)})`}>{[-1, 1].map((k) => <g key={k} transform={`translate(${k * 172 * open} 0)`}><path d={`M0 -240H${k * 172}V210H0Z`} fill={l} /><path d={`M${k * 8} -240V210`} stroke={d} strokeWidth={7} />{[-150, -60, 30, 120].map((y) => <path key={y} d={`M${k * 30} ${y}H${k * 130}`} stroke={d} strokeWidth={9} strokeLinecap="round" opacity={0.6} />)}</g>)}
                <g opacity={1 - open} transform={`scale(${1 - open * 0.3})`}><circle cy={-10} r={48} fill="#fff6dc" /><circle cy={-10} r={48} fill="none" stroke={d} strokeWidth={7} />{ok ? <path d="M-20 -10L-5 6L23 -26" stroke="#1c7f74" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-18 -14H18V14H-18ZM-10 -14V-24A10 10 0 0 1 10 -24V-14" fill={d} stroke={d} strokeWidth={6} />}</g></g> : null}
              {/* bayang + dinding berlubang */}
              <path d={HOLE[g.id]} fill="none" stroke="#1a1030" strokeWidth={26} opacity={0.26} transform="translate(5 9)" />
              <path d={`M${-sw} ${-sw}H${sw}V${sw}H${-sw}Z${HOLE[g.id]}`} fillRule="evenodd" fill={d} />
              <path d={HOLE[g.id]} fill="none" stroke={l} strokeWidth={20} /><path d={HOLE[g.id]} fill="none" stroke="#fff0c4" strokeWidth={5} transform="scale(1.09) translate(0 -2)" />
              {/* hiasan */}
              {DECO.map(([a, b], i) => <g key={i} transform={`translate(${a * 330} ${-30 + b * 300}) rotate(${i * 15})`}>{g.id % 3 === 0 ? <path d="M0 -20C15 -8 15 10 0 22C-15 10 -15 -8 0 -20Z" fill={l} /> : g.id % 3 === 1 ? <path d="M0 -18L16 0L0 18L-16 0Z" fill={l} /> : <circle r={13} fill={l} />}</g>)}
              {DECO.filter((_, i) => i % 2 === 0).map(([a, b], i) => <circle key={i} cx={a * 450} cy={-30 + b * 420} r={18} fill="none" stroke={l} strokeWidth={7} />)}
              {far > 0.02 ? <path d={`M${-sw} ${-sw}H${sw}V${sw}H${-sw}Z${HOLE[g.id]}`} fillRule="evenodd" fill="#ffe3a0" opacity={far * 0.75} /> : null}
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
