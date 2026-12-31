import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Studio 3D-look: loceng kaunter tembaga ditekan dengan gelang bunyi, orkid ungu mengangguk atas kaunter marmar. Ruang kiri. */
const Orchid: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 6C-34 -14 -34 -74 0 -92C34 -74 34 -14 0 6Z" fill="url(#pt2)" />)}{[-72, 72].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 8C-62 -10 -74 -78 -26 -98C-8 -104 8 -104 26 -98C74 -78 62 -10 0 8Z" fill="url(#pt)" /><path d="M0 0V-80M0 -14L-30 -70M0 -14L30 -70" stroke="#a04fc0" strokeWidth={2.4} opacity={0.5} fill="none" /></g>)}<path d="M0 -8C-30 -6 -34 24 -14 30C-10 44 10 44 14 30C34 24 30 -6 0 -8Z" fill="url(#lip)" /><path d="M-8 4Q0 14 8 4" stroke="#ffd166" strokeWidth={6} strokeLinecap="round" fill="none" /><circle cy={-8} r={8} fill="#fff3fb" /></g>;
export const D415ReceptionOrchid: React.FC = () => {
  const t = useT(), hits = [0.12, 0.2, 0.62], pr = Math.min(1, hits.reduce((s, h) => s + pulse(t, h, 0.014), 0)) * 13, shake = hits.reduce((s, h) => { const u = t - h; return u > 0 && u < 0.2 ? s + Math.sin(u * 420) * Math.exp(-u * 24) * 2.2 : s; }, 0), nod = wave(t, 1) * 3;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.35" cy="0.3" r="1"><stop offset="0" stopColor="#efe3fb" /><stop offset="0.5" stopColor="#c7a9e6" /><stop offset="1" stopColor="#7d5bb0" /></radialGradient>
        <linearGradient id="mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf8fd" /><stop offset="1" stopColor="#cdbfdf" /></linearGradient><linearGradient id="mf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6dbf0" /><stop offset="1" stopColor="#a48dc4" /></linearGradient>
        <radialGradient id="dm" cx="0.32" cy="0.25" r="0.95"><stop offset="0" stopColor="#fff2df" /><stop offset="0.16" stopColor="#ffc79a" /><stop offset="0.5" stopColor="#d87d4a" /><stop offset="0.82" stopColor="#8c3f22" /><stop offset="1" stopColor="#c97a50" /></radialGradient>
        <linearGradient id="bs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4b3a5c" /><stop offset="0.3" stopColor="#8d7aa5" /><stop offset="0.6" stopColor="#3b2c4a" /><stop offset="1" stopColor="#6d5a86" /></linearGradient>
        <linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8c3f22" /><stop offset="0.3" stopColor="#ffd0a6" /><stop offset="0.55" stopColor="#d87d4a" /><stop offset="1" stopColor="#7a351c" /></linearGradient>
        <radialGradient id="pt" cx="0.5" cy="0.9"><stop offset="0" stopColor="#b04fd0" /><stop offset="0.6" stopColor="#dd9df0" /><stop offset="1" stopColor="#f6d8fb" /></radialGradient><radialGradient id="pt2" cx="0.5" cy="0.95"><stop offset="0" stopColor="#a94ac9" /><stop offset="1" stopColor="#e6b4f4" /></radialGradient><radialGradient id="lip" cx="0.4" cy="0.2"><stop offset="0" stopColor="#ff7ab8" /><stop offset="1" stopColor="#a31767" /></radialGradient>
        <linearGradient id="vs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9cde8" /><stop offset="0.3" stopColor="#fff" /><stop offset="1" stopColor="#9d86bd" /></linearGradient>
        <radialGradient id="lf" cx="0.3" cy="0.2"><stop offset="0" stopColor="#8fd49a" /><stop offset="1" stopColor="#2c7a52" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#4a2f6e" stopOpacity="0.6" /><stop offset="1" stopColor="#4a2f6e" stopOpacity="0" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#fff" stopOpacity="0.8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={560 + wave(t, 1) * 60} cy={260} rx={760} ry={420} fill="url(#gl)" opacity={0.55} />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={1180 + i * 92} y={0} width={46} height={760} fill="#5f3f92" opacity={0.1} />)}
      <path d="M0 770H1920V960H0Z" fill="url(#mb)" /><path d="M0 960H1920V1080H0Z" fill="url(#mf)" /><path d="M0 954H1920V968H0Z" fill="#fff" />
      <g fill="none" stroke="#a58fc0" opacity={0.45} strokeLinecap="round"><path d="M-20 850C200 810 320 900 520 860S820 900 1000 850M300 868C360 920 420 930 480 950M700 862C760 820 800 810 860 780" strokeWidth={4} /><path d="M1040 940C1200 900 1280 930 1420 890S1760 900 1940 850M60 940C140 910 200 900 280 880" strokeWidth={3} /></g>
      {/* pantulan */}
      <ellipse cx={1010} cy={884} rx={290} ry={44} fill="url(#sh)" /><ellipse cx={1560} cy={880} rx={220} ry={36} fill="url(#sh)" />
      {/* orkid */}
      <g transform="translate(1560 870)">
        {[[-58, 1.05], [52, 1.1], [-86, 0.8], [84, 0.8]].map(([a, s], i) => <g key={i} transform={`translate(0 -196) rotate(${a + nod * 0.4}) scale(${s})`}><path d="M0 6C-46 -40 -44 -170 0 -230C44 -170 46 -40 0 6Z" fill="url(#lf)" /><path d="M0 0V-210" stroke="#1f6442" strokeWidth={5} opacity={0.6} /></g>)}
        <g transform={`rotate(${nod * 0.7} 0 -200)`}><path d="M6 -196C40 -420 30 -560 -90 -650C-150 -694 -230 -700 -300 -660" stroke="#3f8f5c" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-6 -196C-40 -360 40 -520 150 -600C190 -626 226 -620 250 -600" stroke="#3f8f5c" strokeWidth={11} fill="none" strokeLinecap="round" />
          {[[-300, -636, 1, 18], [-206, -668, 1.12, 6], [-96, -628, 1.2, -6], [-4, -548, 1.25, -14], [36, -440, 1.1, 8], [250, -576, 0.95, -16], [168, -590, 1.08, 4], [82, -520, 0.0, 0]].map(([x, y, s, r], i) => <Orchid key={i} x={x} y={y} s={s * 0.92} r={r + wave(t, 2, i * 0.14) * 5} />)}<ellipse cx={-352} cy={-636} rx={20} ry={28} fill="url(#pt)" transform="rotate(30 -352 -636)" /></g>
        <path d="M-104 -200H104C120 -130 96 -40 70 0H-70C-96 -40 -120 -130 -104 -200Z" fill="url(#vs)" /><ellipse cy={-200} rx={104} ry={22} fill="#7c5f4c" /><path d="M-104 -200A104 22 0 0 0 104 -200V-190A104 22 0 0 1 -104 -190Z" fill="#fff" />{[-60, -26, 14, 52].map((x, i) => <ellipse key={i} cx={x} cy={-202 + (i % 2) * 5} rx={18} ry={9} fill={i % 2 ? '#a98467' : '#5e4536'} />)}
      </g>
      {/* gelang bunyi */}
      {hits.map((h, i) => [0, 0.035, 0.07].map((o, j) => { const u = (t - h - o) / 0.24; return u > 0 && u < 1 ? <ellipse key={`${i}${j}`} cx={1010} cy={700} rx={200 + u * 330} ry={(200 + u * 330) * 0.62} fill="none" stroke="#fff" strokeWidth={9 * (1 - u) + 1} opacity={0.75 * (1 - u)} /> : null; }))}
      {/* loceng */}
      <g transform={`translate(${1010 + shake} 870)`}>
        <ellipse cy={-6} rx={236} ry={36} fill="#2d2039" /><path d="M-236 -34H236V-6A236 36 0 0 1 -236 -6Z" fill="url(#bs)" /><ellipse cy={-34} rx={236} ry={36} fill="#8d7aa5" /><ellipse cy={-36} rx={214} ry={30} fill="#4b3a5c" />
        <g transform={`translate(0 ${pr})`}><path d="M-13 -300H13V-240H-13Z" fill="url(#cp)" /><ellipse cy={-304} rx={34} ry={17} fill="url(#dm)" /><ellipse cx={-9} cy={-311} rx={13} ry={5} fill="#fff" opacity={0.7} /></g>
        <path d="M-206 -52C-206 -190 -110 -262 0 -262C110 -262 206 -190 206 -52C206 -30 -206 -30 -206 -52Z" fill="url(#dm)" /><path d="M-210 -58A210 32 0 0 0 210 -58V-46A210 32 0 0 1 -210 -46Z" fill="url(#cp)" />
        <path d="M-150 -90C-146 -170 -100 -222 -44 -238C-84 -204 -112 -156 -116 -96Z" fill="#fff" opacity={0.55} /><path d="M120 -76C146 -100 160 -140 150 -176C176 -140 182 -100 170 -72Z" fill="#f3c4ff" opacity={0.4} /><ellipse cy={-262} rx={36} ry={9} fill="#7a351c" opacity={0.6} />
      </g>
      <g transform="translate(560 900)"><ellipse cx={20} cy={16} rx={190} ry={18} fill="url(#sh)" /><path d="M-150 -6L130 -26L170 6L-120 28Z" fill="#fff" /><path d="M-120 28L170 6V16L-120 38Z" fill="#b9a6d1" /><path d="M-90 4L60 -8M-76 14L90 1" stroke="#c7a9e6" strokeWidth={6} strokeLinecap="round" /><path d="M10 -18L190 -58" stroke="url(#cp)" strokeWidth={15} strokeLinecap="round" /><path d="M10 -18L-10 -12" stroke="#2d2039" strokeWidth={7} strokeLinecap="round" /></g>
    </svg></AbsoluteFill>
  );
};
