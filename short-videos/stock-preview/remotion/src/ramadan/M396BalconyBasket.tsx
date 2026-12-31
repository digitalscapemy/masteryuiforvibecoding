import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Bakul tali balkoni gaya flat Kaherah: bakul turun ke jalan, diisi roti dan kurma, naik semula. Line art satu ketebalan + warna aksen. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const INK = '#17336b', PA = '#fdf6e6', AC = '#f2683c', YE = '#ffc845', SK = '#cfe3f3';
const ease = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * u * (u * (u * 6 - 15) + 10); };
const L: React.CSSProperties = {fill: 'none', stroke: INK, strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round'};
const Win: React.FC<{x: number; y: number; t: number; p: number; k: number}> = ({x, y, t, p, k}) => {
  const op = 22 + wave(t, 1, p) * 13;
  return (
    <g transform={`translate(${x} ${y})`}><path d="M-52 80V-34C-52 -74 -18 -80 0 -104C18 -80 52 -74 52 -34V80Z" fill={k % 2 ? YE : SK} opacity={k % 2 ? 0.75 + 0.2 * wave(t, 1, p) : 0.75} /><path d="M-52 80V-34C-52 -74 -18 -80 0 -104C18 -80 52 -74 52 -34V80ZM0 -104V80M-52 -26H52" style={L} />
      {[-1, 1].map((s) => <g key={s}><path d={`M${s * 52} -34L${s * (52 + op)} -46V92L${s * 52} 80Z`} fill={PA} /><path d={`M${s * 52} -34L${s * (52 + op)} -46V92L${s * 52} 80Z` + N(6, (i) => `M${s * 56} ${-18 + i * 17}L${s * (48 + op)} ${-22 + i * 18}`).join('')} style={{...L, strokeWidth: 4.5}} /></g>)}<path d="M-66 80H66V94H-66Z" fill={PA} /><path d="M-66 80H66V94H-66Z" style={L} />
      {k % 3 === 0 && <g><path d="M-34 80L-38 54H-2L-6 80Z" fill={AC} /><path d="M-34 80L-38 54H-2L-6 80Z" style={L} />{N(5, (i) => <path key={i} d="M0 0C-9 -14 -8 -32 0 -42C8 -32 9 -14 0 0Z" transform={`translate(-20 54) rotate(${-50 + i * 25 + wave(t, 2, i * 0.1 + p) * 6})`} fill={PA} stroke={INK} strokeWidth={4.5} />)}</g>}</g>
  );
};
export const M396BalconyBasket: React.FC = () => {
  const t = useT(), BX = 1160, TOP = 470, BOT = 902;
  const down = ease((t - 0.04) / 0.3) - ease((t - 0.52) / 0.36), full = ease((t - 0.37) / 0.04) - (t > 0.96 || t < 0.04 ? ease(((t + 0.06) % 1) / 0.05) * 1 : 0);
  const items = Math.max(0, t < 0.37 ? 0 : t < 0.95 ? full : 1 - ease((t - 0.95) / 0.04)), y = TOP + (BOT - TOP) * down, sway = wave(t, 3) * (3 + 7 * Math.sin(down * Math.PI)) , sx = BX + Math.sin(sway / 57) * (y - 400);
  const drop = (i: number) => { const u = Math.min(1, Math.max(0, (t - 0.355 - i * 0.012) / 0.03)); return -150 * (1 - u * u) * (t < 0.42 ? 1 : 0); };
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={PA} /><path d="M0 0H1920V300C1500 360 1100 220 620 300C360 340 160 300 0 330Z" fill={SK} opacity={0.6} />
        {/* langit kiri: bulan, awan, merpati */}
        <g transform="translate(300 220) rotate(-22) scale(1.2)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={YE} transform="translate(9 9)" /><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" style={{...L, strokeWidth: 5.4}} /></g>
        {[[560, 150, 0], [150, 420, 0.4], [600, 430, 0.7]].map(([x, yy, p], i) => <path key={i} transform={`translate(${x + wave(t, 1, p) * 34} ${yy})`} d="M-90 20H90C116 20 116 -14 88 -14C84 -44 40 -48 28 -24C12 -56 -46 -50 -46 -16C-92 -24 -114 20 -90 20Z" fill={PA} stroke={INK} strokeWidth={6} strokeLinejoin="round" />)}
        {N(3, (i) => { const a = TAU * (t + i / 3), x = 420 + Math.cos(a) * 250, yy = 560 + Math.sin(a) * 60, f = wave(t, 9, i * 0.3) * 18, d = -Math.sin(a) > 0 ? 1 : -1; return <g key={i} transform={`translate(${x} ${yy}) scale(${d} 1)`}><path d={`M-40 6C-14 -8 16 -10 36 -2L52 2L36 6C16 18 -14 16 -28 8L-46 16ZM-6 -4C-14 ${-22 - f} -30 ${-32 - f * 1.4} -44 ${-30 - f * 1.6}C-22 ${-34 - f} 6 ${-28 - f} 16 -4`} fill={PA} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>; })}
        {/* siluet bandar garis tunggal */}
        <path d="M-10 860H60V760H130V700C110 660 170 650 190 600C210 650 270 660 250 700V860M250 780H330V620H322V604H334L350 530L366 604H378V620H370V860M370 740H470V690H560V860H640V760H740" style={L} />{N(9, (i) => <path key={i} d={`M${[84, 160, 210, 280, 400, 440, 500, 520, 670][i]} ${[800, 740, 740, 820, 780, 780, 730, 790, 800][i]}v24`} style={L} />)}
        {/* bangunan flat */}
        <path d="M790 1090V60H1880V1090Z" fill={PA} /><path d="M790 1090V60H1880V1090" style={L} /><path d="M764 60H1910V26H764Z" fill={AC} /><path d="M764 60H1910V26H764ZM790 92H1880" style={L} />{N(27, (i) => <path key={i} d={`M${800 + i * 41} 76v8`} style={L} />)}<path d="M790 392H1880M790 706H1880" style={{...L, strokeWidth: 5}} />
        {N(26, (i) => <path key={i} d={`M${820 + (i * 211) % 1030} ${[130, 370, 420, 690, 740, 960][i % 6]}h${24 + (i % 3) * 14}`} style={{...L, strokeWidth: 4}} opacity={0.42} />)}
        <Win x={900} y={236} t={t} p={0} k={1} /><Win x={1440} y={236} t={t} p={0.3} k={3} /><Win x={1730} y={236} t={t} p={0.6} k={2} /><Win x={900} y={556} t={t} p={0.2} k={6} /><Win x={1440} y={556} t={t} p={0.5} k={4} /><Win x={1730} y={556} t={t} p={0.8} k={5} />
        {/* pintu balkoni */}
        <g transform="translate(1160 0)"><path d="M-84 392V210C-84 150 -34 146 0 108C34 146 84 150 84 210V392Z" fill={YE} opacity={0.75 + 0.15 * wave(t, 1)} /><path d="M-84 392V210C-84 150 -34 146 0 108C34 146 84 150 84 210V392M0 108V392M-84 214H84" style={L} /><path d={`M-80 216C-60 ${280} ${-50 + wave(t, 2) * 13} 330 ${-66 + wave(t, 2, 0.1) * 20} 392H-80Z`} fill={PA} /><path d={`M-52 216C-46 ${280} ${-36 + wave(t, 2) * 13} 330 ${-52 + wave(t, 2, 0.1) * 20} 392M-28 216C-34 ${280} ${-14 + wave(t, 2) * 13} 330 ${-34 + wave(t, 2, 0.1) * 20} 392`} style={{...L, strokeWidth: 4.5}} /></g>
        {/* bunting + tanglung */}
        <path d={`M790 440Q975 ${520 + wave(t, 1) * 9} 1160 418`} style={{...L, strokeWidth: 4.5}} />{N(8, (i) => { const u = (i + 0.7) / 8.4, yy = 440 * (1 - u) ** 2 + 2 * u * (1 - u) * (520 + wave(t, 1) * 9) + 418 * u * u; return <path key={i} transform={`translate(${790 + u * 370} ${yy}) rotate(${(0.5 - u) * -20 + wave(t, 2, i * 0.13) * 8})`} d="M-15 0H15L0 34Z" fill={[AC, YE, SK][i % 3]} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />; })}
        {/* jalan + kedai bawah */}
        <path d="M1520 1006V800H1840V1006Z" fill={SK} opacity={0.8} /><path d="M1520 1006V800H1840V1006M1540 1006V880H1660V1006M1690 900H1820M1690 940H1820M1690 980H1820" style={L} />{N(8, (i) => { const x = 1500 + i * 45, f = wave(t, 2, i * 0.1) * 4; return <path key={i} d={`M${x} 770H${x + 45}V${822 + f}A22 20 0 0 1 ${x} ${822 + f}Z`} fill={i % 2 ? PA : AC} stroke={INK} strokeWidth={5} />; })}{N(12, (i) => <circle key={i} cx={1704 + (i % 6) * 21} cy={i < 6 ? 890 : 930} r={9} fill={i % 2 ? AC : YE} stroke={INK} strokeWidth={4} />)}
        <path d="M0 1006H1920" style={L} /><path d="M0 1006H1920V1090H0Z" fill={SK} opacity={0.35} />{N(14, (i) => <path key={i} d={`M${60 + i * 140} ${1034 + (i % 2) * 20}h${50 + (i % 3) * 16}`} style={{...L, strokeWidth: 5}} opacity={0.6} />)}
        {/* balkoni */}
        <path d="M1010 392H1310V414H1010Z" fill={AC} /><path d="M1010 392H1310V414H1010ZM1034 414C1034 444 1064 440 1064 414M1286 414C1286 444 1256 440 1256 414" style={L} />
        {/* tali + kapi */}
        <path d={`M1160 338L${BX} 356L${sx} ${y - 74}`} stroke={INK} strokeWidth={4.6} fill="none" strokeLinejoin="round" /><circle cx={BX} cy={352} r={17} fill={YE} stroke={INK} strokeWidth={5} /><path d="M0 -12V12M-12 0H12" transform={`translate(${BX} 352) rotate(${down * 900})`} stroke={INK} strokeWidth={4} />
        <path d="M1022 306H1298" style={{...L, strokeWidth: 8}} /><path d={N(12, (i) => `M${1034 + i * 23} 306C${1022 + i * 23} 330 ${1046 + i * 23} 356 ${1034 + i * 23} 392`).join('')} style={{...L, strokeWidth: 4.6}} />
        {/* bakul */}
        <g transform={`translate(${sx} ${y}) rotate(${-sway})`}><ellipse cy={106 + (BOT - y) * 0} rx={0} ry={0} />
          <path d="M-62 6C-54 -60 -20 -72 0 -76C20 -72 54 -60 62 6" style={{...L, strokeWidth: 5}} />
          <g transform={`scale(1 ${Math.max(0.001, items)})`} opacity={items > 0.02 ? 1 : 0}>{[[-34, -6, -24], [-6, -16, -4], [24, -8, 20]].map(([x, yy, a], i) => <g key={i} transform={`translate(${x} ${yy + drop(i)}) rotate(${a})`}><path d="M-34 8C-40 -20 -18 -28 0 -28C18 -28 40 -20 34 8Z" fill={YE} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-14 -20L-8 -4M4 -22L10 -6" style={{...L, strokeWidth: 4}} /></g>)}<g transform={`translate(46 ${-24 + drop(3)})`}><path d="M-13 26V-20L-7 -30V-44H7V-30L13 -20V26Z" fill={SK} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g></g>
          <path d="M-74 0H74L56 84H-56Z" fill={AC} /><path d="M-74 0H74L56 84H-56ZM-70 22H70M-66 44H66M-61 64H61" style={L} /><path d={N(9, (i) => `M${-58 + i * 14.5} ${i % 2 ? 0 : 22}v22M${-54 + i * 13.5} ${i % 2 ? 44 : 64}v20`).join('')} style={{...L, strokeWidth: 4.5}} />
        </g>
        {down > 0.7 && <ellipse cx={sx} cy={1000} rx={74 * down} ry={8} fill={INK} opacity={0.22 * (down - 0.7) * 3.3} />}
      </svg>
    </AbsoluteFill>
  );
};
