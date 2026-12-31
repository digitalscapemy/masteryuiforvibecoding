import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Fasad bangsal merah dengan quilt perca besar: petak-petak membalik bergilir dari satu blok bintang ke blok lain dan kembali. */
const COL = ['#f6ecd8', '#2f5d9e', '#d9433a', '#f0b545', '#3f8f7a', '#8fb9d9'];
const N = 8, S = 74, QX = 1010, QY = 226;
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
type Q = {a: number; b: number; r: number}; // dua warna segi tiga + putaran 0..3
const mir = (i: number) => (i < N / 2 ? i : N - 1 - i);
/** dua corak simetri 4 hala; r dicerminkan supaya bintang terbentuk */
const des = (k: number, i: number, j: number): Q => {
  const u = mir(i), v = mir(j), hx = i >= N / 2 ? 1 : 0, hy = j >= N / 2 ? 1 : 0, corner = hx + hy * 2; const R = [0, 1, 3, 2][corner]; // orientasi asas ikut suku
  if (k === 0) { const m = [[4, 4, 1, 0], [4, 3, 0, 1], [1, 0, 2, 2], [0, 1, 2, 3]][v][u], n = [[0, 4, 0, 1], [4, 0, 1, 2], [0, 1, 0, 3], [1, 2, 3, 3]][v][u]; return {a: m, b: n, r: (R + ((u + v) % 2) * 2) % 4}; }
  const m = [[2, 0, 5, 1], [0, 2, 1, 0], [5, 1, 3, 0], [1, 0, 0, 1]][v][u], n = [[2, 5, 0, 1], [5, 0, 1, 3], [0, 1, 3, 1], [1, 3, 1, 1]][v][u]; return {a: m, b: n, r: (R + (u > v ? 2 : 0)) % 4};
};
const Tile = React.memo(({q, s}: {q: Q; s: number}) => { const h = S / 2, r = mulberry32(s * 17 + 3); const dots = (seed: number, c: string, up: boolean) => Array.from({length: 7}, (_, i) => { const x = (r() - 0.5) * S * 0.8, y = (r() - 0.5) * S * 0.8; return (up ? x > y + 8 : x < y - 8) ? <circle key={`${seed}${i}`} cx={x} cy={y} r={3} fill={c} opacity={0.4} /> : null; }); return <g transform={`rotate(${q.r * 90})`}><rect x={-h + 1} y={-h + 1} width={S - 2} height={S - 2} rx={3} fill={COL[q.b]} /><path d={`M${-h + 1} ${-h + 1}H${h - 1}V${h - 1}Z`} fill={COL[q.a]} />{dots(1, q.a === 0 ? '#c9ad80' : '#fff', true)}{dots(2, q.b === 0 ? '#c9ad80' : '#fff', false)}<path d={`M${-h + 4} ${-h + 10}L${h - 10} ${h - 4}M${-h + 12} ${-h + 6}H${h - 6}V${h - 12}`} stroke="#fff" strokeOpacity={0.55} strokeWidth={2.2} strokeDasharray="7 5" fill="none" /><path d={`M${-h + 1} ${-h + 1}L${h - 1} ${h - 1}`} stroke="#000" strokeOpacity={0.2} strokeWidth={2.4} /></g>; });
const rnd = mulberry32(297);
const PK = Array.from({length: 34}, (_, i) => ({x: 640 + i * 40, v: rnd(), a: rnd()}));

