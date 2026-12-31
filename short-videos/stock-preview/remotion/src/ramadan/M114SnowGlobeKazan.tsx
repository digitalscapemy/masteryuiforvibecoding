import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bebola salji berisi masjid kubah biru gaya Tatarstan: salji berpusar dalam kaca atas ambang tingkap musim sejuk. */
const CX = 1290, CY = 480, R = 390;
const r = mulberry32(17);
const FLAKES = Array.from({length: 190}, () => ({a: r(), rr: 0.12 + Math.sqrt(r()) * 0.84, y: r() * 2 - 1, k: 1 + Math.floor(r() * 2), s: 1.6 + r() * 4.2, p: r(), v: 1 + Math.floor(r() * 2)}));
const BOKEH = Array.from({length: 26}, () => ({x: r() * W, y: r() * 760, r: 18 + r() * 60, p: r(), c: ['#ffd89a', '#9fd0ff', '#ffb7a0', '#c6e8ff'][Math.floor(r() * 4)]}));
const DM = (w: number, h: number) => `M${-w} 0C${-w * 1.3} ${-h * 0.42} ${-w * 0.34} ${-h * 0.62} 0 ${-h}C${w * 0.34} ${-h * 0.62} ${w * 1.3} ${-h * 0.42} ${w} 0Z`;
const Fin: React.FC<{y: number; s: number}> = ({y, s}) => <g transform={`translate(0 ${y}) scale(${s})`}><path d="M-2 0V-26H2V0Z" fill="#f3c65a" /><circle cy={-14} r={5} fill="#ffe08a" /><path d="M10 -48A13 13 0 1 1 -6 -52A11 11 0 1 0 10 -48Z" fill="#ffd86f" /></g>;
const Minaret: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-17 0L-13 -250H13L17 0Z" fill="url(#wh)" /><path d="M-22 -170H22V-160H-22ZM-19 -250H19V-238H-19Z" fill="#dbe8f4" /><path d="M-22 -171H22V-176H-22Z" fill="#fff" />{[-60, -120, -205].map((q) => <path key={q} d={`M-5 ${q}v-20q5 -9 10 0v20Z`} fill="#ffc96b" />)}<path d="M-15 -250L0 -372L15 -250Z" fill="url(#bl)" /><path d="M-15 -250L-4 -340L-3 -250Z" fill="#bfe9ff" opacity={0.6} /><Fin y={-368} s={0.9} /></g>
);

