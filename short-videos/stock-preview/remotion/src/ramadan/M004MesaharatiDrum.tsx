import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Gendang sahur dalam lorong lama, gaya cukilan kayu: hitam dengan torehan nila + kuning. Tingkap menyala bergilir. */
const K = '#0b0e22', I = '#2f4a8f', P = '#7f9ad6', Y = '#ffc64a', C = '#fbeccb';
// garis torehan tirus
const cut = (x1: number, y1: number, x2: number, y2: number, w: number) => {
  const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${(mx + Math.cos(a) * w).toFixed(1)} ${(my + Math.sin(a) * w).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}Q${(mx - Math.cos(a) * w).toFixed(1)} ${(my - Math.sin(a) * w).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}Z`;
};
// dinding perspektif: titik lenyap (960,560)
const VX = 900, VY = 590;
const persp = (side: number, z: number, y: number) => { const s = 1 / z; return [VX + side * 1080 * s, VY + (y - VY) * s * 1.05] as const; };
const WALL = (() => {
  const r = mulberry32(5); let d = '', d2 = '';
  for (const side of [-1, 1]) for (let row = 0; row < 26; row++) { const y = -260 + row * 58 + r() * 8; let z = 0.95; while (z < 7) { const nz = z * (1.1 + r() * 0.13); const [x1, y1] = persp(side, z * 1.012, y), [x2, y2] = persp(side, nz * 0.985, y); const w = (5 + r() * 6) / z; if (r() > 0.45) d += cut(x1, y1, x2, y2, w); else d2 += cut(x1, y1, x2, y2, w); if (r() > 0.4) { const [a, b] = persp(side, nz, y - 4), [c, e] = persp(side, nz, y - 50); d2 += cut(a, b, c, e, 3 / z); } z = nz; } }
  return [d, d2];
})();
const FLOOR = (() => { const r = mulberry32(8); let d = ''; for (let i = 0; i < 20; i++) { const z = 1.02 * Math.pow(1.13, i), y = VY + 560 / z, hw = 1000 / z; for (let k = 0; k < 9; k++) { const x = VX - hw + (k + (i % 2) * 0.5 + r() * 0.14) * (2 * hw / 9); d += `M${x.toFixed(0)} ${y.toFixed(0)}q${(hw / 11).toFixed(0)} ${(-24 / z).toFixed(1)} ${(hw / 5.4).toFixed(0)} 0q${(-hw / 11).toFixed(0)} ${(-11 / z).toFixed(1)} ${(-hw / 5.4).toFixed(0)} 0Z`; } } return d; })();
const SKY = (() => { const r = mulberry32(21); let d = ''; for (let i = 0; i < 70; i++) { const x = 640 + r() * 520, y = r() * 380; d += cut(x, y, x + 60 + r() * 90, y + (r() - 0.5) * 8, 1.6 + r() * 2); } return d; })();
// tingkap: sisi, z dekat, z jauh, y atas, y bawah, fasa
const WIN: number[][] = [[-1, 1.25, 1.62, 170, 520, 0.05], [1, 1.2, 1.55, 130, 480, 0.55], [-1, 2.0, 2.5, 40, 430, 0.18], [1, 1.95, 2.5, 60, 440, 0.7], [-1, 3.0, 3.7, 0, 430, 0.32], [1, 3.05, 3.8, -40, 430, 0.86], [-1, 4.4, 5.2, -80, 430, 0.44], [1, 1.24, 1.55, 690, 1010, 0.62]];

export const M004MesaharatiDrum: React.FC = () => {
  const t = useT();
  const sw = 11 * wave(t, 3), beat = Math.pow(Math.abs(wave(t, 3, 0.25)), 6);
  const hatch = (cx: number, cy: number, r: number, n: number, w: number, a0: number, a1: number) => Array.from({length: n}, (_, i) => { const a = a0 + (a1 - a0) * (i / (n - 1)); return cut(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cx + Math.cos(a) * (r + w), cy + Math.sin(a) * (r + w), 4); }).join('');
  return (
    <AbsoluteFill style={{background: K}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="g"><stop offset="0" stopColor={Y} stopOpacity="0.55" /><stop offset="1" stopColor={Y} stopOpacity="0" /></radialGradient>
          <clipPath id="body"><path d="M-190 -150C-240 -50 -240 90 -120 210H120C240 90 240 -50 190 -150Z" /></clipPath>
        </defs>
        <path d="M640 0H1165L960 520H840Z" fill="#14204f" /><path d={SKY} fill={I} />
        <path d="M975 118A64 64 0 1 0 1030 214A52 52 0 1 1 975 118Z" fill={C} />
        <path d={WALL[0]} fill={I} /><path d={WALL[1]} fill={P} opacity={0.62} /><path d={FLOOR} fill={I} opacity={0.85} />
        {/* gerbang hujung lorong */}
        <path d="M838 690V560C838 500 900 480 900 470C900 480 962 500 962 560V690Z" fill={Y} opacity={0.55 + 0.25 * wave(t, 1)} /><path d="M858 690V568C858 524 900 508 900 500C900 508 942 524 942 568V690Z" fill={K} /><path d="M884 690V600C884 584 916 584 916 600V690Z" fill={Y} />
        {WIN.map((w, i) => {
          const [s, z1, z2, y1, y2, ph] = w, on = Math.min(1, pulse(t, ph, 0.2) * 1.5), p = (z: number, y: number) => persp(s, z, y), a = p(z1, y1), b = p(z2, y1), c = p(z2, y2), d = p(z1, y2), zm = (z1 + z2) / 2, m = p(zm, y1 - 90);
          const q = `M${d}L${a}Q${p(z1, y1 - 70)} ${m}Q${p(z2, y1 - 70)} ${b}L${c}Z`;
          const mid = p(zm, (y1 + y2) / 2);
          return <g key={i}>
            <circle cx={mid[0]} cy={mid[1]} r={430 / z1} fill="url(#g)" opacity={on} />
            <path d={q} fill="#182555" stroke={K} strokeWidth={16 / z1} /><path d={q} fill={Y} opacity={on} />
            {[0.25, 0.5, 0.75].map((k) => { const z = z1 + (z2 - z1) * k, e = p(z, y1 - 60), f = p(z, y2); return <path key={k} d={`M${e}L${f}`} stroke={K} strokeWidth={9 / z1} />; })}
            {[0, 0.33, 0.66].map((k) => <path key={k} d={`M${p(z1, y1 + (y2 - y1) * k)}L${p(z2, y1 + (y2 - y1) * k)}`} stroke={K} strokeWidth={9 / z1} />)}
            <path d={`M${p(z1 * 0.97, y2 + 6)}L${p(z2 * 1.02, y2 + 6)}`} stroke={C} strokeWidth={11 / z1} />
          </g>;
        })}
        {/* rasuk + tali + gendang */}
        <path d="M900 -10H1920V84C1600 70 1200 92 900 78Z" fill="#05060f" />
        <path d={Array.from({length: 26}, (_, i) => cut(930 + i * 38, 22 + (i % 3) * 14, 1010 + i * 38, 26 + (i % 3) * 14, 3)).join('')} fill="#a8652c" />
        <g transform={`translate(1290 60) rotate(${sw})`}>
          <path d="M-8 0L-168 430M8 0L168 430" stroke={K} strokeWidth={26} /><path d="M-8 0L-168 430M8 0L168 430" stroke={Y} strokeWidth={12} strokeDasharray="20 9" />
          <circle r={26} cy={6} fill={Y} stroke={K} strokeWidth={8} />
          <g transform="translate(0 570)">
            <path d="M-190 -150C-240 -50 -240 90 -120 210H120C240 90 240 -50 190 -150Z" fill="#c4571f" stroke={K} strokeWidth={22} />
            <g clipPath="url(#body)">
              <path d={Array.from({length: 34}, (_, i) => cut(-205 + i * 12.4, -110 + ((i * 7) % 5) * 14, -132 + i * 8, 200, 3 + (i % 3))).join('')} fill={K} opacity={0.75} />
              <path d={Array.from({length: 15}, (_, i) => cut(-210 + i * 9, -100, -150 + i * 6, 170, 4)).join('')} fill="#ffb064" />
              <path d="M130 -160C240 -40 230 120 90 220H260V-160Z" fill={K} opacity={0.5} />
              <path d="M-240 30C-100 66 100 66 240 30V74C100 112 -100 112 -240 74Z" fill={I} stroke={K} strokeWidth={8} />
              {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-216 + i * 36} ${66 + 13 * Math.sin(Math.PI * i / 12)}l13 -15l13 15l-13 15Z`} fill={C} />)}
            </g>
            {Array.from({length: 11}, (_, i) => { const a = -1 + i / 5; return <path key={i} d={`M${a * 196} ${-118 + (1 - a * a) * 48}L${a * 116 + 14} ${196}M${a * 196} ${-118 + (1 - a * a) * 48}L${a * 116 - 14} ${196}`} stroke={C} strokeWidth={5} opacity={0.92} />; })}
            <ellipse cy={-150} rx={208} ry={66} fill={K} /><ellipse cy={-154} rx={194} ry={56} fill={C} /><ellipse cy={-152} rx={190 - beat * 14} ry={52 - beat * 8} fill="#eccb8d" />
            <path d={hatch(0, 0, 60, 26, 86, 0, TAU)} transform="translate(0 -152) scale(1 0.29)" fill="#9a6a33" opacity={0.75} />
            <ellipse cy={-152} rx={44} ry={12} fill={K} />
            <ellipse cy={208} rx={116} ry={18} fill={K} /><path d="M-96 206C-40 220 40 220 96 206" stroke={P} strokeWidth={6} fill="none" />
            {/* jumbai */}
            {[-196, 196].map((x) => <g key={x} transform={`translate(${x} -120) rotate(${-sw * 1.7})`}><path d="M0 0V54" stroke={Y} strokeWidth={8} /><circle cy={58} r={15} fill={Y} stroke={K} strokeWidth={5} /><path d="M-15 70L-24 158L-12 150L-6 162L2 150L10 162L14 150L25 158L15 70Z" fill="#d5422a" stroke={K} strokeWidth={5} /></g>)}
          </g>
        </g>
        {/* gelombang bunyi torehan */}
        {[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <path key={i} d={hatch(1290 - sw * 10, 470, 270 + u * 330, 44, 34, -2.6, -0.54)} fill={Y} opacity={Math.sin(Math.PI * u) * 0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
