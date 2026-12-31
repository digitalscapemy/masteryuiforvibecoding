import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tuk-tuk meluncur ke hadapan, gaya komik: garisan laju, titik halftone, enjin bergetar, hiasan bulan dan tanglung. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const INK = '#17121f', YEL = '#ffd21f', CY = '#19b5d8', MG = '#ef3f7f', WH = '#fffdf2';
const r = mulberry32(377);
const VX = 760, VY = 520;
const RAY = N(64, (i) => ({a: (i + r() * 0.7) / 64 * TAU, w: 0.008 + r() * 0.026, p: r(), k: 2 + Math.floor(r() * 3)}));
const burst = (n: number, R: number, q: number, seed: number) => { const g = mulberry32(seed); return N(n * 2, (i) => { const a = (i / (n * 2)) * TAU, k = i % 2 ? q : 1 + (g() - 0.5) * 0.22; return `${i ? 'L' : 'M'}${(Math.cos(a) * R * k * 1.25).toFixed(1)} ${(Math.sin(a) * R * k).toFixed(1)}`; }).join('') + 'Z'; };
const B1 = burst(18, 520, 0.76, 4), B2 = burst(18, 450, 0.78, 4);
const HALF = N(26, (j) => N(48, (i) => ({x: i * 42 + (j % 2) * 21, y: j * 42 + 4}))).flat();

