import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mid-century rata: belatuk menebuk batang ek penuh lubang buah ek, serpih kayu gugur, anak burung menjenguk dari lubang. */
const r = mulberry32(421);
const N = 40; // ketukan setiap loop kalau tanpa jeda
const BURST = [[0.06, 0.26], [0.42, 0.6], [0.76, 0.92]];
const ss = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const env = (t: number) => BURST.reduce((m, [a, b]) => Math.max(m, ss(a - 0.025, a, t) * (1 - ss(b, b + 0.025, t))), 0);
const hits = Array.from({length: N}, (_, k) => k / N).filter((t) => env(t) > 0.95);
const chips = hits.flatMap((h) => Array.from({length: 3}, () => ({h, vx: -90 - r() * 330, vy: -120 - r() * 300, s: 9 + r() * 15, a: r() * 360, w: (r() < 0.5 ? -1 : 1) * (200 + r() * 500), c: Math.floor(r() * 3)})));
const TX = 1240, TW = 390; // batang utama
const holes: [number, number, boolean][] = [];
for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) { const x = TX + 100 + i * 100 + (j % 2) * 38, y = 60 + j * 122 + r() * 24; if (!(y > 150 && y < 420 && x > TX + 140) && !(x < TX + 160 && y > 420 && y < 560)) holes.push([x, y, r() < 0.78]); }
const bark = Array.from({length: 46}, () => ({x: TX + 18 + r() * (TW - 36), y: r() * H, l: 50 + r() * 150, c: r() < 0.5}));
const trees = [[90, 74, 0], [330, 46, 0], [455, 64, 1], [850, 54, 0], [1010, 84, 1], [1720, 70, 0], [1840, 110, 1]];
const leaves = Array.from({length: 16}, () => ({x: r() * 1150, y: r() * H, s: 0.7 + r() * 0.8, p: r(), n: r() < 0.6 ? 1 : 2, c: Math.floor(r() * 4), w: r() < 0.5 ? 1 : -1}));
const OAK = 'M0 -40C12 -40 14 -28 10 -22C24 -26 28 -10 14 -6C28 -2 26 14 12 12C16 24 6 28 0 26C-6 28 -16 24 -12 12C-26 14 -28 -2 -14 -6C-28 -10 -24 -26 -10 -22C-14 -28 -12 -40 0 -40Z';
const Acorn = () => <g><path d="M-17 -4C-17 16 -6 26 0 32C6 26 17 16 17 -4Z" fill="#e0a03c" /><path d="M-8 0C-8 10 -5 16 -2 20" stroke="#f6cf7e" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-21 -3C-21 -20 21 -20 21 -3Z" fill="#7a4a2c" /></g>;

