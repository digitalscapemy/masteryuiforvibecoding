import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Canting melukis sulur lilin pada kain nila yang mengalir ke kiri; hujung canting tetap di x = TIP. */
const P = 960, TIP = 1230;
const f = (x: number) => 610 + 92 * Math.sin((TAU * x) / P) + 26 * Math.sin((TAU * 2 * x) / P + 0.8);
const slope = (x: number) => (f(x + 4) - f(x - 4)) / 8;
const vine = (a: number, b: number) => { let d = ''; for (let x = a; x <= b; x += 12) d += `${d ? 'L' : 'M'}${x} ${f(x).toFixed(1)}`; return d; };
const LEAVES = Array.from({length: 8}, (_, i) => ({x: 40 + i * (P / 8), up: i % 2 === 0, fl: i % 4 === 1}));
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const WAX = '#f3e6c8';

const Leaf: React.FC<{g: number}> = ({g}) => (
  <g transform={`scale(${g})`}>
    <path d="M0 0C6 -30 -4 -52 14 -72" stroke={WAX} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M14 -70C-34 -96 -30 -150 20 -186C62 -150 62 -98 14 -70Z" fill="#1c4d86" stroke={WAX} strokeWidth={6.5} />
    <path d="M15 -76C18 -110 16 -140 19 -168M16 -96L-6 -112M17 -96L38 -114M17 -122L0 -138M18 -122L34 -138" stroke={WAX} strokeWidth={4} fill="none" strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={66 + i * 4} cy={-84 - i * 22} r={5 - i * 0.6} fill={WAX} />)}
  </g>
);
const Flower: React.FC<{g: number}> = ({g}) => (
  <g transform={`scale(${g})`}>
    <path d="M0 0C-8 -26 4 -50 0 -74" stroke={WAX} strokeWidth={6} fill="none" />
    <g transform="translate(0 -122)">
      {Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -14C-26 -36 -20 -66 0 -78C20 -66 26 -36 0 -14Z" fill={i % 2 ? '#b0532e' : '#8f3f26'} stroke={WAX} strokeWidth={5.5} />)}
      <circle r={17} fill="#d79a3c" stroke={WAX} strokeWidth={5} />{Array.from({length: 6}, (_, i) => <circle key={i} cx={9 * Math.cos(i * TAU / 6)} cy={9 * Math.sin(i * TAU / 6)} r={2.4} fill={WAX} />)}
    </g>
  </g>
);
const Border: React.FC<{y: number; flip?: boolean}> = ({y, flip}) => (
  <g transform={`translate(0 ${y}) scale(1 ${flip ? -1 : 1})`}>
    <path d={`M-100 0H${W + P + 200}M-100 78H${W + P + 200}`} stroke={WAX} strokeWidth={6} />
    {Array.from({length: 38}, (_, i) => <g key={i} transform={`translate(${-80 + i * 80} 0)`}><path d="M0 74C2 40 18 20 40 10C62 20 78 40 80 74" fill="#8f3f26" stroke={WAX} strokeWidth={4.5} /><path d="M24 72C26 54 32 44 40 38C48 44 54 54 56 72Z" fill="#d79a3c" stroke={WAX} strokeWidth={3} /><circle cx={0} cy={20} r={6} fill={WAX} /></g>)}
  </g>
);
const DOTS = (() => { const r = mulberry32(4); return Array.from({length: 90}, () => ({x: r() * P, y: 330 + r() * 560, s: 2 + r() * 2.6})).filter((d) => Math.abs(d.y - f(d.x)) > 215); })();

export const M151BatikCanting: React.FC = () => {
  const t = useT(), s = t * P, ty = f(TIP + s), sl = slope(TIP + s);
  const items = [-1, 0, 1, 2, 3].flatMap((k) => LEAVES.map((l) => ({...l, X: l.x + k * P - s, wx: l.x + k * P})));
  return (
    <AbsoluteFill style={{background: '#12315c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="cl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0d2547" /><stop offset="0.5" stopColor="#1b4579" /><stop offset="1" stopColor="#0c213f" /></linearGradient>
          <pattern id="wv" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 2H8M0 6H8" stroke="#fff" strokeOpacity="0.045" strokeWidth="1.6" /><path d="M2 0V8M6 0V8" stroke="#000" strokeOpacity="0.1" strokeWidth="1.6" /></pattern>
          <linearGradient id="cop" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#ffd9ae" /><stop offset="0.3" stopColor="#d9804a" /><stop offset="0.75" stopColor="#8b3f1e" /><stop offset="1" stopColor="#c97242" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0ab6c" /><stop offset="0.5" stopColor="#a8693a" /><stop offset="1" stopColor="#5c3218" /></linearGradient>
          <radialGradient id="wet"><stop offset="0" stopColor="#ffe9b0" stopOpacity="0.75" /><stop offset="1" stopColor="#ffd884" stopOpacity="0" /></radialGradient>
          <radialGradient id="lt" cx="0.72" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffe2b0" stopOpacity="0.2" /><stop offset="0.5" stopColor="#ffd08a" stopOpacity="0.06" /><stop offset="1" stopColor="#020812" stopOpacity="0.6" /></radialGradient>
          <clipPath id="done"><rect x={-200} y={-300} width={TIP + 200} height={1700} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#cl)" />
        <g transform={`rotate(-5 ${W / 2} ${H / 2})`}>
          <g transform={`translate(${-(s % 80)} 0)`}><Border y={1000} /></g>
          <g transform={`translate(${-s} 0)`}>{[0, 1, 2].flatMap((k) => DOTS.map((d, i) => <circle key={`${k}-${i}`} cx={d.x + k * P} cy={d.y} r={d.s} fill={WAX} opacity={0.75 * clamp((TIP - (d.x + k * P - s)) / 60)} />))}</g>
          <g transform={`translate(${-s} 0)`}>
            <path d={vine(TIP + s, TIP + s + 900)} stroke="#a9c1dd" strokeOpacity={0.35} strokeWidth={2.4} strokeDasharray="2 10" strokeDashoffset={0} fill="none" strokeLinecap="round" />
          </g>
          <g clipPath="url(#done)"><g transform={`translate(${-s} 0)`}><path d={vine(s - 160, TIP + s + 12)} stroke={WAX} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={vine(s - 160, TIP + s + 12)} stroke="#fffaf0" strokeWidth={2.4} strokeOpacity={0.7} transform="translate(-1 -2)" fill="none" /></g></g>
          {items.filter((l) => l.X > -260 && l.X < TIP).map((l, i) => {
            const g = clamp((TIP - l.X) / 190), e = g * g * (3 - 2 * g), a = (Math.atan(slope(l.wx)) * 180) / Math.PI;
            return <g key={i} transform={`translate(${l.X} ${f(l.wx)}) rotate(${a + (l.up ? 14 : 166)})`}>{l.fl ? <Flower g={e} /> : <Leaf g={e * 0.86} />}</g>;
          })}
          <ellipse cx={TIP - 14} cy={ty} rx={70} ry={42} fill="url(#wet)" />
          {/* bayang canting */}
          <g transform={`translate(${TIP + 46} ${ty + 74})`} opacity={0.36}><path d="M0 -40C60 -70 150 -60 190 -20L820 -150L830 -100L200 40C150 80 40 60 0 -40Z" fill="#020915" /></g>
          <g transform={`translate(${TIP} ${ty}) rotate(${sl * 7 + wave(t, 2) * 0.8})`}>
            <path d="M0 0C10 -34 44 -58 92 -66L98 -46C60 -40 30 -22 9 3Z" fill="url(#cop)" stroke="#5d2a12" strokeWidth={2} />
            <path d="M80 -128C74 -60 96 -26 150 -24C206 -26 232 -66 224 -132Z" fill="url(#cop)" stroke="#5d2a12" strokeWidth={2.5} />
            <path d="M96 -112C94 -74 106 -52 124 -42" stroke="#fff0d8" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} />
            <ellipse cx={152} cy={-130} rx={73} ry={17} fill="#7a3819" /><ellipse cx={152} cy={-127} rx={63} ry={12} fill="#c98b2e" /><ellipse cx={138 + wave(t, 2) * 8} cy={-129} rx={26} ry={4.5} fill="#ffe3a0" opacity={0.9} />
            <path d="M216 -96L300 -122L306 -92L222 -62Z" fill="url(#cop)" stroke="#5d2a12" strokeWidth={2} />
            <path d="M296 -128C420 -168 640 -238 900 -318L914 -262C660 -186 440 -122 304 -84Z" fill="url(#wd)" />
            <path d="M330 -128C480 -176 700 -244 900 -304" stroke="#ffd9a3" strokeWidth={5} opacity={0.55} fill="none" />
            {[318, 332, 346].map((x) => <path key={x} d={`M${x} ${-137 - (x - 318) * 0.32}l9 44`} stroke="#4a2410" strokeWidth={4} />)}
            {Array.from({length: 7}, (_, i) => { const p = (t * 2 + i / 7) % 1; return <ellipse key={i} cx={150 + Math.sin(p * 5 + i) * 26} cy={-150 - p * 190} rx={16 + p * 34} ry={12 + p * 26} fill="#fff" opacity={0.09 * Math.sin(Math.PI * p)} />; })}
            <circle cx={2} cy={-1} r={7 + 2 * pulse(t * 4 % 1, 0.5, 0.2)} fill="#ffe7ac" />
          </g>
        </g>
        <rect width={W} height={H} fill="url(#wv)" /><rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
