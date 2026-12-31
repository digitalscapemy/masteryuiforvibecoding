import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kotak cahaya papercut: rangkiang (lumbung padi) bergonjong pada waktu malam, pelita berayun, kelip-kelip. */
const lay = ['#3a3f8c', '#2f3480', '#252a6c', '#1b1f57', '#131642', '#0c0e2e'];
const Cut: React.FC<{d: string; f: string; s?: number; o?: number}> = ({d, f, s = 1, o = 0.34}) => <g><path d={d} fill="#05061a" opacity={o * 0.6} transform={`translate(0 ${16 * s})`} /><path d={d} fill="#05061a" opacity={o} transform={`translate(0 ${7 * s})`} /><path d={d} fill={f} /></g>;
const fringe = (y: number, a: number, f: number, seed: number) => { const r = mulberry32(seed); let d = `M-20 1100V${y}`; for (let x = -20; x <= 1960; x += 40) d += `Q${x + 20} ${y - a * (0.4 + 0.6 * Math.abs(Math.sin(x / f))) - r() * a * 0.5} ${x + 40} ${y - a * 0.3 * Math.sin(x / f)}`; return d + 'V1100Z'; };
const FR = [fringe(700, 130, 260, 4), fringe(800, 90, 190, 8), fringe(905, 60, 230, 12)];
const Palm: React.FC<{x: number; y: number; s: number; f: string; t: number; p: number}> = ({x, y, s, f, t, p}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-12 0C-6 -160 -14 -300 26 -440L42 -436C10 -300 16 -160 14 0Z" fill={f} />{[-196, -164, -128, -92, -58, -22, 12].map((a, i) => <g key={i} transform={`translate(34 -438) rotate(${a + wave(t, 1, p + i * 0.07) * 4})`}><path d="M0 0C50 -34 130 -34 200 10L176 8L182 24L156 12L158 30L132 14L130 32L106 14L102 30L80 12L74 26L54 8L44 18L0 6Z" fill={f} /></g>)}</g>;

export const F237Lumbung: React.FC = () => {
  const t = useT(), BX = 1180;
  const lamp = (k: number) => 0.86 + 0.08 * wave(t, 5, k) + 0.06 * wave(t, 8, k * 3);
  const Lantern: React.FC<{x: number; y: number; l: number; p: number; s: number}> = ({x, y, l, p, s}) => <g transform={`translate(${x} ${y}) rotate(${wave(t, 1, p) * 8 + wave(t, 2, p) * 2})`}><path d={`M0 0V${l}`} stroke="#0c0e2e" strokeWidth={4} /><g transform={`translate(0 ${l}) scale(${s})`}><circle cy={40} r={190} fill="url(#gl)" opacity={lamp(p)} /><path d="M-22 0H22L34 16H-34Z" fill="#0c0e2e" /><path d="M-32 16H32C44 44 32 74 22 84H-22C-32 74 -44 44 -32 16Z" fill="#ffd36b" /><path d="M-8 74C-20 56 -4 44 0 26C6 44 20 56 8 74Z" fill="#fff8dc" transform={`scale(1 ${0.94 + 0.1 * wave(t, 7, p)})`} />{[-18, 0, 18].map((q) => <path key={q} d={`M${q} 16V84`} stroke="#0c0e2e" strokeWidth={3.4} />)}<path d="M-26 84H26L16 96H-16Z" fill="#0c0e2e" /></g></g>;
  return (
    <AbsoluteFill style={{background: '#1b1f57'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="sky" gradientUnits="userSpaceOnUse" cx={BX} cy={640} r={1150}><stop offset="0" stopColor="#ffb65c" /><stop offset="0.22" stopColor="#e07a6a" /><stop offset="0.45" stopColor="#8a5aa8" /><stop offset="0.72" stopColor="#4a4fa6" /><stop offset="1" stopColor="#2b2f7c" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.75" /><stop offset="0.4" stopColor="#ffb040" stopOpacity="0.28" /><stop offset="1" stopColor="#ffb040" stopOpacity="0" /></radialGradient>
          <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="1" stopColor="#ff9f3c" /></linearGradient>
          <linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#241f5c" /><stop offset="1" stopColor="#5b2f63" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8433e" /><stop offset="1" stopColor="#6a2748" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {Array.from({length: 70}, (_, i) => { const r = mulberry32(i + 31), k = 1 + Math.floor(r() * 3); return <path key={i} transform={`translate(${r() * W} ${r() * 480}) scale(${(0.5 + r() * 0.8) * (0.7 + 0.3 * wave(t, k, r()))})`} d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" fill="#fff3d0" opacity={0.85} />; })}
        <path d="M430 150A110 110 0 1 0 540 292A92 92 0 1 1 430 150Z" fill="#fff0c4" />
        <Cut d={FR[0]} f={lay[0]} /><Palm x={190} y={760} s={0.92} f={lay[1]} t={t} p={0.1} /><Palm x={1760} y={790} s={1} f={lay[1]} t={t} p={0.5} />
        {/* lumbung jauh */}
        {[[610, 770, 0.42], [1640, 772, 0.36]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-190 -330C-210 -420 -240 -480 -300 -560C-200 -500 -90 -440 0 -440C90 -440 200 -500 300 -560C240 -480 210 -420 190 -330Z" fill={lay[2]} /><path d="M-130 -330H130L104 -120H-104Z" fill={lay[2]} /><path d="M-36 -270H36V-200H-36Z" fill="#ffc45e" opacity={lamp(i * 0.4)} />{[-90, 90].map((q) => <path key={q} d={`M${q - 9} -120H${q + 9}V20H${q - 9}Z`} fill={lay[2]} />)}</g>)}
        <Cut d={FR[1]} f={lay[2]} />
        {/* rangkiang utama */}
        <g transform={`translate(${BX} 930)`}>
          <circle cy={-330} r={520} fill="url(#gl)" opacity={0.75 * lamp(0.2)} />
          {[-150, -52, 52, 150].map((x) => <g key={x}><path d={`M${x - 15} -210H${x + 15}L${x + 12} 40H${x - 12}Z`} fill="#0c0e2e" /><path d={`M${x - 15} -210H${x - 6}L${x - 5} 40H${x - 12}Z`} fill="#8a3a4c" /><path d={`M${x - 30} 26H${x + 30}V44H${x - 30}Z`} fill="#0c0e2e" /></g>)}
          <Cut d="M-250 -226H250V-196H-250Z" f="#3a1f4c" s={0.8} />
          <Cut d="M-196 -500H196L238 -222H-238Z" f="url(#wl)" />
          {/* ukiran dinding: jalur bercahaya */}
          {[-452, -400, -348, -296, -250].map((y, j) => { const w = 200 + (y + 500) * 0.15; return <g key={y}>{Array.from({length: 13}, (_, i) => { const x = (i - 6) * w / 6.6; return Math.abs(x) < 64 && y > -440 && y < -270 ? null : <path key={i} transform={`translate(${x} ${y})`} d={j % 2 ? 'M0 -15L13 0L0 15L-13 0Z' : 'M-12 7C-14 -12 -2 -16 0 -4C2 -16 14 -12 12 7C6 1 -6 1 -12 7Z'} fill="#ffc25a" opacity={0.6 + 0.3 * wave(t, 2, i * 0.08 + j * 0.15)} />; })}</g>; })}
          <Cut d="M-60 -430H60V-272H-60Z" f="#3a1f4c" s={0.6} /><path d="M-48 -418H48V-284H-48Z" fill="url(#win)" opacity={lamp(0.6)} /><path d="M-48 -300C-20 -350 20 -352 48 -306V-284H-48Z" fill="#c9782c" />{Array.from({length: 30}, (_, i) => { const r = mulberry32(i + 6), x = (r() - 0.5) * 84, y = -290 - r() * 40 * (1 - Math.abs(x) / 60); return <ellipse key={i} cx={x} cy={y} rx={6} ry={3.6} fill={i % 2 ? '#fff0b0' : '#a85c1c'} transform={`rotate(${r() * 90} ${x} ${y})`} />; })}<path d="M0 -418V-284M-48 -352H48" stroke="#3a1f4c" strokeWidth={6} />
          {/* bumbung gonjong berlapis */}
          <Cut d="M-250 -486C-262 -590 -300 -690 -420 -800C-280 -730 -120 -668 0 -668C120 -668 280 -730 420 -800C300 -690 262 -590 250 -486C120 -520 -120 -520 -250 -486Z" f="url(#rf)" s={1.2} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-252 - i * 14} ${-504 - i * 34}C-120 ${-540 - i * 27} 120 ${-540 - i * 27} ${252 + i * 14} ${-504 - i * 34}`} stroke="#ff9d5c" strokeWidth={3.4} fill="none" opacity={0.5 - i * 0.07} strokeDasharray="16 8" />)}
          <path d="M-420 -800C-280 -730 -120 -668 0 -668C120 -668 280 -730 420 -800" stroke="#ffc88a" strokeWidth={7} fill="none" strokeLinecap="round" /><Cut d="M-90 -650C-96 -720 -110 -770 -170 -850C-90 -800 -40 -776 0 -776C40 -776 90 -800 170 -850C110 -770 96 -720 90 -650C40 -664 -40 -664 -90 -650Z" f="url(#rf)" s={0.9} /><path d="M-170 -850C-90 -800 -40 -776 0 -776C40 -776 90 -800 170 -850" stroke="#ffc88a" strokeWidth={5} fill="none" strokeLinecap="round" />
          {/* tangga */}
          <path d="M-16 -204L-150 60H-128L8 -204ZM66 -204L-60 60H-38L90 -204Z" fill="#0c0e2e" transform="translate(-6 -6)" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-22 - i * 18} ${-172 + i * 34}h86v11h-86Z`} fill="#3a1f4c" stroke="#0c0e2e" strokeWidth={2} />)}
          <Lantern x={-226} y={-486} l={70} p={0.1} s={0.8} /><Lantern x={226} y={-486} l={90} p={0.45} s={0.8} />
        </g>
        <Cut d={FR[2]} f={lay[4]} />
        {/* padi hadapan */}
        {Array.from({length: 58}, (_, i) => { const r = mulberry32(i + 400), x = i * 34 - 10 + r() * 16, h = 90 + r() * 100, b = (r() > 0.5 ? 1 : -1) * (24 + r() * 26) + wave(t, 1, r() * 0.3 - x / 2200) * 13, y = 1090; return <g key={i}><path d={`M${x} ${y}C${x} ${y - h * 0.6} ${x + b * 0.3} ${y - h} ${x + b} ${y - h * 0.94}`} stroke={lay[5]} strokeWidth={6} fill="none" />{[0, 1, 2, 3, 4].map((j) => <ellipse key={j} cx={x + b * (0.5 + j * 0.14)} cy={y - h * (0.97 - j * 0.006) + j * 4 * (j > 2 ? 1.8 : 0.4)} rx={10} ry={5.4} fill={lay[5]} transform={`rotate(${(b > 0 ? 1 : -1) * (8 + j * 14)} ${x + b * (0.5 + j * 0.14)} ${y - h * 0.96})`} />)}</g>; })}
        {/* kelip-kelip */}
        {Array.from({length: 34}, (_, i) => { const r = mulberry32(i + 90), k = 1 + (i % 2), p = r(), x = 80 + r() * 1760 + Math.sin(TAU * (t * k + p)) * 60, y = 620 + r() * 380 + Math.sin(TAU * (t * 2 + p)) * 26, o = Math.max(0, wave(t, 2 + (i % 3), r())); return <g key={i} opacity={o}><circle cx={x} cy={y} r={26} fill="url(#gl)" /><circle cx={x} cy={y} r={4} fill="#fdffb8" /></g>; })}
        {/* bingkai kertas */}
        {[[0, lay[5]], [1, '#090a24']].map(([i, f]) => { const m = 26 - +i * 14; return <path key={i} d={`M0 0H${W}V${H}H0ZM${m} ${m + 24}Q${m} ${m} ${m + 24} ${m}H${W - m - 24}Q${W - m} ${m} ${W - m} ${m + 24}V${H - m - 24}Q${W - m} ${H - m} ${W - m - 24} ${H - m}H${m + 24}Q${m} ${H - m} ${m} ${H - m - 24}Z`} fillRule="evenodd" fill={f as string} />; })}
      </svg>
    </AbsoluteFill>
  );
};