export const M114SnowGlobeKazan: React.FC = () => {
  const t = useT();
  const fl = FLAKES.map((f, i) => {
    const a = (f.a + t * f.k) * TAU, yy = ((f.y + 1) / 2 + t * f.v) % 1, y = -0.94 + yy * 1.62, lim = Math.sqrt(Math.max(0.02, 1 - y * y)) * 0.95, z = Math.sin(a) * f.rr;
    return {i, x: CX + Math.cos(a) * f.rr * lim * R + Math.sin(yy * TAU + f.p * 9) * 8, y: CY + y * R + z * 18, z, s: f.s * (1 + z * 0.4), o: Math.min(1, yy * 9) * Math.min(1, (1 - yy) * 9)};
  });
  const snow = (front: boolean) => fl.filter((f) => (f.z > 0) === front).map((f) => <circle key={f.i} cx={f.x} cy={f.y} r={f.s} fill="#fff" opacity={f.o * (front ? 0.95 : 0.6)} />);
  const win = (x: number, y: number, i: number, s = 1) => <path key={`${x}${y}`} d={`M${x - 11 * s} ${y}v${-34 * s}q${11 * s} ${-20 * s} ${22 * s} 0v${34 * s}Z`} fill="#ffcb6d" opacity={0.85 + 0.15 * wave(t, 2, i * 0.23)} stroke="#c0d6ea" strokeWidth={3} />;
  return (
    <AbsoluteFill style={{background: '#16305c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#234a82" /><stop offset="0.6" stopColor="#1a3767" /><stop offset="1" stopColor="#102346" /></linearGradient>
          <linearGradient id="wh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#eaf2fa" /><stop offset="1" stopColor="#a9c1dc" /></linearGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7fd4f5" /><stop offset="0.45" stopColor="#2b93d6" /><stop offset="1" stopColor="#12508f" /></linearGradient>
          <radialGradient id="gi" cx="0.45" cy="0.36" r="0.68"><stop offset="0" stopColor="#8fc6ee" /><stop offset="0.6" stopColor="#3d78b8" /><stop offset="1" stopColor="#173a72" /></radialGradient>
          <radialGradient id="gr" cx="0.5" cy="0.5" r="0.5"><stop offset="0.8" stopColor="#fff" stopOpacity="0" /><stop offset="0.94" stopColor="#d9f0ff" stopOpacity="0.28" /><stop offset="1" stopColor="#fff" stopOpacity="0.75" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8773f" /><stop offset="0.4" stopColor="#7d451f" /><stop offset="1" stopColor="#43210e" /></linearGradient>
          <linearGradient id="sill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dcebf7" /><stop offset="0.12" stopColor="#8fb0d0" /><stop offset="1" stopColor="#2d4d7c" /></linearGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.75" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <clipPath id="ball"><circle cx={CX} cy={CY} r={R - 4} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOKEH.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.c} opacity={0.09 + 0.07 * wave(t, 1, b.p)} />)}
        {/* bingkai tingkap beku */}
        <g fill="#0f2348" opacity={0.65}><rect x={560} y={0} width={34} height={870} /><rect x={0} y={330} width={W} height={26} /></g><g fill="#e8f5ff" opacity={0.55}><path d="M0 330q90 -26 200 -8t240 -8t120 16ZM594 330q110 -30 200 -6t130 6ZM1660 330q100 -24 180 -8t80 8Z" /></g>
        <rect y={866} width={W} height={214} fill="url(#sill)" /><path d="M0 874Q170 836 330 866T640 862T900 872T1920 862V884H0Z" fill="#f4faff" />
        <ellipse cx={CX + 60} cy={1000} rx={470} ry={44} fill="#0d2147" opacity={0.55} />
        {/* pantulan hangat di ambang */}
        <ellipse cx={CX - 60} cy={960} rx={330} ry={30} fill="#ffd89a" opacity={0.24 + 0.05 * wave(t, 2)} />
        {/* bebola */}
        <circle cx={CX} cy={CY} r={R} fill="url(#gi)" />
        <g clipPath="url(#ball)">
          <path d={`M${CX - 420} 700Q${CX - 260} 560 ${CX - 120} 640T${CX + 160} 610T${CX + 430} 690V900H${CX - 420}Z`} fill="#9cc7e8" opacity={0.7} />
          {Array.from({length: 13}, (_, i) => { const x = CX - 380 + i * 64, h = 70 + ((i * 53) % 50); return <path key={i} d={`M${x} 690l-26 0l16 -${h * 0.4}h-9l19 -${h * 0.6}l19 ${h * 0.6}h-9l16 ${h * 0.4}Z`} fill={i % 2 ? '#5f93bd' : '#7fb0d4'} />; })}
          {snow(false)}
          <g transform={`translate(${CX} 720)`}>
            <Minaret x={-218} y={0} s={0.98} /><Minaret x={218} y={0} s={0.98} />
            <path d="M-190 0V-150H190V0Z" fill="url(#wh)" /><path d="M-190 -150L-150 -196H150L190 -150Z" fill="url(#bl)" /><path d="M-190 -152Q-120 -166 0 -160T190 -152V-144H-190Z" fill="#fff" />
            {[-158, -112, 112, 158].map((x, i) => win(x, -40, i, 1.1))}
            <path d="M-86 0V-210L0 -268L86 -210V0Z" fill="#f7fbff" stroke="#b7cfe6" strokeWidth={3} /><path d="M-58 0V-120Q-54 -178 0 -206Q54 -178 58 -120V0Z" fill="#2f84c4" /><path d="M-44 0V-116Q-40 -164 0 -188Q40 -164 44 -116V0Z" fill="#ffd482" /><path d="M-44 -80H44M0 0V-188M-44 -40H44" stroke="#2f6ba6" strokeWidth={4} />
            <path d="M-96 -262H96V-204H-96Z" fill="url(#wh)" transform="translate(0 -14)" />{[-72, -36, 0, 36, 72].map((x, i) => win(x, -228, i, 0.72))}
            <g transform="translate(0 -274)"><path d={DM(98, 168)} fill="url(#bl)" />{[-0.66, -0.3, 0.06, 0.42].map((k) => <path key={k} d={`M${98 * k} 0C${98 * k * 1.3} ${-168 * 0.42} ${98 * k * 0.34} ${-168 * 0.62} 0 -168`} stroke="#d8f2ff" strokeOpacity={0.5} strokeWidth={3} fill="none" />)}<path d="M-88 -34C-84 -76 -50 -104 -14 -140C-40 -96 -56 -66 -56 -30Z" fill="#e4f7ff" opacity={0.55} /><path d="M-104 6H104V-6H-104Z" fill="#fff" /><Fin y={-164} s={1.3} /></g>
          </g>
          <path d={`M${CX - 420} 720Q${CX - 200} 694 ${CX} 722T${CX + 420} 712V900H${CX - 420}Z`} fill="#f5fbff" /><path d={`M${CX - 420} 752Q${CX - 160} 730 ${CX + 60} 758T${CX + 420} 748V900H${CX - 420}Z`} fill="#cfe4f5" />
          <path d={`M${CX - 30} 720Q${CX - 60} 770 ${CX - 110} 860H${CX + 90}Q${CX + 50} 770 ${CX + 30} 720Z`} fill="#ffe2a4" opacity={0.5} />
          {[[-290, 776, 1], [286, 782, 1.15], [-206, 806, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${CX + x} ${y}) scale(${s})`}><path d="M-46 0L-14 -52H-30L-8 -92H-20L0 -132L20 -92H8L30 -52H14L46 0Z" fill="#1f5f70" /><path d="M0 -132L20 -92H8L0 -100L-8 -92H-20ZM-30 -52L-8 -92L4 -70L-8 -56ZM-46 0L-14 -52L6 -26L-10 -6Z" fill="#f2faff" /></g>)}
          {snow(true)}
        </g>
        <circle cx={CX} cy={CY} r={R} fill="url(#gr)" />
        <path d={`M${CX - 318} ${CY - 90}A330 330 0 0 1 ${CX - 110} ${CY - 312}A372 372 0 0 0 ${CX - 318} ${CY - 90}Z`} fill="#fff" opacity={0.75} /><ellipse cx={CX - 250} cy={CY - 206} rx={18} ry={34} fill="#fff" opacity={0.6} transform={`rotate(40 ${CX - 250} ${CY - 206})`} /><path d={`M${CX + 200} ${CY + 290}A352 352 0 0 0 ${CX + 344} ${CY + 70}`} stroke="#ffe7b8" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.55} />
        {/* tapak kayu */}
        <path d={`M${CX - 250} 780Q${CX} 850 ${CX + 250} 780L${CX + 306} 930Q${CX} 1010 ${CX - 306} 930Z`} fill="url(#wd)" /><path d={`M${CX - 250} 780Q${CX} 850 ${CX + 250} 780L${CX + 256} 798Q${CX} 872 ${CX - 256} 798Z`} fill="#e9b45c" /><path d={`M${CX - 300} 914Q${CX} 994 ${CX + 300} 914L${CX + 306} 932Q${CX} 1014 ${CX - 306} 932Z`} fill="#e9b45c" />
        {Array.from({length: 9}, (_, i) => { const u = (i - 4) / 4.4; return <g key={i} transform={`translate(${CX + u * 262} ${906 - u * u * 48}) scale(${1 - Math.abs(u) * 0.32} 1)`}><path d="M0 -30L20 0L0 30L-20 0Z" fill="none" stroke="#f0c477" strokeWidth={4} /><circle r={6} fill="#ffe09a" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
