import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Bot penyelamat meloncat di atas ombak; setiap lapis laut bergerak tepat satu panjang gelombang. */
const sea = (y: number, a: number, wl: number, sh: number, a2: number) => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 20) d += `L${x} ${(y + a * Math.sin(TAU * ((x + sh) / wl)) + a2 * Math.sin(TAU * ((2 * (x + sh)) / wl) + 1)).toFixed(1)}`; return d + `L${W} ${H}Z`; };
const DROPS = L(46, 12, (r) => [r(), r(), r(), 2 + Math.floor(r() * 2)]);
export const D004RescueBoat: React.FC = () => {
  const t = useT(), b = wave(t, 4), pit = -7 + 6 * wave(t, 4, 0.2), y = 700 - 26 * b;
  return (
    <Sv bg="#f8c58a">
      <defs><G id="sky" v s="0 #2b7f95, .5 #7fc0b9, .85 #f9dda5, 1 #f7b87a" /><G id="s1" v s="0 #3c9ba0, 1 #1c6677" /><G id="s2" v s="0 #1f7f8c, 1 #0f4b60" /><G id="s3" v s="0 #12647a, 1 #072f45" /><G id="hull" v s="0 #ff8a3c, 1 #d6491c" /></defs>
      <rect width={W} height={700} fill="url(#sky)" /><circle cx={420} cy={545} r={86} fill="#fff1c9" />
      {[[300, 170, 1.2], [900, 110, 0.8], [1560, 210, 1.4]].map(([x, yy, s], i) => <path key={i} transform={`translate(${mod(x / 2400 - t) * 2400 - 240} ${yy}) scale(${s})`} d="M-170 24Q-168 -6 -120 -4Q-100 -48 -40 -34Q0 -70 52 -34Q100 -44 116 -4Q170 -6 170 24Z" fill="#fff" opacity={0.55} />)}
      <path d="M1180 612L1300 540L1380 566L1500 470L1640 548L1740 520L1920 590V640H1180Z" fill="#4d8f98" opacity={0.7} />
      <path d={sea(620, 10, 480, t * 960, 4)} fill="url(#s1)" />
      <path d={sea(690, 20, 640, t * 1920, 7)} fill="url(#s2)" />
      <g transform={`translate(1060 ${y}) rotate(${pit}) scale(1.25)`}>
        <path d="M-420 40Q-700 60 -860 130Q-620 118 -400 96Z" fill="#eafaf6" opacity={0.9} />
        <path d="M-360 -10H250Q380 -20 440 -92Q420 60 260 96H-340Q-380 60 -360 -10Z" fill="url(#hull)" /><path d="M-364 40H372Q330 84 260 96H-340Q-364 74 -364 40Z" fill="#23343f" />
        <path d="M-376 -40H236Q360 -48 436 -108Q462 -104 452 -78Q400 6 250 14H-376Q-400 -12 -376 -40Z" fill="#33464f" /><path d="M-372 -34H238Q352 -42 430 -98" stroke="#fff" strokeOpacity={0.35} strokeWidth={8} fill="none" />
        {[-300, -160, -20, 120, 240].map((x) => <path key={x} d={`M${x} -40v54`} stroke="#5a7078" strokeWidth={6} />)}
        <path d="M-120 -42V-178Q-118 -196 -98 -196H60Q80 -196 92 -178L150 -92Q158 -60 150 -42Z" fill="#f6faf7" /><path d="M20 -176H58Q68 -176 74 -166L124 -92H20Z" fill="#1d3c4c" /><rect x={-96} y={-176} width={96} height={72} rx={8} fill="#1d3c4c" /><path d={plus(14, -72, 17)} fill="#1f9d76" /><path d="M-86 -170L-50 -170L-88 -120Z" fill="#fff" opacity={0.25} />
        <path d="M-90 -196L-100 -290H40L30 -196" stroke="#33464f" strokeWidth={10} fill="none" /><rect x={-110} y={-306} width={160} height={16} rx={8} fill="#33464f" /><g transform="translate(-30 -326)"><ellipse rx={54 * Math.abs(wave(t, 5)) + 8} ry={9} fill="#e9f2ef" /></g><circle cx={34} cy={-318} r={11} fill="#59b8ff" /><circle cx={34} cy={-318} r={38} fill="#59b8ff" opacity={0.35 * (0.5 + 0.5 * wave(t, 10))} />
        <path d="M-376 -60H-330V60H-376Z" fill="#1b2830" /><path d="M-392 -96H-318V-52H-392Z" fill="#26373f" />
        <circle cx={-190} cy={-70} r={34} fill="none" stroke="#fff" strokeWidth={17} /><circle cx={-190} cy={-70} r={34} fill="none" stroke="#e2503f" strokeWidth={17} strokeDasharray="26.7 26.7" />
      </g>
      {DROPS.map((q, i) => { const p = mod(q[0] + t * 4), x0 = 1560 - q[1] * 200; return <circle key={i} cx={x0 + 160 * p - q[2] * 300 * p} cy={745 - (190 + q[1] * 200) * p * (1 - p) * 3 + 60 * p} r={(4 + q[2] * 12) * Math.sin(Math.PI * p)} fill="#f2fffb" opacity={0.85} />; })}
      <path d={sea(775, 24, 960, t * 3840, 9)} fill="url(#s2)" opacity={0.92} /><path d={sea(790, 24, 960, t * 3840, 9)} fill="none" stroke="#bfeee3" strokeWidth={5} opacity={0.5} />
      <path d={sea(905, 30, 960, t * 4800 + 200, 12)} fill="url(#s3)" /><path d={sea(922, 30, 960, t * 4800 + 200, 12)} fill="none" stroke="#7fd0cc" strokeWidth={4} opacity={0.35} />
      {[[250, 330, 0], [360, 280, 0.3], [520, 360, 0.6]].map(([x, yy, p], i) => { const f = 20 * wave(t, 6, p); return <path key={i} transform={`translate(${x + 24 * wave(t, 1, p)} ${yy + 14 * wave(t, 2, p)})`} d={`M-44 ${-f}Q-20 ${-f * 0.3 - 10} 0 4Q20 ${-f * 0.3 - 10} 44 ${-f}Q20 ${-f * 0.2} 0 14Q-20 ${-f * 0.2} -44 ${-f}Z`} fill="#fffdf4" />; })}
    </Sv>
  );
};
