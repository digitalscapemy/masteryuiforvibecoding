import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * k * (k * (k * 6 - 15) + 10); };
const PX = [860, 1010, 1160, 1310, 1460], CUT = [634, 676, 646, 684, 660];
/** Profil gerigi anak kunci (koordinat bila masuk penuh). */
const PROF: number[][] = [[700, 604], [826, 604]];
PX.forEach((x, i) => { PROF.push([x - 20, CUT[i]], [x + 20, CUT[i]]); PROF.push(i < 4 ? [x + 75, 612] : [1520, 640]); });
PROF.push([1566, 700]);
const surf = (u: number) => {
  if (u >= 1566) return 700;
  for (let i = 1; i < PROF.length; i++) if (u <= PROF[i][0]) { const [a, b] = [PROF[i - 1], PROF[i]]; return a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0]); }
  return 700;
};
const spring = (x: number, y0: number, y1: number) => 'M' + Array.from({length: 15}, (_, i) => `${x + (i === 0 || i === 14 ? 0 : i % 2 ? 19 : -19)} ${y0 + ((y1 - y0) * i) / 14}`).join('L');

/** Keratan silinder kunci: gerigi menaikkan pin ke garis ricih, plug berpusing, bolt bergerak. */
export const Y001PinTumbler: React.FC = () => {
  const t = useT();
  const out = 1 - ss(0.04, 0.32, t) + ss(0.72, 0.98, t);
  const sh = -850 * out, turn = ss(0.38, 0.5, t) - ss(0.58, 0.69, t);
  const ok = ss(0.31, 0.34, t) - ss(0.71, 0.74, t);
  const key = 'M' + PROF.map((p) => p.join(' ')).join('L') + 'L1540 716L700 716Z';
  return (
    <AbsoluteFill style={{background: '#06252b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.5" r="0.8"><stop offset="0" stopColor="#176069" /><stop offset="0.55" stopColor="#0b3a42" /><stop offset="1" stopColor="#041a20" /></radialGradient>
          <linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d58a" /><stop offset="0.12" stopColor="#d9a24a" /><stop offset="0.6" stopColor="#b2752c" /><stop offset="1" stopColor="#6d3f17" /></linearGradient>
          <linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9a26b" /><stop offset="0.3" stopColor="#cf7a45" /><stop offset="1" stopColor="#7d3a1d" /></linearGradient>
          <linearGradient id="pin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5a1d" /><stop offset="0.35" stopColor="#ffe9ae" /><stop offset="1" stopColor="#9a6522" /></linearGradient>
          <linearGradient id="drv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#58727c" /><stop offset="0.35" stopColor="#f3fbfd" /><stop offset="1" stopColor="#5d7a85" /></linearGradient>
          <linearGradient id="key" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.4" stopColor="#bcd0d6" /><stop offset="1" stopColor="#5f7f8a" /></linearGradient>
          <pattern id="hat" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="14" fill="#5b3310" opacity="0.28" /></pattern>
          <radialGradient id="shd"><stop offset="0" stopColor="#010c10" stopOpacity="0.75" /><stop offset="1" stopColor="#010c10" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={1190} cy={560} r={300 + i * 110 + wave(t, 1, i * 0.1) * 8} fill="none" stroke="#5fc3c4" strokeWidth={1.5} opacity={0.13 - i * 0.012} />)}
        <ellipse cx={1210} cy={960} rx={640} ry={56} fill="url(#shd)" />
        {/* bolt kanan */}
        <g transform={`translate(${-96 * turn} 0)`}><rect x={1610} y={604} width={230} height={92} rx={14} fill="url(#drv)" transform="rotate(0)" /><rect x={1610} y={604} width={230} height={92} rx={14} fill="url(#key)" /><path d="M1640 624H1816" stroke="#fff" strokeWidth={6} opacity={0.7} /></g>
        {/* badan */}
        <path d="M760 300Q760 220 840 220H1580Q1660 220 1660 300V820Q1660 900 1580 900H840Q760 900 760 820Z" fill="url(#hs)" />
        <path d="M760 300Q760 220 840 220H1580Q1660 220 1660 300V820Q1660 900 1580 900H840Q760 900 760 820Z" fill="url(#hat)" />
        <path d="M772 304Q772 232 842 232H1578Q1648 232 1648 304" fill="none" stroke="#fff3cd" strokeWidth={5} opacity={0.75} />
        {/* plug */}
        <rect x={744} y={560} width={934} height={196} fill="url(#pl)" /><rect x={744} y={560} width={934} height={196} fill="url(#hat)" opacity={0.7} />
        <rect x={744} y={560 + 170 * turn} width={934} height={18} fill="#ffd9b0" opacity={0.75 * Math.sin(Math.PI * Math.min(1, turn))} />
        <rect x={730} y={544} width={30} height={228} rx={8} fill="#8c451f" /><rect x={735} y={550} width={8} height={214} rx={4} fill="#ffc692" opacity={0.7} />
        {/* laluan kunci */}
        <rect x={730} y={600} width={860} height={122} rx={6} fill="#2a120a" />
        {PX.map((x, i) => <g key={i}><rect x={x - 33} y={270} width={66} height={440} rx={6} fill="#2a150a" /><rect x={x - 33} y={270} width={10} height={440} fill="#000" opacity={0.35} /></g>)}
        {/* anak kunci */}
        <g transform={`translate(${sh} 0)`}>
          <path d={key} fill="url(#key)" /><path d="M700 690H1528" stroke="#4d6b76" strokeWidth={7} opacity={0.55} /><path d={'M' + PROF.map((p) => p.join(' ')).join('L')} fill="none" stroke="#fff" strokeWidth={4} />
          <g transform={`translate(0 658) scale(1 ${1 - 0.72 * turn})`}>
            <path d="M712 -68V68H650C620 150 520 190 430 150C330 106 330 -106 430 -150C520 -190 620 -150 650 -68Z" fill="url(#key)" /><circle cx={455} cy={0} r={52} fill="#0b3a42" /><circle cx={455} cy={0} r={52} fill="none" stroke="#486772" strokeWidth={7} />
            <path d="M640 -58C610 -132 520 -168 440 -134C372 -104 356 -40 360 0" fill="none" stroke="#fff" strokeWidth={8} opacity={0.85} strokeLinecap="round" />
          </g>
        </g>
        {/* pin */}
        {PX.map((x, i) => {
          const b = surf(x - sh), L = CUT[i] - 560, top = b - L, dt = top - 104;
          return (
            <g key={i}>
              <path d={spring(x, 282, dt)} fill="none" stroke="#04161a" strokeWidth={9} strokeLinejoin="round" opacity={0.5} /><path d={spring(x, 280, dt)} fill="none" stroke="#dfeef2" strokeWidth={6} strokeLinejoin="round" />
              <rect x={x - 27} y={dt} width={54} height={102} rx={6} fill="url(#drv)" /><rect x={x - 27} y={dt + 40} width={54} height={7} fill="#35505a" opacity={0.6} />
              <path d={`M${x - 27} ${top + 1}h54V${b - 18}L${x + 8} ${b}H${x - 8}L${x - 27} ${b - 18}Z`} fill="url(#pin)" />
            </g>
          );
        })}
        <path d="M744 560H1678" stroke={ok > 0.5 ? '#7dffc4' : '#ff8a5c'} strokeWidth={5} opacity={0.95} /><path d="M744 560H1678" stroke="#7dffc4" strokeWidth={26} opacity={0.28 * ok} />
        <circle cx={1210} cy={828} r={20} fill="#2a120a" /><circle cx={1210} cy={828} r={13} fill={ok > 0.5 ? '#7dffc4' : '#ff6a4a'} /><circle cx={1210} cy={828} r={44} fill={ok > 0.5 ? '#7dffc4' : '#ff6a4a'} opacity={0.18 + 0.06 * wave(t, 4)} />
      </svg>
    </AbsoluteFill>
  );
};
