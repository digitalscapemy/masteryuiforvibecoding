import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Risograph: cop getah menghentak pangkah merah pada borang yang bergerak lalu. 4 hentakan setiap loop. */
const RD = '#ef3b2d', BL = '#1d2f6f', PA = '#f6eedc', r = mulberry32(19), K = 4;
const GR = Array.from({length: 600}, () => ({x: r() * W, y: r() * H, s: 0.7 + r() * 1.9}));
const SP = Array.from({length: 26}, () => ({a: r() * TAU, d: 190 + r() * 210, s: 5 + r() * 15}));
const ROW = Array.from({length: 40}, () => r());
const Form: React.FC<{k: number; st: boolean}> = ({k, st}) => (
  <g>
    <rect x={-250} y={-330} width={500} height={660} fill="url(#hb)" transform="translate(20 22)" /><rect x={-250} y={-330} width={500} height={660} fill={PA} stroke={BL} strokeWidth={7} />
    <circle cx={-180} cy={-262} r={32} fill={BL} /><rect x={-126} y={-286} width={190} height={20} fill={BL} /><rect x={-126} y={-252} width={120} height={14} fill={BL} opacity={0.55} />
    {Array.from({length: 7}, (_, i) => <g key={i}><rect x={-212} y={-176 + i * 56} width={120 + ROW[k * 7 + i] * 90} height={14} fill={BL} opacity={0.8} /><rect x={132 - ROW[i + k] * 40} y={-176 + i * 56} width={80 + ROW[i + k] * 0} height={14} fill={BL} opacity={0.8} /><path d={`M-212 ${-146 + i * 56}H212`} stroke={BL} strokeWidth={2.5} opacity={0.5} /></g>)}
    <rect x={-212} y={236} width={424} height={54} fill="url(#hr)" stroke={BL} strokeWidth={5} />
    {st && <g transform="rotate(-12)" fill="none" stroke={RD}><circle r={140} strokeWidth={20} /><circle r={112} strokeWidth={6} /><path d="M-58 -58L58 58M58 -58L-58 58" strokeWidth={32} strokeLinecap="square" /><g stroke={PA} strokeWidth={3} opacity={0.9}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-150 + ROW[i] * 300} ${-120 + i * 46}l${16 + ROW[i + 9] * 34} ${6 - ROW[i + 5] * 12}`} />)}</g></g>}
  </g>
);

export const W117StampRed: React.FC = () => {
  const t = useT(), s = t * K, n = Math.floor(s), u = s - n;
  // 0–.3 borang masuk, .3–.42 turun, .42–.5 tekan, .5–.75 naik
  const sl = u < 0.32 ? 1 - (1 - u / 0.32) ** 3 : 1, dn = u < 0.3 ? 0 : u < 0.4 ? ((u - 0.3) / 0.1) ** 2.4 : u < 0.5 ? 1 : u < 0.78 ? 1 - ((u - 0.5) / 0.28) ** 0.7 * (1) : 0;
  const h = (1 - dn) * 330, hit = u > 0.4 ? Math.exp(-(u - 0.4) * 14) : 0, sq = u > 0.38 && u < 0.52 ? 0.07 * Math.sin(((u - 0.38) / 0.14) * Math.PI) : 0;
  const X = 660, Y = 560, off = 1 - sl;
  return (
    <AbsoluteFill style={{background: '#f3c9b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="hb" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6.5" cy="6.5" r="4.4" fill={BL} /></pattern>
          <pattern id="hr" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="7" cy="7" r="3.6" fill={RD} /></pattern>
          <pattern id="hl" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="11" cy="11" r="3.2" fill={RD} opacity=".45" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#f6cdbd" /><rect width={W} height={H} fill="url(#hl)" />
        <path d={`M1160 0H${W}V${H}H880Z`} fill={PA} /><path d={`M1160 0L880 ${H}`} stroke={BL} strokeWidth={8} />
        <g transform={`translate(${hit * 5 * Math.sin(u * 160)} ${hit * 7 * Math.cos(u * 140)}) rotate(-7 ${X} ${Y})`}>
          <path d={`M-700 ${Y - 380}H2600V${Y + 380}H-700Z`} fill="none" />
          <g transform={`translate(${X} ${Y + (sl - 1 + 1) * 0 - 0})`}>
            {/* borang lama keluar ke bawah, borang baharu masuk dari atas */}
            <g transform={`translate(0 ${sl * 1250})`}><Form k={(n + K - 1) % K} st /></g>
            <g transform={`translate(0 ${-off * 1250})`}><Form k={n % K} st={u > 0.4} /></g>
          </g>
          {u > 0.4 && SP.map((p, i) => { const q = 1 - Math.exp(-(u - 0.4) * 16), f = Math.max(0, 1 - (u - 0.4) / 0.34); return <circle key={i} cx={X + Math.cos(p.a) * (110 + (p.d - 110) * q)} cy={Y + Math.sin(p.a) * (110 + (p.d - 110) * q)} r={p.s * f} fill={RD} />; })}
          {/* bayang cop */}
          <ellipse cx={X + 20 + h * 0.55} cy={Y + 16 + h * 0.42} rx={180 - h * 0.1} ry={166 - h * 0.1} fill="url(#hb)" opacity={u > 0.78 || u < 0.3 ? 1 : 1} />
          <g transform={`translate(${X + h * 0.42} ${Y - h}) scale(${1 + sq} ${1 - sq})`}>
            <path d="M-170 -46L170 -46V20C170 60 -170 60 -170 20Z" fill={RD} stroke={BL} strokeWidth={8} strokeLinejoin="round" />
            <path d="M-176 -120C-176 -160 176 -160 176 -120V-44C176 -4 -176 -4 -176 -44Z" fill={BL} stroke={BL} strokeWidth={8} /><ellipse cy={-122} rx={176} ry={42} fill="#3f57b0" stroke={BL} strokeWidth={8} /><path d="M-176 -84C-176 -44 176 -44 176 -84" stroke="#8fa2ea" strokeWidth={7} fill="none" />
            <path d="M-54 -132C-40 -190 -34 -230 -34 -272H34C34 -230 40 -190 54 -132C30 -116 -30 -116 -54 -132Z" fill={RD} stroke={BL} strokeWidth={8} /><path d="M10 -128C24 -180 22 -230 22 -268H34C34 -230 40 -190 54 -132Z" fill="url(#hb)" />
            <circle cy={-336} r={82} fill={RD} stroke={BL} strokeWidth={8} /><path d="M20 -262A78 78 0 0 0 70 -376A98 98 0 0 1 20 -262Z" fill="url(#hb)" /><path d="M-54 -350A58 58 0 0 1 -18 -392" stroke={PA} strokeWidth={15} fill="none" strokeLinecap="round" />
          </g>
          {hit > 0.1 && Array.from({length: 12}, (_, i) => { const a = (i / 12) * TAU + 0.2, d = 230 + (1 - hit) * 120; return <path key={i} d={`M${X + Math.cos(a) * d} ${Y + Math.sin(a) * d}l${Math.cos(a) * 80 * hit} ${Math.sin(a) * 80 * hit}`} stroke={BL} strokeWidth={15 * hit} />; })}
        </g>
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={i % 2 ? PA : BL} opacity={i % 2 ? 0.7 : 0.25} />)}
      </svg>
    </AbsoluteFill>
  );
};
