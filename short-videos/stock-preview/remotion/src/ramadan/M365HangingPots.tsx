import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dapur nenek menjelang iftar, gaya poster pertengahan abad: kuali tergantung berayun bergilir, periuk mendidih atas api. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const C = {wall: '#e9b949', wd: '#d9a233', ol: '#6b7a3a', od: '#4a5628', cr: '#f7ecd2', rust: '#c2542d', rd: '#93391f', ink: '#2d2a26', tl: '#3a7d7c', cop: '#d98348'};
const r = mulberry32(365), SP = N(60, () => ({x: r() * W, y: r() * 640, s: 1.5 + r() * 3}));
const Hang: React.FC<{x: number; k: number; t: number; i: number}> = ({x, k, t, i}) => {
  const a = wave(t, 3, i * 0.11) * 7 + wave(t, 1, i * 0.05) * 3;
  return (
    <g transform={`translate(${x} 176) rotate(${a})`}><path d="M0 -8C14 -8 14 14 0 14V26" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
      {k === 0 && <g><rect x={-8} y={24} width={16} height={130} rx={8} fill={C.ink} /><circle cy={238} r={92} fill={C.cop} /><path d="M0 146A92 92 0 0 1 0 330Z" fill="#b0622f" /><circle cy={238} r={70} fill="#e9a26a" /><path d="M0 168A70 70 0 0 1 0 308Z" fill="#cc7c43" /></g>}
      {k === 1 && <g><rect x={-7} y={24} width={14} height={150} rx={7} fill={C.rust} /><path d="M-54 178H54V214A54 54 0 0 1 -54 214Z" fill={C.tl} /><path d="M0 178H54V214A54 54 0 0 1 0 268Z" fill="#2a5f60" /><rect x={-60} y={170} width={120} height={14} rx={7} fill={C.cr} /></g>}
      {k === 2 && <g><rect x={-5} y={24} width={10} height={190} rx={5} fill="#a98a52" /><ellipse cy={236} rx={30} ry={40} fill="#a98a52" /><path d="M0 196A30 40 0 0 1 0 276Z" fill="#7d6236" />{N(3, (q) => <circle key={q} cy={222 + q * 14} r={4} fill={C.wall} />)}</g>}
      {k === 3 && <g><path d="M-40 60A40 40 0 0 1 40 60" stroke={C.ink} strokeWidth={8} fill="none" /><path d="M0 20V26" stroke={C.ink} strokeWidth={6} /><path d="M-70 64H70L58 196H-58Z" fill={C.rust} /><path d="M0 64H70L58 196H0Z" fill={C.rd} /><rect x={-78} y={56} width={156} height={16} rx={8} fill={C.cr} /><path d="M-40 120L-20 96L0 120L20 96L40 120L20 144L0 120L-20 144Z" fill={C.cr} opacity={0.9} /></g>}
      {k === 4 && <g><rect x={-6} y={24} width={12} height={110} rx={6} fill={C.ink} /><path d="M-50 134H50L36 260H-36Z" fill="none" stroke={C.ink} strokeWidth={7} />{N(5, (q) => <path key={q} d={`M${-46 + q * 23} 136L${-34 + q * 17} 258`} stroke={C.ink} strokeWidth={4} />)}{N(4, (q) => <path key={q} d={`M${-46 + q * 3.4} ${160 + q * 26}H${46 - q * 3.4}`} stroke={C.ink} strokeWidth={4} />)}</g>}
    </g>
  );
};
const Flame: React.FC<{x: number; t: number; i: number; y?: number}> = ({x, t, i, y = 806}) => { const h = 34 + 9 * wave(t, 7, i * 0.23) + 5 * wave(t, 11, i * 0.4), s = wave(t, 5, i * 0.3) * 4; return <g transform={`translate(${x} ${y})`}><path d={`M-10 0C-13 ${-h * 0.4} ${-3 + s} ${-h * 0.6} ${s} ${-h}C${5 + s} ${-h * 0.6} 13 ${-h * 0.4} 10 0Z`} fill="#3f8fb0" /><path d={`M-5 0C-7 ${-h * 0.25} 0 ${-h * 0.4} ${s * 0.6} ${-h * 0.62}C3 ${-h * 0.4} 7 ${-h * 0.25} 5 0Z`} fill="#ffcf5a" /></g>; };

