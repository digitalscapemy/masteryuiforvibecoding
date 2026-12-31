import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat basuh: ikan atas dulang dacing jarum gantung di pasar; dacing berayun, jarum merah berayun naik, ekor mengibas. */
const r = mulberry32(14), X = 1200, INK = '#16171b', RD = '#c2331f';
const brush = (p: number[][], w: number, seed: number, dry = 0.2) => { const q = mulberry32(seed), L: string[] = [], R: string[] = [], n = p.length; p.forEach(([x, y], i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, k = Math.sin(Math.PI * (0.07 + 0.88 * (i / (n - 1)))) ** 0.5 * w * (1 - dry * q()); L.push(`${(x + nx * k).toFixed(1)} ${(y + ny * k).toFixed(1)}`); R.unshift(`${(x - nx * k * (1 - dry * q())).toFixed(1)} ${(y - ny * k).toFixed(1)}`); }); return `M${L.join('L')}L${R.join('L')}Z`; };
const bz = (a: number[], b: number[], c: number[], d: number[], n = 22) => Array.from({length: n}, (_, i) => { const u = i / (n - 1), v = 1 - u; return [0, 1].map((k) => v ** 3 * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u ** 3 * d[k]); });
const WASH = Array.from({length: 26}, () => ({x: r() * W, y: 120 + r() * 900, a: 200 + r() * 420, b: 30 + r() * 110, p: r()})), SPL = Array.from({length: 90}, () => ({x: X + (r() - 0.5) * 1100, y: 420 + r() * 560, s: 1 + r() ** 3 * 13}));
const SCL = Array.from({length: 46}, (_, i) => { const u = r(), v = r() * 2 - 1; return {x: -150 + u * 330, y: v * 58 * Math.sin(Math.PI * (0.2 + u * 0.66)) - 6, i}; });

