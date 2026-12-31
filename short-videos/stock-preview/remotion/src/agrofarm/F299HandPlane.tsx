import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ketam kayu meluncur di atas papan walnut; tatal nipis melingkar keluar dari mulut ketam, tergulung dan terbang; urat kayu segar muncul di belakang. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const rnd = mulberry32(299);
const GR = Array.from({length: 44}, () => ({y: rnd(), x: rnd() * W, l: 260 + rnd() * 800, a: rnd() * 5 - 2.5, o: 0.12 + rnd() * 0.35}));
const TOP = 742, X0 = 430, X1 = 1380;
const spiral = (turns: number, r0: number, r1: number, n = 60) => Array.from({length: n + 1}, (_, i) => { const q = i / n, a = q * turns * TAU, r = r0 + (r1 - r0) * q; return [Math.cos(a) * r, Math.sin(a) * r]; });
const CURL = Array.from({length: 17}, () => ({x: 60 + rnd() * 1800, y: 930 + rnd() * 110, s: 0.5 + rnd() * 0.7, a: rnd() * 360, k: 1.6 + rnd() * 1.2, f: rnd() > 0.5 ? 1 : -1}));
const DUST = Array.from({length: 60}, () => ({x: rnd() * W, y: rnd() * 740, r: 1 + rnd() * 2.6, p: rnd()}));
const Curl: React.FC<{turns: number; r: number; w: number}> = ({turns, r, w}) => { const p = spiral(turns, r * 0.24, r), up = p.map(([x, y]) => `${x.toFixed(1)} ${(y - w * 0.3).toFixed(1)}`), dn = p.map(([x, y]) => `${(x + w * 0.35).toFixed(1)} ${(y + w * 0.3).toFixed(1)}`); return <g>{p.slice(1).map((_, i) => { const a = ((i + 0.5) / 60) * turns * TAU, l = 0.5 + 0.5 * Math.sin(a - 0.8); return <path key={i} d={`M${up[i]}L${up[i + 1]}L${dn[i + 1]}L${dn[i]}Z`} fill={`rgb(${Math.round(196 + 58 * l)},${Math.round(140 + 78 * l)},${Math.round(78 + 82 * l)})`} stroke={`rgb(${Math.round(196 + 58 * l)},${Math.round(140 + 78 * l)},${Math.round(78 + 82 * l)})`} strokeWidth={1.4} />; })}<path d={`M${up.join('L')}`} stroke="#fff3d6" strokeWidth={2.6} fill="none" opacity={0.85} /></g>; };

