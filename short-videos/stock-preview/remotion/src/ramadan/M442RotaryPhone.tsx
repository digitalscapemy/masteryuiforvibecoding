import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster retro 70-an: telefon dail lama berdering, panggilan keluarga jauh; dail berputar, gagang melompat. Tiada angka. */
const C = ['#e4572e', '#f2a541', '#f7d08a', '#2e8b84', '#1f5f66'], BR = '#3a2018';
export const M442RotaryPhone: React.FC = () => {
  const t = useT(), CX = 690;
  const p = (t * 2) % 1, ring = p < 0.42 ? Math.sin((p / 0.42) * Math.PI) ** 0.5 : 0, jig = ring * Math.sin(TAU * p * 40), hop = ring * (16 + 8 * Math.sin(TAU * p * 20));
  const dial = p > 0.5 ? 100 * Math.sin(((p - 0.5) / 0.5) * Math.PI) ** 1.4 : 0;
  const Cord = (() => { const pts: string[] = [], n = 260, x0 = CX + 214, y0 = 420 - hop, x1 = CX + 292, y1 = 838; for (let i = 0; i <= n; i++) { const u = i / n, a = u * TAU * 17, bx = x0 + (x1 - x0) * u + 170 * Math.sin(Math.PI * u) + ring * 14 * Math.sin(TAU * (u * 2 - p * 8)), by = y0 + (y1 - y0) * u + 60 * Math.sin(Math.PI * u) ** 2; pts.push(`${i ? 'L' : 'M'}${(bx + Math.cos(a) * 21 * Math.min(1, u * 12, (1 - u) * 12)).toFixed(1)} ${(by + Math.sin(a) * 15).toFixed(1)}`); } return pts.join(''); })();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7f50" /><stop offset="1" stopColor="#c9401f" /></linearGradient></defs>
        <rect width={W} height={H} fill="#1f5f66" />
        {/* jalur lengkung retro dari kiri atas ke kanan */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-40 ${250 + i * 74}H900A${510 - i * 74} ${510 - i * 74} 0 0 1 ${1410 - i * 74} 760V1100`} fill="none" stroke={['#f7d08a', '#f2a541', '#e4572e', '#2e8b84'][i]} strokeWidth={75} />)}
        {/* bulan + bintang kecil di kanan (ruang teks) */}
        <path d="M1700 130A74 74 0 1 0 1740 246A60 60 0 1 1 1700 130Z" fill="#f7d08a" transform={`rotate(${5 * wave(t, 1)} 1680 190)`} />{[[1540, 160, 13], [1790, 330, 10], [1600, 300, 8], [240, 110, 12], [620, 130, 9], [1080, 120, 11]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s * (0.8 + 0.35 * wave(t, 2, i * 0.27))})`} d="M0 -1.8Q0.15 -0.15 1.8 0Q0.15 0.15 0 1.8Q-0.15 0.15 -1.8 0Q-0.15 -0.15 0 -1.8Z" fill="#fff3cf" />)}
        {/* bunyi deringan */}
        {[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M${CX + s * (300 + i * 52)} ${300 - i * 34}C${CX + s * (352 + i * 60)} ${350 - i * 18} ${CX + s * (352 + i * 60)} ${430 + i * 18} ${CX + s * (300 + i * 52)} ${480 + i * 34}`} stroke="#fff3cf" strokeWidth={17} strokeLinecap="round" fill="none" opacity={Math.max(0, ring - i * 0.2) * (0.6 + 0.4 * Math.sin(TAU * p * 20 - i))} />))}
        {/* meja */}
        <rect y={900} width={W} height={180} fill="#f7d08a" /><rect y={888} width={W} height={26} fill={BR} /><path d={Array.from({length: 26}, (_, i) => `M${i * 80 - 40} 1000l40 -46l40 46l-40 46Z`).join('')} fill="none" stroke="#f2a541" strokeWidth={13} />
        <ellipse cx={CX} cy={894} rx={360} ry={18} fill={BR} />
        {/* alas renda */}
        <path d={Array.from({length: 15}, (_, i) => `M${CX - 406 + i * 54} 902a27 27 0 0 0 54 0`).join('')} fill="#fff3cf" stroke={BR} strokeWidth={6} />
        <path d={Cord} stroke={BR} strokeWidth={19} fill="none" strokeLinejoin="round" /><path d={Cord} stroke="#f2a541" strokeWidth={9} fill="none" strokeLinejoin="round" />
        <g transform={`translate(${CX + jig * 5} 890) rotate(${jig * 0.8})`} stroke={BR} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">
          <path d="M-250 0V-14H-160V0ZM160 0V-14H250V0Z" fill={BR} />
          <path d="M-300 -20C-320 -60 -240 -250 -170 -330C-140 -366 140 -366 170 -330C240 -250 320 -60 300 -20C290 -6 -290 -6 -300 -20Z" fill="url(#bd)" /><path d="M-262 -70C-236 -150 -190 -250 -146 -304" stroke="#ffc09a" strokeWidth={15} fill="none" />
          <path d="M-150 -340V-398H-100V-352M150 -340V-398H100V-352" fill="#c9401f" />
          {/* dail */}
          <circle cy={-172} r={134} fill="#fff3cf" /><g transform={`translate(0 -172) rotate(${dial})`}><circle r={112} fill="#2e8b84" />{Array.from({length: 10}, (_, i) => { const a = (-60 - i * 29) * (Math.PI / 180); return <circle key={i} cx={Math.cos(a) * 80} cy={Math.sin(a) * 80} r={17} fill="#fff3cf" strokeWidth={8} />; })}</g><circle cy={-172} r={42} fill="#f2a541" /><path d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 15 : 25; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${-172 + Math.sin(a) * q}`; }).join('') + 'Z'} fill="#e4572e" strokeWidth={5} /><path d="M92 -112L128 -84" strokeWidth={15} />
          {/* gagang */}
          <g transform={`translate(${-jig * 6} ${-hop}) rotate(${jig * 2.4} 0 -430)`}><path d="M-270 -372C-300 -450 -240 -512 -150 -512H150C240 -512 300 -450 270 -372C262 -352 150 -352 142 -372C138 -410 120 -430 80 -430H-80C-120 -430 -138 -410 -142 -372C-150 -352 -262 -352 -270 -372Z" fill="url(#bd)" /><path d="M-232 -424C-222 -466 -186 -484 -140 -484H60" stroke="#ffc09a" strokeWidth={15} fill="none" /><path d="M-262 -384H-150M150 -384H262" stroke={BR} strokeWidth={10} /></g>
        </g>
        {/* bingkai gambar masjid + kurma */}
        <g transform="translate(150 888)" stroke={BR} strokeWidth={9} strokeLinejoin="round"><path d="M-90 0H90L72 -56H-72Z" fill="#2e8b84" />{[-46, -14, 18, 48].map((x, i) => <ellipse key={x} cx={x} cy={-66 - (i % 2) * 10} rx={24} ry={15} fill="#8a4a28" strokeWidth={7} transform={`rotate(${i * 20 - 30} ${x} ${-66})`} />)}<path d="M-60 -26H60" stroke="#f7d08a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
