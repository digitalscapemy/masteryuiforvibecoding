import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Siluet senja paras air: rakit dibina dari wang kertas dengan tiang layar koyak, dikelilingi sirip jerung. */
const INK = '#0b1a33', r = mulberry32(77), HZ = 560;
const GLIT = Array.from({length: 120}, () => { const v = r() ** 1.4; return {x: 960 + (r() - 0.5) * (140 + v * 900), y: HZ + 8 + v * 480, l: 14 + v * 90 + r() * 40, p: r(), k: 1 + Math.floor(r() * 3)}; });
const FIN = [0, 0.27, 0.5, 0.76];
const sea = (y: number, a: number, L: number, o: number) => { let d = `M${-L + o} ${y}`; for (let x = -L; x < W + L; x += L) d += `q${L / 4} ${-a} ${L / 2} 0t${L / 2} 0`; return d + `V1120H${-L}Z`; };

export const W141LoanSharkFin: React.FC = () => {
  const t = useT(), bob = wave(t, 2) * 9, ro = wave(t, 1, 0.1) * 2.6 + wave(t, 2, 0.2) * 1.2;
  const fins = FIN.map((p) => { const a = TAU * (t + p), z = Math.sin(a), v = Math.cos(a + Math.PI / 2 + 0.0001); return {x: 960 + Math.cos(a) * 640, y: 800 + z * 150, s: 0.72 + 0.46 * (z + 1) * 0.5 + (p === 0 ? 0.15 : 0), d: -Math.sin(a) >= 0 ? 1 : -1, w: Math.max(0.5, Math.abs(Math.sin(a))), z, v, p}; }).sort((m, n) => m.z - n.z);
  const Fin: React.FC<{f: typeof fins[number]}> = ({f}) => <g transform={`translate(${f.x} ${f.y + wave(t, 3, f.p) * 5}) scale(${f.s * f.d} ${f.s})`}>
    <g transform={`scale(${f.w} 1)`}><path d="M-86 8C-50 -30 -20 -120 34 -150C26 -104 36 -40 66 8Z" fill={INK} /><path d="M-70 -4C-40 -40 -14 -112 26 -138" stroke="#ff9a62" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} /><path d={`M-250 10C-236 -10 -226 -40 ${-216 + wave(t, 6, f.p) * 8} -64C-206 -40 -204 -10 -196 10Z`} fill={INK} /></g>
    <path d={`M${110 * f.w} 12Q0 -8 ${-130 * f.w} 12`} stroke="#ffd9a0" strokeWidth={7} fill="none" strokeLinecap="round" />{[0, 1, 2].map((i) => { const u = (t * 5 + i / 3) % 1; return <path key={i} d={`M${(60 - u * 340) * f.w} ${14 + u * 14}q-40 -10 -90 0`} stroke="#ffc58a" strokeWidth={6 * (1 - u)} fill="none" strokeLinecap="round" opacity={0.8} />; })}
    <path d={`M-90 16H70L30 90L-10 60L-50 74Z`} fill={INK} opacity={0.35} /></g>;
  return (
    <AbsoluteFill style={{background: '#ff9a5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23306b" /><stop offset=".35" stopColor="#8a4778" /><stop offset=".7" stopColor="#f0704f" /><stop offset="1" stopColor="#ffc46b" /></linearGradient>
          <linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f58a55" /><stop offset=".25" stopColor="#a8505f" /><stop offset=".6" stopColor="#3d2f62" /><stop offset="1" stopColor="#0f1c3d" /></linearGradient>
          <radialGradient id="su"><stop offset="0" stopColor="#fff3cf" /><stop offset=".42" stopColor="#ffd98a" /><stop offset=".45" stopColor="#ffb765" stopOpacity=".55" /><stop offset="1" stopColor="#ff8a55" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={HZ + 4} fill="url(#sk)" /><circle cx={960} cy={HZ - 20} r={360} fill="url(#su)" />
        {[[260, 150, 1.3, 0], [1560, 110, 1.5, 0.3], [900, 90, 0.9, 0.6], [1250, 260, 1, 0.8], [520, 310, 1.1, 0.45]].map(([x, y, s, p], i) => <path key={i} transform={`translate(${x + wave(t, 1, p) * 34} ${y}) scale(${s} 1)`} d="M-220 0C-120 -22 -40 -10 30 -20S200 -14 240 0C140 14 -120 16 -220 0Z" fill={i % 2 ? '#ffab7a' : '#5b3a78'} opacity={0.55} />)}
        <rect y={HZ} width={W} height={H - HZ} fill="url(#se)" />
        {GLIT.map((g, i) => <path key={i} d={`M${g.x - g.l / 2} ${g.y}h${g.l}`} stroke="#ffe0a0" strokeWidth={3 + (g.y - HZ) / 110} strokeLinecap="round" opacity={0.75 * Math.max(0, wave(t, g.k + 1, g.p)) * (1 - (g.y - HZ) / 620)} />)}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={sea(620 + i * 46, 7 + i * 3, [240, 320, 384, 480, 640][i], ((i % 2 ? 1 - t : t) * [240, 320, 384, 480, 640][i]) % [240, 320, 384, 480, 640][i])} fill="#2b2552" opacity={0.13} />)}
        {fins.filter((f) => f.z < 0).map((f) => <Fin key={f.p} f={f} />)}
        {/* rakit */}
        <g transform={`translate(960 ${800 + bob}) rotate(${ro})`}>
          <path d="M-270 34H270L190 120L60 80L-70 112L-200 76Z" fill={INK} opacity={0.4} />
          {[0, 1, 2].map((j) => <g key={j}>{Array.from({length: 5 - (j === 2 ? 1 : 0)}, (_, i) => { const x = -262 + i * 106 + (j === 1 ? 14 : j === 2 ? 52 : 0), y = 10 - j * 24; return <g key={i}><rect x={x} y={y} width={102} height={24} rx={4} fill={INK} /><path d={`M${x + 5} ${y + 2}h92`} stroke="#ff9a62" strokeWidth={4} opacity={0.8} /><rect x={x + 41} y={y} width={20} height={24} fill="#ff9a62" opacity={0.55} /></g>; })}</g>)}
          <path d="M-8 -38V-340" stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d={`M4 -330C${90 + wave(t, 2) * 16} -310 ${150 + wave(t, 2) * 20} -250 ${176 + wave(t, 2) * 14} -150L148 -166L136 -128L108 -152L88 -112L58 -140L4 -118Z`} fill={INK} /><path d={`M4 -330C${90 + wave(t, 2) * 16} -310 ${150 + wave(t, 2) * 20} -250 ${176 + wave(t, 2) * 14} -150`} stroke="#ff9a62" strokeWidth={6} fill="none" /><path d="M60 -240l34 14l-14 30ZM50 -186l22 6" fill="#e0684e" stroke="#e0684e" strokeWidth={3} /><circle cx={92} cy={-212} r={0} />
          <path d={`M-8 -340C${-40 + wave(t, 5) * 8} -352 -60 ${-330 + wave(t, 5, 0.2) * 8} -92 -344L-88 -316C-60 -306 -40 -322 -8 -314Z`} fill="#e0463c" />
          <g transform="translate(-140 -40)"><path d="M-52 0C-66 -40 -30 -70 -18 -80C-24 -92 -34 -100 -28 -106H28C34 -100 24 -92 18 -80C30 -70 66 -40 52 0Z" fill={INK} /><path d="M-46 -20C-46 -46 -26 -64 -16 -76" stroke="#ff9a62" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cy={-34} r={17} fill="none" stroke="#ff9a62" strokeWidth={5} /></g>
        </g>
        {fins.filter((f) => f.z >= 0).map((f) => <Fin key={f.p} f={f} />)}
        <path d={sea(1000, 26, 640, (t * 640) % 640)} fill="#0f1c3d" opacity={0.75} /><path d={sea(1045, 20, 480, 480 - ((t * 480) % 480))} fill={INK} />
      </svg>
    </AbsoluteFill>
  );
};