export const F299HandPlane: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.3) % 1;
  // tolak ke kanan 0.06..0.6, angkat dan balik 0.68..0.96
  const go = ss((t - 0.05) / 0.56), rt = ss((t - 0.68) / 0.27), x = X0 + (X1 - X0) * (go - rt), up = Math.sin(Math.min(1, Math.max(0, (t - 0.66) / 0.31)) * Math.PI) ** 0.8 * 74, tilt = -up * 0.05;
  const grow = ss((t - 0.05) / 0.56), fly = Math.max(0, (t - 0.62) / 0.32), fresh = 1 - ss((t - 0.88) / 0.12);
  const cutX = x - 20;
  return (
    <AbsoluteFill style={{background: '#3a2213'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k299" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6c987" /><stop offset=".4" stopColor="#b87a44" /><stop offset="1" stopColor="#45291a" /></linearGradient>
          <linearGradient id="t299" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5683a" /><stop offset="1" stopColor="#6f4022" /></linearGradient>
          <linearGradient id="n299" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0be7c" /><stop offset="1" stopColor="#c98a4a" /></linearGradient>
          <linearGradient id="e299" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4726" /><stop offset="1" stopColor="#4a2713" /></linearGradient>
          <linearGradient id="b299" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a4a24" /><stop offset=".25" stopColor="#6b3417" /><stop offset="1" stopColor="#3d1b0b" /></linearGradient>
          <linearGradient id="m299" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#a9b2b8" /><stop offset="1" stopColor="#5e686f" /></linearGradient>
          <linearGradient id="g299" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe6a8" /><stop offset=".5" stopColor="#d9a038" /><stop offset="1" stopColor="#8a5a14" /></linearGradient>
          <radialGradient id="l299" cx=".12" cy=".05" r=".9"><stop offset="0" stopColor="#fff2cc" stopOpacity=".75" /><stop offset=".6" stopColor="#ffd890" stopOpacity=".1" /><stop offset="1" stopColor="#ffd890" stopOpacity="0" /></radialGradient>
          <radialGradient id="s299"><stop offset="0" stopColor="#1a0c04" stopOpacity=".7" /><stop offset="1" stopColor="#1a0c04" stopOpacity="0" /></radialGradient>
          <clipPath id="c299"><path d={`M0 ${TOP}H${W}V${TOP + 60}H0Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#k299)" />
        {/* latar kabur: tingkap + alat */}
        <g opacity={0.5}><rect x={110} y={-30} width={380} height={420} rx={8} fill="#fff0c4" /><path d="M300 -30V390M110 180H490" stroke="#a5703f" strokeWidth={20} /></g>
        <g opacity={0.28} fill="#2b150a"><rect x={1180} y={130} width={640} height={26} rx={8} />{[1240, 1330, 1420, 1510, 1600, 1700].map((q, i) => <g key={q}><rect x={q - 9} y={150} width={18} height={90 + (i % 3) * 34} rx={7} /><path d={`M${q - 22} ${240 + (i % 3) * 34}h44l${i % 2 ? -8 : 4} ${90 + (i % 2) * 40}h-${i % 2 ? 28 : 52}Z`} /></g>)}</g>
        <rect width={W} height={H} fill="url(#l299)" opacity={0.85 + 0.1 * wave(t0, 1)} />
        {/* bangku */}
        <rect y={890} width={W} height={190} fill="#4a2a17" /><path d="M0 892H1920" stroke="#9a6236" strokeWidth={5} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${(i * 311) % 1700} ${908 + ((i * 47) % 160)}q200 ${(i % 3) * 5 - 5} ${260 + (i % 4) * 90} 0`} stroke="#6f4326" strokeWidth={3} fill="none" opacity={0.6} />)}
        {/* papan: muka atas + tepi */}
        <ellipse cx={960} cy={900} rx={960} ry={22} fill="url(#s299)" />
        <rect x={-20} y={TOP} width={W + 40} height={54} fill="url(#t299)" />
        <g clipPath="url(#c299)">
          {/* jalur segar yang diketam */}
          <rect x={X0 - 60} y={TOP + 3} width={Math.max(0, (rt > 0 ? X1 : x) - 40 - X0 + 60)} height={48} fill="url(#n299)" opacity={fresh * Math.min(1, t * 16)} />
          {GR.map((g, i) => <path key={i} d={`M${g.x - 200} ${TOP + 4 + g.y * 48}q${g.l / 2} ${g.a} ${g.l} 0`} stroke={i % 2 ? '#4f2a12' : '#8f5a30'} strokeWidth={2.4} fill="none" opacity={g.o} />)}
        </g>
        <path d={`M0 ${TOP + 1}H${W}`} stroke="#ffd9a0" strokeWidth={3} opacity={0.6} /><rect x={-20} y={TOP + 54} width={W + 40} height={98} fill="url(#e299)" />
        {GR.slice(0, 24).map((g, i) => <path key={i} d={`M${g.x - 300} ${TOP + 60 + g.y * 84}q${g.l / 2} ${g.a * 3} ${g.l} 0`} stroke="#2f1609" strokeWidth={3} fill="none" opacity={g.o + 0.1} />)}
        {[520, 1290].map((q, i) => <g key={q} transform={`translate(${q} ${TOP + 104})`}>{[30, 21, 12, 5].map((r) => <ellipse key={r} rx={r * 1.7} ry={r * 0.8} fill="none" stroke="#2f1609" strokeWidth={3} opacity={0.6} data-i={i} />)}</g>)}
        {/* tatal di lantai bangku */}
        {CURL.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a}) scale(${c.s * c.f} ${c.s})`}><Curl turns={c.k} r={42} w={34} /></g>)}
        {/* bayang ketam */}
        <ellipse cx={x + 20} cy={TOP + 26} rx={330} ry={20} fill="url(#s299)" opacity={1 - up / 130} />
        {/* tatal yang tergulung keluar dari mulut */}
        {grow > 0.02 && fly < 1 && (() => { const g = fly > 0 ? 1 : grow, r = 18 + 56 * g, cx = x + 46 + 26 * g + fly * 260, cy = TOP - 128 - 104 * g + (fly > 0 ? -fly * 260 + fly * fly * 760 : 0); return <g opacity={Math.min(1, grow * 9, (1 - fly) * 7)}>{fly < 0.1 && <path opacity={1 - fly * 10} d={`M${x + 12} ${TOP - 96}C${x + 22} ${TOP - 130} ${cx - r - 14} ${cy + r * 0.9} ${cx - r + 4} ${cy + 6}`} stroke="#eec288" strokeWidth={24} fill="none" strokeLinecap="round" />}<g transform={`translate(${cx} ${cy}) rotate(${-g * 420 - fly * 500})`}><Curl turns={1.2 + 2.2 * g} r={r} w={36} /></g></g>; })()}
        {/* ketam */}
        <g transform={`translate(${x} ${TOP - up}) rotate(${tilt})`}>
          {/* pemegang belakang */}
          <path d="M-262 -108C-276 -170 -262 -232 -214 -262C-190 -276 -160 -262 -168 -240C-196 -214 -196 -160 -168 -108Z" fill="url(#b299)" stroke="#2a1006" strokeWidth={4} /><path d="M-248 -120C-258 -176 -244 -226 -208 -248" stroke="#c98450" strokeWidth={7} fill="none" strokeLinecap="round" />
          {/* badan */}
          <path d="M-318 0V-84C-318 -106 -306 -114 -286 -114H-42L-8 -30H22L-6 -114H272C312 -114 330 -92 330 -60V0Z" fill="url(#b299)" stroke="#2a1006" strokeWidth={4} strokeLinejoin="round" /><path d="M-306 -96C-302 -106 -292 -106 -280 -106H-50M10 -106H268C300 -106 316 -90 320 -66" stroke="#d08c56" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-318 -14H330V0H-318Z" fill="#c99a3c" /><path d="M-318 -14H330" stroke="#ffe6a8" strokeWidth={3} />
          {[-250, -150, 90, 210].map((q, i) => <path key={q} d={`M${q} -84q60 ${i % 2 ? 10 : -8} 110 0`} stroke="#2a1006" strokeWidth={3} fill="none" opacity={0.5} />)}
          {/* bilah + baji */}
          <path d="M-20 -6L-124 -262H-92L6 -10Z" fill="url(#m299)" stroke="#2f383e" strokeWidth={3} /><path d="M-112 -250L-14 -14" stroke="#fff" strokeWidth={4} opacity={0.8} /><path d="M-40 -92L-86 -206L-52 -214L-8 -92Z" fill="url(#g299)" stroke="#5a3a0c" strokeWidth={3} /><circle cx={-52} cy={-160} r={14} fill="#8a5a14" stroke="#ffe6a8" strokeWidth={4} /><path d="M-60 -160H-44" stroke="#ffe6a8" strokeWidth={4} />
          {/* tombol hadapan */}
          <path d="M190 -112C196 -134 206 -142 204 -160C180 -172 178 -212 214 -222C252 -230 280 -200 262 -172C254 -160 240 -160 240 -150C240 -138 252 -130 254 -112Z" fill="url(#b299)" stroke="#2a1006" strokeWidth={4} /><path d="M196 -186C196 -204 212 -212 228 -210" stroke="#dc9a64" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t0, 1, d.p) * 30} cy={d.y + wave(t0, 1, d.p * 3) * 30} r={d.r} fill="#fff0c4" opacity={0.28 + 0.26 * wave(t0, 2, d.p * 7)} />)}
      </svg>
    </AbsoluteFill>
  );
};
