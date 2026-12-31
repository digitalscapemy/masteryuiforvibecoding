import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(176), CX = 720, CY = 600;
const TW = Array.from({length: 230}, (_, i) => { const a = r() * TAU, f = r(), q = 0.72 + f * 0.36, sp = 0.35 + r() * 0.5, d = (r() - 0.5) * 0.16; return {a, q, sp, d, w: 5 + r() * 9, c: Math.floor(r() * 5), front: Math.sin(a) > 0.15, i}; });
const CO = ['#8a6038', '#b98a52', '#6b4526', '#d8b27a', '#9c7040'];
const WA = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, a: 80 + r() * 260, b: 50 + r() * 160, c: Math.floor(r() * 4), o: 0.12 + r() * 0.2}));
const SPK = Array.from({length: 4}, () => Array.from({length: 22}, () => { const a = r() * TAU, q = Math.sqrt(r()) * 0.86; return [Math.cos(a) * q, Math.sin(a) * q, 2 + r() * 6]; }));
/** Cat air: sarang dengan empat telur biru, satu telur palsu berlitar berdenyut merah; bulu dan daun beralun, retak halus bercahaya. */
export const Y076CuckooEgg: React.FC = () => {
  const t = useT(), g = Math.max(0, wave(t, 3)) ** 0.7, wob = wave(t, 6) * 3.2 * Math.max(0, wave(t, 1)) ** 2;
  const twig = (w: typeof TW[0]) => { const P = (a: number, q: number) => `${(CX + Math.cos(a) * 430 * q).toFixed(1)} ${(CY + Math.sin(a) * 236 * q).toFixed(1)}`; return <path key={w.i} d={`M${P(w.a - w.sp / 2, w.q + w.d)}Q${P(w.a, w.q * 1.08)} ${P(w.a + w.sp / 2, w.q - w.d)}`} stroke={CO[w.c]} strokeWidth={w.w} fill="none" strokeLinecap="round" opacity={0.93} />; };
  const egg = (x: number, y: number, rot: number, i: number) => <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}><ellipse cx={8} cy={24} rx={84} ry={100} fill="#3a2414" opacity={0.35} /><path d="M0 -112C54 -112 84 -30 82 16C80 70 42 98 0 98S-80 70 -82 16C-84 -30 -54 -112 0 -112Z" fill="url(#eg)" />{SPK[i].map(([a, b, q], k) => <ellipse key={k} cx={a * 72} cy={b * 88} rx={q} ry={q * 0.8} fill="#54707e" opacity={0.5} />)}<path d="M-52 -10C-52 -50 -30 -84 -8 -92" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} /></g>;
  return (
    <AbsoluteFill style={{background: '#f5efe0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {['#a9cfd6', '#d8e2b8', '#f3d8b4', '#c7d8e8'].map((c, i) => <radialGradient key={c} id={`w${i}`}><stop offset="0" stopColor={c} /><stop offset="0.78" stopColor={c} stopOpacity="0.85" /><stop offset="0.92" stopColor={c} stopOpacity="1" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <radialGradient id="eg" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#e6f8fa" /><stop offset="0.45" stopColor="#9fd6de" /><stop offset="1" stopColor="#5a9fb0" /></radialGradient>
          <radialGradient id="bd" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#ffece2" /><stop offset="0.45" stopColor="#e8b3a4" /><stop offset="1" stopColor="#a35a56" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ff4a3a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff4a3a" stopOpacity="0" /></radialGradient>
          <radialGradient id="in"><stop offset="0" stopColor="#4a2c18" /><stop offset="0.8" stopColor="#7a5230" /><stop offset="1" stopColor="#8a6038" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a48468" /><stop offset="1" stopColor="#5e4632" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#f7f1e2" />{WA.map((w, i) => <ellipse key={i} cx={w.x} cy={w.y} rx={w.a} ry={w.b} fill={`url(#w${w.c})`} opacity={w.o} transform={`rotate(${i * 23} ${w.x} ${w.y})`} />)}
        {/* dahan */}
        <path d="M-40 760C200 820 420 850 720 840C1040 830 1400 760 1960 640V730C1500 850 1080 920 740 926C420 930 160 900 -40 850Z" fill="url(#br)" /><path d="M0 800C300 860 700 880 1100 836C1400 800 1700 740 1920 690" stroke="#3f2d1e" strokeWidth={5} fill="none" opacity={0.45} /><path d="M1240 810C1340 700 1420 620 1560 560C1420 660 1360 740 1320 812Z" fill="#8a6c52" /><path d="M160 800C120 690 60 620 -20 570C100 640 200 720 250 830Z" fill="#8a6c52" />
        {[[1560, 560, -40, 1.1], [1500, 590, 40, 0.9], [1420, 640, -80, 0.9], [1660, 690, -60, 1.1], [1760, 660, 30, 1], [1840, 660, -80, 1.1], [60, 640, -70, 1], [10, 590, -150, 1], [110, 690, 20, 0.8], [1300, 730, -100, 0.8]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, i * 0.13) * 7}) scale(${s})`}><path d="M0 0C40 -60 130 -70 190 -10C130 50 40 50 0 0Z" fill={['#8fae5a', '#a9c26a', '#6f9450'][i % 3]} opacity={0.9} /><path d="M0 0C50 24 130 40 190 -10C120 -6 50 -4 0 0Z" fill="#56783e" opacity={0.45} /><path d="M2 0C60 -8 130 -14 184 -10M50 -4l30 -26M90 -8l30 -24M60 -2l34 22M100 -6l32 20" stroke="#4d6b36" strokeWidth={3} fill="none" opacity={0.55} /></g>)}
        {/* sarang */}
        <ellipse cx={CX} cy={CY + 170} rx={420} ry={90} fill="#3a2414" opacity={0.25} /><path d={`M${CX - 430} ${CY}C${CX - 400} ${CY + 200} ${CX - 200} ${CY + 290} ${CX} ${CY + 292}S${CX + 400} ${CY + 200} ${CX + 430} ${CY}Z`} fill="#8a6038" />
        {TW.filter((w) => !w.front).map(twig)}<ellipse cx={CX} cy={CY} rx={336} ry={170} fill="url(#in)" />
        <circle cx={CX + 150} cy={CY - 30} r={330} fill="url(#gl)" opacity={0.25 + 0.5 * g} />
        {egg(CX - 190, CY - 34, -20, 0)}{egg(CX - 20, CY - 84, 8, 1)}{egg(CX - 90, CY + 36, -8, 2)}
        {/* telur palsu */}
        <g transform={`translate(${CX + 150} ${CY - 14}) rotate(${16 + wob} 0 90) scale(1.16)`}><ellipse cx={8} cy={24} rx={86} ry={100} fill="#3a2414" opacity={0.4} /><path d="M0 -112C54 -112 84 -30 82 16C80 70 42 98 0 98S-80 70 -82 16C-84 -30 -54 -112 0 -112Z" fill="url(#bd)" />
          <g fill="none" stroke={`rgb(${200 + 55 * g},${40 + 70 * g},${40 + 40 * g})`} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><path d="M-66 20H-34L-14 0V-44M-14 0L16 30H62M16 30V74M-34 20V60M22 -84V-40L46 -16" /></g>{[[-14, -48], [62, 30], [16, 76], [-34, 62], [46, -14], [22, -86]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={8.5} fill={g > 0.4 ? '#fff0c0' : '#e8b3a4'} stroke="#c8282a" strokeWidth={4.5} />)}
          <path d="M-52 -14C-52 -52 -30 -84 -8 -92" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.75} /><path d="M58 -40L40 -30L52 -14L34 0" stroke="#fff3c0" strokeWidth={5} fill="none" opacity={g} strokeLinejoin="round" /></g>
        {egg(CX + 40, CY + 66, 24, 3)}
        {TW.filter((w) => w.front).map(twig)}
        {/* bulu */}
        {[[CX - 330, CY + 120, -30, 0.1], [CX + 340, CY + 90, 200, 0.5], [CX + 60, CY + 210, 160, 0.8]].map(([x, y, a, p], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, p) * 8})`}><path d="M0 0C40 -40 130 -44 190 -6C130 26 40 26 0 0Z" fill="#fff" opacity={0.92} /><path d="M-20 4C60 -6 130 -8 184 -6M50 -4l22 -22M80 -6l24 -22M110 -8l24 -18M60 0l22 16M90 -2l24 14" stroke="#a9b4b8" strokeWidth={3} fill="none" /></g>)}
        {Array.from({length: 12}, (_, i) => { const u = (i * 0.0833 + t) % 1; return <path key={i} transform={`translate(${1980 - u * 2100} ${120 + ((i * 197) % 560) + u * 220 + 40 * Math.sin(TAU * (u * 2 + i * 0.2))}) rotate(${u * 540}) scale(${Math.sin(Math.PI * u)})`} d="M0 0C10 -22 40 -26 52 -4C40 14 14 14 0 0Z" fill={i % 2 ? '#a9c26a' : '#d8e2b8'} opacity={0.85} />; })}
        <rect width={W} height={H} fill="none" stroke="#fbf7ec" strokeWidth={34} opacity={0.8} />
      </svg>
    </AbsoluteFill>
  );
};
