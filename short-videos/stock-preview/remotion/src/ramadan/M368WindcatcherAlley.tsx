import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Lorong bandar gurun dengan menara angin, kertas potong berlapis: langsir ditiup, burung merpati, jalur cahaya bergerak. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** satu helai kertas: bayang jatuh + badan + tepi terang */
const Paper: React.FC<{d: string; c: string; s?: number; o?: number; hi?: boolean; rule?: 'evenodd'}> = ({d, c, s = 1, o = 0.3, hi = true, rule}) => (
  <g fillRule={rule}><path d={d} transform={`translate(${13 * s} ${17 * s})`} fill="#4a1f14" opacity={o * 0.45} /><path d={d} transform={`translate(${6 * s} ${8 * s})`} fill="#4a1f14" opacity={o} /><path d={d} fill={c} />{hi && <path d={d} fill="none" stroke="#fff3da" strokeWidth={2.4} opacity={0.5} />}</g>
);
const r = mulberry32(368), FIB = N(260, () => ({x: r() * W, y: r() * H, a: r() * 3, l: 8 + r() * 22}));
const tower = (x: number, y: number, w: number, h: number) => { const n = 4, g = w / (n * 2 + 1); return `M${x} ${y}V${y - h}H${x - 12}V${y - h - 18}H${x + w + 12}V${y - h}H${x + w}V${y}Z` + N(n, (i) => `M${x + g * (1 + i * 2)} ${y - h * 0.42}V${y - h + 34}a${g / 2} ${g / 2} 0 0 1 ${g} 0V${y - h * 0.42}Z`).join(''); };
const arch = (cx: number, by: number, w: number, h: number) => `M${cx - w} ${by}V${by - h * 0.5}C${cx - w} ${by - h * 0.82} ${cx - w * 0.34} ${by - h * 0.86} ${cx} ${by - h}C${cx + w * 0.34} ${by - h * 0.86} ${cx + w} ${by - h * 0.82} ${cx + w} ${by - h * 0.5}V${by}Z`;
const Curtain: React.FC<{x: number; y: number; w: number; h: number; c: string[]; t: number; ph: number; dir: number}> = ({x, y, w, h, c, t, ph, dir}) => {
  const n = 5, bl = (u: number, v: number) => dir * (v ** 1.6) * (46 + 34 * wave(t, 2, ph - v * 0.3)) + wave(t, 3, ph + u * 0.25 - v * 0.5) * 16 * v;
  const edge = (u: number) => N(9, (k) => { const v = k / 8; return `${(x + u * w + bl(u, v)).toFixed(1)} ${(y + v * h - Math.abs(bl(u, v)) * 0.16).toFixed(1)}`; });
  return <g>{(() => { const a = edge(0), b = edge(1); return <path d={`M${a.join('L')}L${b.reverse().join('L')}Z`} transform="translate(10 13)" fill="#4a1f14" opacity={0.28} />; })()}{N(n, (i) => { const a = edge(i / n), b = edge((i + 1) / n), ex = a[8].split(' ').map(Number), bx = b[8].split(' ').map(Number); return <path key={i} d={`M${a.join('L')}Q${(ex[0] + bx[0]) / 2} ${(ex[1] + bx[1]) / 2 + 20} ${b.reverse().join('L')}Z`} fill={c[i % c.length]} stroke="#fff3da" strokeWidth={1.6} strokeOpacity={0.35} />; })}<rect x={x - 12} y={y - 9} width={w + 24} height={11} rx={5} fill="#6b2f1e" /></g>;
};
const Bird: React.FC<{x: number; y: number; s: number; f: number; c: string}> = ({x, y, s, f, c}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-40 6L-10 -6L30 -10L46 -4L30 2C14 14 -14 14 -40 6Z`} fill={c} /><path d={`M-8 -4L${-34} ${-30 - f * 46}L${-6} ${-22 - f * 30}L20 -8Z`} fill="#fffaf0" /><path d={`M-2 0L${-20} ${22 - f * 58}L${14} ${10 - f * 32}L22 -4Z`} fill={c} opacity={0.75} /></g>;
const Lantern: React.FC<{x: number; y: number; l: number; a: number; s: number; c: string}> = ({x, y, l, a, s, c}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={`M0 0V${l}`} stroke="#6b2f1e" strokeWidth={4} /><g transform={`translate(0 ${l})`}><circle cy={52} r={92} fill="#ffd98a" opacity={0.22} /><Paper d="M-14 0H14L36 34V72L16 104H-16L-36 72V34ZM-22 40V66L-8 88V22ZM22 40V66L8 88V22Z" c={c} s={0.6} rule="evenodd" /><path d="M-22 40V66L-8 88V22ZM22 40V66L8 88V22Z" fill="#ffe7a6" /></g></g>;

export const M368WindcatcherAlley: React.FC = () => {
  const t = useT(), sl = wave(t, 1) * 40;
  return (
    <AbsoluteFill style={{background: '#7cc2bd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#8bcac3" />
        <Paper d={`M-20 -20H1940V210C1700 ${180 + wave(t, 1) * 8} 1500 250 1240 220C980 190 760 260 520 226C300 196 160 240 -20 214Z`} c="#a9d9cf" s={0.7} o={0.12} />
        <circle cx={1010} cy={300} r={196} fill="#4a1f14" opacity={0.14} transform="translate(8 10)" /><circle cx={1010} cy={300} r={196} fill="#ffe3a8" /><circle cx={1010} cy={300} r={150} fill="#fff0c8" />
        {[[-1, 210, 1.1, 1], [1, 330, 0.8, 2]].map(([d, y, s, k], i) => <g key={i} transform={`translate(${960 + d * 260 + wave(t, 1, i * 0.4) * 60} ${y})`}><Paper d="M-150 20C-160 -10 -110 -26 -84 -14C-70 -54 -6 -54 10 -22C40 -46 90 -30 92 -6C130 -10 150 10 140 20Z" c="#fbf3e0" s={0.8 * s} o={0.15} /></g>)}
        {/* lapisan jauh ke dekat */}
        <Paper d={`M420 1090V560H560V520H700V590H820V540H980V600H1120V550H1260V590H1420V530H1540V1090Z`} c="#f3cd9a" s={0.8} o={0.2} /><Paper d={tower(600, 540, 120, 210)} c="#efc189" s={0.8} o={0.22} rule="evenodd" /><Paper d={tower(1240, 570, 104, 170)} c="#efc189" s={0.8} o={0.22} rule="evenodd" />
        <Paper d="M900 610C880 540 930 500 980 440C1030 500 1080 540 1060 610Z" c="#4fa8a4" s={0.8} o={0.25} /><path d="M980 440V408" stroke="#6b2f1e" strokeWidth={5} /><path transform="translate(980 392) scale(0.16) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#c55a34" />
        <Paper d={`M260 1090V470H430V430H560V640H700V690H1240V640H1370V450H1500V490H1680V1090ZM${960 - 150} 1090V900` + `C810 790 900 780 960 730C1020 780 1110 790 1110 900V1090Z`} c="#e6a869" s={1} rule="evenodd" /><Paper d={tower(330, 470, 160, 300)} c="#df9c5b" s={1} rule="evenodd" /><Paper d={tower(1440, 480, 180, 350)} c="#df9c5b" s={1} rule="evenodd" />
        <path d={arch(960, 1090, 150, 350)} fill="#7c3520" /><path d={arch(960, 1090, 104, 290)} fill="#f6bd62" opacity={0.9} />
        {[[640, 800, 34, 88], [740, 800, 34, 88], [1180, 800, 34, 88], [1280, 800, 34, 88]].map(([x, y, w, h], i) => <g key={i}><path d={arch(x, y, w, h)} fill="#8a3d24" /><path d={arch(x, y - 6, w - 9, h - 18)} fill="#ffd27c" opacity={0.75 + 0.25 * wave(t, 1, i * 0.22)} /></g>)}
        {/* dinding kiri kanan dekat */}
        <Paper d={`M-30 1090V250H200V210H330V300H420V1090ZM${120} 760V560C120 470 180 460 220 420C260 460 320 470 320 560V760Z`} c="#d17f47" s={1.4} rule="evenodd" /><Paper d={`M1950 1090V220H1730V180H1590V290H1510V1090ZM1610 760V550C1610 460 1670 450 1710 410C1750 450 1810 460 1810 550V760Z`} c="#d17f47" s={1.4} rule="evenodd" />
        <rect x={124} y={420} width={192} height={336} fill="#7c3520" opacity={0.001} /><path d="M120 760V560C120 470 180 460 220 420C260 460 320 470 320 560V760Z" fill="#7c3520" /><path d="M1610 760V550C1610 460 1670 450 1710 410C1750 450 1810 460 1810 550V760Z" fill="#7c3520" />
        <path d="M140 760V566C140 490 190 480 220 448C250 480 300 490 300 566V760Z" fill="#f2b45c" opacity={0.55 + 0.15 * wave(t, 1)} /><path d="M1630 760V556C1630 480 1680 470 1710 438C1740 470 1790 480 1790 556V760Z" fill="#f2b45c" opacity={0.55 + 0.15 * wave(t, 1, 0.4)} />
        <g opacity={0.24} fill="#ffe9b8">{N(4, (i) => <path key={i} d={`M${-30 + sl + i * 118} 1090L${190 + sl + i * 118} 250H${240 + sl + i * 118}L${40 + sl + i * 118} 1090Z`} clipPath="url(#lw)" />)}</g><clipPath id="lw"><path d="M-30 1090V770H420V1090Z" /></clipPath>
        <Curtain x={118} y={520} w={206} h={226} c={['#2f8f8c', '#3fa39c', '#267a7a']} t={t} ph={0} dir={1} /><Curtain x={1606} y={512} w={208} h={232} c={['#c3452f', '#d65a3a', '#a93a2a']} t={t} ph={0.35} dir={-1} />
        <Paper d="M100 760H344V786H100Z" c="#efc189" s={0.8} /><Paper d="M1586 760H1836V786H1586Z" c="#efc189" s={0.8} />
        {/* lengkung penyangga merentas lorong */}
        <Paper d="M380 300H1560V386C1400 386 1290 430 1240 520H1200C1150 420 1080 392 960 392C840 392 770 420 720 520H680C630 430 540 386 380 386Z" c="#c76d3a" s={1.5} /><path d={N(12, (i) => `M${440 + i * 94} 322l18 18l-18 18l-18 -18Z`).join('')} fill="#f3cd9a" opacity={0.85} />
        <Lantern x={960} y={392} l={70} a={wave(t, 2) * 6} s={1.05} c="#2f8f8c" /><Lantern x={500} y={384} l={40} a={wave(t, 2, 0.2) * 7} s={0.72} c="#a93a2a" /><Lantern x={1420} y={384} l={40} a={wave(t, 2, 0.45) * 7} s={0.72} c="#a93a2a" />
        {/* lantai + tangga */}
        <Paper d="M-30 1000C400 960 700 984 960 984C1220 984 1520 960 1950 1000V1100H-30Z" c="#b9602f" s={1.2} />{N(9, (i) => <path key={i} d={`M${120 + i * 210} 1080L${440 + i * 130} 984`} stroke="#8a3d24" strokeWidth={3} opacity={0.5} />)}
        {[[430, 1010, '#2f8f8c', 1], [1490, 1012, '#c3452f', 1.1]].map(([x, y, c, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{N(7, (k) => <g key={k} transform={`translate(0 -84) rotate(${-66 + k * 22 + wave(t, 2, k * 0.09 + i * 0.3) * 6})`}><Paper d="M0 0C-20 -44 -14 -100 0 -134C14 -100 20 -44 0 0Z" c={k % 2 ? '#5f9a5c' : '#7fb36a'} s={0.4} o={0.22} /></g>)}<Paper d="M-46 -90H46L36 0H-36Z" c={c as string} s={0.8} /><path d="M-42 -62H42" stroke="#fff3da" strokeWidth={6} opacity={0.7} /></g>)}
        {N(4, (i) => { const u = (t + i / 4) % 1; return <Bird key={i} x={-120 + u * 2160} y={150 + (i % 2) * 90 + wave(t, 2, i * 0.3) * 26} s={0.72 + (i % 2) * 0.25} f={wave(t, 9, i * 0.23)} c={i % 2 ? '#e6eef0' : '#c9dcdc'} />; })}
        {FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}l${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l}`} stroke={i % 2 ? '#fff' : '#6b2f1e'} strokeWidth={1.4} opacity={0.12} />)}
      </svg>
    </AbsoluteFill>
  );
};