export const W189FishScale: React.FC = () => {
  const t = useT(), sw = wave(t, 1) * 3.2 + wave(t, 2, 0.2) * 0.8, bo = wave(t, 3) * 7, nd = 38 + 60 * (0.5 - 0.5 * Math.cos(TAU * t)) + wave(t, 6) * 5, tl = wave(t, 3, 0.1) * 13;
  return (
    <AbsoluteFill style={{background: '#efe8da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pp" cx=".4" cy=".35" r=".9"><stop offset="0" stopColor="#fbf7ec" /><stop offset=".7" stopColor="#ede4d2" /><stop offset="1" stopColor="#d0c4ab" /></radialGradient><radialGradient id="ws"><stop offset="0" stopColor="#4a4f58" stopOpacity=".9" /><stop offset=".6" stopColor="#4a4f58" stopOpacity=".4" /><stop offset="1" stopColor="#4a4f58" stopOpacity="0" /></radialGradient><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23252b" /><stop offset=".45" stopColor="#6b7078" /><stop offset=".8" stopColor="#e6e1d4" /><stop offset="1" stopColor="#b9b4a7" /></linearGradient><radialGradient id="rd"><stop offset="0" stopColor={RD} stopOpacity=".95" /><stop offset=".82" stopColor={RD} stopOpacity=".8" /><stop offset="1" stopColor={RD} stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#pp)" />{WASH.map((q, i) => <ellipse key={i} cx={q.x + wave(t, 1, q.p) * 34} cy={q.y} rx={q.a} ry={q.b} fill={i % 3 ? '#fbf7ec' : 'url(#ws)'} opacity={i % 3 ? 0.35 : 0.17} />)}
        <circle cx={430} cy={330} r={150} fill="url(#rd)" opacity={0.28} />
        {/* bumbung gerai dan rasuk */}
        <path d={brush(bz([-40, 70], [500, 40], [1300, 96], [1980, 60], 40), 25, 3, 0.35)} fill={INK} /><path d={brush(bz([700, 100], [760, 300], [720, 520], [740, 760]), 0, 4)} fill={INK} />{Array.from({length: 12}, (_, i) => <path key={i} d={brush(bz([60 + i * 165, 80], [66 + i * 165, 110], [50 + i * 165, 150], [70 + i * 165, 190 + (i % 3) * 20], 10), 13, 20 + i, 0.5)} fill={i % 2 ? RD : '#5b6068'} opacity={0.8} />)}
        {SPL.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.s} fill={INK} opacity={0.2} />)}
        <g transform={`rotate(${sw} ${X} 76)`}>
          <path d={brush(bz([X, 70], [X + 26, 110], [X - 22, 130], [X, 168], 14), 9, 40)} fill={INK} /><circle cx={X} cy={176} r={19} fill="none" stroke={INK} strokeWidth={10} />
          {/* muka dacing */}
          <circle cx={X} cy={330} r={150} fill="#fbf7ec" /><path d={brush(Array.from({length: 60}, (_, i) => { const a = -1.4 + (i / 59) * TAU * 1.02; return [X + Math.cos(a) * 146, 330 + Math.sin(a) * 146]; }), 13, 41, 0.3)} fill={INK} />{Array.from({length: 21}, (_, i) => { const a = (-130 + i * 13) * (TAU / 360), b = i % 5 === 0; return <path key={i} d={`M${X + Math.sin(a) * 124} ${330 - Math.cos(a) * 124}L${X + Math.sin(a) * (b ? 94 : 108)} ${330 - Math.cos(a) * (b ? 94 : 108)}`} stroke={i > 14 ? RD : INK} strokeWidth={b ? 9 : 5} strokeLinecap="round" />; })}
          <g transform={`rotate(${-130 + nd * 2.2} ${X} 330)`}><path d={brush(bz([X, 366], [X + 1, 320], [X - 1, 270], [X, 226], 12), 7, 42)} fill={RD} /></g><circle cx={X} cy={330} r={13} fill={INK} />
          <g transform={`translate(0 ${bo})`}><path d={brush(bz([X, 478], [X + 4, 500], [X - 4, 520], [X, 544], 8), 8, 43)} fill={INK} /><circle cx={X} cy={552} r={12} fill="none" stroke={INK} strokeWidth={8} />
            {[-1, 1].map((d) => <path key={d} d={brush(bz([X, 556], [X + d * 110, 620], [X + d * 220, 720], [X + d * 306, 812]), 5, 44 + d, 0.3)} fill={INK} />)}<path d={brush(bz([X, 556], [X + 14, 640], [X + 40, 720], [X + 56, 780]), 3, 48, 0.3)} fill="#5b6068" />
            {/* ikan */}
            <g transform={`translate(${X - 6} 778) rotate(-3)`}><g transform={`rotate(${tl} 190 -4)`}><path d="M176 -4C230 -20 276 -76 330 -104C318 -50 306 -26 298 -4C310 20 320 50 336 88C280 66 232 14 176 -4Z" fill="#3a3d44" /><path d="M210 -8L312 -78M214 0L308 6M210 6L316 68" stroke="#cfcabd" strokeWidth={5} opacity={0.7} /></g><path d="M-40 -74C0 -128 80 -124 120 -88C100 -76 80 -66 60 -60Z" fill="#23252b" /><path d="M-270 6C-236 -66 -120 -96 -10 -84C90 -74 160 -34 200 -6C150 34 60 70 -50 72C-160 72 -240 48 -270 6Z" fill="url(#fs)" /><path d={brush(bz([-270, 4], [-200, -92], [40, -106], [204, -8], 30), 9, 50)} fill={INK} /><path d={brush(bz([-262, 14], [-190, 82], [40, 90], [196, 0], 30), 6, 51, 0.4)} fill={INK} />{SCL.map((s) => <path key={s.i} d={`M${s.x} ${s.y - 9}q15 9 0 19`} stroke={s.y < -14 ? '#a3a7ae' : '#3a3d44'} strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />)}<path d={brush(bz([-158, -62], [-126, -30], [-128, 24], [-160, 54], 14), 6, 52)} fill={INK} /><circle cx={-206} cy={-14} r={19} fill="#fbf7ec" stroke={INK} strokeWidth={6} /><circle cx={-206} cy={-14} r={9} fill={INK} /><path d="M-268 16q22 4 38 -4" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /><g transform={`rotate(${wave(t, 3, 0.4) * 9} -110 10)`}><path d="M-116 8C-80 6 -40 26 -22 56C-64 58 -104 44 -116 8Z" fill="#5b6068" stroke={INK} strokeWidth={5} /></g><path d={brush(bz([-140, 40], [-80, 58], [0, 58], [80, 40], 14), 5, 53, 0.6)} fill={RD} opacity={0.55} /></g>
            {/* dulang */}
            <path d={`M${X - 320} 812C${X - 250} 900 ${X + 250} 900 ${X + 320} 812C${X + 200} 852 ${X - 200} 852 ${X - 320} 812Z`} fill="#6b7078" /><path d={brush(bz([X - 324, 810], [X - 200, 858], [X + 200, 858], [X + 324, 810], 30), 10, 54)} fill={INK} /><path d={brush(bz([X - 306, 830], [X - 200, 916], [X + 200, 916], [X + 306, 830], 30), 11, 55, 0.4)} fill={INK} />
            {[0, 1].map((i) => { const u = (t * 3 + i / 2) % 1; return <ellipse key={i} cx={X + 60 - i * 170} cy={892 + u * u * 190} rx={6} ry={10 + u * 5} fill="#5b6068" opacity={0.7 * (1 - u * 0.6)} />; })}</g>
        </g>
        {/* lopak */}
        {[0, 1].map((i) => { const u = (t * 3 + i / 2 + 0.05) % 1; return <ellipse key={i} cx={X + 60 - i * 170} cy={1036} rx={20 + u * 150} ry={4 + u * 17} fill="none" stroke={INK} strokeWidth={5 * (1 - u)} opacity={0.55 * (1 - u)} />; })}<path d={brush(bz([700, 1052], [1000, 1034], [1400, 1060], [1800, 1040], 40), 10, 60, 0.8)} fill="#5b6068" opacity={0.5} />
        <rect x={252} y={880} width={66} height={66} rx={7} fill={RD} /><path d="M268 924C280 892 300 892 304 912C296 930 280 932 268 924ZM300 912l12 -10v22Z" fill="#efe8da" />
      </svg>
    </AbsoluteFill>
  );
};
