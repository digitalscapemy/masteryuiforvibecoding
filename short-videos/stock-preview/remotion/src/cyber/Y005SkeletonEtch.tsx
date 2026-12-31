import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const INK = '#3a2413';
const r0 = mulberry32(4);
const SPECK = Array.from({length: 170}, () => [r0() * W, r0() * H, 0.6 + r0() * 2.4, 0.1 + r0() * 0.25]);
const CX = 960, CY = 440;
/** Arsiran silinder: garis rapat ke sisi bawah. */
const hatch = (x0: number, x1: number, y: number, h: number) => { let d = ''; for (let x = x0; x < x1; x += 7) d += `M${x} ${y + h * 0.5}q4 ${h * 0.25} 0 ${h * 0.48}`; for (let x = x0; x < x1; x += 14) d += `M${x + 3} ${y + h * 0.28}q3 ${h * 0.2} 0 ${h * 0.4}`; return d; };
const scroll = (s: number) => { let d = ''; for (let i = 0; i <= 70; i++) { const a = i * 0.16, r = 6 + i * 1.7; d += `${i ? 'L' : 'M'}${(Math.cos(a * s) * r).toFixed(1)} ${(Math.sin(a * s) * r).toFixed(1)}`; } return d; };
const lobe = (a: number) => `rotate(${a})`;

