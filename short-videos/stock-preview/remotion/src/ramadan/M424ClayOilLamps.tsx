import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cukilan lino: tiga pelita minyak tanah liat dalam ceruk batu, garis cahaya terukir bergetar ikut api. */
const K = '#17120f', OC = '#d9912f', CR = '#f6e7c8', RD = '#b4452a';
const R = mulberry32(700);
const FL = [{x: 640, y: 690, s: 0.86}, {x: 1010, y: 650, s: 1.14}, {x: 1420, y: 700, s: 0.9}];
const near = (x: number, y: number) => Math.min(...FL.map((f) => Math.hypot(x - f.x, y - f.y)));
/** torehan pahat: tirus, keluar dari api terdekat */
const CUT = Array.from({length: 1300}, () => { const x = R() * W, y = R() * 900, f = FL.reduce((a, b) => (Math.hypot(x - a.x, y - a.y) < Math.hypot(x - b.x, y - b.y) ? a : b)), d = Math.hypot(x - f.x, y - f.y); return {x, y, d, i: FL.indexOf(f), a: Math.atan2(y - f.y, x - f.x) + (R() - 0.5) * 0.16, l: 16 + R() * 40, w: 3 + R() * 6, p: R()}; }).filter((c) => c.d > 120 && c.d < 640 && R() > (c.d - 120) / 620 && c.y < 860);
const STONE = Array.from({length: 150}, () => ({x: R() * W, y: 930 + R() * 150, l: 40 + R() * 140, w: 2 + R() * 6}));
const Lamp: React.FC<{k: number}> = ({k}) => (
  <g>
    <path d="M-250 62C-240 40 200 44 260 66C200 92 -210 92 -250 62Z" fill={K} />
    <path d="M-186 -6C-196 34 -120 66 0 66C110 66 166 34 184 -14C210 -30 238 -44 262 -46C270 -54 262 -68 246 -66C210 -66 176 -58 140 -46C60 -62 -70 -60 -140 -40C-166 -32 -182 -22 -186 -6Z" fill={k === 1 ? OC : RD} stroke={K} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-184 -22C-254 -62 -270 10 -196 22" fill="none" stroke={K} strokeWidth={30} strokeLinecap="round" /><path d="M-184 -22C-254 -62 -270 10 -196 22" fill="none" stroke={k === 1 ? OC : RD} strokeWidth={15} strokeLinecap="round" />
    <ellipse cx={-20} cy={-44} rx={62} ry={13} fill={K} /><ellipse cx={-20} cy={-47} rx={44} ry={7} fill={OC} />
    <path d={Array.from({length: 13}, (_, i) => `M${-150 + i * 24} ${-6 + 4 * Math.sin(i)}l10 -13l10 13l-10 13Z`).join('')} fill={CR} /><path d="M-160 24C-90 50 90 48 158 14" stroke={CR} strokeWidth={6} fill="none" strokeDasharray="22 11" strokeLinecap="round" />
    <path d={Array.from({length: 22}, (_, i) => `M${-120 + i * 12} ${56 - Math.abs(i - 10) * 1.6}l-9 -15`).join('')} stroke={K} strokeWidth={4} /><path d="M176 -36C200 -48 226 -56 250 -56" stroke={CR} strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M236 -58L252 -76" stroke={K} strokeWidth={13} strokeLinecap="round" />
  </g>
);
export const M424ClayOilLamps: React.FC = () => {
  const t = useT();
  const fk = (i: number) => 1 + 0.1 * wave(t, 5, i * 0.31) + 0.07 * wave(t, 8, i * 0.17);
  const flame = (i: number, s: number, h: number) => { const b = 26 * wave(t, 3, i * 0.27) + 11 * wave(t, 7, i * 0.4), k = h * fk(i); return `M0 0C${-46 * s} ${-14 * s} ${-44 * s} ${-k * 0.42} ${-14 * s + b * 0.4} ${-k * 0.66}C${-2 * s + b * 0.7} ${-k * 0.82} ${b} ${-k * 0.9} ${b * 1.2} ${-k}C${b + 14 * s} ${-k * 0.78} ${40 * s + b * 0.3} ${-k * 0.56} ${38 * s} ${-k * 0.3}C${36 * s} ${-12 * s} ${20 * s} 0 0 0Z`; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={K} />
        {/* lingkaran cahaya terukir */}
        {CUT.map((c, i) => { const g = fk(c.i), e = 1 - (c.d - 120) / 560, l = c.l * (0.72 + 0.5 * (g - 0.8) + 0.24 * wave(t, 2, c.d / 260 - c.p * 0.1)), ca = Math.cos(c.a), sa = Math.sin(c.a), w = c.w * (0.4 + e * 0.8) * 0.5; return <path key={i} d={`M${(c.x - ca * l).toFixed(1)} ${(c.y - sa * l).toFixed(1)}L${(c.x - sa * w).toFixed(1)} ${(c.y + ca * w).toFixed(1)}L${(c.x + ca * l * 0.6).toFixed(1)} ${(c.y + sa * l * 0.6).toFixed(1)}L${(c.x + sa * w).toFixed(1)} ${(c.y - ca * w).toFixed(1)}Z`} fill={c.d < 230 ? CR : c.d < 430 ? OC : RD} />; })}
        {/* rangka ceruk */}
        <path d={`M0 0H${W}V${H}H0ZM150 930V560C150 300 330 210 620 150C760 118 880 80 960 26C1040 80 1160 118 1300 150C1590 210 1770 300 1770 560V930Z`} fillRule="evenodd" fill={K} />
        <path d="M150 930V560C150 300 330 210 620 150C760 118 880 80 960 26C1040 80 1160 118 1300 150C1590 210 1770 300 1770 560V930" fill="none" stroke={CR} strokeWidth={12} /><path d="M112 930V552C112 270 310 180 606 120C740 92 870 50 960 -14C1050 50 1180 92 1314 120C1610 180 1808 270 1808 552V930" fill="none" stroke={OC} strokeWidth={9} strokeDasharray="38 14" />
        {[0, 1].map((s) => Array.from({length: 7}, (_, i) => <g key={`${s}${i}`} transform={`translate(${s ? 1866 : 54} ${150 + i * 124})`}><path d={Array.from({length: 16}, (_, k) => { const a = (k * TAU) / 16, q = k % 2 ? 22 : 36; return `${k ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} fill={i % 2 ? RD : OC} /><circle r={9} fill={K} /></g>))}
        {/* pelantar batu */}
        <path d={`M0 890C500 872 1300 896 ${W} 880V${H}H0Z`} fill={CR} /><path d={`M0 906C500 888 1300 912 ${W} 896V${H}H0Z`} fill={K} />
        {STONE.map((s, i) => <path key={i} d={`M${s.x} ${s.y}l${s.l * 0.5} ${-s.w}l${s.l * 0.5} ${s.w}l${-s.l * 0.5} ${s.w * 0.6}Z`} fill={s.y < 990 ? OC : RD} opacity={near(s.x, 700) < 420 ? 1 : 0.7} />)}
        {FL.map((f, i) => { const nx = f.x - 250 * f.s, y = 826 + (i === 1 ? 24 : 0); return (
          <g key={i}>
            <path d={`M${nx - 220 * f.s} ${y + 62 * f.s}C${nx - 100} ${y + 40 * f.s} ${nx + 100} ${y + 40 * f.s} ${nx + 250 * f.s} ${y + 62 * f.s}C${nx + 120} ${y + 90 * f.s} ${nx - 120} ${y + 90 * f.s} ${nx - 220 * f.s} ${y + 62 * f.s}Z`} fill={K} />
            <g transform={`translate(${nx} ${y}) scale(${f.s})`}><Lamp k={i} /></g>
            <g transform={`translate(${f.x} ${y - 72 * f.s})`}><path d={flame(i, f.s * 1.35, 212 * f.s)} fill={K} transform="translate(0 6)" stroke={K} strokeWidth={14} /><path d={flame(i, f.s * 1.25, 200 * f.s)} fill={RD} /><path d={flame(i, f.s * 0.92, 158 * f.s)} fill={OC} /><path d={flame(i, f.s * 0.52, 96 * f.s)} fill={CR} /></g>
          </g>
        ); })}
      </svg>
    </AbsoluteFill>
  );
};