export const M365HangingPots: React.FC = () => {
  const t = useT(), lid = Math.max(0, wave(t, 8)) * 7, lid2 = Math.max(0, wave(t, 7, 0.4)) * 5, sun = wave(t, 1) * 26;
  return (
    <AbsoluteFill style={{background: C.wall}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={C.wall} />{SP.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={i % 2 ? C.wd : '#f3cb68'} opacity={0.7} />)}
        {/* cahaya tingkap beralih di dinding */}
        <g transform={`translate(${sun} 0)`} fill="#ffe08e" opacity={0.75}><path d="M560 480L700 440V560L560 600ZM720 434L860 394V514L720 554ZM560 620L700 580V690H560ZM720 574L860 534V690H720Z" /></g>
        {/* tingkap berlengkung */}
        <g transform="translate(1640 422)"><path d="M-190 250V-60C-190 -190 -60 -220 0 -300C60 -220 190 -190 190 -60V250Z" fill={C.cr} /><path d="M-162 226V-54C-162 -166 -50 -196 0 -258C50 -196 162 -166 162 -54V226Z" fill="#e98a4e" /><path d="M-162 226V60C-60 20 60 60 162 30V226Z" fill="#d06a3c" /><circle cx={-50} cy={52} r={64} fill="#ffe3a0" /><path d="M-162 226V100C-100 80 -40 96 0 92C60 86 120 104 162 90V226Z" fill={C.rd} /><path d="M40 96V50H50C46 20 76 14 88 -14C100 14 130 20 126 50H136V96ZM8 96V-10L16 -34L24 -10V96Z" fill="#7a2f22" />
          <path d="M0 -258V226M-162 0H162" stroke={C.cr} strokeWidth={12} /><rect x={-216} y={236} width={432} height={26} rx={6} fill={C.rust} />
          {[-120, 110].map((x, q) => <g key={x} transform={`translate(${x} 236)`}><path d="M-34 -56H34L26 0H-26Z" fill={q ? C.tl : C.rust} stroke={C.ink} strokeWidth={0} /><rect x={-40} y={-66} width={80} height={14} rx={5} fill={q ? '#2a5f60' : C.rd} />{N(6, (i) => <path key={i} transform={`translate(0 -62) rotate(${-60 + i * 24 + wave(t, 2, i * 0.1 + q * 0.3) * 6})`} d="M0 0C-16 -30 -12 -66 0 -86C12 -66 16 -30 0 0Z" fill={i % 2 ? C.ol : '#8b9a4c'} />)}</g>)}</g>
        {/* rel tembaga + alat */}
        <path d="M96 176H1360" stroke={C.ink} strokeWidth={12} strokeLinecap="round" /><path d="M150 176V110H200M1306 176V110H1256" stroke={C.ink} strokeWidth={9} fill="none" /><circle cx={96} cy={176} r={13} fill={C.cop} /><circle cx={1360} cy={176} r={13} fill={C.cop} />
        {[0, 2, 1, 3, 4, 0, 2, 1].map((k, i) => <Hang key={i} x={190 + i * 156} k={k} t={t} i={i} />)}
        {/* jubin */}
        <rect y={690} width={W} height={150} fill={C.cr} />{N(25, (i) => N(2, (j) => <g key={i + '-' + j} transform={`translate(${i * 78 + 20} ${728 + j * 76})`}><path d="M0 -32L32 0L0 32L-32 0Z" fill={(i + j) % 2 ? C.tl : C.rust} opacity={0.85} /><path d="M0 -14L14 0L0 14L-14 0Z" fill={C.cr} /></g>))}<path d={`M0 690H1920M0 766H1920` + N(25, (i) => `M${i * 78 + 59} 690V840`).join('')} stroke="#dcc79a" strokeWidth={4} />
        {/* kaunter dan dapur */}
        <rect y={836} width={W} height={26} fill={C.ink} /><rect y={862} width={W} height={218} fill={C.ol} />{N(6, (i) => i === 2 || i === 3 ? null : <g key={i}><rect x={24 + i * 320} y={884} width={280} height={180} rx={8} fill={C.od} /><rect x={40 + i * 320} y={900} width={248} height={150} rx={6} fill={C.ol} /><circle cx={i % 2 ? 60 + i * 320 : 268 + i * 320} cy={974} r={11} fill={C.cop} /></g>)}
        <rect x={650} y={822} width={640} height={258} rx={10} fill={C.cr} /><rect x={650} y={822} width={640} height={62} rx={10} fill="#e2d2ac" />{N(5, (i) => <g key={i} transform={`translate(${740 + i * 115} 854) rotate(${[40, -30, 90, 10, -60][i]})`}><circle r={19} fill={C.ink} /><rect x={-3} y={-17} width={6} height={18} fill={C.wall} /></g>)}<rect x={700} y={910} width={540} height={150} rx={14} fill={C.ink} /><rect x={724} y={930} width={492} height={112} rx={8} fill="#7a3420" /><rect x={724} y={930} width={492} height={112} rx={8} fill="#ff9a3c" opacity={0.45 + 0.12 * wave(t, 3)} />{N(5, (i) => <ellipse key={i} cx={790 + i * 90} cy={1010} rx={38} ry={20 + 2 * wave(t, 2, i * 0.2)} fill={C.wall} />)}<path d="M724 1026H1216" stroke={C.ink} strokeWidth={5} /><path d="M760 896H1180" stroke={C.cop} strokeWidth={9} strokeLinecap="round" />
        {[810, 1130].map((c, q) => <g key={c}><rect x={c - 110} y={806} width={220} height={16} rx={5} fill={C.ink} />{N(7, (i) => <Flame key={i} x={c - 72 + i * 24} t={t} i={i + q * 9} />)}</g>)}
        {/* periuk besar */}
        <g transform="translate(810 768)"><path d="M-120 -140H120V-30C120 0 90 6 0 6C-90 6 -120 0 -120 -30Z" fill={C.rust} /><path d="M20 -140H120V-30C120 0 90 6 20 6Z" fill={C.rd} /><path d="M-104 -96H104" stroke={C.cr} strokeWidth={7} />{N(6, (i) => <path key={i} d={`M${-90 + i * 36} -66l16 -18l16 18l-16 18z`} fill={C.cr} />)}<rect x={-156} y={-116} width={40} height={18} rx={9} fill={C.ink} /><rect x={116} y={-116} width={40} height={18} rx={9} fill={C.ink} /><g transform={`translate(0 ${-lid}) rotate(${lid * 0.35})`}><path d="M-126 -140C-110 -196 110 -196 126 -140Z" fill={C.cop} /><path d="M10 -182C70 -180 116 -170 126 -140H10Z" fill="#b0622f" /><circle cy={-192} r={15} fill={C.ink} /></g></g>
        <g transform="translate(1130 768)"><path d="M-76 6C-126 -6 -116 -120 -50 -132H50C116 -120 126 -6 76 6Z" fill={C.tl} /><path d="M10 -132H50C116 -120 126 -6 76 6H10Z" fill="#2a5f60" /><path d="M96 -80C140 -84 140 -130 172 -136L166 -112C156 -96 150 -50 104 -44Z" fill="#2a5f60" /><path d="M-60 -126C-70 -220 70 -220 60 -126" stroke={C.ink} strokeWidth={11} fill="none" /><g transform={`translate(0 ${-lid2})`}><path d="M-50 -132C-40 -156 40 -156 50 -132Z" fill={C.cr} /><circle cy={-156} r={10} fill={C.rust} /></g></g>
        {[[690, 640, 0], [930, 640, 0.3], [1306, 616, 0.6]].map(([x, y, p], q) => N(3, (k) => { const u = (t * 2 + k / 3 + p) % 1; return <path key={q + '-' + k} transform={`translate(${x + Math.sin(u * 6 + q) * 12} ${y - u * 130}) scale(${0.6 + u * 0.8})`} d="M0 30C-24 14 20 0 0 -18C-16 -32 8 -44 4 -54" stroke={C.cr} strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.85 * Math.sin(u * Math.PI)} />; }))}
        {/* atas kaunter kiri: kurma, jag; kanan: roti */}
        <g transform="translate(330 836)"><path d="M-150 -26H70L46 0H-126Z" fill={C.cr} />{N(9, (i) => <ellipse key={i} cx={-120 + (i % 5) * 38 + (i > 4 ? 19 : 0)} cy={i > 4 ? -58 : -36} rx={25} ry={15} fill={i % 2 ? '#5d2b1c' : '#7a3a24'} />)}<path d="M130 -130H210L200 -108C240 -70 236 0 210 0H130C104 0 100 -70 140 -108Z" fill={C.tl} /><path d="M176 -130H210L200 -108C240 -70 236 0 210 0H176Z" fill="#2a5f60" /><path d="M226 -96C270 -100 268 -30 232 -30" stroke={C.ink} strokeWidth={11} fill="none" /></g>
        <g transform="translate(1600 836)"><rect x={-150} y={-20} width={330} height={20} rx={6} fill="#a98a52" />{N(3, (i) => <g key={i} transform={`translate(${-80 + i * 92} -20)`}><path d="M-56 0C-62 -50 -30 -60 0 -60C30 -60 62 -50 56 0Z" fill={C.cop} /><path d="M10 -60C36 -58 62 -46 56 0H10Z" fill="#b0622f" /><path d="M-26 -44L-12 -20M0 -50L12 -24M24 -46L36 -22" stroke={C.cr} strokeWidth={5} strokeLinecap="round" /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
