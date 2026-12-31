import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: bayi monitor atas laci, gelombang pastel diganggu gelombang merah, mainan putar berpusing. */
const blob = (seed: number, x: number, y: number, rx: number, ry: number, j = 0.09, n = 22) => {
  const r = mulberry32(seed), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * 2 * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; });
  return p.map((q, i) => { const m = p[(i + 1) % n]; return `${i ? 'Q' : `M${(p[n - 1][0] + q[0]) / 2} ${(p[n - 1][1] + q[1]) / 2}Q`}${q[0]} ${q[1]} ${(q[0] + m[0]) / 2} ${(q[1] + m[1]) / 2}`; }).join('') + 'Z';
};
/** Sapuan cat air: beberapa lapis lut sinar + tepi pigmen gelap. */
const Wash: React.FC<{d: string[]; c: string; e?: string; o?: number}> = ({d, c, e, o = 0.34}) => <g>{d.map((p, i) => <path key={i} d={p} fill={c} opacity={o} />)}<path d={d[0]} fill="none" stroke={e ?? c} strokeWidth={3} opacity={0.5} /></g>;
const W3 = (s: number, x: number, y: number, rx: number, ry: number, j?: number) => [0, 1, 2].map((k) => blob(s + k * 7, x + k * 3 - 3, y + k * 2 - 2, rx * (1 - k * 0.02), ry * (1 - k * 0.03), j));
const rr = (s: number, x: number, y: number, w: number, h: number) => { const r = mulberry32(s), q = () => (r() - 0.5) * 7; return `M${x + q()} ${y + q()}L${x + w / 2} ${y + q()}L${x + w + q()} ${y + q()}L${x + w + q()} ${y + h / 2}L${x + w + q()} ${y + h + q()}L${x + w / 2} ${y + h + q()}L${x + q()} ${y + h + q()}L${x + q()} ${y + h / 2}Z`; };
const R3 = (s: number, x: number, y: number, w: number, h: number) => [0, 1, 2].map((k) => rr(s + k, x, y, w, h));
const WALL = (() => { const r = mulberry32(3); return Array.from({length: 26}, (_, i) => ({d: blob(100 + i, r() * W, r() * 780, 150 + r() * 260, 90 + r() * 170, 0.16), c: ['#ffd9c2', '#ffe8cf', '#cdeee2', '#fbd3d3'][i % 4]})); })();
const STAR = 'M0 -34L10 -11L34 -9L15 7L21 32L0 18L-21 32L-15 7L-34 -9L-10 -11Z';

