import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Abstrak warna pepejal: biji jagung dalam grid meletup jadi popcorn mengikut gelombang pepenjuru, kemudian diganti biji baru. */
const sm = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const back = (x: number) => { const k = Math.min(1, Math.max(0, x)), c = 2.2; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; };
const CELL = (() => { const r = mulberry32(31), o: {x: number; y: number; p: number; r: number; v: number; b: number; big: boolean}[] = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const x = 100 + i * 176 + (j % 2) * 88, y = 100 + j * 176; if (x > 1330 - (j % 2) * 10) continue; o.push({x, y, p: ((i + (j % 2) * 0.5) * 0.074 + j * 0.095) % 1, r: r() * 360, v: Math.floor(r() * 3), b: r(), big: r() > 0.84}); } return o; })();
const SHAPE = [
  'M-10 -58C24 -78 60 -52 50 -22C82 -14 82 32 48 36C46 68 2 74 -12 50C-42 72 -80 44 -64 14C-92 -8 -70 -52 -38 -44C-34 -56 -22 -62 -10 -58Z',
  'M0 -62C30 -72 58 -46 46 -20C78 -22 88 20 58 34C60 62 22 78 4 54C-14 76 -56 62 -50 32C-84 28 -86 -18 -54 -24C-60 -54 -22 -74 0 -62Z',
  'M-22 -56C-2 -80 40 -70 40 -40C72 -48 92 -8 66 12C78 42 44 68 20 50C8 74 -34 70 -36 42C-66 50 -88 14 -64 -8C-76 -36 -46 -60 -22 -56Z'];
const Pop: React.FC<{v: number}> = ({v}) => <g><path d={SHAPE[v]} fill="#c33a1e" opacity={0.35} transform="translate(12 16)" /><path d={SHAPE[v]} fill="#fff6dc" /><path d={SHAPE[v]} fill="#ffe2a0" clipPath={`url(#f31c${v})`} transform="translate(12 14)" /><path d="M-34 -30C-20 -44 0 -40 4 -26M12 -34C28 -40 40 -28 34 -14M-46 10C-36 -4 -18 0 -16 14M8 8C22 -4 42 4 38 22M-14 36C-6 24 10 26 12 40" stroke="#f3c56a" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-4} cy={2} r={11} fill="#f0a424" /><circle cx={6} cy={8} r={7} fill="#d97f12" /><path d="M-40 -34C-34 -42 -24 -44 -18 -42" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
const Kernel: React.FC = () => <g><path d="M0 60C-22 58 -30 34 -42 2C-54 -34 -34 -56 0 -56C34 -56 54 -34 42 2C30 34 22 58 0 60Z" fill="#c33a1e" opacity={0.35} transform="translate(9 12)" /><path d="M0 60C-22 58 -30 34 -42 2C-54 -34 -34 -56 0 -56C34 -56 54 -34 42 2C30 34 22 58 0 60Z" fill="#ffbf1f" /><path d="M10 -55C40 -52 54 -30 42 2C30 34 22 58 0 60C-4 60 -8 59 -11 57C16 46 30 -10 10 -55Z" fill="#f0960f" /><path d="M0 60C-14 58 -20 44 -26 32C-10 22 12 22 26 32C20 46 14 58 0 60Z" fill="#fff0c0" /><path d="M-28 -34C-24 -42 -14 -45 -6 -45" stroke="#fff3b8" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;

export const F031CornKernels: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f0533a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{SHAPE.map((s, i) => <clipPath key={i} id={`f31c${i}`}><path d={s} transform="translate(-12 -14)" /></clipPath>)}</defs>
        <rect width={W} height={H} fill="#f0533a" />
        <path d={'M1330 -10' + Array.from({length: 12}, (_, i) => `q${i % 2 ? -64 : 64} 45.500 0 91`).join('') + `H${W + 10}V-10Z`} fill="#d23c28" /><path d={'M1376 -10' + Array.from({length: 12}, (_, i) => `q${i % 2 ? -64 : 64} 45.500 0 91`).join('') + `H${W + 10}V-10Z`} fill="#ffc83d" />
        {CELL.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={80} fill={(Math.round(c.y / 176) + Math.round(c.x / 88)) % 3 ? '#e4472f' : '#f86a4a'} />)}
        {[0, 1].map((pass) => CELL.map((c, i) => {
          const u = (((2 * t - c.p) % 1) + 1) % 1; // 0..0.42 biji, 0.42 letup, 0.42..0.9 popcorn, 0.9..1 hilang
          const popping = u > 0.42 && u < 0.62; if ((pass === 1) !== popping) return null;
          const grow = back(u / 0.1), heat = sm(0.2, 0.42, u), jx = heat * 7 * Math.sin(TAU * u * 46), jy = heat * 6 * Math.cos(TAU * u * 38), k = sm(0.42, 0.45, u), po = back((u - 0.42) / 0.12), h = u > 0.42 ? 130 * Math.sin(Math.PI * Math.min(1, (u - 0.42) / 0.17)) : 0, out = 1 - sm(0.9, 0.99, u), sq = 1 + 0.12 * Math.exp(-(((u - 0.605) / 0.02) ** 2));
          return <g key={i} transform={`translate(${c.x} ${c.y})`}>
            {u > 0.42 && u < 0.6 ? <g><circle r={60 + 420 * (u - 0.42)} fill="none" stroke="#ffd95e" strokeWidth={16 * (1 - (u - 0.42) / 0.18)} />{Array.from({length: 8}, (_, q) => { const e = (u - 0.42) / 0.18, a = (q / 8) * TAU + c.b * 3; return <circle key={q} cx={Math.cos(a) * (50 + 110 * e)} cy={Math.sin(a) * (50 + 110 * e)} r={11 * (1 - e)} fill={q % 2 ? '#ffc83d' : '#fff6dc'} />; })}</g> : null}
            {u < 0.45 ? <g transform={`translate(${jx} ${jy}) rotate(${c.r * 0.2 - 36 + 10 * heat * Math.sin(TAU * u * 30)}) scale(${grow * (1 + 0.16 * heat) * (1 - k)})`}><Kernel /></g> : null}
            {u > 0.42 ? <g transform={`translate(0 ${-h}) rotate(${c.r + 220 * sm(0.42, 0.6, u)}) scale(${po * out * (c.big ? 1.25 : 1.080) * sq} ${po * out * (c.big ? 1.25 : 1.080) / sq})`}><Pop v={c.v} /></g> : null}
          </g>; }))}
        {/* popcorn tunggal di ruang teks, bawah kanan */}
        <g transform={`translate(1690 ${900 - 40 * Math.abs(wave(t, 2))}) rotate(${16 * wave(t, 1)}) scale(1.900)`}><Pop v={0} /></g><ellipse cx={1690} cy={1040} rx={120 - 24 * Math.abs(wave(t, 2))} ry={13} fill="#e09a12" opacity={0.7} />
        {[[1530, 1000, 20], [1846, 1010, -30], [1500, 90, 70]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + 12 * wave(t, 2, i / 3)}) scale(0.7)`}><path d="M0 60C-22 58 -30 34 -42 2C-54 -34 -34 -56 0 -56C34 -56 54 -34 42 2C30 34 22 58 0 60Z" fill="#f0533a" /><path d="M0 60C-14 58 -20 44 -26 32C-10 22 12 22 26 32C20 46 14 58 0 60Z" fill="#fff0c0" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
