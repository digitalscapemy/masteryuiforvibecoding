import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Anyaman jerami: hiasan bintang tergantung pada benang merah, berpusing 3D di hadapan tingkap rumah ladang. */
type Seg = [number, number, number, number, number]; // x1,y1,x2,y2,lebar
const pol = (a: number, r: number): [number, number] => [Math.sin((a / 360) * TAU) * r, -Math.cos((a / 360) * TAU) * r];
const ray = (a: number, r: number, w = 9): Seg => { const [x, y] = pol(a, r); return [-x, -y, x, y, w]; };
const STAR1: Seg[] = [...Array.from({length: 8}, (_, i) => ray(i * 22.5, i % 2 ? 150 : 196)), ...Array.from({length: 16}, (_, i) => { const a = pol(i * 22.5, 96), b = pol((i + 1) * 22.5, 96); return [a[0], a[1], b[0], b[1], 7] as Seg; }), ...Array.from({length: 8}, (_, i) => { const a = pol(i * 45, 176), b = pol(i * 45 + 22.5, 116), c = pol(i * 45 - 22.5, 116); return [[a[0], a[1], b[0], b[1], 6], [a[0], a[1], c[0], c[1], 6]] as Seg[]; }).flat()];
const STAR2: Seg[] = [...[0, 60, 120].map((a) => ray(a, 150, 8)), ...[0, 120, 240].flatMap((o) => { const a = pol(o, 142), b = pol(o + 120, 142), c = pol(o + 60, 142), d = pol(o + 180, 142); return [[a[0], a[1], b[0], b[1], 10], [c[0], c[1], d[0], d[1], 10]] as Seg[]; }), ...Array.from({length: 6}, (_, i) => { const a = pol(i * 60 + 30, 82), b = pol(i * 60 + 90, 82); return [a[0], a[1], b[0], b[1], 6] as Seg; })];
const STAR3: Seg[] = [...Array.from({length: 12}, (_, i) => ray(i * 15, 118 + (i % 3 === 0 ? 34 : i % 3 === 1 ? 0 : 14), 7)), ...Array.from({length: 12}, (_, i) => { const a = pol(i * 30, 66), b = pol(i * 30 + 30, 66); return [a[0], a[1], b[0], b[1], 6] as Seg; })];
const Orn: React.FC<{seg: Seg[]; knots: [number, number][]; a: number; s: number}> = ({seg, knots, a, s}) => { // putaran paksi menegak
  const c = Math.cos(a), sn = Math.sin(a), pr = (x: number, y: number) => { const k = 1 + (x * sn) / 1500; return [x * c * k, y * k]; };
  const L = seg.map((q) => ({q, z: ((q[0] + q[2]) / 2) * sn})).sort((m, n) => m.z - n.z);
  return (
    <g transform={`scale(${s})`} strokeLinecap="round">{L.map(({q}, i) => { const [x1, y1] = pr(q[0], q[1]), [x2, y2] = pr(q[2], q[3]), d = `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, w = q[4], sh = 0.5 + 0.5 * c * (c > 0 ? 1 : -0.6); return <g key={i}><path d={d} stroke="#7a4a12" strokeWidth={w + 2.5} /><path d={d} stroke={sh > 0.6 ? '#e8b548' : '#cf9a36'} strokeWidth={w} /><path d={d} stroke="#fff0b4" strokeWidth={w * 0.3} transform={`translate(${-w * 0.2} ${-w * 0.16})`} opacity={0.35 + 0.6 * sh} /></g>; })}
      {knots.map(([x, y], i) => { const [p, q] = pr(x, y); return <g key={i} transform={`translate(${p} ${q})`}><ellipse rx={4 + 7 * Math.abs(c)} ry={11} fill="#a81f2a" /><path d={`M${-3 - 5 * Math.abs(c)} -5h${6 + 10 * Math.abs(c)}M${-3 - 5 * Math.abs(c)} 0h${6 + 10 * Math.abs(c)}M${-3 - 5 * Math.abs(c)} 5h${6 + 10 * Math.abs(c)}`} stroke="#f0606a" strokeWidth={2.4} /></g>; })}</g>
  );
};
const HANG: {x: number; l: number; s: number; seg: Seg[]; kn: [number, number][]; k: number; p: number; tas: boolean}[] = [
  {x: 960, l: 500, s: 1.42, seg: STAR1, kn: [[0, 0], ...Array.from({length: 8}, (_, i) => pol(i * 45, 96))], k: 1, p: 0.03, tas: true},
  {x: 610, l: 330, s: 0.92, seg: STAR2, kn: [[0, 0], ...Array.from({length: 6}, (_, i) => pol(i * 60, 80))], k: -1, p: 0.12, tas: true}, {x: 1330, l: 300, s: 0.98, seg: STAR3, kn: [[0, 0], ...Array.from({length: 6}, (_, i) => pol(i * 60 + 0, 66))], k: 1, p: 0.3, tas: false},
];
const WH = (() => { const r = mulberry32(96); return Array.from({length: 110}, (_, i) => ({x: 330 + (i / 110) * 1270 + r() * 12, y: 850 + r() * 40, h: 90 + r() * 80, p: r()})); })();

export const F496StrawStar: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#5a3323'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb8cf" /><stop offset="0.55" stopColor="#f0dcc0" /><stop offset="1" stopColor="#f7c98a" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a2a20" /><stop offset="0.5" stopColor="#7a4a34" /><stop offset="1" stopColor="#42251c" /></linearGradient>
          <linearGradient id="fr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4ebdc" /><stop offset="1" stopColor="#c9b497" /></linearGradient>
          <linearGradient id="si" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf5e6" /><stop offset="1" stopColor="#b89c78" /></linearGradient>
          <linearGradient id="cur"><stop offset="0" stopColor="#a8322f" /><stop offset="0.5" stopColor="#d4574a" /><stop offset="1" stopColor="#8a2226" /></linearGradient>
          <clipPath id="win"><rect x={350} y={-20} width={1220} height={900} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M0 ${i * 100 + 40}H1920`} stroke="#2e1812" strokeWidth={5} opacity={0.55} />)}
        <g clipPath="url(#win)">
          <rect x={350} width={1220} height={900} fill="url(#sk)" />
          {[[480, 210, 1], [1180, 130, 1.2], [1420, 300, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 34 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} d="M-120 22C-130 -8 -80 -20 -54 -12C-36 -52 36 -50 48 -18C84 -30 124 -4 110 22Z" fill="#fff" opacity={0.6} />)}
          <path d="M340 660C560 560 760 600 960 640C1180 684 1380 580 1580 610V900H340Z" fill="#a8b88a" /><path d="M340 740C600 680 860 720 1100 736C1300 748 1460 700 1580 700V900H340Z" fill="#d9b45c" />
          <g transform="translate(1290 690)" fill="#b04a3a"><rect x={-60} y={-60} width={120} height={70} /><path d="M-74 -58L0 -116L74 -58Z" fill="#6b3a34" /><rect x={-18} y={-34} width={36} height={44} fill="#f4e3c4" /></g><path d="M340 800C700 760 1200 800 1580 776V900H340Z" fill="#e8bf5a" />
          {WH.map((h, i) => { const s = 12 * wave(t, 2, -h.x / 900 + h.p * 0.1); return <g key={i}><path d={`M${h.x} ${h.y + 40}Q${h.x} ${h.y - h.h * 0.5} ${h.x + s} ${h.y - h.h}`} stroke="#b8862f" strokeWidth={3.4} fill="none" />{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={h.x + s * (0.9 + k * 0.04) + (k % 2 ? 5 : -5)} cy={h.y - h.h + k * 9} rx={4.4} ry={8} fill={k % 2 ? '#f3cb62' : '#d9a63e'} transform={`rotate(${k % 2 ? 20 : -20} ${h.x + s} ${h.y - h.h + k * 9})`} />)}</g>; })}
          <path d="M350 0L900 900H350Z" fill="#fff" opacity={0.1} />
        </g>
        {/* bingkai tingkap */}
        <g fill="none" stroke="#2e1812" strokeWidth={10} opacity={0.45}><rect x={338} y={-30} width={1244} height={916} transform="translate(8 10)" /></g><rect x={326} y={-40} width={30} height={930} fill="url(#fr)" /><rect x={1564} y={-40} width={30} height={930} fill="url(#fr)" /><rect x={740} y={-40} width={16} height={920} fill="url(#fr)" opacity={0.95} /><rect x={1164} y={-40} width={16} height={920} fill="url(#fr)" opacity={0.95} />
        <path d="M250 880H1670L1730 940H190Z" fill="url(#si)" /><rect x={190} y={938} width={1540} height={34} fill="#a88a66" /><rect x={190} y={970} width={1540} height={26} fill="#1e0f0a" opacity={0.35} />
        {/* langsir */}
        {[[150, 1], [1770, -1]].map(([x, d], i) => { const s = 9 * wave(t, 1, i * 0.4); return <g key={i} transform={`translate(${x} 0) scale(${d} 1)`}><path d={`M-170 -10H240C${230 + s} 260 ${150 + s} 480 ${60 + s} 640C${110 + s} 800 ${120 + s} 960 ${110 + s} 1090H-170Z`} fill="url(#cur)" />{[-110, -30, 50, 120, 180].map((q, j) => <path key={j} d={`M${q} -10C${q + s * 0.4} 260 ${q * 0.6 + s * 0.6} 480 ${q * 0.3 + 6 + s * 0.6} 640C${q * 0.5 + s * 0.7} 800 ${q * 0.6 + s * 0.8} 960 ${q * 0.6 + s * 0.8} 1090`} stroke={j % 2 ? '#7a1a20' : '#ee8a78'} strokeWidth={7} fill="none" opacity={0.4} />)}<path d={`M-170 612Q-40 676 ${76 + s} 626L${72 + s} 664Q-40 712 -170 650Z`} fill="#e8b548" /></g>; })}
        {/* hiasan */}
        {HANG.map((h, i) => { const sw = 1.6 * wave(t, 1, h.p), a = TAU * (t * h.k + h.p); return <g key={i} transform={`rotate(${sw} ${h.x} -40)`}><path d={`M${h.x} -20V${h.l - (i ? 146 : 190) * h.s + 6}`} stroke="#c22b36" strokeWidth={4.5} /><g transform={`translate(${h.x} ${h.l})`}>{h.tas && <g transform={`translate(0 ${(i ? 150 : 200) * h.s})`}><path d={`M0 -14V10`} stroke="#c22b36" strokeWidth={5} /><ellipse cy={12} rx={9} ry={10} fill="#a81f2a" />{[-3, -2, -1, 0, 1, 2, 3].map((q) => <path key={q} d={`M${q * 1.6} 20Q${q * 5} 60 ${q * 6.5 + 7 * wave(t, 2, h.p + 0.1)} ${96 - Math.abs(q) * 3}`} stroke={q % 2 ? '#e8b548' : '#c22b36'} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>}<Orn seg={h.seg} knots={h.kn} a={a} s={h.s} /></g></g>; })}
        {/* labu di ambang */}
        {[[470, 0.9, '#e8853a'], [575, 0.66, '#d9b84a'], [1440, 0.8, '#e8853a']].map(([x, s, c], i) => <g key={i} transform={`translate(${x} 908) scale(${s})`}><ellipse cx={8} cy={2} rx={92} ry={12} fill="#5a3a20" opacity={0.4} /><path d="M-6 -86C-10 -110 4 -122 18 -118L12 -84Z" fill="#6b7a3a" />{[-52, 52, -28, 28, 0].map((q, j) => <ellipse key={j} cx={q} cy={-44} rx={j > 3 ? 28 : 36} ry={46} fill={c as string} stroke="#8a4a1c" strokeWidth={2.4} />)}<path d="M-16 -74C-24 -56 -24 -36 -18 -20" stroke="#fff" strokeWidth={6} opacity={0.35} strokeLinecap="round" fill="none" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
