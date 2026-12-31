import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Siluet zirafah mencapai dahan akasia, anak di sebelah; senja merah savana, tompok kulit diterangi rim. */
const D = '#1d0d1c';
const Giraffe: React.FC<{t: number; ph: number; rim: string}> = ({t, ph, rim}) => {
  const q = 0.5 - 0.5 * Math.cos(TAU * (t + ph)), k = q * q * (3 - 2 * q), a = -13 + 25 * k, ch = wave(t, 8, ph) * 3 * (1 - k), ear = Math.max(0, wave(t, 3, ph)) ** 6 * 26, tail = wave(t, 2, ph) * 16;
  const leg = (x: number, d: number, f = 1) => <path d={`M${x - 24} -330C${x - 20} -250 ${x - 14 + d} -200 ${x - 9 + d} -176L${x - 9} -14L${x - 14} 0H${x + 15}L${x + 9} -14L${x + 11 + d} -176C${x + 18} -220 ${x + 26} -270 ${x + 30} -330Z`} fill={D} opacity={f} />;
  return (
    <g>
      <path d={`M-168 -420C${-196 + tail * 0.4} -370 ${-196 + tail} -310 ${-190 + tail} -250L${-204 + tail} -190L${-184 + tail} -204L${-172 + tail} -186L${-176 + tail} -250C-176 -310 -166 -360 -152 -400Z`} fill={D} />
      {leg(-104, 8, 0.82)}{leg(86, -6, 0.82)}{leg(-134, -10)}{leg(97, 8)}
      <path d="M-172 -400C-168 -450 -120 -466 -60 -468C0 -474 60 -520 110 -548C150 -520 162 -440 146 -376C138 -330 100 -304 40 -300C-20 -290 -90 -300 -130 -318C-160 -330 -176 -360 -172 -400Z" fill={D} />
      <ellipse cx={100} cy={-430} rx={62} ry={76} fill={D} />
      <g transform={`rotate(${a} 104 -440)`}>
        <path d="M46 -470C80 -560 104 -680 118 -800L166 -800C164 -680 166 -560 150 -424Q110 -390 46 -470Z" fill={D} /><path d={`M${46} -474C78 -560 102 -680 116 -806`} stroke={D} strokeWidth={15} fill="none" strokeDasharray="13 4" />
        {([[128, -760, 16], [146, -716, 15], [122, -690, 17], [144, -650, 18], [116, -626, 18], [142, -590, 20], [106, -562, 19], [140, -528, 21], [98, -500, 20]] as const).map(([x, y, s], i) => <path key={i} d={`M${x - s} ${y - s * 0.6}L${x + s * 0.3} ${y - s}L${x + s} ${y - s * 0.1}L${x + s * 0.5} ${y + s * 0.9}L${x - s * 0.7} ${y + s * 0.7}Z`} fill={rim} opacity={0.26} />)}
        <path d="M164 -790C164 -680 168 -560 160 -430" stroke={rim} strokeWidth={5} fill="none" opacity={0.85} />
        <g transform={`translate(140 -808) rotate(${-a * 0.7 + 6 - 14 * (1 - k)})`}>
          <path d="M-20 -30L-28 -84M8 -36L6 -90" stroke={D} strokeWidth={11} strokeLinecap="round" /><circle cx={-28} cy={-86} r={9} fill={D} /><circle cx={6} cy={-92} r={9} fill={D} />
          <path d="M-32 -20C-70 -40 -92 -34 -104 -18C-84 -4 -56 -2 -34 -6Z" fill={D} transform={`rotate(${-ear} -34 -12)`} />
          <path d="M-34 14C-42 -20 -14 -48 24 -42C64 -34 108 -8 138 12C150 24 146 40 130 42C96 46 50 40 20 34C0 32 -26 30 -34 14Z" fill={D} /><path d={`M40 34C76 44 106 48 128 44C124 ${58 + ch} 100 ${62 + ch} 76 ${56 + ch}C58 ${52 + ch} 46 44 40 34Z`} fill={D} />
          <path d="M24 -42C64 -34 108 -8 138 12" stroke={rim} strokeWidth={5} fill="none" opacity={0.9} strokeLinecap="round" /><circle cx={38} cy={-14} r={5} fill={rim} /><circle cx={126} cy={20} r={3} fill={rim} opacity={0.8} />
        </g>
      </g>
      {([[-120, -410, 24], [-72, -424, 25], [-22, -430, 25], [28, -444, 26], [74, -480, 25], [-130, -362, 23], [-84, -374, 24], [-34, -380, 25], [18, -388, 26], [70, -414, 26], [114, -450, 23], [-96, -330, 18], [-44, -334, 19], [8, -340, 20], [62, -358, 22], [108, -392, 21]] as const).map(([x, y, s], i) => <path key={i} d={`M${x - s} ${y - s * 0.5}L${x - s * 0.1} ${y - s * 0.9}L${x + s * 0.9} ${y - s * 0.4}L${x + s * 0.7} ${y + s * 0.7}L${x - s * 0.5} ${y + s * 0.8}Z`} fill={rim} opacity={0.22} />)}
      <path d="M-60 -468C0 -474 60 -520 104 -546" stroke={rim} strokeWidth={5} fill="none" opacity={0.8} /><path d="M106 -300L106 -176" stroke={rim} strokeWidth={4} opacity={0.6} />
    </g>
  );
};
const Acacia: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string; l?: string; n?: number}> = ({x, y, s, t, ph, c, l, n = 1}) => { const r = mulberry32(n * 7), sw = wave(t, 1, ph) * 6, pads: [number, number, number][] = [[-250, -480, 170], [-60, -560, 230], [170, -530, 210], [330, -450, 150], [40, -470, 190], [-130, -430, 130]]; return (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-30 6C-18 -100 -30 -190 -10 -250C-60 -330 -140 -380 ${-230 + sw} -450L${-214 + sw} -462C-130 -410 -50 -360 6 -290C10 -370 -10 -450 ${-40 + sw} -540L${-22 + sw} -546C10 -470 34 -390 30 -300C80 -380 130 -440 ${170 + sw} -510L${188 + sw} -502C150 -420 100 -340 50 -260C130 -330 220 -380 ${310 + sw} -430L${318 + sw} -414C210 -350 100 -280 40 -190C34 -120 30 -60 44 6Z`} fill={c} />
    {pads.map(([a, b, w], i) => <g key={i} transform={`translate(${a + sw} ${b + wave(t, 2, ph + i * 0.13) * 4})`}><path d={`M${-w} 10${Array.from({length: 13}, (_, k) => `L${(-w + (k / 12) * 2 * w).toFixed(0)} ${(-(48 + r() * 24) * Math.sin(Math.PI * (0.06 + (k / 12) * 0.88)) - 4).toFixed(0)}`).join('')}L${w} 10Q${w * 0.5} 34 0 26T${-w} 10Z`} fill={c} stroke={c} strokeWidth={14} strokeLinejoin="round" />{l && Array.from({length: 11}, (_, k) => <path key={k} d={`M${-w + (k + 0.5) * (w / 5.5)} ${-(52) * Math.sin(Math.PI * (k + 0.5) / 11)}q16 -10 34 0`} stroke={l} strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />)}</g>)}
  </g>); };
export const M347GiraffeAcacia: React.FC = () => {
  const t = useT(), r = mulberry32(3);
  return (
    <AbsoluteFill style={{background: '#d8432f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a1040" /><stop offset="0.3" stopColor="#8a1f46" /><stop offset="0.58" stopColor="#e0503a" /><stop offset="0.8" stopColor="#ffa24a" /><stop offset="1" stopColor="#ffd98a" /></linearGradient><radialGradient id="g" cx="0.5" cy="1" r="1"><stop offset="0" stopColor="#ffe9b0" stopOpacity="0.95" /><stop offset="1" stopColor="#ffb85a" stopOpacity="0" /></radialGradient><linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcf7a" stopOpacity="0" /><stop offset="0.6" stopColor="#ffcf7a" stopOpacity="0.6" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={900} fill="url(#s)" /><ellipse cx={900} cy={880} rx={900} ry={330} fill="url(#g)" />
        <path transform="translate(330 210) scale(0.9)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#ffe3b0" />
        {Array.from({length: 13}, (_, i) => { const y = 380 + i * 34, w = 360 + r() * 700, x = r() * W + wave(t, 1, i * 0.09) * 40; return <path key={i} d={`M${x - w / 2} ${y}Q${x} ${y - 20 - r() * 16} ${x + w / 2} ${y}Q${x} ${y + 12} ${x - w / 2} ${y}Z`} fill={i % 3 ? '#ffb27a' : '#7a1c48'} opacity={0.3} />; })}
        {/* kawanan burung */}
        {Array.from({length: 15}, (_, i) => { const u = (t + 0.4 + (i % 8) * 0.012) % 1, x = -200 + u * 2400 - Math.abs(i - 7) * 46, y = 330 + (i - 7) * 18 - u * 120 + wave(t, 1, i * 0.1) * 8, f = wave(t, 8, i * 0.13) * 11; return <path key={i} d={`M${x - 24} ${y - 6 - f}Q${x - 9} ${y - 10 - f * 0.4} ${x} ${y}Q${x + 9} ${y - 10 - f * 0.4} ${x + 24} ${y - 6 - f}Q${x + 8} ${y - 1} ${x} ${y + 5}Q${x - 8} ${y - 1} ${x - 24} ${y - 6 - f}Z`} fill={D} opacity={0.85} />; })}
        {/* Kilimanjaro jauh */}
        <path d="M240 850L600 660Q690 616 760 620Q850 612 930 652L1330 850Z" fill="#a83246" opacity={0.8} /><path d="M596 662Q690 616 760 620Q850 612 934 654L890 662L850 648L810 672L760 650L716 674L672 654L636 672Z" fill="#ffe3c4" opacity={0.75} />
        <path d="M0 850Q300 820 700 838T1400 826T1920 836V920H0Z" fill="#8a2338" />
        <Acacia x={210} y={862} s={0.26} t={t} ph={0.3} c="#6b1830" n={2} /><Acacia x={620} y={852} s={0.17} t={t} ph={0.6} c="#7a1f36" n={3} /><Acacia x={1040} y={860} s={0.22} t={t} ph={0.1} c="#6b1830" n={4} />
        {[[430, 880, 0.17, 0.3], [505, 882, 0.13, 0.7], [820, 874, 0.12, 0.5]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x} ${y}) scale(${i % 2 ? -s : s} ${s})`} opacity={0.85}><Giraffe t={t} ph={p} rim="#c9503a" /></g>)}
        <rect y={760} width={W} height={180} fill="url(#hz)" opacity={0.7 + 0.1 * wave(t, 1)} />
        <path d="M0 930Q400 896 900 920T1920 900V1080H0Z" fill="#4a1228" />
        <Acacia x={1660} y={960} s={1.32} t={t} ph={0} c={D} l="#c94a34" n={1} />
        <g transform="translate(1130 962) scale(0.98)"><Giraffe t={t} ph={0} rim="#ff9a4a" /></g><g transform="translate(800 966) scale(0.6)"><Giraffe t={t} ph={0.55} rim="#ff9a4a" /></g>
        <path d="M0 975Q500 944 1000 968T1920 950V1080H0Z" fill={D} />
        {Array.from({length: 190}, (_, i) => { const x = (i / 190) * W + r() * 12, h = 34 + r() * 90, y = 990 + r() * 80, b = wave(t, 2, -x / 1200 + r() * 0.05) * 15; return <path key={i} d={`M${x - 3.5} ${y}Q${x + b * 0.3} ${y - h * 0.6} ${x + b + (r() - 0.5) * 24} ${y - h}Q${x + b * 0.3 + 4} ${y - h * 0.5} ${x + 4} ${y}Z`} fill={i % 7 ? D : '#6b1c30'} />; })}
      </svg>
    </AbsoluteFill>
  );
};
