import React from 'react';
import {f1, H, Lg, lit, mod, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';
import {Coco} from './K451TerengganuStiltHouse';

/** Rumah kayu Trinidad warna gula-gula dengan kerawang; bidai berselang buka tutup, hujan panas lalu dan pelangi, kacip air menitis. */
const HS = [{x: 60, w: 360, c: '#ff9c8a', r: '#d85f5a', s: '#fff6e8', d: '#3fb8a8'}, {x: 480, w: 420, c: '#9fe0c8', r: '#4fa890', s: '#ffffff', d: '#ff7f9a'}, {x: 960, w: 370, c: '#ffe08a', r: '#f2a93a', s: '#fffaf0', d: '#5f8fd8'}, {x: 1390, w: 430, c: '#c4b4f2', r: '#8a72c9', s: '#ffffff', d: '#ffc24a'}];
export const K493CaribbeanFretwork: React.FC = () => {
  const t = useT(), G = 880, rn = 0.5 - 0.5 * Math.cos(6.28318 * t), r = mulberry32(3);
  return (
    <Svg bg="#bfe9f5">
      <defs><Lg id="sk" s={[[0, '#7fcdf0'], [0.5, '#c4eef2'], [0.8, '#fff2d8']]} />{HS.map((h, i) => <Lg key={i} id={`b${i}`} s={[[0, lit(h.c, 0.22)], [1, h.c]]} />)}{HS.map((h, i) => <Lg key={i} id={`r${i}`} s={[[0, lit(h.r, 0.3)], [1, h.r]]} />)}<Lg id="gd" s={[[0, '#b8e08a'], [0.4, '#8fc76a'], [1, '#5f9f52']]} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <g fill="none" opacity={f1((0.25 + 0.6 * rn) * 100) / 100}>{['#ff8a8a', '#ffc27a', '#fff08a', '#9fe6a0', '#8ac8ff', '#c9a6ff'].map((c, i) => <path key={i} d={`M${120 + i * 20} 860A${860 - i * 20} ${780 - i * 20} 0 0 1 ${1840 - i * 20} 860`} stroke={c} strokeWidth={21} opacity={0.7} />)}</g>
      {times(4, (i) => { const x = mod(i * 620 + t * 2480, 2480) - 320; return <g key={i} transform={`translate(${f1(x)} ${80 + (i % 2) * 86})`}><path d="M-170 40A44 44 0 0 1 -120 -30A64 64 0 0 1 -10 -58A72 72 0 0 1 110 -30A44 44 0 0 1 150 40Z" fill="#ffffff" /><path d="M-170 40A44 44 0 0 1 -168 12Q0 36 158 10A44 44 0 0 1 150 40Z" fill="#dfeaf6" /></g>; })}
      <path d="M0 640Q300 520 640 600T1280 560T1920 610V900H0Z" fill="#a6d9a0" /><path d="M0 720Q400 620 900 690T1920 660V900H0Z" fill="#8bc98c" />
      {[[30, 560, 30], [450, 620, -36], [930, 580, 30], [1370, 640, -30], [1880, 590, -40]].map(([x, h, b], i) => <Coco key={i} x={x} y={G - 10} h={h} b={b} t={t} ph={i * 0.21} c="#3fa878" c2="#7fd49a" tr="#b98a68" />)}
      <rect y={G - 20} width={W} height={220} fill="url(#gd)" />
      {HS.map((h, i) => {
        const T = 500, w = h.w, pk = 190, n = 3;
        return (
          <g key={i} transform={`translate(${h.x} 0)`}><ellipse cx={w / 2 + 14} cy={G + 16} rx={w * 0.58} ry={18} fill="#3f7a4a" opacity={0.35} />
            {[14, w * 0.5, w - 30].map((x) => <rect key={x} x={x} y={G - 60} width={20} height={70} fill="#e9dfd2" />)}
            <rect y={T} width={w} height={G - T - 50} fill={`url(#b${i})`} />{times(16, (k) => <path key={k} d={`M0 ${T + 20 + k * 21}H${w}`} stroke={lit(h.c, -0.14)} strokeWidth={3} opacity={0.7} />)}
            {/* bumbung pelana hadapan + lubang kerawang */}
            <path d={`M-34 ${T}L${w / 2} ${T - pk}L${w + 34} ${T}Z`} fill={`url(#r${i})`} /><path d={`M24 ${T}L${w / 2} ${T - pk + 40}L${w - 24} ${T}Z`} fill={lit(h.c, 0.3)} /><circle cx={w / 2} cy={T - 56} r={28} fill={h.s} />{times(8, (k) => <path key={k} transform={`translate(${w / 2} ${T - 56}) rotate(${k * 45})`} d="M0 -5C-7 -12 -6 -20 0 -24C6 -20 7 -12 0 -5Z" fill={h.d} />)}
            {[-1, 1].map((z) => <g key={z}>{times(11, (k) => { const u = (k + 0.5) / 11, x = w / 2 + z * (w / 2 + 34) * u, y = T - pk + pk * u; return <g key={k} transform={`translate(${f1(x)} ${f1(y + 6)})`}><circle r={12} fill={h.s} /><circle r={5} fill={h.r} /><path d="M-5 9L0 24L5 9Z" fill={h.s} /></g>; })}<path d={`M${w / 2} ${T - pk}L${w / 2 + z * (w / 2 + 34)} ${T}`} stroke={h.s} strokeWidth={15} strokeLinecap="round" /></g>)}
            <path d={`M${w / 2} ${T - pk}V${T - pk - 40}`} stroke={h.s} strokeWidth={9} strokeLinecap="round" /><circle cx={w / 2} cy={T - pk - 44} r={9} fill={h.d} />
            {/* beranda kerawang */}
            <rect x={-20} y={T - 4} width={w + 40} height={18} rx={6} fill={h.s} />{times(Math.floor((w + 20) / 30), (k) => <g key={k} transform={`translate(${f1(-2 + k * 30)} ${T + 14})`}><path d="M-15 0H15C15 14 6 12 4 22L0 32L-4 22C-6 12 -15 14 -15 0Z" fill={h.s} /><circle cy={9} r={4.4} fill={h.c} /></g>)}
            {/* tingkap jalousie */}
            {times(n, (k) => { const X = w * (0.09 + k * 0.31), W2 = w * 0.2, dr = k === 1; const o = 0.5 + 0.5 * wave(t, 1, i * 0.19 + k * 0.23), H2 = dr ? 262 : 176, Y = T + 66; return <g key={k} transform={`translate(${f1(X)} ${Y})`}><rect x={-10} y={-10} width={f1(W2 + 20)} height={H2 + 20} rx={8} fill={h.s} /><rect width={f1(W2)} height={H2} fill={lit(h.d, -0.5)} />{times(dr ? 13 : 9, (m) => { const p = H2 / (dr ? 13 : 9); return <rect key={m} x={3} y={f1(m * p + p * 0.5 - p * (0.46 - 0.34 * o))} width={f1(W2 - 6)} height={f1(p * (0.92 - 0.68 * o))} rx={3} fill={m % 2 ? h.d : lit(h.d, 0.12)} />; })}<path d={`M${f1(W2 / 2)} 0V${H2}`} stroke={h.s} strokeWidth={8} />{!dr && <g transform={`translate(0 ${H2 + 10})`}><rect x={-14} width={f1(W2 + 28)} height={16} rx={6} fill={h.r} />{times(5, (m) => <g key={m} transform={`translate(${f1(4 + m * (W2 - 8) / 4)} -4) rotate(${f1(7 * wave(t, 2, m * 0.17 + i * 0.2))})`}><path d="M0 4Q-8 -8 -6 -18M0 4Q8 -8 6 -20" stroke="#5fae6a" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cy={-22} r={9} fill={['#ff5f86', '#fff3a0', '#ffffff'][(m + i) % 3]} /></g>)}</g>}</g>; })}
            {/* langkan + tangga */}
            <rect x={-16} y={G - 62} width={w + 32} height={14} rx={5} fill={h.s} />{times(4, (k) => <rect key={k} x={f1(w * 0.36 - k * 8)} y={G - 48 + k * 15} width={f1(w * 0.28 + k * 16)} height={15} rx={4} fill={lit(h.s, -0.05 * k - 0.04)} />)}
          </g>);
      })}
      {/* hujan panas */}
      {times(120, (i) => { const x = r() * 2050, k = 3 + (i % 3), y = mod(r() + t * k) * 1240 - 80, l = 26 + r() * 26; return <path key={i} d={`M${f1(x - y * 0.12)} ${f1(y)}l${f1(-l * 0.12)} ${f1(l)}`} stroke="#ffffff" strokeWidth={4} strokeOpacity={f1((0.12 + 0.62 * rn) * 100) / 100} strokeLinecap="round" />; })}
      {times(26, (i) => { const x = r() * W, u = mod(r() + t * 3), y = 900 + r() * 160; return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={f1(4 + u * 26)} ry={f1(1.5 + u * 8)} fill="none" stroke="#ffffff" strokeWidth={3} strokeOpacity={f1((1 - u) * (0.1 + 0.7 * rn) * 100) / 100} />; })}
      <path d={times(15, (i) => `M${i * 134 + 20} 1056v-44l10 -16l10 16v44z`).join('')} fill="#ffffff" /><path d={`M0 1028H${W}`} stroke="#ffffff" strokeWidth={11} /><path d={times(60, (i) => `M${i * 33 + 8} 1056v-34l7 -12l7 12v34z`).join('')} fill="#ffffff" opacity={0.92} />
      <Vig c="#2f6a7a" o={0.22} />
    </Svg>
  );
};
