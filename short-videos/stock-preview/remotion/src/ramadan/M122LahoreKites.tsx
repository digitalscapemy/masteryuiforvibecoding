import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Layang-layang di langit Lahore, cetakan risograph tiga dakwat: kubah putih, menara merah pasir, tali dari bumbung kota. */
const PK = '#ff4f7b', BL = '#2447c4', YL = '#ffc928', PA = '#fbf4e4';
const r = mulberry32(41);
type K = {x: number; y: number; ax: number; ay: number; px: number; py: number; s: number; c: number; bx: number; by: number; kx: number};
const KITES: K[] = [
  {x: 420, y: 330, ax: 130, ay: 60, px: 0, py: 0.25, s: 1.9, c: 0, bx: 120, by: 1000, kx: 1}, {x: 860, y: 190, ax: 110, ay: 46, px: 0.4, py: 0.1, s: 1.25, c: 1, bx: 640, by: 900, kx: 1}, {x: 1500, y: 300, ax: 130, ay: 70, px: 0.7, py: 0.45, s: 1.6, c: 2, bx: 1850, by: 960, kx: 1},
  {x: 170, y: 150, ax: 70, ay: 34, px: 0.2, py: 0.6, s: 0.8, c: 2, bx: 330, by: 880, kx: 2}, {x: 1210, y: 120, ax: 80, ay: 30, px: 0.55, py: 0.8, s: 0.75, c: 0, bx: 1180, by: 860, kx: 2}, {x: 1760, y: 140, ax: 60, ay: 36, px: 0.9, py: 0.3, s: 0.85, c: 1, bx: 1640, by: 860, kx: 2}, {x: 640, y: 440, ax: 70, ay: 34, px: 0.3, py: 0.7, s: 0.7, c: 1, bx: 480, by: 880, kx: 2},
];
const DOTS = (() => { const o: {x: number; y: number; r: number}[] = []; for (let j = 0; j < 66; j++) for (let i = 0; i < 100; i++) { const y = j * 14, k = 1 - y / 900; if (k > 0.02) o.push({x: i * 20 + (j % 2) * 10, y, r: 7.6 * k ** 0.9}); } return o; })();
const SKYD = DOTS.map((d) => `M${d.x - d.r} ${d.y}a${d.r} ${d.r} 0 1 0 ${2 * d.r} 0a${d.r} ${d.r} 0 1 0 ${-2 * d.r} 0`).map((s) => s.replace(/(\d+\.\d\d)\d+/g, '$1')).join('');
const GLOW = Array.from({length: 40}, (_, j) => Array.from({length: 100}, (_, i) => { const y = 560 + j * 13, k = (y - 560) / 400, R = Math.min(7.8, 9 * k); return R > 0.8 ? `M${i * 20 + (j % 2) * 10 - R} ${y}a${R.toFixed(1)} ${R.toFixed(1)} 0 1 0 ${(2 * R).toFixed(1)} 0a${R.toFixed(1)} ${R.toFixed(1)} 0 1 0 ${(-2 * R).toFixed(1)} 0` : ''; }).join('')).join('');
const SPECK = Array.from({length: 520}, () => { const x = r() * W, y = r() * H, q = 0.6 + r() * 2.2; return `M${x.toFixed(0)} ${y.toFixed(0)}h${q.toFixed(1)}v${q.toFixed(1)}h${-q.toFixed(1)}Z`; }).join('');
const dome = (x: number, y: number, s: number) => `M${x - 86 * s} ${y}C${x - 124 * s} ${y - 70 * s} ${x - 60 * s} ${y - 118 * s} ${x - 14 * s} ${y - 150 * s}L${x} ${y - 196 * s}L${x + 14 * s} ${y - 150 * s}C${x + 60 * s} ${y - 118 * s} ${x + 124 * s} ${y - 70 * s} ${x + 86 * s} ${y}Z`;
const min = (x: number, y: number, h: number, w: number) => `M${x - w} ${y}L${x - w * 0.8} ${y - h}H${x + w * 0.8}L${x + w} ${y}Z`;
const chh = (x: number, y: number, w: number) => `M${x - w} ${y}V${y - w * 1.3}H${x - w * 1.35}V${y - w * 1.6}H${x + w * 1.35}V${y - w * 1.3}H${x + w}V${y}H${x + w * 0.62}V${y - w * 1.0}H${x - w * 0.62}V${y}ZM${x - w} ${y - w * 1.6}C${x - w * 1.3} ${y - w * 2.5} ${x - 4} ${y - w * 2.7} ${x} ${y - w * 3.5}C${x + 4} ${y - w * 2.7} ${x + w * 1.3} ${y - w * 2.5} ${x + w} ${y - w * 1.6}Z`;
const CITY = (() => { let d = 'M-20 1100V930', x = -20; while (x < W) { const w = 50 + r() * 90, y = 890 + r() * 70; d += `V${y}h${w}`; x += w; if (r() > 0.6) { d += `v-26h16v26`; x += 16; } } return d + 'V1100Z'; })();

