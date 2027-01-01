import React from 'react';
import {H, useT, W} from '../lib';
import {clamp, ease, fr, lerp, seq, Sv} from './P0601StartCorral';

const C = ['#1f4fa3', '#f2b61c', '#d8352a', '#14161c'], LH = 176, Y0 = 100;
/** Estafet grafik Bauhaus: empat baton meluncur dan bertukar lorong demi lorong. */
export const P0664BatonRelayLanes: React.FC = () => {
  const t = useT(), BL = 300, LEG = 4;
  const gx = (i: number) => 420 + i * 380;
  return (
    <Sv bg="#f1e6d0">
      <circle cx={300} cy={980} r={210} fill="#e2d3b4" /><path d="M1920 0V84H1780Z" fill="#d8352a" />
      {seq(LEG, (l) => { const y = Y0 + l * LH; return (
        <g key={l}>
          <rect x={0} y={y} width={W} height={LH - 22} fill={l % 2 ? '#e7d8ba' : '#eadfc6'} /><path d={`M0 ${y + LH - 11}H${W}`} stroke="#14161c" strokeWidth={6} />
          {seq(24, (i) => <circle key={i} cx={fr((i + t * 2 * (l + 1)) / 24) * 1920} cy={y + (LH - 22) / 2} r={6} fill="#c9b68e" />)}
          {/* zon pertukaran */}
          {l < 3 && <g><path d={`M${gx(l) + 150} ${y}h190v${LH - 22}h-190Z`} fill={C[l + 1]} opacity={0.16} />{seq(4, (k) => <path key={k} d={`M${gx(l) + 168 + k * 42} ${y + 22}l30 ${(LH - 22) / 2 - 22}l-30 ${(LH - 22) / 2 - 22}`} stroke={C[l + 1]} strokeWidth={9} fill="none" opacity={fr(t * 4 - k / 4) < 0.5 ? 0.8 : 0.25} />)}</g>}
        </g>); })}
      {/* dua pusingan baton bergerak: setiap baton turun lorong di zon */}
      {seq(4, (b) => { const u = fr(t + b / 4) * (LEG + 0.9) - 0.45, l = clamp(Math.floor(u), 0, 3), f = clamp(u - l), s = ease(clamp((f - 0.72) / 0.28)), st = l === 0 ? -360 : gx(l - 1) + 150, en = l === 3 ? 2200 : gx(l) + 150, x = lerp(st, en, u < 0 ? 0 : f), y = Y0 + l * LH + (LH - 22) / 2 + (l < 3 ? s * LH : 0), rot = l < 3 ? s * 180 : 0; return (
        <g key={b}>
          {seq(5, (k) => <rect key={k} x={x - 60 - k * 46} y={y - 7 + (k - 2) * 20 * (1 - s)} width={-0 + 40} height={9} fill={C[b]} opacity={0.5 - k * 0.09} />)}
          <g transform={`translate(${x + BL / 2} ${y}) rotate(${rot})`}><rect x={-BL / 2} y={-31} width={BL} height={62} rx={31} fill={C[b]} /><rect x={-BL / 2 + 56} y={-31} width={30} height={62} fill="#f1e6d0" /><rect x={BL / 2 - 86} y={-31} width={30} height={62} fill="#f1e6d0" /><circle cx={0} cy={0} r={16} fill="#f1e6d0" /></g>
          {s > 0.02 && s < 0.98 && <circle cx={x + BL / 2} cy={y} r={190 * s} fill="none" stroke={C[b]} strokeWidth={9 * (1 - s)} />}
        </g>); })}
      {/* kaki poster */}
      <path d={`M0 ${Y0 + 4 * LH - 8}H${W}V${H}H0Z`} fill="#f1e6d0" /><path d={`M0 ${Y0 + 4 * LH - 11}H${W}`} stroke="#14161c" strokeWidth={6} />
      <g transform="translate(1700 950)"><circle r={86} fill="#1f4fa3" /><g transform={`rotate(${t * 360})`}><path d="M0 0L0 -86A86 86 0 0 1 74 43Z" fill="#f2b61c" /></g><circle r={22} fill="#f1e6d0" /></g>
      <rect x={1440} y={864} width={86} height={172} fill="#d8352a" /><path d="M1338 1036L1424 864V1036Z" fill="#14161c" /><path d={`M0 ${Y0 - 14}H${W}`} stroke="#14161c" strokeWidth={6} />
      {seq(3, (i) => <rect key={i} x={80 + i * 64} y={34} width={40} height={30} fill={C[i]} />)}
    </Sv>
  );
};
