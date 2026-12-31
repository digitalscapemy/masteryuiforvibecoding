import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Glassmorphism isometrik: telefon dengan kad ikon ibadah melayang, gelang arah kiblat berputar. Tiada teks. */
const C = 0.866, S = 0.5;
const R = mulberry32(2027);
const ORB = Array.from({length: 26}, () => ({x: R() * W, y: R() * H, r: 3 + R() * 9, p: R(), k: 1 + Math.floor(R() * 2)}));
/** satah lantai iso pada ketinggian z; u ke kanan-bawah, v ke kiri-bawah */
const Plane: React.FC<{x: number; y: number; z: number; children: React.ReactNode; o?: number}> = ({x, y, z, children, o = 1}) => <g transform={`matrix(${C} ${S} ${-C} ${S} ${1120 + (x - y) * C} ${200 + (x + y) * S - z})`} opacity={o}>{children}</g>;
const st = (n: number, a: number, b: number) => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n - Math.PI / 2, r = i % 2 ? b : a; return `${i ? 'L' : 'M'}${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; }).join('') + 'Z';
const PW = 400, PH = 790;
const Glass: React.FC<{w: number; h: number; c: string; r?: number}> = ({w, h, c, r = 30}) => <g><rect width={w} height={h} rx={r} fill={c} fillOpacity={0.42} /><rect width={w} height={h} rx={r} fill="url(#gl)" /><rect x={1.5} y={1.5} width={w - 3} height={h - 3} rx={r - 1} fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={3} /></g>;
export const M445PrayerAppPhone: React.FC = () => {
  const t = useT(), f = (p: number, a = 16) => a * wave(t, 1, p), q = wave(t, 1) * 34 + wave(t, 3, 0.2) * 5;
  const Sh: React.FC<{x: number; y: number; w: number; h: number; z: number}> = ({x, y, w, h, z}) => <Plane x={x} y={y} z={26}><rect x={10} y={10} width={w} height={h} rx={34} fill="#12083a" opacity={0.34 - z / 1400} /></Plane>;
  const z = [150 + f(0), 210 + f(0.3), 130 + f(0.6), 250 + f(0.15), 180 + f(0.8)];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a1a6e" /><stop offset="0.5" stopColor="#4a35b8" /><stop offset="1" stopColor="#1b7fa8" /></linearGradient>
          <radialGradient id="b1"><stop offset="0" stopColor="#5ff0c8" stopOpacity={0.75} /><stop offset="1" stopColor="#5ff0c8" stopOpacity={0} /></radialGradient><radialGradient id="b2"><stop offset="0" stopColor="#ff8ad0" stopOpacity={0.7} /><stop offset="1" stopColor="#ff8ad0" stopOpacity={0} /></radialGradient>
          <linearGradient id="sc" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#1c1357" /><stop offset="0.6" stopColor="#3b2a9c" /><stop offset="1" stopColor="#1f8f9c" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.6} /><stop offset="0.45" stopColor="#fff" stopOpacity={0.08} /><stop offset="1" stopColor="#fff" stopOpacity={0.3} /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset="1" stopColor="#f2a93c" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b8ffe6" /><stop offset="1" stopColor="#2fc6a0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={1520 + f(0.2, 60)} cy={260 + f(0.5, 40)} r={520} fill="url(#b2)" /><circle cx={820 + f(0.7, 60)} cy={880 + f(0.1, 40)} r={560} fill="url(#b1)" />
        {/* grid lantai */}
        <Plane x={-1400} y={-900} z={-60} o={0.13}><path d={Array.from({length: 33}, (_, i) => `M${i * 90} 0V2880M0 ${i * 90}H2880`).join('')} stroke="#fff" strokeWidth={3} /></Plane>
        {ORB.map((b, i) => <circle key={i} cx={b.x + 14 * wave(t, 1, b.p)} cy={b.y + 24 * wave(t, b.k, b.p)} r={b.r} fill="#fff" opacity={0.25 + 0.2 * wave(t, 2, b.p)} />)}
        <Plane x={60} y={60} z={-60}><rect x={-20} y={-20} width={PW + 60} height={PH + 60} rx={80} fill="#0d062c" opacity={0.42} /></Plane>
        {/* telefon: ketebalan */}
        {Array.from({length: 13}, (_, i) => <Plane key={i} x={0} y={0} z={-34 + i * 3}><rect width={PW} height={PH} rx={62} fill={i > 10 ? '#d9dcff' : i % 12 === 0 ? '#5a5590' : '#8f8cc4'} /></Plane>)}
        <Plane x={0} y={0} z={5}><rect x={5} y={5} width={PW - 10} height={PH - 10} rx={57} fill="#120b38" /><rect x={18} y={18} width={PW - 36} height={PH - 36} rx={46} fill="url(#sc)" /><rect x={PW / 2 - 54} y={32} width={108} height={24} rx={12} fill="#0d062c" />
          {/* kandungan skrin: siluet + bar kemajuan */}
          <g transform="translate(200 236)"><circle r={118} fill="none" stroke="#fff" strokeOpacity={0.16} strokeWidth={20} /><circle r={118} fill="none" stroke="url(#mt)" strokeWidth={20} strokeLinecap="round" strokeDasharray={`${741 * (0.5 + 0.34 * wave(t, 1))} 741`} transform="rotate(-90)" /><path d="M-70 60V8H-60V-24L-52 -40L-44 -24V8H-36C-38 -28 -16 -34 0 -62C16 -34 38 -28 36 8H44V-24L52 -40L60 -24V8H70V60H16V38C16 24 6 20 0 12C-6 20 -16 24 -16 38V60Z" fill="#fff" opacity={0.92} /></g>
          {[0, 1, 2, 3, 4].map((i) => { const pp = (((t * 5 - i + 0.5) % 5) + 5) % 5, on = Math.max(0, Math.min(1, pp * 6, (1.25 - pp) * 6)); return <g key={i} transform={`translate(44 ${420 + i * 66})`}><rect width={PW - 88} height={52} rx={18} fill="#fff" opacity={0.13 + 0.21 * on} /><circle cx={30} cy={26} r={13} fill="#fff" opacity={0.6} /><circle cx={30} cy={26} r={13} fill="#ffd76a" opacity={on} /><rect x={58} y={19} width={104 + ((i * 37) % 60)} height={13} rx={6.5} fill="#fff" opacity={0.7} /><rect x={PW - 154} y={14} width={46} height={24} rx={12} fill="#fff" opacity={0.35} /><rect x={PW - 154} y={14} width={46} height={24} rx={12} fill="#46e0b4" opacity={on} /><circle cx={PW - 154 + (12 + 22 * on)} cy={26} r={9} fill="#fff" /></g>; })}
        </Plane>
        {/* kad 1: kompas kiblat */}
        <Sh x={250} y={-120} w={300} h={300} z={z[1]} /><Plane x={250} y={-120} z={z[1]}><Glass w={300} h={300} c="#8f7bff" r={56} /><g transform="translate(150 150)"><circle r={116} fill="#fff" opacity={0.2} />{Array.from({length: 36}, (_, i) => <path key={i} d={`M0 -112V${i % 9 ? -100 : -88}`} stroke="#fff" strokeWidth={i % 9 ? 3 : 7} strokeLinecap="round" transform={`rotate(${i * 10 + q})`} />)}<g transform={`rotate(${q})`}><path d="M0 -84L22 0L0 18L-22 0Z" fill="url(#gd)" /><path d="M0 84L18 6L0 18L-18 6Z" fill="#fff" opacity={0.75} /><g transform="translate(0 -58)"><rect x={-17} y={-60} width={34} height={34} rx={4} fill="#1a1038" /><rect x={-17} y={-51} width={34} height={7} fill="#ffd76a" /></g></g><circle r={11} fill="#fff" /></g></Plane>
        {/* kad 2: sabit */}
        <Sh x={-190} y={90} w={210} h={210} z={z[0]} /><Plane x={-190} y={90} z={z[0]}><Glass w={210} h={210} c="#ff8ad0" r={48} /><g transform={`translate(105 105) rotate(${f(0.4, 9)})`}><path d="M24 -62A66 66 0 1 0 24 62A50 50 0 1 1 24 -62Z" fill="url(#gd)" /><path d={st(5, 25, 11)} fill="#fff" transform={`translate(36 -4) scale(${1 + 0.14 * wave(t, 3)})`} /></g></Plane>
        {/* kad 3: tasbih */}
        <Sh x={500} y={400} w={250} h={210} z={z[2]} /><Plane x={500} y={400} z={z[2]}><Glass w={250} h={210} c="#5ff0c8" r={48} /><g transform="translate(125 92)">{Array.from({length: 18}, (_, i) => { const a = (i * TAU) / 18 + (t * TAU) / 18 * 4; return <circle key={i} cx={Math.cos(a) * 80} cy={Math.sin(a) * 54} r={12} fill="url(#mt)" stroke="#fff" strokeWidth={2.5} />; })}<path d="M0 54V84M-10 84L-15 108M0 84V112M10 84L15 108" stroke="#fff" strokeWidth={6} strokeLinecap="round" /><circle cy={70} r={9} fill="#ffd76a" /></g></Plane>
        {/* kad 4: graf amal + hati */}
        <Sh x={-230} y={470} w={290} h={200} z={z[4]} /><Plane x={-230} y={470} z={z[4]}><Glass w={290} h={200} c="#6fb8ff" r={44} />{[0, 1, 2, 3, 4].map((i) => { const h = 50 + 36 * wave(t, 2, i * 0.17) + i * 9; return <rect key={i} x={36 + i * 32} y={164 - h} width={20} height={h} rx={10} fill={i % 2 ? '#fff' : 'url(#gd)'} opacity={0.95} />; })}<g transform={`translate(238 76) scale(${1 + 0.12 * Math.max(0, wave(t, 6))})`}><path d="M0 34C-54 -2 -34 -42 0 -16C34 -42 54 -2 0 34Z" fill="#ff6f9f" /></g></Plane>
        {/* loceng kecil terapung */}
        <Sh x={530} y={700} w={130} h={130} z={z[3]} /><Plane x={530} y={700} z={z[3]}><Glass w={130} h={130} c="#ffd76a" r={65} /><g transform={`translate(65 62) rotate(${wave(t, 5) * 12} 0 -34)`}><path d="M-34 22C-26 8 -28 -8 -24 -18C-18 -38 18 -38 24 -18C28 -8 26 8 34 22Z" fill="#fff" /><circle cy={31} r={9} fill="#fff" /></g></Plane>
      </svg>
    </AbsoluteFill>
  );
};