export const M377TukTuk: React.FC = () => {
  const t = useT(), sh = wave(t, 23) * 3.2 + wave(t, 37) * 1.6, bx = wave(t, 2) * 16, by = Math.abs(wave(t, 6)) * -9 + sh, lean = wave(t, 2, 0.12) * 1.6;
  const S = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <AbsoluteFill style={{background: CY}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="road"><path d={`M-20 1100L${VX - 60} ${VY + 60}H${VX + 80}L1960 1100Z`} /></clipPath><pattern id="d1" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={5} fill={INK} opacity={0.5} /></pattern><pattern id="d2" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={5.4} fill={MG} /></pattern></defs>
        <rect width={W} height={H} fill={CY} />
        {/* titik halftone mengecil dari tepi kanan atas */}
        {HALF.map((h, i) => { const d = Math.hypot(h.x - VX, (h.y - VY) * 1.2), k = Math.min(1, Math.max(0, (d - 460) / 900)), q = k * 22 * (1 + 0.14 * Math.sin(d / 90 - TAU * t * 3)); return q > 1.2 ? <circle key={i} cx={h.x} cy={h.y} r={q} fill="#0f7fb0" /> : null; })}
        {RAY.map((q, i) => { const u = (t * q.k + q.p) % 1, a0 = 380 + u * 900, a1 = a0 + 260 + u * 700, f = (R: number, d: number) => `${(VX + Math.cos(q.a + d) * R).toFixed(1)} ${(VY + Math.sin(q.a + d) * R).toFixed(1)}`; return <path key={i} d={`M${f(a0, 0)}L${f(a1, q.w)}L${f(a1, -q.w)}Z`} fill={i % 4 === 0 ? INK : WH} opacity={Math.min(1, u * 5) * (1 - u) * 1.4} />; })}
        {/* bandar siluet kiri kanan */}
        <g fill="#0f5f96" stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d="M-20 640V360H60V300H150V420H230V350H330V640ZM1210 640V430H1300V360C1290 310 1340 290 1370 240C1400 290 1450 310 1440 360V420H1500V640ZM1540 640V250H1534V236H1546L1562 170L1578 236H1590V250H1584V640ZM1640 640V390H1740V330H1840V430H1940V640Z" /></g>{N(22, (i) => <rect key={i} x={[16, 80, 110, 170, 250, 290, 1230, 1262, 1350, 1390, 1460, 1660, 1700, 1760, 1800, 1870, 1900, 30, 200, 1320, 1410, 1840][i]} y={430 + (i % 4) * 42} width={18} height={24} fill={YEL} opacity={(Math.floor(t * 10) + i) % 5 ? 1 : 0.25} />)}
        <g transform="translate(1610 190) rotate(-22)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" transform="translate(10 10) scale(1.16)" fill={INK} /><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" transform="scale(1.16)" fill={YEL} {...S} strokeWidth={7} /></g>
        {[[1400, 110, 1], [1780, 330, 1.2], [1300, 300, 0.7], [180, 130, 1.1], [420, 220, 0.6]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${(s as number) * (1 + 0.18 * wave(t, 3, i * 0.21))}) rotate(${wave(t, 2, i * 0.3) * 14})`} d="M0 -40L11 -13L40 -10L18 9L25 38L0 22L-25 38L-18 9L-40 -10L-11 -13Z" fill={i % 2 ? WH : YEL} {...S} strokeWidth={6} />)}
        {/* jalan */}
        <path d={`M-20 1100L${VX - 60} ${VY + 60}H${VX + 80}L1960 1100Z`} fill="#5b4a86" {...S} /><g clipPath="url(#road)"><path d={`M-20 1100L${VX - 60} ${VY + 60}H${VX + 80}L1960 1100Z`} fill="url(#d1)" />{N(9, (i) => { const z = 1 - ((i / 9 + t * 4) % 1), y = VY + 60 + (1 - z) ** 2.4 * 640, y2 = VY + 60 + (1 - z + 0.06) ** 2.4 * 640, c = (yy: number) => VX + 10 + (yy - VY - 60) * 0.36, w = (yy: number) => 4 + (yy - VY - 60) * 0.045; return <path key={i} d={`M${c(y) - w(y)} ${y}H${c(y) + w(y)}L${c(y2) + w(y2)} ${y2}H${c(y2) - w(y2)}Z`} fill={WH} />; })}</g>
        {/* letusan komik di belakang */}
        <g transform={`translate(${VX} ${VY + 10}) rotate(${wave(t, 10) * 1.6}) scale(${1 + 0.025 * wave(t, 6)})`}><path d={B1} fill={INK} transform="translate(12 14)" /><path d={B1} fill={MG} {...S} /><path d={B2} fill={YEL} {...S} /><path d={B2} fill="url(#d2)" opacity={0.28} /></g>
        {/* kepulan asap */}
        {N(8, (i) => { const u = (t * 5 + i / 8) % 1, s = i % 2 ? 1 : -1, x = VX + s * (300 + u * 330), y = 880 - u * 120 + (i % 3) * 24, q = 34 + u * 62; return u < 0.9 ? <g key={i} opacity={u > 0.7 ? (0.9 - u) * 5 : 1}><path d={`M${x - q} ${y}a${q * 0.6} ${q * 0.6} 0 0 1 ${q * 0.5} ${-q * 0.6}a${q * 0.6} ${q * 0.6} 0 0 1 ${q} 0a${q * 0.6} ${q * 0.6} 0 0 1 ${q * 0.5} ${q * 0.6}a${q * 0.6} ${q * 0.5} 0 0 1 ${-q * 2} 0Z`} fill={WH} {...S} strokeWidth={6} /></g> : null; })}
        <ellipse cx={VX + bx} cy={972} rx={400} ry={34} fill={INK} opacity={0.75} />
        <g transform={`translate(${VX + bx} ${600 + by}) rotate(${lean})`}>
          {[[-268, 250], [204, 250]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={64} height={124} rx={20} fill={INK} /><path d={N(5, (q) => { const v = ((q / 5 + t * 12) % 1) * 104; return `M${x + 8} ${y + 10 + v}h48`; }).join('')} stroke="#6b6480" strokeWidth={8} /></g>)}
          {/* badan */}
          <path d="M-300 60C-310 -60 -290 -250 -262 -330H262C290 -250 310 -60 300 60L286 300H-286Z" fill="#0aa06e" {...S} /><path d="M120 -330H262C290 -250 310 -60 300 60L286 300H170C200 100 180 -160 120 -330Z" fill="url(#d1)" />
          <path d="M-240 -290H240L262 -40H-262Z" fill="#2c2a55" {...S} /><path d="M-236 -286H-120L-190 -44H-258Z" fill="#8fe3f5" opacity={0.55} /><path d="M-60 -286H-20L-90 -44H-140Z" fill="#8fe3f5" opacity={0.4} />
          {/* tirai pompom + bulan tergantung */}
          <path d="M-244 -286H244L248 -240Q218 -206 186 -240Q155 -206 124 -240Q93 -206 62 -240Q31 -206 0 -240Q-31 -206 -62 -240Q-93 -206 -124 -240Q-155 -206 -186 -240Q-218 -206 -248 -240Z" fill={MG} {...S} strokeWidth={7} />{N(8, (i) => <g key={i} transform={`translate(${-217 + i * 62} -218) rotate(${wave(t, 6, i * 0.13) * 18})`}><path d="M0 0V16" stroke={INK} strokeWidth={5} /><circle cy={24} r={12} fill={i % 2 ? YEL : WH} {...S} strokeWidth={5} /></g>)}
          <g transform={`translate(0 -286) rotate(${wave(t, 5) * 16})`}><path d="M0 0V96" stroke={INK} strokeWidth={5} /><path transform="translate(0 132) scale(0.4) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={YEL} stroke={INK} strokeWidth={16} strokeLinejoin="round" /></g>
          <path d={`M${20 + wave(t, 4) * 0} -44L${90 + wave(t, 5) * 60} -170`} stroke={INK} strokeWidth={8} strokeLinecap="round" /><path d={`M-120 -44L${-50 + wave(t, 5) * 60} -170`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          {/* bumbung */}
          <path d="M-292 -322C-280 -420 -160 -446 0 -446C160 -446 280 -420 292 -322C200 -344 -200 -344 -292 -322Z" fill={YEL} {...S} /><path d="M90 -440C200 -432 282 -404 292 -322C240 -334 170 -340 110 -342Z" fill="url(#d2)" opacity={0.7} />{N(11, (i) => <circle key={i} cx={-250 + i * 50} cy={-340 - Math.sin(i / 10 * Math.PI) * 10} r={11} fill={(Math.floor(t * 20) + i) % 3 ? WH : '#ff8a3c'} {...S} strokeWidth={5} />)}
          <g transform="translate(0 -446)"><path d="M-60 6C-40 -40 40 -40 60 6Z" fill={MG} {...S} /><path transform="translate(0 -58) scale(0.3) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={WH} stroke={INK} strokeWidth={22} strokeLinejoin="round" /></g>
          {/* muka depan */}
          <path d="M-262 -40H262L290 60L278 210H-278L-290 60Z" fill="#12c086" {...S} /><path d="M0 -40H262L290 60L278 210H60C90 120 60 30 0 -40Z" fill="url(#d1)" opacity={0.7} />
          <path d="M0 -30C80 10 96 150 70 250H-70C-96 150 -80 10 0 -30Z" fill={YEL} {...S} />{N(4, (i) => <path key={i} d={`M-42 ${70 + i * 26}H42`} {...S} strokeWidth={10} />)}<path transform="translate(0 26)" d="M0 -24L7 -7L24 -6L11 6L15 23L0 13L-15 23L-11 6L-24 -6L-7 -7Z" fill={MG} {...S} strokeWidth={5} />
          {[-176, 176].map((x) => <g key={x}><path d={burst(12, 100, 0.8, 9)} transform={`translate(${x} 76) scale(${0.72 + 0.07 * wave(t, 10)} ${0.9 + 0.07 * wave(t, 10)})`} fill={WH} opacity={0.75} /><circle cx={x} cy={76} r={58} fill={WH} {...S} /><circle cx={x} cy={76} r={40} fill="#fff29a" {...S} strokeWidth={5} /><path d={`M${x - 26} 60A32 32 0 0 1 ${x} 46`} stroke={WH} strokeWidth={9} strokeLinecap="round" fill="none" /></g>)}
          {[-176, 176].map((x, i) => <path key={x} d={`M${x - 26} 158h52v24h-52z`} fill={(Math.floor(t * 20) + i) % 2 ? '#ff8a3c' : '#c9501c'} {...S} strokeWidth={6} />)}
          <path d="M-300 206H300L286 262H-286Z" fill={WH} {...S} />{N(12, (i) => <path key={i} d={`M${-276 + i * 48} 256L${-258 + i * 48} 212H${-236 + i * 48}L${-254 + i * 48} 256Z`} fill={i % 2 ? MG : INK} />)}
          {/* roda depan */}
          <path d="M-78 250C-70 190 70 190 78 250L70 300H-70Z" fill="#0aa06e" {...S} /><rect x={-38} y={252} width={76} height={132} rx={26} fill={INK} /><path d={N(6, (q) => { const v = ((q / 6 + t * 14) % 1) * 112; return `M-26 ${262 + v}L0 ${270 + v}L26 ${262 + v}`; }).join('')} stroke="#6b6480" strokeWidth={9} fill="none" />
          {/* cermin sisi + tanglung */}
          {[-1, 1].map((s) => <g key={s}><path d={`M${s * 288} -90L${s * 350} -130`} {...S} strokeWidth={12} /><ellipse cx={s * 366} cy={-146} rx={34} ry={42} fill={MG} {...S} /><ellipse cx={s * 366} cy={-146} rx={19} ry={26} fill="#8fe3f5" /><g transform={`translate(${s * 282} -318) rotate(${wave(t, 5, s * 0.2) * 14})`}><path d="M0 0V30" {...S} strokeWidth={6} /><path d="M-20 32H20L34 66L20 104H-20L-34 66Z" fill={YEL} {...S} strokeWidth={7} /><path d="M0 32V104M-34 66H34" {...S} strokeWidth={5} /><path d="M0 104V126" {...S} strokeWidth={6} /></g></g>)}
        </g>
        {/* garis komik gerak di bawah */}
        {N(10, (i) => { const u = (t * 8 + i / 10) % 1, s = i % 2 ? 1 : -1; return <path key={i} d={`M${VX + s * (420 + u * 260)} ${960 + u * 90}l${s * (70 + u * 90)} ${20 + u * 26}`} {...S} strokeWidth={8 * (1 - u) + 2} />; })}
      </svg>
    </AbsoluteFill>
  );
};