export const F297BarnQuilt: React.FC = () => {
  const t = useT(), QS = N * S;
  return (
    <AbsoluteFill style={{background: '#a9d8ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="k297" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fb9dc" /><stop offset="1" stopColor="#e9f4e4" /></linearGradient><linearGradient id="s297" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3cf" stopOpacity=".26" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a0d0a" stopOpacity=".3" /></linearGradient><clipPath id="b297"><path d="M660 1000V330L860 90L1306 -96L1752 90L1952 330V1000Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#k297)" />
        {[[0.1, 170, 1.1], [0.55, 320, 0.8]].map(([x0, y, s], i) => <path key={i} transform={`translate(${((x0 + t) % 1) * 2500 - 300} ${y}) scale(${s})`} d="M-140 26H150C186 26 184 -14 148 -16C140 -56 82 -64 62 -36C42 -78 -32 -76 -42 -28C-90 -44 -116 -16 -110 2C-150 0 -160 26 -140 26Z" fill="#fff" opacity={0.9} />)}
        <path d="M0 780C160 720 360 700 700 770V1080H0Z" fill="#8dbb6a" /><path d="M0 850C200 800 420 810 720 850V1080H0Z" fill="#6fa455" />
        {/* pokok epal */}
        <g transform={`translate(250 860)`}><path d="M-18 40C-12 -40 -14 -80 -40 -120L-20 -128C-6 -100 0 -92 4 -80C10 -104 20 -116 40 -130L54 -118C30 -92 20 -60 22 40Z" fill="#7a5234" /><g transform={`translate(${wave(t, 1) * 5} 0)`}>{[[-70, -150, 74], [60, -160, 78], [0, -220, 88], [-8, -140, 70]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={['#5b9448', '#4c843f', '#74ad55', '#66a04e'][i]} />)}{[[-90, -140], [-40, -190], [20, -250], [70, -190], [90, -130], [0, -130], [-30, -250]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#d9433a" />)}</g></g>
        {/* fasad */}
        <g clipPath="url(#b297)"><rect x={640} y={-100} width={1340} height={1120} fill="#b2352c" />{PK.map((p, i) => <g key={i}><rect x={p.x} y={-100} width={37} height={1120} fill={p.v > 0.6 ? '#bd3d33' : p.v > 0.3 ? '#a93028' : '#b2352c'} /><path d={`M${p.x + 38} -100V1020`} stroke="#7a1c18" strokeWidth={3.5} /><path d={`M${p.x + 12} ${100 + p.a * 500}v${120 + p.v * 200}`} stroke="#8a2620" strokeWidth={2} opacity={0.6} /></g>)}</g>
        <path d="M640 350L850 82L1306 -110L1762 82L1972 350" stroke="#7a1c18" strokeWidth={48} fill="none" transform="translate(0 12)" opacity={0.5} /><path d="M640 350L850 82L1306 -110L1762 82L1972 350" stroke="#f6ecd8" strokeWidth={34} fill="none" strokeLinejoin="round" />
        <path d="M664 340V1000" stroke="#f6ecd8" strokeWidth={26} />
        {/* pintu bawah */}
        <path d="M1010 880H1602V1010H1010Z" fill="#8a2620" />{[1010, 1306].map((x) => <path key={x} d={`M${x + 10} 890H${x + 286}V1010M${x + 10} 890V1010M${x + 10} 1010L${x + 286} 890`} stroke="#f6ecd8" strokeWidth={15} fill="none" />)}
        {/* quilt */}
        <rect x={QX - 26 + 14} y={QY - 26 + 20} width={QS + 52} height={QS + 52} fill="#3a0d0a" opacity={0.35} /><rect x={QX - 26} y={QY - 26} width={QS + 52} height={QS + 52} rx={6} fill="#f6ecd8" /><rect x={QX - 14} y={QY - 14} width={QS + 28} height={QS + 28} fill="none" stroke="#2f5d9e" strokeWidth={7} strokeDasharray="18 9" /><rect x={QX} y={QY} width={QS} height={QS} fill="#24202a" />
        {Array.from({length: N * N}, (_, n) => {
          const i = n % N, j = Math.floor(n / N), d = Math.hypot(i - 3.5, j - 3.5) / 4.95;
          const k = ss((t - 0.12 - d * 0.18) / 0.1) - ss((t - 0.6 - (1 - d) * 0.18) / 0.1), a = k * Math.PI, c = Math.abs(Math.cos(a)), back = k > 0.5, lift = Math.sin(a), ax = (i + j) % 2;
          return <g key={n} transform={`translate(${QX + (i + 0.5) * S} ${QY + (j + 0.5) * S - lift * 7}) scale(${(ax ? c : 1) * (1 + lift * 0.1)} ${(ax ? 1 : c) * (1 + lift * 0.1)})`}><Tile q={des(back ? 1 : 0, i, j)} s={n + (back ? 100 : 0)} />{lift > 0.02 && <rect x={-S / 2} y={-S / 2} width={S} height={S} fill={back ? '#fff' : '#000'} opacity={lift * 0.25} />}</g>;
        })}
        <path d="M660 1000V330L860 90L1306 -96L1752 90L1952 330V1000Z" fill="url(#s297)" />
        {/* padang bunga hadapan */}
        <path d="M0 990C500 970 1300 984 1920 976V1080H0Z" fill="#5c9548" />
        {Array.from({length: 74}, (_, i) => { const x = i * 26 + ((i * 37) % 17), h = 34 + ((i * 53) % 46), s = wave(t, 2, -x / 1500) * 7, y = 1010 + ((i * 29) % 50); return <g key={i}><path d={`M${x} ${y + 30}Q${x} ${y - h * 0.4} ${x + s} ${y - h}`} stroke="#3f7434" strokeWidth={5} fill="none" />{i % 3 === 0 && <g transform={`translate(${x + s} ${y - h})`}>{Array.from({length: 6}, (_, k) => <ellipse key={k} cx={Math.cos((k * TAU) / 6) * 9} cy={Math.sin((k * TAU) / 6) * 9} rx={7} ry={7} fill={['#fff', '#f0b545', '#8fb9d9'][(i / 3) % 3]} />)}<circle r={6} fill={i % 9 === 3 ? '#8a4a1a' : '#e58a2a'} /></g>}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
