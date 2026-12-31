import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetakan kayu Jepun: bunga ceri mengecut jadi buah merah lalu mekar semula; kelopak gugur, kabus hanyut. Ruang teks kiri atas. */
const INK = '#1c2338';
const sm = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const PET = 'M0 0C-26 -14 -30 -46 -11 -60L0 -51L11 -60C30 -46 26 -14 0 0Z';
const Bloom: React.FC<{k: number; r: number}> = ({k, r}) => (
  <g transform={`rotate(${r}) scale(${k})`}>{[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><path d={PET} fill="#f9d6d0" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" /><path d="M0 -4C-10 -14 -10 -28 0 -36C10 -28 10 -14 0 -4Z" fill="#e58d8f" opacity={0.75} /></g>)}{Array.from({length: 10}, (_, i) => <g key={i} transform={`rotate(${i * 36 + 12})`}><path d="M0 0V-21" stroke={INK} strokeWidth={1.8} /><circle cy={-23} r={3.2} fill="#e9b23c" stroke={INK} strokeWidth={1.2} /></g>)}</g>
);
const Cherry: React.FC<{k: number}> = ({k}) => (
  <g transform={`scale(${k})`}><path d="M0 -31C12 -42 40 -34 40 -2C40 26 20 42 0 42C-20 42 -40 26 -40 -2C-40 -34 -12 -42 0 -31Z" fill="#c22a33" stroke={INK} strokeWidth={3.4 / Math.max(0.35, k)} /><path d="M40 -2C40 26 20 42 0 42C-10 42 -20 38 -27 31C4 30 26 12 28 -28C36 -22 40 -12 40 -2Z" fill="#7d1730" opacity={0.75} /><path d="M-26 -8C-26 -18 -20 -25 -13 -26" stroke="#ffd9cf" strokeWidth={6} strokeLinecap="round" fill="none" /></g>
);
const SITES = [[330, 0.0, 128], [470, 0.32, 150], [610, 0.62, 124], [740, 0.14, 160], [880, 0.46, 138], [1010, 0.8, 120], [1130, 0.25, 140], [1240, 0.56, 112]] as const;
const by = (x: number) => -0.28 * (x - 0) + 34 * Math.sin(x / 170); // garis dahan (koordinat tempatan, ke kiri)
const PETALS = (() => { const r = mulberry32(6); return Array.from({length: 30}, () => ({x: r() * 1900 + 100, p: r(), k: 1, s: 0.32 + r() * 0.34, r: r() * 360, d: 120 + r() * 240, w: r()})); })();
const Mist: React.FC<{y: number; t: number; p: number; c: string; o: number}> = ({y, t, p, c, o}) => (
  <g transform={`translate(${wave(t, 1, p) * 46} ${y})`} opacity={o} fill={c}><rect x={-200} y={0} width={900} height={34} rx={17} /><rect x={-60} y={34} width={1240} height={30} rx={15} /><rect x={780} y={12} width={900} height={24} rx={12} /><rect x={1240} y={34} width={900} height={32} rx={16} /></g>
);

export const F113CherryUkiyo: React.FC = () => {
  const t = useT();
  const mtn = (pts: string, f: string) => <path d={pts} fill={f} stroke={INK} strokeWidth={3} strokeLinejoin="round" />;
  return (
    <AbsoluteFill style={{background: '#f0e2c2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#27466e" /><stop offset="0.1" stopColor="#5f87a0" /><stop offset="0.26" stopColor="#e9dec0" /><stop offset="0.55" stopColor="#f3dfb9" /><stop offset="0.72" stopColor="#eeb79a" /></linearGradient>
          <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d92a3" /><stop offset="1" stopColor="#dfe0c6" /></linearGradient><linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f5a78" /><stop offset="1" stopColor="#a9c3b8" /></linearGradient><linearGradient id="m3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c5a4e" /><stop offset="1" stopColor="#8fae86" /></linearGradient>
          <linearGradient id="la" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9cbc4" /><stop offset="1" stopColor="#23507a" /></linearGradient>
          <linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d6a50" /><stop offset="1" stopColor="#4a3230" /></linearGradient>
          <pattern id="wg" width="420" height="26" patternUnits="userSpaceOnUse"><path d="M0 4Q105 1 210 5T420 4M0 12Q120 16 230 11T420 12M0 20Q90 17 200 21T420 20" stroke="#5a3a20" strokeWidth="0.9" fill="none" opacity="0.13" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {mtn('M-20 800C200 740 330 620 470 500C530 450 570 440 620 486C760 620 900 730 1140 790V900H-20Z', 'url(#m1)')}
        <path d="M470 500C530 450 570 440 620 486L650 516L612 548L590 520L560 566L530 522L500 556L452 516Z" fill="#fbf4e2" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <Mist y={690} t={t} p={0.1} c="#f7ead0" o={0.95} />
        {mtn('M700 860C900 800 1000 690 1160 640C1320 600 1440 700 1560 740C1720 780 1860 770 1960 730V920H700Z', 'url(#m2)')}
        {mtn('M-20 850C160 780 300 790 440 830C600 870 760 860 900 880V960H-20Z', 'url(#m3)')}
        {Array.from({length: 17}, (_, i) => { const x = 20 + i * 47, y = 836 + Math.sin(i * 1.3) * 15; return <path key={i} d={`M${x} ${y}l-13 26h8l-13 24h36l-13 -24h8Z`} fill="#20483f" stroke={INK} strokeWidth={2} strokeLinejoin="round" />; })}
        <Mist y={800} t={t} p={0.55} c="#f3dfc0" o={0.92} />
        <rect y={890} width={W} height={190} fill="url(#la)" /><path d={`M0 890H${W}`} stroke={INK} strokeWidth={3} />
        {Array.from({length: 7}, (_, j) => <path key={j} d={'M' + Array.from({length: 100}, (_, i) => `${i * 20 - 30} ${(910 + j * 25 + Math.sin(TAU * (i / 8 - (j % 2 ? 2 : 1) * t + j * 0.3)) * (3 + j * 0.9)).toFixed(1)}`).join('L')} stroke={j % 2 ? '#f0e8cf' : INK} strokeWidth={2.4} fill="none" opacity={0.55} strokeDasharray={`${150 + j * 30} ${70 + j * 14}`} />)}
        {/* dahan */}
        <g transform={`translate(${W + 20} 560) rotate(${wave(t, 1) * 0.9})`}>
          {SITES.map(([x, ph, L], i) => {
            const u = (t + ph) % 1, bl = sm(0, 0.16, u) * (1 - sm(0.36, 0.46, u)), ch = sm(0.44, 0.68, u) * (1 - sm(0.93, 0.995, u)), hang = sm(0.4, 0.66, u) * (1 - sm(0.93, 1, u)), y0 = by(x) + 4, len = 26 + (L - 26) * hang, sw = wave(t, 2, ph) * 5 * hang, sg = i % 2 ? 1 : -1, bud = Math.max(0, 1 - bl - ch);
            return (
              <g key={i} transform={`translate(${-x} ${y0})`}>
                <g transform={`rotate(${sw + sg * 9})`}><path d={`M0 0Q${sg * 14} ${len * 0.5} 0 ${len}`} stroke={INK} strokeWidth={7.5} fill="none" /><path d={`M0 0Q${sg * 14} ${len * 0.5} 0 ${len}`} stroke="#7d9a55" strokeWidth={3.6} fill="none" /><g transform={`translate(0 ${len})`}>{bud > 0.02 && <ellipse rx={11 * bud} ry={15 * bud} fill="#e58d8f" stroke={INK} strokeWidth={2.4} />}{ch > 0.02 && <g transform={`translate(0 ${34 * ch})`}><Cherry k={ch * 1.12} /></g>}{bl > 0.02 && <Bloom k={bl * 1.12} r={i * 31 + u * 40} />}</g></g>
                {/* pasangan kedua, sedikit lewat */}
                {i % 2 === 0 && (() => { const v = (t + ph + 0.93) % 1, b2 = sm(0, 0.16, v) * (1 - sm(0.36, 0.46, v)), c2 = sm(0.44, 0.68, v) * (1 - sm(0.93, 0.995, v)), h2 = sm(0.4, 0.66, v) * (1 - sm(0.93, 1, v)), l2 = 22 + (L * 0.8 - 22) * h2, bd = Math.max(0, 1 - b2 - c2); return <g transform={`rotate(${-34 * sg * (1 - h2 * 0.35) + wave(t, 2, ph + 0.1) * 5 * h2})`}><path d={`M0 0V${l2}`} stroke={INK} strokeWidth={7.5} /><path d={`M0 0V${l2}`} stroke="#7d9a55" strokeWidth={3.6} /><g transform={`translate(0 ${l2})`}>{bd > 0.02 && <ellipse rx={10 * bd} ry={13 * bd} fill="#e58d8f" stroke={INK} strokeWidth={2.4} />}{c2 > 0.02 && <g transform={`translate(0 ${34 * c2})`}><Cherry k={c2} /></g>}{b2 > 0.02 && <Bloom k={b2 * 0.95} r={i * 47} />}</g></g>; })()}
              </g>
            );
          })}
          <path d={`M40 -60${Array.from({length: 34}, (_, i) => { const x = i * 40; return `L${-x} ${(by(x) - 27 + i * 0.68 + Math.sin(i * 2.1) * 4).toFixed(1)}`; }).join('')}L-1370 ${by(1370) - 2}${Array.from({length: 34}, (_, i) => { const x = (33 - i) * 40; return `L${-x} ${(by(x) + 27 - (33 - i) * 0.68 + Math.cos(i * 1.7) * 4).toFixed(1)}`; }).join('')}L40 60Z`} fill="url(#bk)" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          {Array.from({length: 24}, (_, i) => { const x = 30 + i * 52; return <path key={i} d={`M${-x} ${by(x) - 8}q-16 ${i % 2 ? 7 : -5} -32 1`} stroke={INK} strokeWidth={2.4} fill="none" opacity={0.7} strokeLinecap="round" />; })}
          {[[250, -30, -70], [560, 20, -64], [820, -10, -58], [1090, 24, -62]].map(([x, a, y], i) => <g key={i} transform={`translate(${-x} ${by(x) - 14}) rotate(${a + wave(t, 2, i * 0.2) * 5})`}><path d={`M0 0C-30 -24 -30 -74 0 -112C30 -74 30 -24 0 0Z`} fill={i % 2 ? '#8ba455' : '#5f8a55'} stroke={INK} strokeWidth={3} /><path d={`M0 0V-104M0 -26l13 -13M0 -26l-13 -13M0 -50l14 -14M0 -50l-14 -14`} stroke={INK} strokeWidth={1.8} fill="none" />{y ? null : null}</g>)}
        </g>
        {PETALS.map((p, i) => { const u = (p.p + t * p.k) % 1, x = p.x - p.d * u + Math.sin(TAU * (u * 2 + p.w)) * 34, y = 260 + u * 860, s = p.s * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** 0.5; return <g key={i} transform={`translate(${x} ${y}) rotate(${p.r + u * 360}) scale(${s} ${s * (0.55 + 0.45 * Math.sin(TAU * (u * 3 + p.w)))})`}><path d={PET} fill="#f9d6d0" stroke={INK} strokeWidth={3} /></g>; })}
        <rect width={W} height={H} fill="url(#wg)" /><rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={INK} strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
