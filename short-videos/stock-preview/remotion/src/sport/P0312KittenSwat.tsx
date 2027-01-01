import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
const Ball = ({x = 0, y = 0, r = 40, c = '#d9f03a', a = 0, b = 0, n = 40, hole, flat, line, o}: A) => { const id = 'bl' + c.slice(1), d = holesD(x, y, r, a, b, n); return (
  <g opacity={o}>{!flat && <RG id={id} s={[mix(c, '#ffffff', 0.75), mix(c, '#ffffff', 0.15), c, mix(c, '#1a1408', 0.45)]} c={[0.36, 0.3, 0.75]} />}
    <circle cx={x} cy={y} r={r} fill={flat ? c : `url(#${id})`} stroke={line} strokeWidth={line ? r * 0.07 : 0} />
    {!flat && <path d={d} fill={mix(c, '#ffffff', 0.55)} transform={`translate(${r * 0.014} ${r * 0.02})`} />}
    <path d={d} fill={hole ?? mix(c, '#1c1a08', 0.72)} /></g>); };
/** Loceng Gauss: 1 di x = 0, lebar w. */
const gs = (x: number, w: number) => Math.exp(-((x / w) ** 2));

export const P0312KittenSwat = () => {
  const t = useT(), q = fr(t * 2 + 0.14), e = q < 0.5 ? 1 - (1 - q / 0.5) ** 2 : 1 - ((q - 0.5) / 0.5) ** 2, bx = 830 + 700 * e, hit = gs(q > 0.5 ? q - 1 : q, 0.07), lk = e, tail = wave(t, 2, 0.1) * 16, wig = wave(t, 4) * 3 * (q > 0.6 ? 1 : 0.2), F = '#f09a4a', D = '#cf6f2a';
  return <S bg="#f7ead8"><defs><LG id="bg" s={['#fbf3e6', '#f0dcc0']} /><RG id="fu" s={['#ffc98a', '#f09a4a', '#d97c34']} c={[0.4, 0.3, 0.8]} /></defs><R f="url(#bg)" />{arr(9, (i: number) => { const r = mulberry32(i + 5); return <ellipse key={i} cx={r() * W} cy={r() * 620} rx={180 + r() * 240} ry={60 + r() * 100} fill={i % 2 ? '#f6c9a0' : '#cfe2d8'} opacity={0.22} />; })}<path d="M0 760Q960 730 1920 760V1080H0Z" fill="#7fb8ae" />{arr(8, (i: number) => <path key={i} d={`M0 ${800 + i * 36}q480 ${i % 2 ? 14 : -14} 960 0t960 0`} stroke="#5f9f96" strokeWidth={16} fill="none" opacity={0.13} />)}<path d="M1180 752L1460 1080H1540L1216 751Z" fill="#fffaf0" opacity={0.9} /><path d="M0 832L1920 828V848L0 854Z" fill="#fffaf0" opacity={0.9} />
    <ellipse cx={450} cy={958} rx={330} ry={36} fill="#2f5f58" opacity={0.3} /><path d={`M250 900C120 900 60 ${820} 90 ${700 + tail}C104 ${640 + tail} 170 ${640 + tail * 1.5} 160 ${706 + tail}C150 780 190 830 290 830Z`} fill={F} /><path d={`M88 ${730 + tail}l58 10M84 ${776 + tail * 0.6}l56 -8M108 ${832}l44 -30`} stroke={D} strokeWidth={15} strokeLinecap="round" />
    <g transform={`translate(${wig} 0)`}><path d="M220 950C170 820 240 700 380 690C520 680 590 780 580 950Z" fill="url(#fu)" /><path d="M262 770q40 -14 60 20M240 830q46 -8 66 24M300 720q34 0 48 34" stroke={D} strokeWidth={16} strokeLinecap="round" fill="none" /><path d="M210 950q-10 -60 60 -64q70 0 78 64Z" fill="#f4a65a" /><path d="M196 956q0 -26 34 -26h100q30 0 30 26Z" fill="#fff3e2" /></g>
    <path d="M420 940V800H492V940Q492 960 470 960H440Q418 960 420 940Z" fill="#f4a65a" /><path d="M414 958q-4 -34 40 -34t46 34Z" fill="#fff3e2" />
    <g transform={`rotate(${-14 * hit + 7 * lk} 500 640)`}><path d="M384 520L366 384Q440 410 474 470ZM640 530L676 396Q596 410 556 466Z" fill={F} /><path d="M398 500L388 418Q430 434 450 472ZM632 506L654 426Q606 436 582 470Z" fill="#f7b9a8" /><path d="M364 600C360 500 430 448 514 448C600 448 668 504 662 604C658 690 594 730 512 730C430 730 368 690 364 600Z" fill="url(#fu)" /><path d="M514 452v56M476 458l8 48M552 458l-8 48M370 590l40 8M368 630l42 -2M658 592l-40 8M660 632l-42 -2" stroke={D} strokeWidth={13} strokeLinecap="round" /><path d="M440 660Q512 610 584 660Q580 722 512 724Q444 722 440 660Z" fill="#fff3e2" />
      {[458, 570].map((x) => <g key={x}><ellipse cx={x} cy={596} rx={34} ry={gs(fr(t * 1 + 0.3) - 0.5, 0.015) > 0.5 ? 4 : 38} fill="#fff" /><ellipse cx={x + 8 * lk} cy={602} rx={23} ry={gs(fr(t + 0.3) - 0.5, 0.015) > 0.5 ? 3 : 29} fill="#3f8f6a" /><ellipse cx={x + 11 * lk} cy={604} rx={13} ry={gs(fr(t + 0.3) - 0.5, 0.015) > 0.5 ? 2 : 22} fill="#1d1a1e" /><circle cx={x + 4} cy={590} r={7} fill="#fff" /></g>)}<path d="M498 650h32l-16 18Z" fill="#e87a7a" /><path d="M514 668q-4 20 -26 18M514 668q4 20 26 18" stroke="#8a4a34" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M430 664l-90 -14M430 682l-88 12M600 664l90 -14M600 682l88 12" stroke="#fffaf0" strokeWidth={4} strokeLinecap="round" /></g>
    {(() => { const a = lerp(-38, 24, hit) + 6 * wave(t, 4) * (q > 0.55 ? 1 : 0), L = 190; return <g transform={`translate(548 790) rotate(${a})`}><path d={`M-30 -36Q60 -50 ${L} -34Q${L + 40} -28 ${L + 40} 2Q${L + 40} 34 ${L} 36Q60 50 -30 40Z`} fill="#f4a65a" /><path d="M60 -40v76M100 -40v76" stroke={D} strokeWidth={13} opacity={0.75} /><path d={`M${L - 20} -36Q${L + 46} -36 ${L + 46} 2Q${L + 46} 40 ${L - 20} 38Z`} fill="#fff3e2" /><path d={`M${L + 14} -16h22M${L + 18} 4h22M${L + 14} 22h22`} stroke="#e8b89a" strokeWidth={5} strokeLinecap="round" /></g>; })()}
    <ellipse cx={bx + 14} cy={956} rx={96} ry={18} fill="#2f5f58" opacity={0.35} /><Ball x={bx} y={870} r={86} c="#f6e03a" a={(bx - 830) / 86} b={0.5} />{hit > 0.2 && arr(5, (i: number) => <path key={i} d={`M${850 + Math.cos(-1.9 + i * 0.5) * 120} ${850 + Math.sin(-1.9 + i * 0.5) * 120}l${Math.cos(-1.9 + i * 0.5) * 40} ${Math.sin(-1.9 + i * 0.5) * 40}`} stroke="#e8703a" strokeWidth={9} strokeLinecap="round" opacity={hit} />)}<path d={speckD(12, 1600, 1, 2.8)} fill="#8a6a4a" opacity={0.1} /></S>;
};
