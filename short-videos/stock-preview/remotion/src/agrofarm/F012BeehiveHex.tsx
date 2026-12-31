import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Makro sarang lebah: lebah pekerja berjalan mengelilingi sel, madu dalam sel naik bila lebah singgah. */
const R = 128, DX = R * Math.sqrt(3), DY = R * 1.5;
const hex = (r: number, x = 0, y = 0) => 'M' + Array.from({length: 6}, (_, i) => { const a = (i / 6) * TAU + TAU / 12; return `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const CELLS = (() => { const r = mulberry32(14), o: {x: number; y: number; k: number; p: number; g: number}[] = []; for (let j = -1; j < 7; j++) for (let i = -1; i < 10; i++) { const x = i * DX + (j % 2 ? DX / 2 : 0) + 20, y = j * DY + 60; o.push({x, y, k: r() < 0.2 ? 2 : r() < 0.86 ? 1 : 0, p: r(), g: r()}); } return o; })();
/** Laluan tertutup licin. */
const path = (cx: number, cy: number, a: number, b: number, k: number, u: number): [number, number] => [cx + a * Math.sin(TAU * u) + a * 0.18 * Math.sin(TAU * (3 * u + k)), cy + b * Math.cos(TAU * u) + b * 0.22 * Math.sin(TAU * (2 * u + k))];
const BEES = [{cx: 640, cy: 560, a: 380, b: 250, k: 0.2, o: 0.12, d: 1, s: 1.18}, {cx: 660, cy: 545, a: 390, b: 260, k: 0.2, o: 0.58, d: 1, s: 1.08}, {cx: 1300, cy: 250, a: 250, b: 170, k: 0.6, o: 0.3, d: -1, s: 0.98}];

const Bee: React.FC<{t: number; ph: number}> = ({t, ph}) => {
  const g = (i: number) => 15 * wave(t, 22, ph + (i % 2) * 0.5), fl = 1 - 0.28 * Math.abs(wave(t, 26, ph));
  const legs = [[58, 0], [22, 1], [-14, 0]];
  return (
    <g>
      <g fill="none" stroke="#2b1608" strokeLinecap="round" strokeLinejoin="round">{legs.map(([x, i]) => [1, -1].map((s) => <g key={`${x}${s}`}><path d={`M${x} ${s * 26}L${x + 14 + g(i + (s > 0 ? 0 : 1))} ${s * 66}L${x + 2 + 1.500 * g(i + (s > 0 ? 0 : 1))} ${s * 102}l16 ${s * 10}`} strokeWidth={9} /><path d={`M${x} ${s * 26}L${x + 14 + g(i + (s > 0 ? 0 : 1))} ${s * 66}`} strokeWidth={13} /></g>))}
        <path d={`M118 -16C146 -30 152 -48 ${176} ${-46 + 7 * wave(t, 9, ph)}M118 16C146 30 152 48 ${176} ${46 + 7 * wave(t, 9, ph + 0.4)}`} strokeWidth={6.500} /></g>
      {[1, -1].map((s) => <circle key={s} cx={-22} cy={s * 64} r={12} fill="#ffb629" />)}
      {/* abdomen */}
      <path d="M8 -44C-50 -64 -142 -52 -176 0C-142 52 -50 64 8 44Z" fill="url(#f12ab)" />
      <path d="M-28 -53Q-46 0 -28 53L-52 53Q-72 0 -52 -53ZM-78 -52Q-98 0 -78 52L-102 45Q-122 0 -102 -45ZM-126 -36Q-142 0 -126 36L-146 26Q-160 0 -146 -26Z" fill="#2a1507" />
      <path d="M0 -26C-50 -44 -120 -36 -158 -8C-120 -22 -50 -26 0 -14Z" fill="#fff3c0" opacity={0.45} />
      <path d="M-172 -5L-192 0L-172 5Z" fill="#2a1507" />
      {/* toraks berbulu */}
      {Array.from({length: 34}, (_, i) => { const a = (i / 34) * TAU; return <path key={i} d={`M${44 + 44 * Math.cos(a)} ${46 * Math.sin(a)}L${44 + 60 * Math.cos(a + 0.12)} ${60 * Math.sin(a + 0.12)}`} stroke={i % 2 ? '#d9902a' : '#f4bf5d'} strokeWidth={6} strokeLinecap="round" />; })}
      <ellipse cx={44} rx={50} ry={50} fill="url(#f12th)" />
      {/* kepala */}
      <ellipse cx={108} rx={29} ry={35} fill="#3a1e0b" /><ellipse cx={112} cy={-23} rx={17} ry={14} fill="#120803" transform="rotate(24 112 -23)" /><ellipse cx={112} cy={23} rx={17} ry={14} fill="#120803" transform="rotate(-24 112 23)" /><circle cx={116} cy={-27} r={4} fill="#fff" opacity={0.85} /><circle cx={114} cy={19} r={3.500} fill="#fff" opacity={0.6} />
      {/* sayap */}
      {[1, -1].map((s) => <g key={s} transform={`translate(34 ${s * 22}) rotate(${s * (12 + 8 * wave(t, 7, ph))}) scale(1 ${s * fl})`}><path d="M0 0C-50 -6 -150 18 -172 62C-166 96 -100 84 -56 52C-26 32 -6 16 0 0Z" fill="#fff7dd" opacity={0.52} stroke="#8a5a1e" strokeWidth={2.500} /><path d="M0 0C-50 20 -110 40 -160 66M-40 14C-70 34 -90 52 -108 74M-70 22L-120 24" stroke="#8a5a1e" strokeWidth={2} fill="none" opacity={0.7} /></g>)}
    </g>);
};

export const F012BeehiveHex: React.FC = () => {
  const t = useT();
  const pos = BEES.map((b) => { const u = b.d * t + b.o, p = path(b.cx, b.cy, b.a, b.b, b.k, u), q = path(b.cx, b.cy, b.a, b.b, b.k, u + b.d * 0.006); return {x: p[0], y: p[1], an: (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI + 3 * wave(t, 22, b.o)}; });
  const near = (x: number, y: number) => Math.min(1, pos.reduce((s, p) => s + Math.exp(-(((p.x - x) ** 2 + (p.y - y) ** 2) / 32000)), 0));
  return (
    <AbsoluteFill style={{background: '#7a3e08'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f12wax" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd98a" /><stop offset="0.5" stopColor="#e79b2d" /><stop offset="1" stopColor="#9a5310" /></linearGradient>
          <linearGradient id="f12deep" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#3f1a03" /><stop offset="1" stopColor="#a95a10" /></linearGradient>
          <radialGradient id="f12hon" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor="#ffe27a" /><stop offset="0.4" stopColor="#fbab1c" /><stop offset="0.8" stopColor="#d36f05" /><stop offset="1" stopColor="#8f4203" /></radialGradient>
          <radialGradient id="f12cap" cx="0.4" cy="0.32" r="0.8"><stop offset="0" stopColor="#ffeec2" /><stop offset="0.6" stopColor="#eeba62" /><stop offset="1" stopColor="#b8762a" /></radialGradient>
          <linearGradient id="f12ab"><stop offset="0" stopColor="#c56f0d" /><stop offset="0.5" stopColor="#ffb629" /><stop offset="1" stopColor="#f09a17" /></linearGradient>
          <radialGradient id="f12th" cx="0.42" cy="0.35" r="0.75"><stop offset="0" stopColor="#ffd98a" /><stop offset="0.55" stopColor="#cf8420" /><stop offset="1" stopColor="#5a2c08" /></radialGradient>
          <radialGradient id="f12lt" cx="0.3" cy="0.3" r="0.95"><stop offset="0" stopColor="#fff2b8" stopOpacity="0.36" /><stop offset="0.45" stopColor="#ffb833" stopOpacity="0" /><stop offset="1" stopColor="#2b0f00" stopOpacity="0.78" /></radialGradient>
          <linearGradient id="f12r"><stop offset="0.55" stopColor="#4a1e02" stopOpacity="0" /><stop offset="1" stopColor="#4a1e02" stopOpacity="0.72" /></linearGradient>
        </defs>
        {CELLS.map((c, i) => {
          const n = near(c.x, c.y), lv = 0.72 + 0.1 * wave(t, 1, c.p) + 0.2 * n, gl = pulse(t, c.p, 0.09);
          return <g key={i} transform={`translate(${c.x} ${c.y})`}>
            <path d={hex(R + 1)} fill="url(#f12wax)" /><path d={hex(R - 7)} fill="none" stroke="#ffeab3" strokeWidth={3} opacity={0.6} /><path d={hex(R - 17)} fill="url(#f12deep)" />
            {c.k === 2 ? <g><path d={hex(R - 15)} fill="url(#f12cap)" /><path d="M-60 -18Q-20 -44 24 -30M-40 34Q0 52 50 26M-10 -4Q16 6 40 -6" stroke="#fff3cf" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /><path d="M-56 -8Q-16 -34 28 -20M-36 44Q4 62 54 36" stroke="#a2651f" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} /></g> : null}
            {c.k === 1 ? <g transform={`translate(${4 * (1 - lv)} ${26 * (1 - lv)})`}><path d={hex((R - 19) * (0.74 + 0.26 * lv))} fill="url(#f12hon)" strokeLinejoin="round" /><path d={hex((R - 26) * (0.74 + 0.26 * lv))} fill="none" stroke="#ffe88f" strokeWidth={3.500} opacity={0.5} /><path d={`M-62 -22Q-54 -62 -6 -74`} stroke="#fffbe0" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.75 + 0.25 * gl} /><circle cx={16} cy={-72} r={6} fill="#fffbe0" opacity={0.9} /><path d="M30 60Q58 44 66 12" stroke="#ffd45c" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
              {[0, 1].map((b) => { const u = (2 * t + c.g + b * 0.5) % 1; return <circle key={b} cx={(c.g - 0.5) * 70 + b * 26} cy={44 - 74 * u} r={5 * Math.sin(Math.PI * u)} fill="#fff2b0" opacity={0.7} />; })}</g> : null}
          </g>; })}
        <rect width={W} height={H} fill="url(#f12lt)" /><rect width={W} height={H} fill="url(#f12r)" />
        {pos.map((p, i) => <g key={i}><g transform={`translate(${p.x + 20} ${p.y + 30}) rotate(${p.an}) scale(${BEES[i].s})`} opacity={0.4}><ellipse cx={-70} rx={112} ry={56} fill="#2b0f00" /><ellipse cx={60} rx={80} ry={52} fill="#2b0f00" /></g><g transform={`translate(${p.x} ${p.y}) rotate(${p.an}) scale(${BEES[i].s})`}><Bee t={t} ph={BEES[i].o} /></g></g>)}
      </svg>
    </AbsoluteFill>
  );
};
