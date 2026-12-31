import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandang atas: cangkul menarik tanah membentuk alur; bedengan berjalan ke kanan satu jalur setiap tarikan (4 tarikan / loop). */
const N = 4, RP = 240; // lebar satu alur
const rnd = mulberry32(256);
const CLODS = [0, 1, 2, 3].map(() => Array.from({length: 26}, () => ({dx: rnd() * 2 - 1, y: rnd() * H, r: 7 + rnd() * 17, a: rnd() * 360, c: Math.floor(rnd() * 4)})));
const BROWN = ['#8a5232', '#74432a', '#9c6340', '#5f3622'];
const blob = (r: number, k: number) => Array.from({length: 7}, (_, i) => { const a = (i / 7) * TAU, q = r * (0.75 + ((k * (i + 3) * 37) % 10) / 24); return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('') + 'Z';
const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));
const HX = 1010; // garis kerja cangkul

export const F256HoeFurrow: React.FC = () => {
  const t = useT();
  const T = t * N + 0.36, f = T % 1, row = Math.floor(T);
  // 0-.6 tarik ke bawah, .6-1 angkat balik ke atas sambil lantai beralih satu alur
  const pull = f < 0.6 ? ease(f / 0.6) : 1 - ease((f - 0.6) / 0.4), lift = f < 0.6 ? 0 : Math.sin(((f - 0.6) / 0.4) * Math.PI);
  const shift = f < 0.6 ? 0 : ease((f - 0.6) / 0.4) * RP, hy = -70 + pull * 960;
  const yEnd = f < 0.6 ? hy + 4 : 894 + ease((f - 0.6) / 0.22) * (H + 80 - 894);
  const furrow = (x: number, y1: number, k: number) => {
    const w = 62, CLOD = CLODS[(((k + row) % 4) + 4) % 4];
    return (
      <g key={k} transform={`translate(${x} 0)`}>
        <path d={`M${-w} -40${Array.from({length: 12}, (_, i) => `L${-w + (i % 2 ? 7 : -5)} ${-40 + ((i + 1) / 12) * (y1 + 40)}`).join('')}Q0 ${y1 + 60} ${w} ${y1}${Array.from({length: 12}, (_, i) => `L${w + (i % 2 ? -6 : 6)} ${y1 - ((i + 1) / 12) * (y1 + 40)}`).join('')}Z`} fill="#3f2416" />
        <path d={`M${-w + 24} -40V${y1 - 6}Q0 ${y1 + 26} 6 ${y1 - 10}V-40Z`} fill="#2b170e" />
        {CLOD.map((c, i) => c.y < y1 && <g key={i} transform={`translate(${(c.dx > 0 ? 1 : -1) * (76 + Math.abs(c.dx) * 20)} ${c.y}) rotate(${c.a})`}><path d={blob(c.r, i)} fill="#2b170e" transform="translate(4 5)" opacity={0.5} /><path d={blob(c.r, i)} fill={BROWN[c.c]} /></g>)}
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: '#6a3c25'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="g256" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c98f5a" /><stop offset=".4" stopColor="#f0c184" /><stop offset="1" stopColor="#a86d3c" /></linearGradient>
          <linearGradient id="s256" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d929b" /><stop offset=".6" stopColor="#dbe7ea" /><stop offset="1" stopColor="#fff" /></linearGradient></defs>
        {/* tanah belum digarap (kanan) rata, warna turquoise rumput penutup */}
        <rect width={W} height={H} fill="#2f8f86" />
        <g transform={`translate(${-shift} 0)`}>
          {Array.from({length: 26}, (_, i) => Array.from({length: 14}, (_, j) => { const x = i * 80 - 40 + (j % 2) * 40, y = j * 82 + 10, k = wave(t, 2, (x - shift) / 1600 + y / 900) * 6; return <path key={`${i}-${j}`} d={`M${x} ${y}q-4 -14 ${-14 + k} -22M${x} ${y}q0 -16 ${k} -28M${x} ${y}q4 -14 ${14 + k} -22`} stroke={(i + j) % 3 ? '#57b3a4' : '#8fd1b8'} strokeWidth={5} fill="none" strokeLinecap="round" />; }))}
        </g>
        {/* tanah digarap (kiri) */}
        <g transform={`translate(${-shift} 0)`}>
          <path d={`M-100 -40H${HX - RP / 2}${Array.from({length: 18}, (_, i) => `L${HX - RP / 2 + (i % 2 ? 13 : -9)} ${i * 64}`).join('')}V${H + 40}H-100Z`} fill="#7a4629" />
          {Array.from({length: 6}, (_, i) => furrow(HX - RP * (i + 1), H + 80, 3 - i))}
          <clipPath id="c256"><rect x={HX - RP} y={-90} width={RP * 2} height={Math.max(1, yEnd + 90)} /></clipPath>
          <g clipPath="url(#c256)"><path d={`M${HX - RP / 2 - 20} -40H${HX + RP / 2}${Array.from({length: 18}, (_, i) => `L${HX + RP / 2 + (i % 2 ? 13 : -9)} ${i * 64}`).join('')}V${H + 40}H${HX - RP / 2 - 20}Z`} fill="#7a4629" />{furrow(HX, H + 80, 4)}</g>
        </g>
        {/* jalur bawah selepas tarikan penuh ditutup oleh tanah */}
        {/* longgokan tanah di hadapan mata */}
        {f < 0.6 && Array.from({length: 9}, (_, i) => <path key={i} transform={`translate(${HX + (i - 4) * 19} ${hy + 58 + ((i * 7) % 5) * 5 + Math.sin(f * 40 + i) * 4}) rotate(${i * 50 + f * 300}) scale(${0.5 + pull})`} d={blob(17, i)} fill={BROWN[i % 4]} />)}
        {/* bayang + cangkul (mata di bawah, pemegang ke atas-kanan) */}
        <g transform={`translate(${HX + 26 + lift * 60} ${hy + 26 + lift * 70})`} opacity={0.3}><path d="M-80 -20H80L66 46H-66Z" fill="#120904" /><path d="M-9 -10L300 -900H330L16 -4Z" fill="#120904" /></g>
        <g transform={`translate(${HX} ${hy - lift * 24}) scale(${1 + lift * 0.09})`}>
          <path d="M-13 -20L290 -900H322L17 -12Z" fill="url(#g256)" /><path d="M-2 -40L296 -900" stroke="#ffe3b4" strokeWidth={4} opacity={0.6} />
          <path d="M-82 -26H82L68 44C40 54 -40 54 -68 44Z" fill="url(#s256)" stroke="#3b4a50" strokeWidth={4} strokeLinejoin="round" /><path d="M-68 40C-40 50 40 50 68 40" stroke="#fff" strokeWidth={5} fill="none" />
          <rect x={-26} y={-46} width={54} height={44} rx={9} fill="#e0523c" stroke="#7c2417" strokeWidth={4} /><circle cx={1} cy={-24} r={7} fill="#7c2417" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
