import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Beg beli-belah plastisin mengembung penuh, kemudian kempis dan terkulai lesu, tisu berdesir; kemudian mengembung semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
export const W330DeflatedBag: React.FC = () => {
  const t = useT(), d = ss((t - 0.12) / 0.34) * (1 - ss((t - 0.68) / 0.24)), w = wave(t, 2), full = 1 - d, br = full * 0.012 * wave(t, 3);
  const top = -560 + d * 330, bw = 250 + full * 10, tw = 238 - d * 20, bul = full * 52 - d * 6, ln = d * 70, cr = d;
  const body = `M${-bw} 0C${-bw - bul} -170 ${-tw - bul - d * 90} ${top * 0.6} ${-tw + ln} ${top}C${-tw * 0.4 + ln} ${top + d * 46} ${tw * 0.4 + ln} ${top - d * 20} ${tw + ln} ${top + d * 34}C${tw + bul + d * 110} ${top * 0.6} ${bw + bul} -170 ${bw} 0C${bw * 0.6} ${22} ${-bw * 0.6} ${22} ${-bw} 0Z`;
  const hnd = (dx: number, c: string, k: number) => <path d={`M${-104 + ln + dx} ${top + 40 + d * 20}C${-120 + ln + dx - d * 90} ${top - 150 + d * 190} ${120 + ln + dx + d * 110} ${top - 150 + d * 210} ${104 + ln + dx} ${top + 40 + d * 24}`} fill="none" stroke={c} strokeWidth={k} strokeLinecap="round" />;
  return (
    <AbsoluteFill style={{background: '#ffcdb5'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b330" cx=".64" cy=".4" r=".85"><stop offset="0" stopColor="#fff0e3" /><stop offset=".5" stopColor="#ffd3bd" /><stop offset="1" stopColor="#f3a48c" /></radialGradient><radialGradient id="c330" cx=".34" cy=".26" r=".95"><stop offset="0" stopColor="#ff9d8c" /><stop offset=".45" stopColor="#f0604f" /><stop offset="1" stopColor="#a52f35" /></radialGradient><radialGradient id="s330"><stop offset="0" stopColor="#a8483c" stopOpacity=".6" /><stop offset="1" stopColor="#a8483c" stopOpacity="0" /></radialGradient><linearGradient id="t330" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#f6cdb8" /></linearGradient><radialGradient id="k330" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff6dc" /><stop offset=".5" stopColor="#ffd166" /><stop offset="1" stopColor="#d18f22" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b330)" /><path d="M0 820C500 780 1400 780 1920 820V1080H0Z" fill="#ffc3a8" opacity={0.65} />
      {/* podium */}
      <ellipse cx={1270} cy={962} rx={540} ry={86} fill="url(#s330)" /><path d="M850 880V930C850 990 1690 990 1690 930V880Z" fill="#f2a78e" /><ellipse cx={1270} cy={880} rx={420} ry={62} fill="#ffe3d3" /><ellipse cx={1270} cy={876} rx={404} ry={54} fill="#fff0e6" />
      <ellipse cx={1280 + ln * 0.5} cy={884} rx={330 + d * 60} ry={36} fill="url(#s330)" />
      <g transform={`translate(1270 880) scale(${1 + br} ${1 - br})`}>
        {hnd(24, '#b8862f', 17)}
        {/* tisu */}
        {[-150, -80, -10, 60, 130].map((x, i) => <path key={x} d={`M${x - 60 + ln} ${top + 60}C${x - 50 + ln + w * 6} ${top - 40 * full - 10} ${x - 20 + ln} ${top - (90 + (i % 2) * 40) * full - 14 + 8 * wave(t, 3, i * 0.2)} ${x + 10 + ln + w * 8} ${top - (120 + (i % 3) * 26) * full - 12}C${x + 30 + ln} ${top - 40 * full} ${x + 50 + ln} ${top - 10} ${x + 66 + ln} ${top + 70}Z`} fill="url(#t330)" stroke="#f1bfa8" strokeWidth={3} />)}
        <path d={body} fill="url(#c330)" /><path d={`M${-bw + 40} -60C${-bw + 10 - bul} -190 ${-tw + 24 - bul - d * 60} ${top * 0.62} ${-tw + 50 + ln} ${top + 80}`} stroke="#ffd0c4" strokeWidth={18 - d * 6} strokeLinecap="round" fill="none" opacity={0.75} />
        <path d={`M${tw * 0.62 + ln * 0.8} ${top + 30 + d * 30}C${tw * 0.72 + bul * 0.4 + d * 70} ${top * 0.55} ${bw * 0.72} -160 ${bw * 0.66} 10`} stroke="#8d2630" strokeWidth={8} fill="none" opacity={0.4} />
        {/* kedutan ketika kempis */}
        <g stroke="#8d2630" strokeWidth={9} strokeLinecap="round" fill="none" opacity={cr * 0.75}><path d={`M-210 ${top * 0.55}C-120 ${top * 0.4} -40 ${top * 0.66} 40 ${top * 0.5}`} /><path d={`M250 ${top * 0.6}C180 ${top * 0.44} 110 ${top * 0.7} 60 ${top * 0.62}`} /><path d={`M-170 ${top * 0.25}C-80 ${top * 0.36} 0 ${top * 0.16} 90 ${top * 0.28}`} /></g>
        {/* lambang kosong: bulatan dengan garis merosot */}
        <g transform={`translate(${-6 + ln * 0.4} ${top * 0.46}) scale(1 ${1 - d * 0.42}) skewX(${-d * 12})`}><circle r={92} fill="#fff0e6" /><path d={`M-50 ${-24 + d * 4}L-18 ${-4 - full * 18}L10 ${10 - full * 30}L50 ${34 - full * 74}`} stroke="#f0604f" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        {hnd(-8, '#f2c063', 19)}{[-112, 96].map((x) => <circle key={x} cx={x + ln} cy={top + 46 + d * 22} r={13} fill="url(#k330)" />)}
      </g>
      {/* syiling polos terakhir berguling keluar ketika kempis */}
      {[0, 1, 2].map((i) => { const q = Math.min(1, Math.max(0, (t - 0.2 - i * 0.08) / 0.2)), b = 1 - ss((t - 0.8) / 0.1); return q > 0 && b > 0 ? <g key={i} transform={`translate(${1040 - q * (150 + i * 120)} ${900 + i * 22 - Math.abs(Math.sin(q * Math.PI * 2)) * 90 * (1 - q)}) rotate(${-q * 420}) scale(${b * Math.min(1, q * 6)})`}><circle r={38} fill="url(#k330)" /><circle r={25} fill="none" stroke="#c98a20" strokeWidth={5} /></g> : null; })}
      {/* hembusan udara */}
      {[0, 1, 2, 3].map((i) => { const q = ((t - 0.16) / 0.3 + i * 0.0) - i * 0.18; return q > 0 && q < 1 ? <path key={i} d={`M${1520 + q * 190} ${620 - i * 56}q34 -26 68 0t68 0`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI) * 0.85} /> : null; })}<g opacity={0}>{TAU}</g>
    </svg></AbsoluteFill>
  );
};
