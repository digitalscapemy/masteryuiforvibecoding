import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Risograph: kapal terbang mendarat lembut atas landasan yang meluncur, kemudian naik semula. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const PK = '#f2577a', BL = '#25468f', CR = '#fbf1de', LB = '#7fb3d9';
const GR = (() => { const r = mulberry32(77); return Array.from({length: 700}, () => [r() * W, r() * H, 1 + r() * 2.4, r()]); })();
const VX = 1080, VY = 640;
export const W412SoftLanding: React.FC = () => {
  const t = useT(), dn = S((t - 0.35) * 25) * (1 - S((t - 0.82) * 44)), y = 390 + 388 * dn + wave(t, 2) * 9 * (1 - dn), pitch = -7 * Math.exp(-(((t - 0.44) / 0.13) ** 2)) - 9 * Math.exp(-(((t - 0.84) / 0.06) ** 2)) + wave(t, 1) * 1.5 * (1 - dn);
  const smoke = Math.max(0, Math.min(1, (t - 0.5) / 0.3)), touch = t > 0.5 && t < 0.8;
  const row = (k: number) => VY + 14 + 460 * k ** 2.2;
  const px = 960, sp = (dn - 0.0) * 0;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <pattern id="d1" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={8} cy={8} r={5} fill={PK} /></pattern><pattern id="d2" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx={7} cy={7} r={3} fill={PK} /></pattern><pattern id="d3" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx={6} cy={6} r={3.6} fill={BL} /></pattern><pattern id="d4" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={6} cy={6} r={2.4} fill={BL} /></pattern>
      </defs>
      <rect width={W} height={H} fill={CR} /><rect y={330} width={W} height={170} fill="url(#d2)" opacity={0.75} /><rect y={500} width={W} height={150} fill="url(#d1)" opacity={0.85} />
      <circle cx={VX} cy={560} r={210} fill={PK} /><circle cx={VX + 7} cy={553} r={210} fill="none" stroke={BL} strokeWidth={3} opacity={0.4} />
      {[[-300, 200, 1.2, 0], [420, 130, 0.9, 0.4], [1240, 220, 1.35, 0.7]].map(([x, yy, s, p], i) => <g key={i} transform={`translate(${x + 340 + wave(t, 1, p) * 40} ${yy}) scale(${s})`}><path d="M-190 40C-230 36 -220 -18 -176 -14C-166 -70 -84 -84 -60 -36C-26 -78 62 -60 66 -10C116 -34 172 -4 158 40Z" fill={LB} transform="translate(9 8)" /><path d="M-190 40C-230 36 -220 -18 -176 -14C-166 -70 -84 -84 -60 -36C-26 -78 62 -60 66 -10C116 -34 172 -4 158 40Z" fill="#fff" /><path d="M-190 40C-150 0 -60 24 0 14C60 4 110 24 158 40Z" fill="url(#d4)" /></g>)}
      <path d="M0 640L180 560L330 610L520 520L700 640ZM1300 640L1480 540L1620 600L1790 530L1920 590V640Z" fill={BL} opacity={0.88} /><path d="M520 520L590 566L540 580L500 640H440ZM1480 540L1540 566L1490 590L1470 640H1400Z" fill={LB} />
      <rect y={636} width={W} height={450} fill={LB} /><rect y={636} width={W} height={450} fill="url(#d4)" opacity={0.8} />
      {/* landasan */}
      <path d={`M${VX - 26} ${VY}H${VX + 26}L1700 ${H}H60Z`} fill={BL} /><path d={`M${VX - 26} ${VY}L60 ${H}H110L${VX - 23} ${VY}ZM${VX + 26} ${VY}L1700 ${H}H1650L${VX + 23} ${VY}Z`} fill={CR} />
      {Array.from({length: 11}, (_, i) => { const k0 = (i + (t * 12) % 1) / 11, k1 = k0 + 0.042, a = row(k0), b = row(k1), w = (yy: number) => 1 + (yy - VY) * 0.045, cx = (yy: number) => VX - ((yy - VY) / 440) * 200; return a < H ? <g key={i}><path d={`M${cx(a) - w(a)} ${a}H${cx(a) + w(a)}L${cx(b) + w(b)} ${b}H${cx(b) - w(b)}Z`} fill={CR} /></g> : null; })}
      {Array.from({length: 12}, (_, i) => { const k = (i + (t * 12) % 1) / 12, a = row(k), q = (a - VY) / 440, s = 0.1 + q * 1.3; return a < H + 40 ? <g key={i}>{[-1, 1].map((d) => <g key={d} transform={`translate(${VX - 200 * q + d * (40 + q * 900)} ${a}) scale(${s})`}><rect x={-6} y={-24} width={12} height={26} fill={BL} /><circle cy={-30} r={17} fill="#ffd9a8" /><circle cy={-30} r={11} fill={PK} /></g>)}</g> : null; })}
      {/* bayang */}
      <g transform={`translate(${px + (1 - dn) * 60} 926) scale(${0.62 + 0.4 * dn} ${0.62 + 0.4 * dn})`} opacity={0.35 + 0.4 * dn}><path d="M-560 6C-300 -16 300 -16 560 6C300 34 -300 34 -560 6Z" fill="#101f4a" /></g>
      {/* kapal terbang dari belakang-depan */}
      <g transform={`translate(${px} ${y}) rotate(${wave(t, 1, 0.1) * 2.4 * (1 - dn)}) translate(0 ${sp})`}>
        <path d={`M-14 ${-210 + pitch * 2}L-6 -100H6L14 ${-210 + pitch * 2}Z`} fill={PK} stroke={BL} strokeWidth={5} strokeLinejoin="round" /><path d={`M0 ${-86 + pitch}L-196 ${-60 + pitch * 1.4}L-190 ${-46 + pitch * 1.4}L0 -56L190 ${-46 + pitch * 1.4}L196 ${-60 + pitch * 1.4}Z`} fill={CR} stroke={BL} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-60 20L-600 -34L-606 -64L-590 -62L-60 -16ZM60 20L600 -34L606 -64L590 -62L60 -16Z" fill={CR} stroke={BL} strokeWidth={6} strokeLinejoin="round" /><path d="M-60 22L-600 -32L-400 2L-60 44ZM60 22L600 -32L400 2L60 44Z" fill="url(#d3)" />
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 230} 40)`}><circle r={50} fill={CR} stroke={BL} strokeWidth={6} /><circle r={36} fill={BL} /><g transform={`rotate(${t * 360 * 9})`}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`rotate(${i * 60})`} d="M0 0L-7 -33H8Z" fill={LB} />)}</g><circle r={9} fill={PK} /><path d="M-50 0A50 50 0 0 0 50 0" fill="url(#d3)" opacity={0.8} /></g>)}
        <circle r={88} fill={CR} stroke={BL} strokeWidth={6} /><path d="M-88 4A88 88 0 0 0 88 4C40 30 -40 30 -88 4Z" fill={PK} /><path d="M-70 50A88 88 0 0 0 70 50C40 66 -40 66 -70 50Z" fill="url(#d3)" /><path d="M-50 -34L-40 -54Q0 -68 40 -54L50 -34Q0 -46 -50 -34Z" fill={BL} /><path d="M0 -62V-42M-24 -58L-28 -38M24 -58L28 -38" stroke={CR} strokeWidth={4} /><circle cy={-12} r={5} fill={BL} />
        {[-104, 0, 104].map((x, i) => <g key={i} transform={`translate(${x} ${i === 1 ? 80 : 56})`}><rect x={-5} y={-6} width={10} height={i === 1 ? 46 : 62} fill={CR} stroke={BL} strokeWidth={3} />{[-15, 7].map((q) => <rect key={q} x={q} y={i === 1 ? 26 : 44} width={12} height={36} rx={5} fill="#101f4a" />)}</g>)}
        <circle cx={-592} cy={-64} r={8 + 5 * Math.max(0, wave(t, 6))} fill={PK} /><circle cx={592} cy={-64} r={8 + 5 * Math.max(0, wave(t, 6))} fill={PK} />
      </g>
      {touch && [-104, 104].map((x, i) => <g key={i} transform={`translate(${px + x} 936)`} opacity={(1 - smoke) * Math.min(1, smoke * 12)}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={Math.sign(x) * smoke * (30 + k * 46)} cy={-smoke * (20 + ((k * 37) % 50))} r={16 + smoke * (34 + k * 7)} fill={k % 2 ? CR : '#fff'} stroke={BL} strokeWidth={3} />)}</g>)}
      {GR.map(([x, yy, r, p], i) => <circle key={i} cx={x} cy={yy} r={r} fill={p > 0.5 ? CR : BL} opacity={p > 0.5 ? 0.55 : 0.16} />)}
    </svg></AbsoluteFill>
  );
};