export const F421WoodpeckerOak: React.FC = () => {
  const t = useT(), e = env(t), b = e * (0.5 - 0.5 * Math.cos(TAU * N * t)) * 0.85 + (1 - e) * (0.62 + 0.16 * wave(t, 3)), blink = [0.34, 0.69, 0.97].some((c) => Math.abs(t - c) < 0.009);
  const hx = TX - 4, hy = 500;
  const peek = Math.max(0, wave(t, 2, -0.12)), look = wave(t, 4, 0.1);
  return (
    <AbsoluteFill style={{background: '#1d5a5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="den"><ellipse cx={TX + 262} cy={290} rx={76} ry={92} /></clipPath><clipPath id="tr"><rect x={TX} width={TW} height={H} /></clipPath></defs>
        <rect width={W} height={H} fill="#1d5a5c" />
        <g transform="translate(655 430)">{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + t * 15})`} d="M0 0L-34 -1500L34 -1500Z" fill="#2a6e6c" opacity={0.55} />)}<circle r={300 + 6 * wave(t, 1)} fill="#38807a" /><circle r={236 + 5 * wave(t, 1, 0.1)} fill="#f0b84a" /><circle r={172 + 4 * wave(t, 1, 0.2)} fill="#f8d27c" /></g>
        {trees.map(([x, w, c], i) => <g key={i} fill={c ? '#143f45' : '#17494d'}><rect x={x - w / 2} y={0} width={w} height={H} /><path d={`M${x} ${300 + i * 60}L${x + (i % 2 ? -1 : 1) * 150} ${190 + i * 60}L${x + (i % 2 ? -1 : 1) * 158} ${204 + i * 60}L${x} ${350 + i * 60}Z`} /></g>)}
        <path d="M0 900C260 830 520 870 760 910C1040 955 1400 850 1920 900V1080H0Z" fill="#123a3f" />
        <path d="M0 985C300 930 700 1000 1000 990C1300 975 1600 940 1920 985V1080H0Z" fill="#d9743c" /><path d="M0 1035C400 1000 800 1050 1200 1032C1500 1015 1700 1020 1920 1038V1080H0Z" fill="#b9552e" />
        {leaves.map((l, i) => { const y = (((l.y / (H + 120) + l.n * t) % 1) * (H + 120)) - 60; return <path key={i} transform={`translate(${l.x + 60 * wave(t, 2, l.p)} ${y}) rotate(${l.w * 360 * t + 40 * wave(t, 2, l.p + 0.2) + l.p * 360}) scale(${l.s})`} d={OAK} fill={['#e8843c', '#f0b84a', '#c9502e', '#f4d9a0'][l.c]} />; })}
        {/* batang ek */}
        <path d={`M${TX} 0V${H}H${TX + TW}V0Z`} fill="#a8653a" /><rect x={TX} width={70} height={H} fill="#c98250" /><rect x={TX + TW - 110} width={110} height={H} fill="#84482b" />
        <g clipPath="url(#tr)">{bark.map((k, i) => <path key={i} d={`M${k.x} ${k.y}q14 ${k.l / 2} 0 ${k.l}`} stroke={k.c ? '#6e3a24' : '#d79a66'} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />)}</g>
        {holes.map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={30} ry={33} fill="#d79a66" /><ellipse cx={2} rx={26} ry={29} fill="#40201a" />{a ? <g transform={`rotate(${(i * 47) % 40 - 20}) scale(0.92)`}><Acorn /></g> : null}</g>)}
        {/* sarang */}
        <ellipse cx={TX + 258} cy={288} rx={92} ry={108} fill="#d79a66" /><ellipse cx={TX + 262} cy={290} rx={76} ry={92} fill="#2c1614" />
        <g clipPath="url(#den)"><g transform={`translate(${TX + 262 + look * 6} ${410 - peek * 88}) rotate(${look * 5})`}><path d="M-44 90V-6C-44 -58 44 -58 44 -6V90Z" fill="#1f2a30" /><path d="M-26 90V10C-26 -12 26 -12 26 10V90Z" fill="#fbf0d8" /><path d="M-22 -40Q-8 -74 0 -50Q10 -78 20 -40Z" fill="#e0452f" /><circle cx={-20} cy={-10} r={12} fill="#fff" /><circle cx={20} cy={-10} r={12} fill="#fff" /><circle cx={-18 + look * 3} cy={-10} r={6.5} fill="#15191c" /><circle cx={22 + look * 3} cy={-10} r={6.5} fill="#15191c" /><path d={`M-14 4L0 ${26 + 5 * wave(t, 12)}L14 4Q0 -4 -14 4Z`} fill="#f0b84a" /></g></g>
        {/* garis hentakan */}
        {[0, 1, 2, 3, 4].map((k) => { const a = (-150 + k * 22) * Math.PI / 180, v = e * (1 - b) ** 2; return <path key={k} d={`M${hx + Math.cos(a) * 44} ${hy + Math.sin(a) * 44}L${hx + Math.cos(a) * (50 + 56 * v)} ${hy + Math.sin(a) * (50 + 56 * v)}`} stroke="#fff1cf" strokeWidth={9} strokeLinecap="round" opacity={Math.min(1, v * 1.4)} />; })}
        {/* lubang baru */}
        <ellipse cx={TX + 24} cy={hy} rx={34} ry={36} fill="#f1c48c" /><ellipse cx={TX + 20} cy={hy} rx={24} ry={27} fill="#40201a" />
        {/* belatuk */}
        <g transform={`translate(${TX} 700) rotate(${-2.5 * b})`}>
          <path d="M-96 110L-150 300L-112 288L-92 318L-40 130Z" fill="#141c22" /><path d="M-112 210L-126 282L-104 274Z" fill="#fbf0d8" />
          <path d="M-60 170C-20 150 -8 60 -34 -30C-52 -96 -96 -150 -150 -160C-206 -150 -236 -70 -220 20C-206 100 -140 180 -60 170Z" fill="#fbf0d8" />
          <path d="M-150 -168C-232 -160 -270 -60 -246 40C-226 122 -160 186 -84 176C-128 130 -128 70 -122 20C-114 -50 -112 -120 -150 -168Z" fill="#1f2a30" />
          <path d="M-214 -60C-256 20 -210 120 -100 190C-108 120 -122 20 -160 -50C-176 -78 -200 -84 -214 -60Z" fill="#141c22" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-206 + k * 16} ${-4 + k * 40}l${54 - k * 5} ${-20 + k * 2}`} stroke="#fbf0d8" strokeWidth={13} strokeLinecap="round" />)}
          <path d="M-52 -20C-60 10 -60 60 -50 110" stroke="#e8c48c" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="2 26" />
          {[40, 112].map((y) => <g key={y} stroke="#f0913c" strokeWidth={12} strokeLinecap="round" fill="none"><path d={`M-48 ${y}L-6 ${y - 10}`} /><path d={`M-8 ${y - 10}L24 ${y - 30}M-8 ${y - 10}L30 ${y - 8}M-8 ${y - 10}L22 ${y + 14}`} /></g>)}
          {/* kepala: b = 0 paruh kena lubang */}
          <g transform={`rotate(${-24 * b} -150 -70)`}>
            <path d="M-206 -90C-222 -160 -214 -210 -170 -236C-120 -258 -84 -226 -84 -190C-84 -150 -100 -120 -94 -70C-120 -40 -190 -40 -206 -90Z" fill="#1f2a30" />
            <path d="M-98 -218C-120 -272 -190 -290 -268 -262C-236 -254 -226 -246 -218 -232C-240 -232 -254 -226 -266 -212C-222 -214 -190 -190 -160 -196C-134 -200 -116 -206 -98 -218Z" fill="#e0452f" />
            <path d="M-96 -186C-130 -176 -176 -170 -204 -120C-202 -100 -198 -86 -190 -76C-170 -130 -130 -150 -90 -158Z" fill="#fbf0d8" />
            <path d="M-100 -216L18 -200L-90 -170C-84 -184 -86 -202 -100 -216Z" fill="#f0b84a" /><path d="M-88 -194L18 -200L-90 -170C-87 -178 -86 -186 -88 -194Z" fill="#d48a2c" />
            <circle cx={-128} cy={-208} r={16} fill="#fff" />{blink ? <circle cx={-128} cy={-208} r={17} fill="#e0452f" /> : <><circle cx={-125} cy={-208} r={9} fill="#15191c" /><circle cx={-122} cy={-212} r={3.2} fill="#fff" /></>}
          </g>
        </g>
        {chips.map((c, i) => { const q = ((((t - c.h) % 1) + 1) % 1) * 10; if (q > 1.35) return null; const y = hy + c.vy * q + 560 * q * q; return <path key={i} transform={`translate(${hx - 10 + c.vx * q} ${y}) rotate(${c.a + c.w * q}) scale(${Math.min(1, q * 14) * c.s / 14})`} d="M-14 -5L10 -8L15 4L-10 8Z" fill={['#f1c48c', '#d79a66', '#fff1cf'][c.c]} />; })}
      </svg>
    </AbsoluteFill>
  );
};
