import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: tiga dron memadam pelayan terbakar di bumbung. Warna rata, bayang tegas. */
const flame = (t: number, x: number, y: number, h: number, w: number, k: number, ph: number) => {
  const a = wave(t, k, ph), b = wave(t, k + 1, ph + 0.3), c = wave(t, k + 2, ph + 0.6), hh = h * (1 + 0.16 * a);
  return `M${x - w} ${y}C${x - w * 1.25} ${y - hh * 0.35} ${x - w * 0.4 + 14 * b} ${y - hh * 0.45} ${x - w * 0.55 + 18 * c} ${y - hh * 0.78}C${x - w * 0.1} ${y - hh * 0.62} ${x + 10 * b} ${y - hh * 0.8} ${x + 26 * a} ${y - hh}C${x + w * 0.5} ${y - hh * 0.72} ${x + w * 0.3 + 12 * c} ${y - hh * 0.5} ${x + w * 0.75 + 12 * a} ${y - hh * 0.62}C${x + w * 0.8} ${y - hh * 0.4} ${x + w * 1.3} ${y - hh * 0.3} ${x + w} ${y}Z`;
};
const WIN = (() => { const r = mulberry32(3); return Array.from({length: 170}, () => ({b: Math.floor(r() * 9), c: Math.floor(r() * 4), f: Math.floor(r() * 9), on: r()})); })();
const BL = [[0, 190, 640], [170, 170, 520], [330, 210, 700], [520, 160, 580], [660, 220, 760], [1180, 180, 660], [1340, 200, 560], [1520, 170, 700], [1680, 260, 600]];
const Drone: React.FC<{x: number; y: number; s: number; t: number; ph: number; tx: number; ty: number}> = ({x, y, s, t, ph, tx, ty}) => {
  const dx = x + 14 * wave(t, 2, ph), dy = y + 12 * wave(t, 3, ph), nx = dx, ny = dy + 46 * s;
  const mx = nx + (tx - nx) * 0.55, my = ny - 10, dir = Math.sign(tx - x) || 1;
  const B = (u: number) => [(1 - u) ** 2 * nx + 2 * u * (1 - u) * mx + u * u * tx, (1 - u) ** 2 * ny + 2 * u * (1 - u) * my + u * u * ty];
  return (
    <g>
      <path d={`M${nx - 7 * dir} ${ny}Q${mx} ${my - 20} ${tx + 58 * dir} ${ty}L${tx - 58 * dir} ${ty}Q${mx - 26 * dir} ${my + 34} ${nx + 7 * dir} ${ny + 8}Z`} fill="#bfe6e2" opacity={0.92} />
      <path d={`M${nx} ${ny + 3}Q${mx} ${my + 6} ${tx} ${ty}`} stroke="#fff8e6" strokeWidth={11} strokeDasharray="60 40" strokeDashoffset={-100 * 14 * t} fill="none" strokeLinecap="round" />
      {Array.from({length: 14}, (_, i) => { const u = (t * 7 + i / 14) % 1, p = B(u), q = ((i * 37) % 11) - 5; return <circle key={i} cx={p[0] + q * 13 * u} cy={p[1] + q * 5 * u} r={4 + 6 * u} fill="#fff8e6" opacity={u > 0.94 ? (1 - u) / 0.06 : 1} />; })}
      {[0, 1, 2, 3, 4].map((i) => { const e = (t * 9 + i / 5) % 1; return <ellipse key={i} cx={tx + (i - 2) * 34} cy={ty - 26 * Math.sin(Math.PI * e)} rx={18 * (1 - e * 0.5)} ry={12 * (1 - e * 0.5)} fill="#fff8e6" opacity={1 - e} />; })}
      <g transform={`translate(${dx} ${dy}) scale(${s}) rotate(${4 * wave(t, 2, ph + 0.2)})`}>
        <path d="M-150 -28H150" stroke="#10323b" strokeWidth={17} strokeLinecap="round" />
        {[-150, 150].map((q) => <g key={q}><rect x={q - 11} y={-58} width={22} height={40} rx={6} fill="#10323b" /><ellipse cx={q} cy={-62} rx={76} ry={9} fill="#fff2d6" opacity={0.55} /><ellipse cx={q} cy={-62} rx={76 * Math.abs(wave(t, 24, ph + q))} ry={6} fill="#fff2d6" /></g>)}
        <path d="M-74 -46H74C92 -46 92 12 66 24H-66C-92 12 -92 -46 -74 -46Z" fill="#e8482c" /><path d="M-66 24H66C92 12 90 -10 88 -16H-88C-90 -10 -92 12 -66 24Z" fill="#a82a1c" /><rect x={-46} y={-32} width={92} height={18} rx={9} fill="#fff2d6" /><circle cx={56} cy={2} r={9} fill={wave(t, 8, ph) > 0 ? '#ffe28a' : '#7a1f14'} />
        <path d="M-52 24L-66 58H-88M52 24L66 58H88" stroke="#10323b" strokeWidth={9} fill="none" strokeLinecap="round" /><rect x={-14} y={22} width={28} height={30} rx={6} fill="#10323b" />
      </g>
    </g>
  );
};
export const Y414FireDrones: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#0f4a57'}}>
      <defs><clipPath id="c"><rect width={W} height={H} /></clipPath></defs>
      {/* sinaran matahari jalur */}
      <rect width={W} height={H} fill="#14606c" />
      <g transform="translate(1130 760)">{Array.from({length: 26}, (_, i) => <path key={i} d={(() => { const a = (i / 26) * TAU, b = a + TAU / 52; return `M0 0L${1900 * Math.cos(a)} ${1900 * Math.sin(a)}L${1900 * Math.cos(b)} ${1900 * Math.sin(b)}Z`; })()} fill="#1a707b" transform={`rotate(${(360 / 26) * t})`} />)}</g>
      {[520, 410, 310].map((r, i) => <circle key={r} cx={1130} cy={760} r={r + 8 * wave(t, 2, i * 0.2)} fill={['#c9572f', '#e87b35', '#f7a745'][i]} />)}
      {/* bandar */}
      {BL.map(([x, w, h], i) => <g key={i}><rect x={x} y={H - h * 0.78} width={w} height={h} fill={i % 2 ? '#0d3f4b' : '#0b3641'} />{i % 3 === 0 && <path d={`M${x + w / 2} ${H - h * 0.78}v-70`} stroke="#0b3641" strokeWidth={8} />}</g>)}
      {WIN.map((w, i) => { const [x, bw, h] = BL[w.b]; return <rect key={i} x={x + 20 + w.c * ((bw - 50) / 3)} y={H - h * 0.78 + 26 + w.f * 52} width={18} height={26} fill={w.on > 0.8 && wave(t, 2, w.on * 9) > 0 ? '#0d4a55' : '#f7c36a'} opacity={0.75} />; })}
      {/* asap */}
      {Array.from({length: 15}, (_, i) => { const e = (t * 2 + i / 15) % 1, s = 40 + 150 * e; return <g key={i} opacity={Math.min(1, e * 8, (1 - e) * 3)}><circle cx={1130 + (i % 3 - 1) * 70 + 200 * e * e + 24 * wave(t, 1, i * 0.3)} cy={520 - 620 * e} r={s} fill={i % 2 ? '#0c2f39' : '#123f4a'} /></g>; })}
      {/* bumbung */}
      <path d="M560 948H1700V1080H560Z" fill="#082a33" /><path d="M530 916H1730V952H530Z" fill="#f2dfb8" /><path d="M530 940H1730V952H530Z" fill="#c9a878" />
      {/* api belakang */}
      <path d={flame(t, 1130, 916, 640, 270, 5, 0)} fill="#e8482c" />
      {/* rak pelayan */}
      {[[-196, 0], [0, -46], [196, 0]].map(([dx, dy], k) => <g key={k} transform={`translate(${1130 + dx} ${dy})`}>
        <rect x={-88} y={500} width={176} height={416} fill="#10323b" /><rect x={52} y={500} width={36} height={416} fill="#08222a" />
        {Array.from({length: 7}, (_, i) => <g key={i}><rect x={-76} y={516 + i * 55} width={118} height={42} fill={(i + k) % 3 ? '#1f5561' : '#2a6a75'} /><circle cx={-60} cy={537 + i * 55} r={7} fill={wave(t, 5 + i, k * 0.3 + i * 0.21) > 0 ? '#ff5a36' : '#5a1a10'} /><path d={`M-42 ${531 + i * 55}H26M-42 ${543 + i * 55}H8`} stroke="#0b3641" strokeWidth={5} /></g>)}
        {dy !== 0 && <rect x={-88} y={914} width={176} height={48} fill="#10323b" />}
      </g>)}
      {/* api depan */}
      {[[960, 330, 120, 6, 0.1], [1130, 430, 150, 5, 0.4], [1310, 320, 115, 7, 0.7]].map(([x, h, w, k, p], i) => <g key={i}><path d={flame(t, x, 918, h, w, k, p)} fill="#f7893a" /><path d={flame(t, x + 4, 918, h * 0.66, w * 0.66, k + 1, p + 0.2)} fill="#ffc64f" /><path d={flame(t, x, 918, h * 0.36, w * 0.4, k + 2, p + 0.5)} fill="#fff2d6" /></g>)}
      {[[950, 510, 70], [1310, 512, 64]].map(([x, y, w], i) => <g key={i}><path d={flame(t, x, y, 170, w, 6 + i, i * 0.4)} fill="#f7893a" /><path d={flame(t, x, y, 96, w * 0.6, 7 + i, i * 0.3)} fill="#ffc64f" /></g>)}
      {Array.from({length: 20}, (_, i) => { const e = (t * 3 + i * 0.618) % 1; return <rect key={i} x={880 + ((i * 97) % 520) + 40 * wave(t, 2, i * 0.2)} y={820 - 640 * e} width={11 * (1 - e)} height={11 * (1 - e)} fill="#ffc64f" transform={`rotate(45 ${880 + ((i * 97) % 520)} ${820 - 640 * e})`} />; })}
      <Drone x={560} y={330} s={1.12} t={t} ph={0.1} tx={930} ty={800} /><Drone x={1690} y={300} s={1.02} t={t} ph={0.5} tx={1330} ty={790} />
      <path d="M530 916H1730V926H530Z" fill="#fff2d6" />
    </svg>
  );
};
