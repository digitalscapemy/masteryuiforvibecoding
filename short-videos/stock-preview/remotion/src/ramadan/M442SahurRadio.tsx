import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Poster retro 70-an: radio kayu di dapur waktu sahur; jarum dail bergerak dan lengkung bunyi mengalir keluar. */
const C = ['#e4572e', '#f2a541', '#f7d08a', '#2e8b84', '#1f5f66'], BR = '#3a2018';
export const M442SahurRadio: React.FC = () => {
  const t = useT(), beat = Math.max(0, wave(t, 8)) ** 2, vx = 700, vy = 560;
  const nx = 250 * (0.7 * wave(t, 1) + 0.25 * wave(t, 3, 0.1));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b5673a" /><stop offset="1" stopColor="#7d3f22" /></linearGradient><radialGradient id="cf" cx="0.4" cy="0.4" r="0.7"><stop offset="0" stopColor="#fff3cf" /><stop offset="1" stopColor="#f2c777" /></radialGradient></defs>
        <rect width={W} height={H} fill="#f7e3b8" />
        {/* lengkung bunyi mengalir */}
        <g fill="none">{Array.from({length: 28}, (_, i) => { const r = (i + ((t * 10) % 5) - 6) * 52, k = 1 - Math.max(0, r - 380) / 520; if (r < 10 || k <= 0.02) return null; return <circle key={i} cx={vx} cy={vy} r={r} stroke={C[i % 5]} strokeWidth={r < 380 ? 53 : 52 * k} />; })}</g>
        {/* tingkap bulan kiri */}
        <circle cx={330} cy={250} r={176} fill="#1f5f66" stroke={BR} strokeWidth={16} /><path d="M382 158A112 112 0 1 0 410 318A92 92 0 1 1 382 158Z" fill="#f7d08a" transform={`rotate(${4 * wave(t, 1)} 330 250)`} />{[[250, 160, 13], [420, 230, 10], [270, 330, 8], [390, 120, 7]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s * (0.8 + 0.35 * wave(t, 2, i * 0.27))})`} d="M0 -1.6Q0.15 -0.15 1.6 0Q0.15 0.15 0 1.6Q-0.15 0.15 -1.6 0Q-0.15 -0.15 0 -1.6Z" fill="#fff3cf" />)}
        {/* almari */}
        <rect y={880} width={W} height={200} fill="#2e8b84" /><rect y={868} width={W} height={34} fill="#f2a541" stroke={BR} strokeWidth={10} />{Array.from({length: 7}, (_, i) => <g key={i}><rect x={40 + i * 270} y={932} width={240} height={170} rx={14} fill="#267670" stroke={BR} strokeWidth={8} /><circle cx={160 + i * 270} cy={972} r={14} fill="#f7d08a" stroke={BR} strokeWidth={6} /></g>)}
        {/* radio */}
        <g transform={`translate(700 ${868 - 6 * beat}) scale(${1 + 0.006 * beat} ${1 + 0.014 * beat})`} strokeLinejoin="round">
          <ellipse cy={6 + 6 * beat} rx={440} ry={14} fill={BR} opacity={0.5} />
          <path d="M-250 -470C-250 -560 250 -560 250 -470" fill="none" stroke={BR} strokeWidth={34} /><path d="M-250 -470C-250 -560 250 -560 250 -470" fill="none" stroke="#e4572e" strokeWidth={16} />
          <path d={`M340 -450L${470 + 6 * wave(t, 2)} -760`} stroke={BR} strokeWidth={13} strokeLinecap="round" /><circle cx={470 + 6 * wave(t, 2)} cy={-764} r={14} fill="#f2a541" stroke={BR} strokeWidth={7} />
          <rect x={-430} y={-470} width={860} height={450} rx={64} fill="url(#wd)" stroke={BR} strokeWidth={14} /><path d="M-390 -400C-390 -430 -370 -440 -340 -440H200" stroke="#e39a62" strokeWidth={12} fill="none" strokeLinecap="round" />
          <path d={[-360, -300, -240].map((y, i) => `M-416 ${y + 230}C-200 ${y + 220 + i * 6} 100 ${y + 246} 416 ${y + 232}`).join('')} stroke="#6b331b" strokeWidth={5} fill="none" opacity={0.5} />
          <rect x={-380} y={-420} width={760} height={350} rx={36} fill="#fbedcb" stroke={BR} strokeWidth={10} />
          {/* pembesar suara */}
          <g transform="translate(-216 -245)"><circle r={136} fill="#3a2018" /><circle r={120 * (1 + 0.02 * beat)} fill="#1f5f66" /><circle r={94 * (1 + 0.04 * beat)} fill="#2e8b84" />{[70, 48, 26].map((r, i) => <circle key={r} r={r * (1 + 0.07 * beat)} fill={['#f7d08a', '#f2a541', '#e4572e'][i]} />)}{Array.from({length: 24}, (_, i) => <circle key={i} r={6} cx={Math.cos((i * Math.PI) / 12) * 108} cy={Math.sin((i * Math.PI) / 12) * 108} fill="#fbedcb" />)}</g>
          {/* dail tanpa angka */}
          <g transform="translate(150 -320)"><rect x={-190} y={-66} width={380} height={118} rx={16} fill="#fff3cf" stroke={BR} strokeWidth={9} /><path d={Array.from({length: 25}, (_, i) => `M${-168 + i * 14} 26v${i % 4 ? -18 : -38}`).join('')} stroke={BR} strokeWidth={5} strokeLinecap="round" /><rect x={-170} y={-48} width={340} height={14} rx={7} fill="#f2a541" /><rect x={-60} y={-48} width={110} height={14} rx={7} fill="#2e8b84" /><path d={`M${nx * 0.6} -56V40`} stroke="#e4572e" strokeWidth={9} strokeLinecap="round" /></g>
          {/* tombol */}
          {[36, 264].map((x, i) => <g key={x} transform={`translate(${x} -162) rotate(${(i ? 1 : -1) * nx * 0.7})`}><circle r={62} fill={BR} /><circle r={50} fill={i ? '#e4572e' : '#2e8b84'} />{Array.from({length: 12}, (_, k) => <path key={k} d="M0 -50V-40" stroke="#fbedcb" strokeWidth={6} transform={`rotate(${k * 30})`} />)}<path d="M0 -36V-8" stroke="#fbedcb" strokeWidth={11} strokeLinecap="round" /></g>)}
          {[122, 150, 178].map((x, i) => <circle key={x} cx={x} cy={-190 + (i % 2) * 44} r={11} fill={wave(t, 8, i / 3) > 0 ? '#f2a541' : '#b98a4a'} stroke={BR} strokeWidth={5} />)}
          <path d="M-330 -20V0M330 -20V0" stroke={BR} strokeWidth={48} strokeLinecap="round" />
        </g>
        {/* cawan + kurma */}
        <g transform="translate(170 868)" stroke={BR} strokeWidth={9} strokeLinejoin="round"><path d="M-92 -8H92L70 6H-70Z" fill="#f2a541" /><path d="M-62 -104H62C62 -40 44 -10 0 -10C-44 -10 -62 -40 -62 -104Z" fill="#e4572e" /><path d="M60 -88C108 -92 108 -36 48 -38" fill="none" strokeWidth={15} /><path d="M-60 -74H60" stroke="#f7d08a" strokeWidth={12} />{[-28, 4, 34].map((x, i) => <path key={x} d={`M${x} -122C${x - 22 - 8 * wave(t, 2, i * 0.3)} -156 ${x + 24 + 8 * wave(t, 2, i * 0.3)} -178 ${x + 8 * wave(t, 2, i * 0.3)} -${216 + 10 * wave(t, 3, i * 0.2)}`} fill="none" stroke="#e4572e" strokeWidth={10} strokeLinecap="round" opacity={0.75} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