export const M122LahoreKites: React.FC = () => {
  const t = useT();
  const kp = (k: K) => ({x: k.x + wave(t, k.kx, k.px) * k.ax, y: k.y + wave(t, k.kx * 2, k.py) * k.ay, a: 38 * Math.cos(TAU * (k.kx * t + k.px)) + 12 * wave(t, 3, k.py)});
  const col = (c: number) => [[PK, YL, BL], [YL, BL, PK], [BL, PK, YL]][c];
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={PA} />
        <g style={{mixBlendMode: 'multiply'}}><path d={SKYD} fill="#7f9bea" opacity={0.75} /></g><g style={{mixBlendMode: 'multiply'}}><path d={GLOW} fill={YL} opacity={0.95} transform="translate(4 3)" /></g>
        {/* menara + masjid */}
        <g>
          {[430, 1490].map((x) => <g key={x}><path d={min(x, 900, 420, 27)} fill={PK} transform="translate(6 4)" /><path d={min(x, 900, 420, 27)} fill="none" stroke={BL} strokeWidth={3.5} />{[130, 240, 350].map((q) => <path key={q} d={`M${x - 31} ${900 - q}H${x + 31}v-11H${x - 31}Z`} fill={BL} />)}<path d={chh(x, 480, 20)} fill={PA} stroke={BL} strokeWidth={3.5} /></g>)}
          <path d="M520 900V690H1400V900Z" fill={PK} transform="translate(6 4)" /><path d="M520 900V690H1400V900Z" fill="none" stroke={BL} strokeWidth={4} />
          {[690, 1230].map((x) => <g key={x}><path d={dome(x, 652, 0.92)} fill="#fff" /><path d={dome(x, 652, 0.92)} fill="none" stroke={BL} strokeWidth={4} /><path d={`M${x - 84} 690V650H${x + 84}V690Z`} fill="#fff" stroke={BL} strokeWidth={4} /><path d={`M${x + 20} 646C${x + 92} 600 ${x + 70} 550 ${x + 20} 520C${x + 50} 560 ${x + 52} 610 ${x + 20} 646Z`} fill={BL} opacity={0.35} /></g>)}
          <path d={dome(960, 604, 1.24)} fill="#fff" /><path d={dome(960, 604, 1.24)} fill="none" stroke={BL} strokeWidth={4.5} /><path d="M850 640V600H1070V640Z" fill="#fff" stroke={BL} strokeWidth={4} /><path d="M990 598C1090 540 1054 470 990 426C1030 480 1034 550 990 598Z" fill={BL} opacity={0.35} /><path d="M912 590C880 560 888 510 930 476" stroke={PK} strokeWidth={7} fill="none" opacity={0.5} strokeLinecap="round" />
          <path d="M836 900V630H1084V900Z" fill={PK} transform="translate(6 4)" /><path d="M836 900V630H1084V900Z" fill="none" stroke={BL} strokeWidth={4} /><path d="M872 900V770Q876 690 960 660Q1044 690 1048 770V900Z" fill={YL} stroke={BL} strokeWidth={5} /><path d="M912 900V800Q916 750 960 732Q1004 750 1008 800V900Z" fill={BL} />
          {[560, 640, 720, 1200, 1280, 1360].map((x) => <path key={x} d={`M${x - 28} 900V790Q${x - 24} 750 ${x} 736Q${x + 24} 750 ${x + 28} 790V900Z`} fill={BL} transform="translate(0 0)" />)}
          <path d={'M516 690' + Array.from({length: 12}, () => 'v-14l13 -13l13 13v14').join('') + 'M1090 690' + Array.from({length: 12}, () => 'v-14l13 -13l13 13v14').join('')} fill={PA} stroke={BL} strokeWidth={3} />
          {[836, 1084].map((x) => <path key={x} d={chh(x, 630, 17)} fill={PA} stroke={BL} strokeWidth={3.5} />)}
        </g>
        <path d={CITY} fill={BL} /><path d={CITY} fill={PK} opacity={0.5} transform="translate(-14 34)" style={{mixBlendMode: 'multiply'}} />
        {Array.from({length: 26}, (_, i) => <path key={i} d={`M${30 + i * 74} ${985 + (i % 3) * 26}h13v18h-13Z`} fill={YL} opacity={0.6 + 0.4 * wave(t, 1 + (i % 2), i * 0.19)} />)}
        {/* tali + layang */}
        {KITES.map((k, i) => { const p = kp(k), mx = (p.x + k.bx) / 2, my = (p.y + k.by) / 2 + 90 + wave(t, 2, k.px) * 26; return <path key={i} d={`M${p.x} ${p.y}Q${mx} ${my} ${k.bx} ${k.by}`} stroke={BL} strokeWidth={2.6} fill="none" />; })}
        {KITES.map((k, i) => { const p = kp(k), c = col(k.c), D = 'M0 -64L58 0L0 72L-58 0Z'; return (
          <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) scale(${k.s})`}>
            {/* ekor */}
            {[-1, 0, 1].map((q) => { const n = 11, pt = Array.from({length: n}, (_, j) => `${q * 8 + Math.sin(TAU * (3 * t * 1 - j * 0.09 + k.px + q * 0.08)) * j * 2.6} ${78 + j * 11}`); return <path key={q} d={'M0 68L' + pt.join('L')} stroke={c[(q + 1) % 3]} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}
            <path d={D} fill={c[0]} transform="translate(3 3)" /><path d="M0 -64L58 0H-58Z" fill={c[1]} transform="translate(-2 1)" style={{mixBlendMode: 'multiply'}} /><circle cy={14} r={15} fill={c[2]} /><path d="M-22 -18A24 24 0 0 0 22 -18" stroke={PA} strokeWidth={7} fill="none" /><path d={D} fill="none" stroke={BL} strokeWidth={3.4} strokeLinejoin="round" /><path d="M0 -64V72M-58 0Q0 -34 58 0" stroke={BL} strokeWidth={2.4} fill="none" /><path d="M-9 72L0 60L9 72L0 90Z" fill={c[1]} stroke={BL} strokeWidth={2.6} />
          </g>); })}
        <path d={SPECK} fill={PA} opacity={0.75} />
        <rect x={0} y={0} width={W} height={H} fill="none" stroke={PA} strokeWidth={56} />
      </svg>
    </AbsoluteFill>
  );
};
