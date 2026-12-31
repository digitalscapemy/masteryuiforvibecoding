import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Masjid kecil atas tongkang belayar di sungai Artik menuju Inuvik: ais hanyut, hutan spruce dan tundra bergerak parallax. */
const r = mulberry32(150);
const PER = 1920; // satu ulangan lapisan
const rep = (node: (k: number) => React.ReactNode) => [0, 1].map((k) => <g key={k} transform={`translate(${k * PER} 0)`}>{node(k)}</g>);
const hill = (y: number, a: number, n: number, ph: number) => { let d = `M0 ${y + a * Math.sin(ph)}`; for (let i = 1; i <= 48; i++) { const x = (i / 48) * PER; d += `L${x.toFixed(0)} ${(y + a * Math.sin((i / 48) * TAU * n + ph) + a * 0.45 * Math.sin((i / 48) * TAU * (n * 2 + 1) + ph * 2) - a * 0.45 * Math.sin(ph * 2)).toFixed(1)}`; } return d + `V900H0Z`; };
const spr = (n: number, y: number, s0: number, s1: number) => Array.from({length: n}, (_, i) => ({x: 40 + ((i + r() * 0.8) / n) * (PER - 80), y: y + r() * 18, s: s0 + r() * (s1 - s0), k: r()}));
const S1 = spr(46, 690, 0.32, 0.56), S2 = spr(26, 748, 0.6, 1.05);
const ice = (n: number, y0: number, y1: number, s: number) => Array.from({length: n}, (_, i) => ({x: 90 + ((i + r() * 0.6) / n) * (PER - 200), y: y0 + r() * (y1 - y0), w: (60 + r() * 100) * s, p: r(), k: r()}));
const I1 = ice(9, 800, 826, 0.6), I2 = ice(4, 962, 984, 0.95), I3 = ice(3, 1042, 1062, 1.35);
const Spruce: React.FC<{x: number; y: number; s: number; c: [string, string]}> = ({x, y, s, c}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-5 0V-26H5V0Z" fill="#4a3a3a" /><path d="M0 -168L20 -122H12L32 -80H20L44 -22H-44L-20 -80H-32L-12 -122H-20Z" fill={c[0]} /><path d="M0 -168L20 -122H12L32 -80H20L44 -22H0Z" fill={c[1]} /><path d="M0 -168L20 -122H8L0 -134L-8 -122H-20ZM-32 -80L-12 -122L0 -104L-14 -84ZM-44 -22L-20 -80L-2 -52L-22 -34Z" fill="#f4faff" /></g>;
const Ice: React.FC<{x: number; y: number; w: number; p: number; k: number; t: number}> = ({x, y, w, p, k, t}) => { const b = wave(t, 2, p) * 3; return <g transform={`translate(${x} ${y + b})`}><path d={`M${-w} 4L${-w * 0.7} ${w * 0.24}L${w * 0.5} ${w * 0.28}L${w} 4Z`} fill="#5fa8c8" opacity={0.8} /><path d={`M${-w} 4L${-w * 0.62} ${-w * 0.2}L${-w * 0.1} ${-w * (0.24 + k * 0.16)}L${w * 0.44} ${-w * 0.17}L${w} 4L${w * 0.4} ${w * 0.12}L${-w * 0.5} ${w * 0.11}Z`} fill="#ffffff" /><path d={`M${-w * 0.1} ${-w * (0.24 + k * 0.16)}L${w * 0.44} ${-w * 0.17}L${w} 4L${w * 0.4} ${w * 0.12}L${w * 0.06} ${w * 0.02}Z`} fill="#cbe6f4" /></g>; };

export const M150ArcticBarge: React.FC = () => {
  const t = useT();
  const sc = (n: number) => `translate(${-((t * n) % 1) * PER} 0)`;
  const bob = wave(t, 2) * 6, tilt = wave(t, 2, 0.2) * 0.55;
  return (
    <AbsoluteFill style={{background: '#f3d9c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f8fc0" /><stop offset="0.5" stopColor="#b5cfe0" /><stop offset="1" stopColor="#ffd9ae" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc0d6" /><stop offset="0.35" stopColor="#3f8fb4" /><stop offset="1" stopColor="#164a74" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe9b0" /><stop offset="1" stopColor="#f4cf7c" /></linearGradient>
          <radialGradient id="sn"><stop offset="0" stopColor="#fff7dc" /><stop offset="0.2" stopColor="#ffe9b0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd08a" stopOpacity="0" /></radialGradient>
          <radialGradient id="sm"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={300} cy={560} r={330} fill="url(#sn)" /><circle cx={300} cy={560} r={52} fill="#fff6d8" />
        {/* jalur aurora pucat siang + awan nipis */}
        {[[240, 0.1, 30], [330, 0.5, 24], [150, 0.8, 22]].map(([y, p, a], i) => <path key={i} d={`M-60 ${y + wave(t, 1, p) * 9}Q480 ${y - a * 2} 960 ${y + wave(t, 1, p + 0.3) * 9}T1980 ${y - a}V${y - a + 20}Q1440 ${y + a + 26} 960 ${y + 22}T-60 ${y + 20}Z`} fill="#fff" opacity={0.32} />)}
        {/* angsa berbaris V */}
        <g transform={`translate(${wave(t, 1) * 60} ${wave(t, 1, 0.25) * 14})`}>{Array.from({length: 9}, (_, i) => { const k = i - 4, f = wave(t, 8, Math.abs(k) * 0.12) * 15; return <path key={i} d={`M-30 ${-f}Q-12 -8 0 0Q12 -8 30 ${-f}Q12 1 4 7H-4Q-12 1 -30 ${-f}Z`} fill="#33475f" transform={`translate(${1290 - Math.abs(k) * 62} ${170 + k * 27}) scale(${0.95 - Math.abs(k) * 0.05})`} />; })}</g>
        {/* pergunungan jauh: ulangan satu */}
        <g transform={sc(1)}>{rep(() => <g><path d={`M0 640L160 500L250 560L430 420L560 540L690 480L860 610L1040 520L1180 580L1370 440L1500 560L1660 490L1920 640V760H0Z`} fill="#8fabc6" /><path d="M430 420L560 540L500 552L456 500L420 540L372 466ZM160 500L250 560L206 566L170 534L132 548L120 536ZM1370 440L1500 560L1440 552L1392 500L1356 540L1310 494ZM690 480L770 542L716 548L690 520L650 534L628 508ZM1660 490L1740 530L1690 540L1660 522L1616 534L1590 520Z" fill="#f4faff" /></g>)}</g>
        <g transform={sc(1)}>{rep(() => <g><path d={hill(676, 22, 2, 0.7)} fill="#dfe9f0" /><path d={hill(706, 12, 3, 2)} fill="#b9c79c" opacity={0.8} />{S1.map((s, i) => <Spruce key={i} {...s} c={['#4f7f7c', '#3c6668']} />)}</g>)}</g>
        <g transform={sc(2)}>{rep(() => <g><path d={hill(752, 13, 3, 1.1)} fill="#e9f1f5" /><path d={hill(772, 8, 4, 0.4)} fill="#c98f5a" opacity={0.75} />{S2.map((s, i) => <Spruce key={i} {...s} c={['#2f6660', '#1f4a4c']} />)}
          {[300, 1290].map((x, i) => <g key={x} transform={`translate(${x} 764)`}><rect x={-44} y={-52} width={88} height={52} fill={i ? '#c8483c' : '#3f7fa8'} /><path d="M-56 -50L0 -92L56 -50Z" fill="#f4faff" /><rect x={-28} y={-38} width={20} height={20} fill="#ffd77a" /><rect x={8} y={-38} width={20} height={38} fill="#6b3f2a" /><path d="M24 -70V-96H36V-62Z" fill="#6b5a5a" /></g>)}</g>)}</g>
        {/* sungai */}
        <rect y={778} width={W} height={310} fill="url(#wt)" />
        {[[792, 2, 3], [830, 2, 4], [880, 3, 5], [936, 3, 6], [1000, 4, 7], [1056, 4, 9]].map(([y, n, w], j) => <g key={j} transform={sc(n)}>{rep(() => <path d={Array.from({length: 12}, (_, i) => `M${i * 160 + ((i * 67 + j * 41) % 70)} ${y + ((i * 13) % 14)}q${20 + (i % 3) * 9} ${-w} ${40 + (i % 3) * 18} 0t${40 + (i % 3) * 18} 0`).join('')} stroke={j % 2 ? '#e8f7ff' : '#1f5f8a'} strokeWidth={w * 0.8} fill="none" strokeLinecap="round" opacity={0.42} />)}</g>)}
        <g transform={sc(2)}>{rep(() => I1.map((q, i) => <Ice key={i} {...q} t={t} />))}</g>
        {/* tongkang + masjid */}
        <g transform={`translate(740 ${876 + bob}) rotate(${tilt})`}>
          <path d="M-480 42Q-60 78 420 40L380 92Q-60 118 -440 90Z" fill="#0f3a5c" opacity={0.45} />
          <path d="M-470 -44H452L404 44H-424Z" fill="#b8402f" /><path d="M-470 -44H452L444 -28H-462Z" fill="#f6f0e2" /><path d="M-440 14H420L404 44H-424Z" fill="#7a2620" />{Array.from({length: 11}, (_, i) => <circle key={i} cx={-400 + i * 80} cy={-8} r={11} fill="#2a2a33" stroke="#e08a5c" strokeWidth={4} />)}
          <path d="M-430 -58H410V-44H-430Z" fill="#8a5f3c" />{Array.from({length: 21}, (_, i) => <path key={i} d={`M${-425 + i * 41} -58V-44`} stroke="#5f3e26" strokeWidth={3} />)}
          {/* bongkah alas */}{[-190, -40, 110, 240].map((x) => <rect key={x} x={x} y={-76} width={48} height={20} fill="#5f3e26" />)}
          <path d="M-220 -76V-250H300V-76Z" fill="url(#wl)" /><path d="M220 -76V-250H300V-76Z" fill="#dba94e" opacity={0.6} />{Array.from({length: 8}, (_, i) => <path key={i} d={`M-220 ${-96 - i * 20}H300`} stroke="#d9a94c" strokeWidth={2.4} opacity={0.55} />)}
          <path d="M-246 -246L-190 -312H270L326 -246Z" fill="#33607c" /><path d="M-190 -312H270L282 -298H-202Z" fill="#f4faff" /><path d="M-190 -312Q-120 -330 -40 -318T130 -320T270 -312V-302Q200 -292 120 -300T-60 -298T-190 -302Z" fill="#fff" />
          {[-176, -98, 150, 228].map((x, i) => <g key={x}><path d={`M${x - 23} -112V-176Q${x - 20} -204 ${x} -216Q${x + 20} -204 ${x + 23} -176V-112Z`} fill="#fff" /><path d={`M${x - 16} -118V-174Q${x - 13} -196 ${x} -206Q${x + 13} -196 ${x + 16} -174V-118Z`} fill="#ffbf5a" opacity={0.86 + 0.14 * wave(t, 2, i / 4)} /><path d={`M${x} -206V-118M${x - 16} -160H${x + 16}`} stroke="#fff" strokeWidth={4} /></g>)}
          <path d="M-30 -76V-270L26 -326L82 -270V-76Z" fill="#fff3cf" /><path d="M-46 -262L26 -338L98 -262" stroke="#33607c" strokeWidth={15} fill="none" strokeLinejoin="round" /><path d="M-6 -76V-190Q0 -230 26 -244Q52 -230 58 -190V-76Z" fill="#2f7a68" /><path d="M26 -244V-76M-6 -150H58" stroke="#f6d27a" strokeWidth={4} />
          <path d="M-8 -338V-364H60V-338Z" fill="#fff" transform="translate(0 4)" /><path d="M-10 -360C-30 -396 2 -420 26 -446C50 -420 82 -396 62 -360Z" fill="#f2b233" /><path d="M-2 -366C-14 -392 6 -408 18 -424C8 -400 4 -384 8 -366Z" fill="#fff0b8" opacity={0.8} /><path d="M26 -446V-470" stroke="#c9852a" strokeWidth={5} /><path d="M40 -494A17 17 0 1 1 12 -494A15 14 0 0 0 40 -494Z" fill="#f2b233" />
          {/* menara kecil */}
          <path d="M-330 -58V-330H-278V-58Z" fill="url(#wl)" /><path d="M-296 -58V-330H-278V-58Z" fill="#dba94e" opacity={0.6} /><path d="M-342 -300H-266V-284H-342Z" fill="#33607c" /><path d="M-326 -330V-376H-282V-330Z" fill="#fff3cf" /><path d="M-314 -334V-358Q-304 -372 -294 -358V-334Z" fill="#33607c" /><path d="M-334 -374L-304 -440L-274 -374Z" fill="#f2b233" /><path d="M-304 -440V-456" stroke="#c9852a" strokeWidth={5} /><path d="M-293 -474A13 13 0 1 1 -315 -474A11 11 0 0 0 -293 -474Z" fill="#f2b233" />{[-130, -200].map((y) => <path key={y} d={`M-313 ${y}V${y - 26}Q-304 ${y - 40} -295 ${y - 26}V${y}Z`} fill="#ffbf5a" />)}
          {/* tali pengikat */}
          <path d="M-410 -58L-246 -246M400 -58L326 -246" stroke="#4a4a52" strokeWidth={4} /><path d="M-370 -60Q-352 -110 -326 -60M352 -60v-34h36v34Z" fill="#c98a4a" stroke="#6b4426" strokeWidth={3} />
        </g>
        {/* bot tunda */}
        <g transform={`translate(1560 ${896 + wave(t, 2, 0.12) * 6}) rotate(${wave(t, 2, 0.35) * 0.9}) scale(-1 1)`}><path d="M-150 28Q0 52 168 26L140 66Q0 80 -130 62Z" fill="#0f3a5c" opacity={0.45} /><path d="M-160 -40H-60L-40 -22H172L142 34H-132Z" fill="#23536e" /><path d="M-160 -40H-60L-40 -22H172L166 -10H-46L-64 -28H-156Z" fill="#f6f0e2" /><path d="M-30 -22V-104H70V-22Z" fill="#fdf7e8" /><path d="M-42 -104H84V-118H-42Z" fill="#b8402f" />{[-18, 14, 46].map((x) => <rect key={x} x={x} y={-92} width={22} height={28} fill="#7fc0dc" />)}<path d="M84 -22V-128H112V-22Z" fill="#b8402f" /><path d="M84 -108H112V-94H84Z" fill="#f6f0e2" /><path d={`M172 -14Q${280} ${30 + bob} 372 ${-26 + bob - wave(t, 2, 0.12) * 6}`} stroke="#3a3a42" strokeWidth={6} fill="none" /></g>
        {Array.from({length: 10}, (_, i) => { const p = (t * 3 + i / 10) % 1; return <ellipse key={i} cx={1462 - p * 330 + Math.sin(p * 7 + i) * 9} cy={758 - p * 210} rx={16 + p * 74} ry={13 + p * 46} fill="url(#sm)" opacity={Math.sin(p * Math.PI) * 0.8} />; })}
        {/* ombak haluan */}
        {[0, 1, 2, 3].map((i) => { const p = (t * 4 + i / 4) % 1; return <path key={i} d={`M${1760 - p * 150} ${934 + p * 26}q-50 -16 -110 -2`} stroke="#f4fcff" strokeWidth={9 * (1 - p) + 2} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI)} />; })}{[0, 1, 2, 3, 4].map((i) => { const p = (t * 4 + i / 5) % 1; return <path key={'b' + i} d={`M${270 - p * 280} ${934 + (i % 2) * 14}q-34 -12 -78 0`} stroke="#f4fcff" strokeWidth={8 * (1 - p) + 2} fill="none" strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.85} />; })}
        <g transform={sc(3)}>{rep(() => I2.map((q, i) => <Ice key={i} {...q} t={t} />))}</g><g transform={sc(4)}>{rep(() => I3.map((q, i) => <Ice key={i} {...q} t={t} />))}</g>
      </svg>
    </AbsoluteFill>
  );
};
