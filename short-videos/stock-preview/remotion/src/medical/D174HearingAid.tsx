import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Render produk: alat bantu dengar belakang telinga di atas alas batu, gelang bunyi masuk ke mikrofon dan lampu berdenyut. */
const BODY = 'M-150 176C-206 120 -214 -20 -160 -132C-112 -232 6 -274 92 -214C138 -180 142 -128 112 -96C88 -74 60 -92 42 -84C-6 -64 -24 8 -10 78C2 140 -18 190 -62 206C-98 216 -128 204 -150 176Z';
export const D174HearingAid: React.FC = () => {
  const t = useT(), p = 0.5 + 0.5 * wave(t, 5), fy = 7 * wave(t, 1), bars = Array.from({length: 19}, (_, i) => 16 + 74 * Math.abs(Math.sin(i * 0.9 + 1) * wave(t, 5, i * 0.09)) * Math.sin((Math.PI * (i + 1)) / 20));
  const tube = 'M96 -208C190 -262 300 -210 318 -90C332 10 300 90 262 140';
  return (
    <AbsoluteFill style={{background: '#f6d9c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1e7" /><stop offset="0.55" stopColor="#f8d8c5" /><stop offset="1" stopColor="#e5a98f" /></linearGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#dfe4ea" /><stop offset="0.7" stopColor="#a4adb9" /><stop offset="1" stopColor="#626c7a" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf4ee" /><stop offset="1" stopColor="#c9ada0" /></linearGradient><linearGradient id="st2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3e2d8" /><stop offset="0.4" stopColor="#e2c8ba" /><stop offset="1" stopColor="#a98573" /></linearGradient>
          <radialGradient id="dm" cx="0.38" cy="0.32"><stop offset="0" stopColor="#ffffff" stopOpacity="0.95" /><stop offset="0.6" stopColor="#e6eef5" stopOpacity="0.6" /><stop offset="1" stopColor="#a9b9c9" stopOpacity="0.9" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#6ff0d2" stopOpacity="0.95" /><stop offset="0.3" stopColor="#3fd9b8" stopOpacity="0.4" /><stop offset="1" stopColor="#3fd9b8" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#6b3f30" stopOpacity="0.5" /><stop offset="1" stopColor="#6b3f30" stopOpacity="0" /></radialGradient>
          <linearGradient id="rn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f07f5c" stopOpacity="0" /><stop offset="1" stopColor="#f07f5c" stopOpacity="0.95" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1290} cy={470} r={420} fill="#fff" opacity={0.3} /><circle cx={1290} cy={470} r={330} fill="#fff" opacity={0.28} />
        <path d="M0 860H1920V1080H0Z" fill="#dc9c82" opacity={0.45} />
        {/* alas batu bertingkat */}
        <ellipse cx={1290} cy={990} rx={560} ry={56} fill="url(#sh)" /><path d="M850 850V940C850 990 1050 1022 1290 1022C1530 1022 1730 990 1730 940V850Z" fill="url(#st2)" /><ellipse cx={1290} cy={850} rx={440} ry={74} fill="url(#st)" /><path d="M1010 780V838C1010 868 1130 888 1290 888C1450 888 1570 868 1570 838V780Z" fill="url(#st2)" /><ellipse cx={1290} cy={780} rx={280} ry={48} fill="url(#st)" />
        {Array.from({length: 26}, (_, i) => <ellipse key={i} cx={880 + ((i * 131) % 800)} cy={880 + ((i * 47) % 90)} rx={4 + (i % 3) * 2} ry={2.4} fill="#7d5a4a" opacity={0.25} />)}
        {/* gelang bunyi menuju mikrofon */}
        {Array.from({length: 7}, (_, i) => { const u = (i / 7 + t * 5) % 1, x = 330 + u * 720, r = 230 * (1 - u) + 16; return <path key={i} d={`M${x} ${360 - r}Q${x + r * 0.62} 360 ${x} ${360 + r}`} stroke="#f07f5c" strokeWidth={6 + 7 * u} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
        <ellipse cx={1240} cy={782} rx={190} ry={24} fill="url(#sh)" />
        <g transform={`translate(1240 ${545 + fy}) rotate(${2 * wave(t, 1, 0.2)})`} strokeLinejoin="round" strokeLinecap="round">
          <path d={tube} stroke="#8fa3b5" strokeWidth={30} fill="none" opacity={0.55} /><path d={tube} stroke="#eef6fb" strokeWidth={20} fill="none" opacity={0.9} /><path d={tube} stroke="#3fd9b8" strokeWidth={7} strokeDasharray="22 60" strokeDashoffset={-82 * 10 * t} fill="none" /><path d={tube} transform="translate(-5 -6)" stroke="#fff" strokeWidth={5} fill="none" />
          <g transform="translate(248 162) rotate(28)"><rect x={-26} y={-40} width={52} height={40} rx={10} fill="url(#bd)" stroke="#7d8896" strokeWidth={3} />{[62, 48, 34].map((r, i) => <ellipse key={i} cx={0} cy={14 + i * 26} rx={r} ry={r * 0.62} fill="url(#dm)" stroke="#9fb2c4" strokeWidth={3} />)}<ellipse cx={0} cy={76} rx={11} ry={7} fill="#5b6877" /></g>
          <path d={BODY} fill="#5b3a2e" opacity={0.18} transform="translate(16 22)" /><path d={BODY} fill="url(#bd)" stroke="#6f7a88" strokeWidth={4} /><path d="M-176 40C-184 -60 -140 -170 -50 -214C0 -238 52 -236 84 -204" stroke="#fff" strokeWidth={17} fill="none" opacity={0.85} /><path d="M-20 70C-32 0 -14 -70 34 -92C60 -102 84 -88 104 -100" stroke="#56606e" strokeWidth={6} fill="none" opacity={0.5} /><path d="M-152 150C-120 176 -80 178 -44 164" stroke="#7d8896" strokeWidth={5} fill="none" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-52 + i * 17} y={-196 - i * 5} width={8} height={26} rx={4} fill="#454e5b" transform={`rotate(-26 ${-48 + i * 17} ${-184})`} />)}
          <rect x={-140} y={-62} width={44} height={96} rx={22} fill="#cfd6de" stroke="#7d8896" strokeWidth={4} transform="rotate(8 -118 -14)" /><path d="M-116 -40V-22M-125 -31H-107M-125 8H-109" stroke="#4d5866" strokeWidth={5} />
          <circle cx={-92} cy={104} r={70} fill="url(#gl)" opacity={0.3 + 0.7 * p} /><circle cx={-92} cy={104} r={12} fill={p > 0.4 ? '#d8fff4' : '#3fbfa4'} stroke="#2a8573" strokeWidth={4} />
        </g>
        {/* bar bunyi di ruang kiri */}
        <g transform="translate(180 800)">{bars.map((b, i) => <rect key={i} x={i * 26} y={-b / 2} width={13} height={b} rx={6.5} fill={i < 10 ? '#f07f5c' : '#3fb8a0'} opacity={0.85} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