export const Y303BabyMonitorNursery: React.FC = () => {
  const t = useT(), mx = 560, my = 560;
  const bad = 0.5 - 0.5 * Math.cos(TAU * t);
  return (
    <AbsoluteFill style={{background: '#fff8ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fff6ea" />
        {WALL.map((w, i) => <path key={i} d={w.d} fill={w.c} opacity={0.3} />)}
        {/* belang dinding lembut */}
        {Array.from({length: 13}, (_, i) => <path key={i} d={rr(300 + i, i * 156 - 20, 0, 58, 800)} fill="#ffcdb8" opacity={0.16} />)}
        {/* tingkap */}
        <Wash d={R3(40, 1010, 130, 330, 400)} c="#a9d8ea" e="#6ba9c4" o={0.26} />
        <g opacity={0.75}>{W3(60, 1110 + wave(t, 1) * 18, 270, 70, 28).map((d, i) => <path key={i} d={d} fill="#fff" opacity={0.6} />)}{W3(64, 1240 - wave(t, 1, 0.2) * 14, 390, 60, 24).map((d, i) => <path key={i} d={d} fill="#fff" opacity={0.6} />)}</g>
        <path d="M1010 330H1340M1175 130V530" stroke="#f7f0e4" strokeWidth={16} /><path d={rr(44, 1000, 120, 350, 420)} fill="none" stroke="#d8a98c" strokeWidth={16} opacity={0.7} />
        {[[950, 1, 1000], [1400, -1, 1350]].map(([x, s, e], i) => <Wash key={i} d={[0, 1, 2].map((k) => `M${x} 96L${e + s * (56 + k * 4)} 96C${e + s * (40 + 10 * wave(t, 1, i * 0.3))} 280 ${e + s * (6 + 14 * wave(t, 1, i * 0.3 + 0.1))} 420 ${e - s * (10 - 12 * wave(t, 1, i * 0.3 + 0.2))} 590L${x - s * 10} 590Z`)} c="#f7b6a6" e="#d9826f" o={0.24} />)}
        {/* lantai */}
        <Wash d={R3(80, -40, 850, 2000, 260)} c="#e7bd97" e="#b98658" o={0.3} />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M0 ${880 + i * 38}Q960 ${872 + i * 38} 1920 ${882 + i * 38}`} stroke="#b98658" strokeWidth={2} opacity={0.3} fill="none" />)}
        {W3(90, 1440, 970, 430, 70, 0.05).map((d, i) => <path key={i} d={d} fill="#9fd6c4" opacity={0.36} />)}
        {/* katil bayi */}
        <g>
          <path d={blob(95, 1450, 952, 380, 26, 0.05)} fill="#7c5a48" opacity={0.25} />
          <Wash d={R3(110, 1120, 740, 640, 74)} c="#fff1da" e="#d8b48f" o={0.7} />
          {[0, 1, 2].map((k) => <path key={k} d={`M1135 ${744 + k * 3}C1200 ${690 - k * 4} 1330 ${700} 1400 ${724}C1520 690 1660 690 1745 ${744}L1745 800H1135Z`} fill="#9bd3e6" opacity={0.36} />)}
          {W3(120, 1220, 712, 84, 30).map((d, i) => <path key={i} d={d} fill="#fff" opacity={0.7} />)}
          {Array.from({length: 13}, (_, i) => <path key={i} d={rr(130 + i, 1112 + i * 54, 590, 17, 300)} fill="#c98d62" opacity={0.75} />)}
          <Wash d={R3(150, 1090, 566, 700, 32)} c="#c07f52" e="#8d5735" o={0.5} /><Wash d={R3(154, 1090, 864, 700, 32)} c="#c07f52" e="#8d5735" o={0.5} />
          {[1090, 1762].map((x, i) => <Wash key={x} d={R3(160 + i * 5, x, 520, 30, 440)} c="#b87548" e="#8d5735" o={0.5} />)}
        </g>
        {/* mainan putar */}
        <g>
          <path d="M1777 540C1790 330 1700 238 1450 240" stroke="#b87548" strokeWidth={13} fill="none" opacity={0.8} /><path d="M1450 240V300" stroke="#8d5735" strokeWidth={5} />
          <ellipse cx={1450} cy={306} rx={140} ry={26} fill="none" stroke="#c98d62" strokeWidth={10} opacity={0.85} />
          {Array.from({length: 5}, (_, i) => ({i, a: TAU * (t + i / 5)})).sort((a, b) => Math.sin(a.a) - Math.sin(b.a)).map(({i, a}) => {
            const x = 1450 + Math.cos(a) * 140, y = 306 + Math.sin(a) * 26, s = 0.95 + Math.sin(a) * 0.22, sw = wave(t, 3, i * 0.2) * 4, c = ['#ffc45e', '#8fd0c0', '#f39a93', '#8fb8e8', '#cfa8e0'][i];
            return <g key={i}><path d={`M${x} ${y}L${x + sw} ${y + 90}`} stroke="#a07a62" strokeWidth={3} /><g transform={`translate(${x + sw} ${y + 120}) scale(${s}) rotate(${sw * 3})`}>{i % 2 ? <><path d={blob(170 + i, 0, 0, 34, 32)} fill={c} opacity={0.55} /><path d={blob(175 + i, 2, 2, 31, 29)} fill={c} opacity={0.6} /></> : <><path d={STAR} fill={c} opacity={0.6} /><path d={STAR} transform="scale(0.88)" fill={c} opacity={0.7} /></>}</g></g>;
          })}
        </g>
        {/* gelombang */}
        {Array.from({length: 5}, (_, i) => { const k = (t * 2 + i / 5) % 1, q = 170 + k * 420, o = Math.sin(Math.PI * k); return <circle key={i} cx={mx} cy={my - 60} r={q} fill="none" stroke="#69b9d6" strokeWidth={16 - k * 9} opacity={o * 0.4 * (1 - bad * 0.7)} />; })}
        {Array.from({length: 5}, (_, i) => { const k = (t * 3 + i / 5) % 1, q = 170 + k * 420, o = Math.sin(Math.PI * k); const n = 72; return <path key={i} d={Array.from({length: n + 1}, (_, j) => { const a = (j / n) * TAU, z = q + ((j % 2) * 2 - 1) * (9 + 10 * k); return `${j ? 'L' : 'M'}${mx + Math.cos(a) * z} ${my - 60 + Math.sin(a) * z}`; }).join('')} fill="none" stroke="#e2433f" strokeWidth={9 - k * 4} strokeLinejoin="round" opacity={o * 0.62 * bad} />; })}
        {/* laci */}
        <path d={blob(200, 560, 1010, 470, 34, 0.05)} fill="#7c5a48" opacity={0.28} />
        <Wash d={R3(210, 150, 730, 820, 270)} c="#8fcdbb" e="#4c9682" o={0.42} /><Wash d={R3(214, 120, 700, 880, 44)} c="#6fb8a3" e="#3f8571" o={0.5} />
        {[0, 1].map((k) => <g key={k}><path d={rr(220 + k, 190 + k * 384, 778, 356, 180)} fill="#d6f2e8" opacity={0.45} stroke="#4c9682" strokeWidth={3} /><path d={blob(226 + k, 368 + k * 384, 866, 20, 18)} fill="#e0955c" opacity={0.9} /></g>)}
        {/* monitor bayi */}
        <path d={blob(240, mx, 704, 190, 18, 0.05)} fill="#2f5d50" opacity={0.35} />
        <Wash d={[0, 1, 2].map((k) => `M${mx + 74} 400L${mx + 84 + k} 262C${mx + 86} 240 ${mx + 118} 240 ${mx + 118} 262L${mx + 122} 410Z`)} c="#f0e2d2" e="#b99c86" o={0.7} />
        <path d={blob(248, mx + 101, 246, 22, 20)} fill={bad > 0.5 ? '#e2433f' : '#67b98d'} opacity={0.85} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${mx - 170 + k} 470C${mx - 172} 390 ${mx - 120} 376 ${mx} ${376 + k * 2}C${mx + 120} 376 ${mx + 172} 390 ${mx + 170} 470L${mx + 176} 650C${mx + 176} 702 ${mx + 150} 706 ${mx} 706C${mx - 150} 706 ${mx - 176} 702 ${mx - 176} 650Z`} fill="#fffaf2" opacity={0.75} stroke="#c3a48d" strokeWidth={k ? 0 : 5} />)}
        <path d={`M${mx + 90} 384C${mx + 172} 392 ${mx + 170} 440 ${mx + 170} 480L${mx + 176} 650C${mx + 176} 702 ${mx + 150} 706 ${mx + 40} 706C${mx + 150} 650 ${mx + 130} 480 ${mx + 90} 384Z`} fill="#e6c9b2" opacity={0.45} />
        <path d={rr(260, mx - 128, 420, 256, 150)} fill="#284f63" opacity={0.92} /><path d={rr(261, mx - 128, 420, 256, 150)} fill="#e2433f" opacity={bad * 0.55} />
        <path d={Array.from({length: 41}, (_, i) => { const x = mx - 112 + i * 5.6, e = Math.sin((i / 40) * Math.PI); return `${i ? 'L' : 'M'}${x} ${495 + e * (24 * wave(t, 6, i * 0.09) * (1 - bad * 0.4) + bad * 40 * wave(t, 11, i * 0.31))}`; }).join('')} stroke="#ffeccd" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({length: 15}, (_, i) => <path key={i} d={blob(270 + i, mx - 60 + (i % 5) * 30, 610 + Math.floor(i / 5) * 28, 7, 7)} fill="#a98a75" opacity={0.75} />)}
        {/* pokok kecil dan buku */}
        <Wash d={R3(290, 770, 640, 96, 62)} c="#f0a07a" e="#b9683f" o={0.5} />
        {[-42, -20, 4, 26, 46].map((a, i) => <g key={i} transform={`translate(818 640) rotate(${a + wave(t, 1, i * 0.15) * 4})`}><path d={`M0 0C-24 -50 -18 -100 0 -${130 - Math.abs(a)}C20 -100 22 -50 0 0Z`} fill="#6fae74" opacity={0.6} /><path d={`M0 0V-${110 - Math.abs(a)}`} stroke="#3f7d4e" strokeWidth={3} opacity={0.6} /></g>)}
        {[['#f2b84f', 44], ['#d97e8e', 34], ['#7fa9dc', 40]].map(([c, h], i) => <path key={i} d={rr(320 + i, 200 + i * 5, 660 - i * 40, 150 - i * 14, 38)} fill={c as string} opacity={0.72} />)}
        {/* percikan pigmen */}
        {Array.from({length: 30}, (_, i) => { const r = mulberry32(500 + i); return <circle key={i} cx={r() * W} cy={r() * H} r={1.5 + r() * 5} fill={['#f39a93', '#69b9d6', '#ffc45e'][i % 3]} opacity={0.28} />; })}
      </svg>
    </AbsoluteFill>
  );
};
