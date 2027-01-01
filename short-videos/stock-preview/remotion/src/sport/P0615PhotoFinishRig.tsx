import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {ease, fr, hold, pl, seq, Sv} from './P0601StartCorral';

/** Pelan teknikal kamera foto penamat dengan garis laser mengimbas lorong. */
export const P0615PhotoFinishRig: React.FC = () => {
  const t = fr(useT() + 0.5), d = ease(hold(t, 0, 0.22, 0.86, 0.99)), L = (len: number, k = 0) => ({strokeDasharray: len, strokeDashoffset: len * (1 - Math.min(1, Math.max(0, d * 1.5 - k)))}), sc = 0.5 + 0.5 * wave(t, 2);
  const lens = [[0, 74], [28, 74], [34, 66], [96, 66], [104, 80], [150, 80]];
  return (
    <Sv bg="#0e3f86">
      {seq(49, (i) => <path key={i} d={`M${i * 40} 0V${H}`} stroke="#fff" strokeWidth={i % 5 ? 1 : 2} opacity={i % 5 ? 0.07 : 0.15} />)}{seq(28, (i) => <path key={i} d={`M0 ${i * 40}H${W}`} stroke="#fff" strokeWidth={i % 5 ? 1 : 2} opacity={i % 5 ? 0.07 : 0.15} />)}
      <rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke="#dcebff" strokeWidth={3} /><rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke="#dcebff" strokeWidth={1.2} />
      <g fill="none" stroke="#eef6ff" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
        {/* badan kamera */}
        <g transform="rotate(14 560 380)">
          <rect x={330} y={290} width={300} height={170} rx={14} fill="#1f58a8" fillOpacity={0.6} {...L(940)} /><rect x={352} y={312} width={120} height={126} rx={8} strokeWidth={2.5} {...L(500, 0.15)} />
          {seq(7, (i) => <path key={i} d={`M492 ${322 + i * 18}h112`} strokeWidth={2.5} {...L(112, 0.2 + i * 0.03)} />)}
          <path d={pl([...lens.map(([x, r]) => [630 + x, 375 - r]), ...lens.slice().reverse().map(([x, r]) => [630 + x, 375 + r])])} fill="#2b68bb" fillOpacity={0.6} {...L(900, 0.1)} />
          {seq(12, (i) => <path key={i} d={`M${670 + (i % 6) * 10} 309v132`} strokeWidth={1.6} opacity={i < 6 ? 0.8 : 0} />)}
          <ellipse cx={780} cy={375} rx={20} ry={80} {...L(360, 0.3)} /><ellipse cx={782} cy={375} rx={12} ry={56} strokeWidth={2.5} {...L(260, 0.35)} />
          <g transform="translate(412 375)"><circle r={42} strokeWidth={3} /><g transform={`rotate(${t * 360 * 2})`}>{seq(6, (i) => <path key={i} d="M42 0L8 20" strokeWidth={2.5} transform={`rotate(${i * 60})`} />)}</g></g>
          <path d="M392 290v-34h120v34" {...L(190, 0.3)} /><circle cx={600} cy={310} r={7} fill="#ff8f6b" stroke="none" opacity={fr(t * 6) < 0.5 ? 1 : 0.2} />
        </g>
        {/* tripod */}
        <path d="M512 478h60l-8 44h-44Z" fill="#1f58a8" fillOpacity={0.7} {...L(200, 0.3)} /><path d="M520 522L330 930M530 522L352 930M542 522V930M554 522L740 930M566 522L762 930" {...L(470, 0.35)} /><path d="M418 742L542 700L662 742" strokeWidth={2.5} {...L(270, 0.5)} />
        <path d="M322 930h40M526 930h32M732 930h40" strokeWidth={8} />
        <path d="M100 938H1820" strokeWidth={5} />{seq(58, (i) => <path key={i} d={`M${108 + i * 30} 938l-16 20`} strokeWidth={1.6} opacity={0.6} />)}
        {/* lorong: pandangan rentas */}
        {seq(9, (i) => <g key={i}><path d={`M${960 + i * 100} 938v-26`} strokeWidth={4} />{i < 8 && <rect x={966 + i * 100} y={922} width={88} height={16} fill="#eef6ff" fillOpacity={0.16 + 0.6 * Math.exp(-(((sc * 8 - i - 0.5) / 0.7) ** 2))} strokeWidth={1.5} />}</g>)}
        <path d="M960 986V1010M1760 986V1010M960 998H1760" strokeWidth={2.5} {...L(860, 0.4)} /><path d="M976 990l-16 8l16 8M1744 990l16 8l-16 8" strokeWidth={2.5} />
        {/* dimensi tinggi */}
        <path d="M170 360V938M150 360h40M150 938h40" strokeWidth={2.5} {...L(600, 0.4)} /><path d="M162 378l8 -18l8 18M162 920l8 18l8 -18" strokeWidth={2.5} />
      </g>
      {/* laser */}
      {(() => { const ox = 782, oy = 436, tx = 960 + 800 * sc; return <g><path d={pl([[ox, oy], [960, 920], [1760, 920]])} fill="#8fd0ff" opacity={0.1 * d} /><path d={`M${ox} ${oy}L960 920M${ox} ${oy}L1760 920`} stroke="#8fd0ff" strokeWidth={2} strokeDasharray="12 10" strokeDashoffset={-88 * t} opacity={0.7 * d} /><path d={`M${ox} ${oy}L${tx} 920`} stroke="#ffb08a" strokeWidth={5} opacity={d} /><circle cx={tx} cy={920} r={11} fill="#ffe0cf" opacity={d} /><path d={`M${ox + 120} ${oy + 327 * 0.42}A180 180 0 0 0 ${ox + 176} ${oy + 86}`} stroke="#eef6ff" strokeWidth={2.5} fill="none" /></g>; })()}
      {/* pandangan butir lensa */}
      <g transform="translate(1180 640)" stroke="#eef6ff" fill="none"><circle r={120} strokeWidth={4} /><circle r={96} strokeWidth={2} strokeDasharray="10 8" strokeDashoffset={-36 * t} /><circle r={62} strokeWidth={3} /><circle r={26 + 12 * wave(t, 2, 0.1)} strokeWidth={3} fill="#8fd0ff" fillOpacity={0.35} /><path d="M-150 0H150M0 -150V150" strokeWidth={1.6} strokeDasharray="26 6 6 6" />{seq(12, (i) => <circle key={i} cx={Math.cos((i / 12) * TAU) * 108} cy={Math.sin((i / 12) * TAU) * 108} r={5} strokeWidth={2} />)}</g>
      <path d="M800 420Q960 430 1076 590" stroke="#eef6ff" strokeWidth={2} strokeDasharray="8 8" fill="none" />
    </Sv>
  );
};
