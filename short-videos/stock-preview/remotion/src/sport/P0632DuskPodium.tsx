import React from 'react';
import {H, useT, W, wave} from '../lib';
import {fr, G, pl, seq, Sv} from './P0601StartCorral';

/** Podium tiga tingkat di padang olahraga waktu senja; lampu sorot bersilang. */
export const P0632DuskPodium: React.FC = () => {
  const t = useT(), BL = [{x: 720, h: 130}, {x: 960, h: 210}, {x: 1200, h: 90}], y0 = 880;
  const beam = (x: number, a: number, o: number, k: number) => <path key={k} d={pl([[x - 8, 760], [x + 8, 760], [x + Math.sin(a + 0.07) * 1100, 760 - Math.cos(a + 0.07) * 1100], [x + Math.sin(a - 0.07) * 1100, 760 - Math.cos(a - 0.07) * 1100]])} fill="url(#bm)" opacity={o} />;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#2a1a55'], [0.35, '#7a3d86'], [0.6, '#f07f6a'], [0.72, '#ffc27a']]} /><linearGradient id="bm" gradientUnits="userSpaceOnUse" x1={0} y1={760} x2={0} y2={-200}><stop offset={0} stopColor="#fff3d6" stopOpacity={0.75} /><stop offset={1} stopColor="#fff3d6" stopOpacity={0} /></linearGradient><G id="f" s={[[0, '#a7506a'], [1, '#3a1d4a']]} /><G id="tp" s={[[0, '#ffe9cf'], [1, '#f5b98f']]} /><G id="fr" a={[0, 0, 1, 0]} s={[[0, '#fff0df'], [0.5, '#f7c9a8'], [1, '#b9748a']]} /><G id="sd" a={[0, 0, 1, 0]} s={[[0, '#8a4a72'], [1, '#5f2f60']]} /><G id="pool" r s={[[0, '#ffe2b5', 0.9], [1, '#ffb98a', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      <circle cx={960} cy={744} r={150} fill="#ffe3a8" opacity={0.95} /><circle cx={960} cy={744} r={230 + 12 * wave(t, 1)} fill="#ffe3a8" opacity={0.22} />
      {seq(5, (i) => <rect key={i} x={[140, 520, 1180, 1500, 860][i] + 50 * wave(t, 1, i / 5)} y={[500, 420, 470, 380, 560][i]} width={[300, 240, 330, 260, 210][i]} height={10} rx={5} fill="#ffd9b8" opacity={0.45} />)}
      {[[260, 0.35, 0.28, 0], [560, 0.2, 0.3, 0.3], [1360, -0.2, 0.3, 0.55], [1660, -0.35, 0.28, 0.8]].map(([x, a, w, p], i) => beam(x, a + w * wave(t, 1, p), 0.55, i))}
      <path d="M0 760H1920V1080H0Z" fill="url(#f)" />
      <path d="M0 700C300 730 500 744 700 748V764H0ZM1920 700C1620 730 1420 744 1220 748V764H1920Z" fill="#4b2157" />{seq(22, (i) => <path key={i} d={`M${i < 11 ? i * 58 : 1300 + (i - 11) * 58} ${i < 11 ? 706 + i * 3.6 : 744 - (i - 11) * 3.6}v-16`} stroke="#4b2157" strokeWidth={5} />)}
      {seq(9, (i) => { const k = i - 4; return <path key={i} d={pl([[960 + k * 70, 764], [960 + k * 70 + 3, 764], [960 + k * 330 + 14, 1080], [960 + k * 330, 1080]])} fill="#ffe0cf" opacity={0.4} />; })}
      <ellipse cx={960} cy={900} rx={680} ry={110} fill="url(#pool)" opacity={0.6 + 0.12 * wave(t, 2)} />
      {BL.map((b, i) => { const w = 116, d = 46, top = y0 - b.h; return <g key={i}><path d={pl([[b.x - w, y0 + 20], [b.x + w, y0 + 20], [b.x + w - 40, 1080], [b.x - w - 120, 1080]])} fill="#2a1440" opacity={0.28} /><path d={pl([[b.x - w, top], [b.x + w, top], [b.x + w, y0 + 20], [b.x - w, y0 + 20]])} fill="url(#fr)" /><path d={pl([[b.x - w, top], [b.x - w + 22, top - d], [b.x + w - 22, top - d], [b.x + w, top]])} fill="url(#tp)" />
        <path d={pl([[b.x - w, top], [b.x + w, top], [b.x + w, top + 7], [b.x - w, top + 7]])} fill="#fff" opacity={0.7} />
        {/* lambang bulat: bintang 1/2/3 titik */}
        <circle cx={b.x} cy={top + Math.min(70, b.h * 0.5 + 8)} r={30} fill={['#c9cfe0', '#f0b63d', '#c77b4e'][i]} />{seq([2, 1, 3][i], (k) => { const n = [2, 1, 3][i]; return <circle key={k} cx={b.x + (k - (n - 1) / 2) * 15} cy={top + Math.min(70, b.h * 0.5 + 8)} r={5.5} fill="#fff" />; })}</g>; })}
      {/* kalungan daun atas podium tengah */}
      <g transform={`translate(960 ${y0 - 210 - 110 + 7 * wave(t, 2)})`}><ellipse cy={92 - 7 * wave(t, 2)} rx={60} ry={9} fill="#8a4a72" opacity={0.4} />{[-1, 1].map((d) => seq(9, (k) => { const a = Math.PI / 2 - d * (0.28 + k * 0.29), x = Math.cos(a) * 58, y = Math.sin(a) * 58; return <path key={`${d}${k}`} d="M0 0Q14 -14 34 0Q14 12 0 0Z" fill={k % 2 ? '#3f8f6a' : '#67b57f'} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI - d * 62 + 4 * wave(t, 2, k * 0.1)})`} />; }))}<path d="M-12 56L0 64L12 56L16 82L0 72L-16 82Z" fill="#e4574f" /></g>
      {seq(36, (i) => { const u = fr(t + i * 0.381), x = (i * 283) % 1920; return <circle key={i} cx={x + 30 * wave(t, 1, i * 0.1)} cy={960 - u * 760} r={2 + (i % 3)} fill="#ffe8c4" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
    </Sv>
  );
};
