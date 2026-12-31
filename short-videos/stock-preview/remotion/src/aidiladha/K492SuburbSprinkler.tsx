import React from 'react';
import {f1, H, Lg, lit, mod, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Miniatur mainan (isometrik): rumah pinggir bandar, penyiram rumput berputar dengan pelangi kecil, kereta lalu, tiang bunting di laman. */
const CX = 960, CY = 360, U = 1, iso = (x: number, y: number, z = 0): [number, number] => [CX + (x - y) * 0.866 * U, CY + (x + y) * 0.5 * U - z];
const pt = (p: number[][]) => 'M' + p.map(([x, y, z]) => iso(x, y, z ?? 0).map(f1).join(' ')).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string}> = ({x, y, z = 0, w, d, h, c}) => <g><path d={pt([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]])} fill={c} /><path d={pt([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]])} fill={lit(c, -0.2)} /><path d={pt([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={lit(c, 0.2)} /></g>;
const House: React.FC<{x: number; y: number; c: string; rf: string; dr: string}> = ({x, y, c, rf, dr}) => {
  const w = 250, d = 190, h = 120, rh = 86; const win = (a: number, _b: number, s: 0 | 1) => (s ? pt([[x + w, y + a, 84], [x + w, y + a + 46, 84], [x + w, y + a + 46, 34], [x + w, y + a, 34]]) : pt([[x + a, y + d, 84], [x + a + 46, y + d, 84], [x + a + 46, y + d, 34], [x + a, y + d, 34]]));
  return (
    <g><path d={pt([[x + 10, y + d, 0], [x + w, y + d, 0], [x + w, y, 0], [x + w + 90, y + 40, 0], [x + w + 90, y + d + 46, 0], [x + 90, y + d + 46, 0]])} fill="#2f5a2a" opacity={0.28} />
      <Box x={x} y={y} w={w} d={d} h={h} c={c} />
      {/* bumbung pelana sepanjang x */}
      <path d={pt([[x + w, y, h], [x + w, y + d, h], [x + w, y + d / 2, h + rh]])} fill={lit(c, -0.14)} /><path d={pt([[x - 16, y + d + 16, h - 8], [x + w + 16, y + d + 16, h - 8], [x + w + 16, y + d / 2, h + rh], [x - 16, y + d / 2, h + rh]])} fill={rf} /><path d={pt([[x - 16, y - 16, h - 8], [x + w + 16, y - 16, h - 8], [x + w + 16, y + d / 2, h + rh], [x - 16, y + d / 2, h + rh]])} fill={lit(rf, 0.18)} />
      {times(6, (i) => { const u = (i + 0.5) / 6, a = iso(x - 16, y + d + 16 - u * (d / 2 + 16), h - 8 + u * (rh + 8)), b = iso(x + w + 16, y + d + 16 - u * (d / 2 + 16), h - 8 + u * (rh + 8)); return <path key={i} d={`M${a.map(f1).join(' ')}L${b.map(f1).join(' ')}`} stroke={lit(rf, -0.2)} strokeWidth={3} opacity={0.6} />; })}
      <path d={pt([[x + w + 16, y - 16, h - 8], [x + w + 16, y + d / 2, h + rh], [x + w + 16, y + d + 16, h - 8], [x + w + 16, y + d + 16, h - 20], [x + w + 16, y + d / 2, h + rh - 14], [x + w + 16, y - 16, h - 20]])} fill="#ffffff" />
      <path d={win(26, 0, 0)} fill="#ffffff" /><path d={win(178, 0, 0)} fill="#ffffff" /><g transform="translate(0 0)"><path d={pt([[x + 31, y + d, 79], [x + 67, y + d, 79], [x + 67, y + d, 39], [x + 31, y + d, 39]]) + pt([[x + 183, y + d, 79], [x + 219, y + d, 79], [x + 219, y + d, 39], [x + 183, y + d, 39]])} fill="#8fc4d9" /></g><path d={win(72, 0, 1)} fill="#ffffff" /><path d={pt([[x + w, y + 77, 79], [x + w, y + 113, 79], [x + w, y + 113, 39], [x + w, y + 77, 39]])} fill="#76aec6" />
      <path d={pt([[x + 100, y + d, 90], [x + 150, y + d, 90], [x + 150, y + d, 0], [x + 100, y + d, 0]])} fill="#ffffff" /><path d={pt([[x + 106, y + d, 84], [x + 144, y + d, 84], [x + 144, y + d, 0], [x + 106, y + d, 0]])} fill={dr} /><Box x={x + 90} y={y + d} w={70} d={26} h={10} c="#d9d4ca" /></g>);
};
const Tree: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string}> = ({x, y, s, t, ph, c}) => { const [a, b] = iso(x, y); return <g transform={`translate(${f1(a)} ${f1(b)}) scale(${s})`}><ellipse cx={26} cy={6} rx={58} ry={22} fill="#2f5a2a" opacity={0.28} /><path d="M-9 0L-6 -60H6L9 0Q0 6 -9 0Z" fill="#8a5a38" /><g transform={`rotate(${f1(2 * wave(t, 1, ph))})`}><circle cy={-104} r={56} fill={c} /><circle cx={-16} cy={-122} r={36} fill={lit(c, 0.2)} /><circle cx={-24} cy={-132} r={17} fill={lit(c, 0.4)} /><path d="M20 -56A56 56 0 0 0 54 -118A60 60 0 0 1 20 -56Z" fill={lit(c, -0.2)} /></g></g>; };
const Car: React.FC<{x: number; y: number; c: string; f: 1 | -1}> = ({x, y, c, f}) => <g><path d={pt([[x + 14, y + 76, 0], [x + 160, y + 76, 0], [x + 184, y + 30, 0], [x + 30, y + 90, 0]])} fill="#23252c" opacity={0.25} />{[26, 118].map((u) => { const [a, b] = iso(x + u, y + 62, 13); return <g key={u}><ellipse cx={f1(a)} cy={f1(b)} rx={13} ry={16} fill="#23252c" /><ellipse cx={f1(a)} cy={f1(b)} rx={5.4} ry={7} fill="#c9ccd2" /></g>; })}<Box x={x} y={y} z={12} w={150} d={62} h={30} c={c} /><Box x={x + (f > 0 ? 28 : 40)} y={y + 6} z={42} w={82} d={50} h={28} c="#bcdce8" /><Box x={x + (f > 0 ? 34 : 46)} y={y + 9} z={70} w={70} d={44} h={5} c={c} /></g>;
export const K492SuburbSprinkler: React.FC = () => {
  const t = useT(), cx1 = mod(t + 0.3) * 2700 - 900;
  const sp = (x: number, y: number, ph: number, k: number) => <g key={k}>{times(3, (j) => times(16, (i) => { const u = i / 15, a = TAU * (t * 4 + j / 3 + ph) - u * 0.9, R = 12 + u * 150, z = 16 + 74 * Math.sin(Math.PI * Math.min(1, u * 1.02)) * 0.9; const [px, py] = iso(x + R * Math.cos(a), y + R * Math.sin(a), Math.max(0, z)); return <circle key={`${j}${i}`} cx={f1(px)} cy={f1(py)} r={f1(2.6 + u * 3)} fill="#ffffff" opacity={f1((0.95 - u * 0.6) * 100) / 100} />; }))}<Box x={x - 5} y={y - 5} w={10} d={10} h={16} c="#f2b33a" /></g>;
  const lawn = (x: number, y: number, w: number, d: number) => <g><path d={pt([[x, y], [x + w, y], [x + w, y + d], [x, y + d]])} fill="#8fcf6a" />{times(Math.floor(w / 60), (i) => i % 2 ? <path key={i} d={pt([[x + i * 60, y], [x + i * 60 + 60, y], [x + i * 60 + 60, y + d], [x + i * 60, y + d]])} fill="#a3dc7c" /> : null)}</g>;
  return (
    <Svg bg="#a9dcb4">
      <defs><Rg id="bg" cx={0.5} cy={0.4} r={0.8} s={[[0, '#d6f2dc'], [1, '#93cfae']]} /><Lg id="lt" x2={1} y2={1} s={[[0, '#fff6d6', 0.32], [0.5, '#fff6d6', 0], [1, '#1f4a3a', 0.2]]} />{['#ff6b6b', '#ffb84a', '#ffe66b', '#7fd98a', '#6bb8ff', '#b48aff'].map((c, i) => <Lg key={i} id={`r${i}`} x2={1} y2={0} s={[[0, c, 0], [0.5, c, 0.6], [1, c, 0]]} />)}</defs>
      <rect width={W} height={H} fill="url(#bg)" />
      <path d={pt([[-900, -300], [1700, -300], [1700, 1700], [-900, 1700]])} fill="#7fc45f" />{lawn(-560, -200, 2000, 560)}
      {/* laluan pejalan + jalan */}
      <path d={pt([[-900, 372], [1700, 372], [1700, 420], [-900, 420]])} fill="#e2ddd2" />{times(44, (i) => <path key={i} d={`M${iso(-900 + i * 60, 372).map(f1).join(' ')}L${iso(-900 + i * 60, 420).map(f1).join(' ')}`} stroke="#c4bdae" strokeWidth={3} />)}
      <path d={pt([[-900, 420], [1700, 420], [1700, 680], [-900, 680]])} fill="#6f757f" /><path d={pt([[-900, 420], [1700, 420], [1700, 430], [-900, 430]])} fill="#a9aeb6" />{times(20, (i) => <path key={i} d={pt([[-900 + i * 130, 546], [-900 + i * 130 + 70, 546], [-900 + i * 130 + 70, 556], [-900 + i * 130, 556]])} fill="#fff6dc" />)}
      <path d={pt([[-900, 680], [1700, 680], [1700, 1700], [-900, 1700]])} fill="#8fcf6a" /><path d={pt([[-900, 690], [1700, 690], [1700, 730], [-900, 730]])} fill="#e2ddd2" />
      {/* pandu masuk */}{[-320, 100, 520].map((x) => <path key={x} d={pt([[x + 100, 200], [x + 150, 200], [x + 150, 420], [x + 100, 420]])} fill="#d9d4ca" />)}
      <Tree x={-420} y={-20} s={1} t={t} ph={0.1} c="#5fae5a" /><Tree x={820} y={-80} s={1.2} t={t} ph={0.4} c="#4f9f62" />
      <House x={-320} y={-10} c="#f7f1e2" rf="#5f7f9a" dr="#d8583a" /><House x={100} y={-10} c="#f7d99a" rf="#a8583f" dr="#2f7a8a" /><House x={520} y={-10} c="#dce9ef" rf="#4f6f62" dr="#f0b03a" />
      <Tree x={-20} y={60} s={0.86} t={t} ph={0.6} c="#6fbf62" /><Tree x={420} y={70} s={0.8} t={t} ph={0.25} c="#5fae5a" />
      {/* bunting antara rumah */}
      {[[-70, 180, 100, 180], [350, 180, 520, 180]].map(([a, b, c, d], k) => { const p0 = iso(a, b, 118), p1 = iso(c, d, 118), q = (u: number) => [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u + 90 * u * (1 - u)]; return <g key={k}><path d={'M' + times(13, (i) => q(i / 12).map(f1).join(' ')).join('L')} stroke="#ffffff" strokeWidth={3} fill="none" />{times(7, (i) => { const [x, y] = q((i + 0.5) / 7); return <path key={i} d={`M${f1(x - 10)} ${f1(y - 5)}L${f1(x + 10)} ${f1(y + 5)}L${f1(x + 4 * wave(t, 2, i * 0.13))} ${f1(y + 26)}Z`} fill={['#e2475a', '#ffffff', '#2f9a6a', '#ffc93f'][i % 4]} />; })}</g>; })}
      {/* penyiram */}
      {sp(-190, 296, 0, 0)}{sp(236, 300, 0.2, 1)}{sp(660, 296, 0.4, 2)}
      {[-190, 236, 660].map((x, k) => { const [a, b] = iso(x, 296, 70); return <g key={k} transform={`translate(${f1(a)} ${f1(b)}) rotate(-14)`} opacity={f1((0.55 + 0.4 * wave(t, 1, k * 0.3)) * 100) / 100} fill="none">{times(6, (i) => <path key={i} d={`M${-92 + i * 6} 30A${92 - i * 6} ${70 - i * 6} 0 0 1 ${92 - i * 6} 30`} stroke={`url(#r${i})`} strokeWidth={6} />)}</g>; })}
      {/* peti surat + pagar */}
      {[-60, 360, 780].map((x) => <g key={x}><Box x={x} y={356} w={7} d={7} h={44} c="#ffffff" /><Box x={x - 12} y={350} z={44} w={30} d={18} h={18} c="#d8583a" /></g>)}
      <Car x={cx1} y={452} c="#e2533a" f={1} /><Car x={2700 - 900 - mod(t + 0.05) * 2700} y={594} c="#3f8fd0" f={-1} />
      {/* seberang jalan: semak & basikal, ruang teks */}
      {times(16, (i) => { const [x, y] = iso(-760 + i * 150, 780); return <g key={i}><ellipse cx={f1(x + 8)} cy={f1(y + 8)} rx={44} ry={18} fill="#2f5a2a" opacity={0.25} /><circle cx={f1(x)} cy={f1(y - 14)} r={28} fill="#5fae5a" /><circle cx={f1(x - 8)} cy={f1(y - 24)} r={14} fill="#8fd47c" />{times(4, (k) => <circle key={k} cx={f1(x - 16 + k * 11)} cy={f1(y - 12 - (k % 2) * 14)} r={5} fill={i % 2 ? '#ff8fae' : '#fff6dc'} />)}</g>; })}
      <rect width={W} height={H} fill="url(#lt)" /><Vig c="#143a2a" o={0.3} />
    </Svg>
  );
};
