import React, {useMemo} from 'react';
import {f1, H, Lg, mulberry32, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Cetak skrin dari atas: squeegee naik turun; bahagian di atasnya teal, di bawahnya oren — sentiasa bersambung. */
const X0 = 170, Y0 = 90, PW = 1010, PH = 900;
export const K419ScreenprintSqueegee: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(6.28318 * t), sy = Y0 + 40 + u * (PH - 80), dir = Math.sin(6.28318 * t);
  const art = useMemo(() => {
    let d = '', v = '';
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
      const x = X0 + 70 + i * 176 + (j % 2 ? 88 : 0), y = Y0 + 80 + j * 160; if (x > X0 + PW - 50) continue;
      if ((i + j) % 2) { d += times(3, (k) => `M${x - 30 + k * 30} ${y - 34 + (k % 2) * 14}c22 8 24 52 0 66c-24 -14 -22 -58 0 -66z`).join(''); v += `M${x - 30} ${y - 34}q30 -40 30 -14M${x} ${y - 20}v-34M${x + 30} ${y - 34}q-30 -40 -30 -14`; }
      else { for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.42, L = 66 - Math.abs(k - 3) * 5, c = Math.cos(a), s = Math.sin(a); d += `M${f1(x)} ${y + 34}Q${f1(x + c * L * 0.5 - s * 11)} ${f1(y + 34 + s * L * 0.5 + c * 11)} ${f1(x + c * L)} ${f1(y + 34 + s * L)}Q${f1(x + c * L * 0.5 + s * 11)} ${f1(y + 34 + s * L * 0.5 - c * 11)} ${f1(x)} ${y + 34}z`; } v += `M${x} ${y + 34}v22`; }
      d += `M${x + 88} ${y - 8}l9 9l-9 9l-9 -9z`;
    }
    return {d, v};
  }, []);
  const r = mulberry32(7);
  const Print: React.FC<{c: string; b: string}> = ({c, b}) => <g><rect x={X0} y={Y0} width={PW} height={PH} fill={b} /><path d={art.v} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={art.d} fill={c} /></g>;
  return (
    <Svg bg="#cdbfa8">
      <defs>
        <Lg id="tb" x2={1} s={[[0, '#d9ccb6'], [1, '#b7a78d']]} /><Lg id="wd" x2={1} y2={0} s={[[0, '#c99a62'], [0.5, '#e2b981'], [1, '#a87a45']]} /><Lg id="wh" s={[[0, '#e2b981'], [0.5, '#c08f56'], [1, '#8f6434']]} />
        <pattern id="ms" width={6} height={6} patternUnits="userSpaceOnUse"><path d="M0 .7H6M.7 0V6" stroke="#fffdf4" strokeOpacity={0.24} /></pattern>
        <clipPath id="up"><rect x={X0} y={Y0} width={PW} height={f1(sy - Y0)} /></clipPath><clipPath id="dn"><rect x={X0} y={f1(sy)} width={PW} height={f1(Y0 + PH - sy)} /></clipPath>
        <Lg id="bl" s={[[0, '#2b2b30'], [0.5, '#4b4b52'], [1, '#1b1b1f']]} />
      </defs>
      <rect width={W} height={H} fill="url(#tb)" />
      <path d={times(26, () => { const y = r() * H; return `M0 ${f1(y)}Q960 ${f1(y + r() * 30 - 15)} ${W} ${f1(y + r() * 20)}`; }).join('')} stroke="#8f7a58" strokeOpacity={0.16} strokeWidth={3} fill="none" />
      <rect x={X0 - 44} y={Y0 - 40} width={PW + 130} height={PH + 110} rx={8} fill="#4a371f" opacity={0.28} />
      <g clipPath="url(#up)"><Print c="#0f6f73" b="#f8efdc" /></g><g clipPath="url(#dn)"><Print c="#e9682f" b="#f8efdc" /></g>
      <rect x={X0} y={Y0} width={PW} height={PH} fill="url(#ms)" />
      {/* takungan dakwat di hadapan bilah */}
      <path d={`M${X0 + 40} ${f1(sy)}` + times(24, (i) => { const x = X0 + 40 + (i + 1) * 38.7; return `Q${f1(x - 19)} ${f1(sy + 30 + 12 * wave(t, 2, i * 0.27) * 1)} ${f1(x)} ${f1(sy + 22 + 8 * wave(t, 1, i * 0.31))}`; }).join('') + `L${X0 + 970} ${f1(sy)}Z`} fill="#e9682f" />
      <path d={`M${X0 + 40} ${f1(sy)}` + times(24, (i) => { const x = X0 + 40 + (i + 1) * 38.7; return `Q${f1(x - 19)} ${f1(sy - 28 - 12 * wave(t, 2, i * 0.23))} ${f1(x)} ${f1(sy - 20 - 8 * wave(t, 1, i * 0.37))}`; }).join('') + `L${X0 + 970} ${f1(sy)}Z`} fill="#0f6f73" />
      {/* bingkai */}
      {[[X0 - 56, Y0 - 56, PW + 112, 56, 'wh'], [X0 - 56, Y0 + PH, PW + 112, 56, 'wh'], [X0 - 56, Y0 - 56, 56, PH + 112, 'wd'], [X0 + PW, Y0 - 56, 56, PH + 112, 'wd']].map(([x, y, w, h, f], i) => <rect key={i} x={x as number} y={y as number} width={w as number} height={h as number} fill={`url(#${f})`} stroke="#7d5529" strokeWidth={2} />)}
      {[[X0 - 28, Y0 - 28], [X0 + PW + 28, Y0 - 28], [X0 - 28, Y0 + PH + 28], [X0 + PW + 28, Y0 + PH + 28]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={9} fill="#8d8f94" /><path d="M-5 0H5M0 -5V5" stroke="#4d4f55" strokeWidth={2.6} /></g>)}
      {/* squeegee */}
      <g transform={`translate(0 ${f1(sy)}) skewX(${f1(-dir * 0)})`}><rect x={X0 + 34} y={-6 + 14 * dir} width={960} height={48} rx={8} fill="#2a1c0c" opacity={0.32} /><rect x={X0 + 28} y={-10} width={954} height={20} rx={4} fill="url(#bl)" /><rect x={X0 + 18} y={-34 - 8 * dir} width={974} height={44} rx={12} fill="url(#wh)" stroke="#7d5529" strokeWidth={2} /><path d={`M${X0 + 40} ${f1(-24 - 8 * dir)}H${X0 + 970}`} stroke="#fff0d0" strokeOpacity={0.6} strokeWidth={4} strokeLinecap="round" /></g>
      {/* balang dakwat di kanan bawah */}
      {[[1420, 900, '#0f6f73'], [1580, 940, '#e9682f'], [1736, 884, '#f2c14e']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={10} cy={14} rx={74} ry={72} fill="#4a371f" opacity={0.25} /><circle r={66} fill="#f4f1ea" /><circle r={56} fill={c as string} /><path d={`M-34 ${f1(-10 + 4 * wave(t, 1, i * 0.3))}C-20 -40 30 -36 34 -6`} stroke="#fff" strokeOpacity={0.5} strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
      <Vig c="#33240f" o={0.32} />
    </Svg>
  );
};
