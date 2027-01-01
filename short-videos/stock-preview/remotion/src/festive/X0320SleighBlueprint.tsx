import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
/** Titik bintang: n bucu, jejari luar/dalam, putaran rad. */
const star = (x: number, y: number, r: number, q: number, n = 5, a = 0) => N(n * 2).map((i) => { const w = a - Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? q : r; return [x + k * Math.cos(w), y + k * Math.sin(w)]; });
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** pelan teknikal giring | garis terlukis, ukuran bergerak | kertas pelan | tiga pandangan | blueprint | biru, putih | kanan */
export const X0320SleighBlueprint: React.FC = () => {
  const t = useT();
  const d = (p: string, a: number, k: number, w = 5, c = '#eaf3ff') => { const s = seg(t, a, a + 0.14) - seg(t, 0.88, 0.97); return <path key={k} d={p} pathLength={1} strokeDasharray={`${s.toFixed(4)} 2`} opacity={s > 0.004 ? 1 : 0} strokeWidth={w} stroke={c} />; }, sc = (v: number) => 0.55 + 0.45 * v;
  const body = 'M240 300Q310 260 330 330Q350 430 440 440H780Q880 436 920 360Q950 320 990 350Q970 374 966 430Q950 560 830 572H430Q280 560 276 400Q274 340 240 300Z', run = 'M230 680H940Q1050 680 1056 590Q1056 530 1010 540Q980 550 996 580';
  return <Sv bg="#14407c"><defs><R id="b" x={0.35} y={0.45} r={0.9} s="0 #2561ad, .6 #174a8c, 1 #0c2c5a" /></defs><rect width={W} height={H} fill="url(#b)" /><path d={N(65).map((i) => `M${i * 30} 0V1080`).join('') + N(37).map((i) => `M0 ${i * 30}H1920`).join('')} stroke="#6fa4e0" strokeWidth={1} opacity={0.28} /><path d={N(13).map((i) => `M${i * 150} 0V1080`).join('') + N(8).map((i) => `M0 ${i * 150}H1920`).join('')} stroke="#8fbcf0" strokeWidth={2} opacity={0.32} />
    <path d={body + run} stroke="#bcd8ff" strokeWidth={2} fill="none" opacity={0.25} /><path d="M320 860Q320 780 430 780H880Q990 790 1000 860Q990 930 880 940H430Q320 940 320 860Z" stroke="#bcd8ff" strokeWidth={2} fill="none" opacity={0.25} />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">{d(body, 0.02, 0, 6)}{d(run, 0.1, 1, 7)}{d('M400 572L370 680M620 572V680M820 572L850 680M370 626Q500 560 620 626Q740 560 850 626', 0.18, 2)}{d('M330 420Q350 530 450 540H820Q900 532 926 440', 0.24, 3, 3)}{d('M460 490q-30 -6 -28 -34q20 -18 30 2M460 490q30 -6 28 -34q-20 -18 -30 2M620 490q-30 -6 -28 -34q20 -18 30 2M620 490q30 -6 28 -34q-20 -18 -30 2M780 490q-30 -6 -28 -34q20 -18 30 2M780 490q30 -6 28 -34q-20 -18 -30 2', 0.3, 4, 3.5)}{d('M320 860Q320 780 430 780H880Q990 790 1000 860Q990 930 880 940H430Q320 940 320 860ZM420 860Q420 814 480 814H800Q880 820 880 860Q880 900 800 906H480Q420 906 420 860ZM560 814V906M700 814V906', 0.36, 5)}{d('M260 770H1040M260 950H1040', 0.44, 6, 6)}
      {d('M230 730V752M1056 730V752M230 741H1056M246 733L230 741L246 749M1040 733L1056 741L1040 749', 0.5, 7, 3, '#ffe08a')}{d('M170 300H200M170 680H200M185 300V680M177 316L185 300L193 316M177 664L185 680L193 664', 0.54, 8, 3, '#ffe08a')}{d('M990 350L1120 250H1210', 0.58, 9, 3, '#ffe08a')}{d('M1000 560L1140 480H1210', 0.62, 10, 3, '#ffe08a')}{d('M880 820L1110 780H1210', 0.66, 11, 3, '#ffe08a')}</g>
    {[[1310, 250, 0.6], [1310, 480, 0.64], [1310, 780, 0.68]].map(([x, y, p], i) => { const k = seg(t, p, p + 0.07) - seg(t, 0.88, 0.95); return <g key={i} transform={tr(x, y, Math.max(0.001, k))} fill="none" stroke="#eaf3ff" strokeWidth={4.5}><circle r={94} fill="#174a8c" /><circle r={94} /><g transform={rot(i === 1 ? 0 : 360 * t * (i ? -1 : 1))}>{i === 0 ? <><path d={P(star(0, 0, 66, 54, 14))} /><circle r={30} />{N(4).map((q) => <path key={q} d="M0 -30V-54" transform={rot(q * 90)} />)}</> : i === 1 ? <path d={P(N(70).map((q) => { const a = (q / 69) * TAU * 2.4 - TAU * t, r = 8 + q * 0.9; return [r * Math.cos(a), r * Math.sin(a)]; }), false)} /> : <><rect x={-46} y={-46} width={92} height={92} /><circle r={46} /><path d="M-66 0H66M0 -66V66" strokeWidth={2.5} /></>}</g></g>; })}
    <g stroke="#eaf3ff" fill="none" strokeWidth={4} opacity={0.9}><rect x={1470} y={820} width={380} height={190} /><path d="M1470 870H1850M1470 920H1850M1470 970H1850M1660 870V1010" /></g><g fill="#eaf3ff" opacity={0.7}>{[[1490, 840, 200], [1490, 890, 120], [1680, 890, 90], [1490, 940, 90], [1680, 940, 130], [1490, 986, 130], [1680, 986, 70]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w * sc(win(t, 0.1 + i * 0.05, 0.2 + i * 0.05, 0.88, 0.96))} height={10} />)}</g>
    <g transform={`translate(${lp(240, 1056, 0.5 + 0.5 * wave(t, 1))} 0)`} stroke="#ffe08a" strokeWidth={2} opacity={0.6}><path d="M0 230V960" strokeDasharray="12 9" /></g>
  </Sv>;
};