/** Kunci antik gaya ukiran plat logam: hiasan dilukis sendiri, kilauan menyapu sepanjang batang. */
export const Y005SkeletonEtch: React.FC = () => {
  const t = useT();
  const L = 1100, dr = (p: number) => { const u = (((t - p) % 1) + 1) % 1; return u < 0.35 ? L * (1 - u / 0.35) : u < 0.75 ? 0 : -L * ((u - 0.75) / 0.25); };
  const sw = -300 + t * 2700;
  return (
    <AbsoluteFill style={{background: '#e9d3a4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pap" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stopColor="#f9ecc9" /><stop offset="0.6" stopColor="#ecd6a5" /><stop offset="1" stopColor="#b98f55" /></radialGradient>
          <linearGradient id="met" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7e3b0" /><stop offset="0.5" stopColor="#d3a865" /><stop offset="1" stopColor="#8f6430" /></linearGradient>
          <linearGradient id="swp" gradientUnits="userSpaceOnUse" x1={sw - 130} x2={sw + 130} y1="0" y2="60"><stop offset="0" stopColor="#fffbe8" stopOpacity="0" /><stop offset="0.5" stopColor="#fffdf2" stopOpacity="0.95" /><stop offset="1" stopColor="#fffbe8" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#pap)" />
        {SPECK.map(([x, y, s, o], i) => <circle key={i} cx={x} cy={y} r={s} fill="#7b5424" opacity={o} />)}
        <g fill="none" stroke={INK}><rect x={54} y={54} width={W - 108} height={H - 108} strokeWidth={6} /><rect x={72} y={72} width={W - 144} height={H - 144} strokeWidth={2} /></g>
        {/* sinar halus belakang */}
        <g>{Array.from({length: 120}, (_, i) => { const a = (i / 120) * TAU, r1 = 300 + (i % 2) * 24, r2 = 356 + (i % 4 ? 0 : 34); return <path key={i} d={`M${CX + Math.cos(a) * r1 * 2.35} ${CY + Math.sin(a) * r1}L${CX + Math.cos(a) * r2 * 2.35} ${CY + Math.sin(a) * r2}`} stroke={INK} strokeWidth={2} opacity={0.12 + 0.1 * wave(t, 2, i / 24)} />; })}</g>
        {[[250, 250, 1, 0], [1670, 250, -1, 0.12], [250, 640, 1, 0.06], [1670, 640, -1, 0.18]].map(([x, y, s, p], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s} ${i < 2 ? 1 : -1})`} fill="none" stroke={INK} strokeLinecap="round">
            <path d={scroll(1)} strokeWidth={5} strokeDasharray={L} strokeDashoffset={dr(p)} /><path d={`M${Math.cos(11.2) * 125} ${Math.sin(11.2) * 125}C150 -150 210 -168 330 -150`} strokeWidth={5} strokeDasharray={L} strokeDashoffset={dr(p)} />
            {[0.3, 0.55, 0.8].map((k, j) => <path key={j} d={`M${110 + k * 230} ${-150 - k * 6}c10 -34 44 -36 52 -20c-10 22 -34 26 -52 20Z`} fill={INK} fillOpacity={0.85} strokeWidth={2} transform={`rotate(${wave(t, 2, j * 0.2) * 5} ${110 + k * 230} ${-150 - k * 6})`} />)}
          </g>
        ))}
        {/* bayang */}
        <g transform="translate(16 26)" opacity={0.22} fill={INK}><rect x={700} y={410} width={820} height={60} />{[0, 90, 180, 270].map((a) => <path key={a} transform={`translate(530 440) rotate(${a})`} d="M0 -20C-110 -60 -96 -196 0 -196C96 -196 110 -60 0 -20ZM0 -66C44 -84 44 -154 0 -154C-44 -154 -44 -84 0 -66Z" fillRule="evenodd" />)}<rect x={1300} y={440} width={150} height={190} /></g>
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          {/* batang */}
          <rect x={690} y={410} width={830} height={60} rx={8} fill="url(#met)" /><path d={hatch(700, 1512, 410, 60)} strokeWidth={2.2} fill="none" />
          <path d="M1290 470H1470V640H1430V590H1400V640H1366V560H1336V640H1290Z" fill="url(#met)" /><path d={Array.from({length: 17}, (_, i) => `M${1296 + i * 10} 476v${i % 3 ? 50 : 70}`).join('')} strokeWidth={2.2} fill="none" />
          <path d="M1520 402H1548V478H1520Z" fill="url(#met)" /><circle cx={1566} cy={440} r={22} fill="url(#met)" />
          {/* kolar */}
          {[700, 744, 1240].map((x, i) => <g key={x}><rect x={x} y={390 - (i === 1 ? 14 : 0)} width={30} height={100 + (i === 1 ? 28 : 0)} rx={12} fill="url(#met)" /><path d={Array.from({length: 4}, (_, k) => `M${x + 6 + k * 6} ${446}v36`).join('')} strokeWidth={2} /></g>)}
          {/* kepala: empat kuntum */}
          <g transform="translate(530 440)">
            {[0, 90, 180, 270].map((a) => (
              <g key={a} transform={lobe(a)}><path d="M0 -20C-110 -60 -96 -196 0 -196C96 -196 110 -60 0 -20ZM0 -66C44 -84 44 -154 0 -154C-44 -154 -44 -84 0 -66Z" fillRule="evenodd" fill="url(#met)" />
                <path d={Array.from({length: 11}, (_, k) => `M${44 + k * 3} ${-150 + k * 9}l${22 - k} ${4}`).join('')} strokeWidth={2.2} fill="none" /><circle cx={0} cy={-206} r={13} fill="url(#met)" /></g>
            ))}
            <circle r={44} fill="url(#met)" /><circle r={30} fill="none" strokeWidth={2.5} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -8L5 -26L0 -30L-5 -26Z" fill={INK} strokeWidth={1} transform={`rotate(${i * 30 + t * 30})`} />)}
          </g>
        </g>
        {/* kilauan */}
        <rect x={694} y={414} width={822} height={16} fill="url(#swp)" /><g transform="translate(530 440)" fill="none" stroke="url(#swp)"><circle r={176} stroke="none" /></g>
        <rect x={360} y={300} width={340} height={280} fill="url(#swp)" opacity={0.28} /><rect x={1292} y={474} width={176} height={84} fill="url(#swp)" opacity={0.6} />
        {/* garis hiasan bawah kosong */}
        <path d="M420 716H1500" stroke={INK} strokeWidth={3} /><path d="M960 700l16 16l-16 16l-16 -16Z" fill={INK} transform={`rotate(${t * 90} 960 716)`} />
      </svg>
    </AbsoluteFill>
  );
};
