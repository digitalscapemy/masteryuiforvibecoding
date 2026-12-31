import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Teh pudina Maghribi: teko perak naik turun menuang dari tinggi, grafik gaya pertengahan abad. */
const G = '#1f3d2f', OL = '#6b7a2e', MU = '#e3a32b', CR = '#f6ead0', TE = '#c4611f', RU = '#a83a22';
const GX = 1420, GY = 880;
const DOT = (() => { const r = mulberry32(4); return Array.from({length: 260}, () => [r() * W, r() * H, 1.5 + r() * 2.4]); })();
const Mint: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C-34 -30 -30 -86 0 -120C30 -86 34 -30 0 0Z" fill={OL} /><path d="M0 0C34 -30 30 -86 0 -120Z" fill="#94a53c" /><path d="M0 0V-108M0 -30L-17 -48M0 -30L17 -48M0 -56L-18 -74M0 -56L18 -74" stroke={G} strokeWidth={3.5} fill="none" /></g>
);
const Glass: React.FC<{x: number; y: number; s: number; c: string; lv: number}> = ({x, y, s, c, lv}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-72 -190L-56 0H56L72 -190Z" fill={CR} opacity={0.5} /><path d={`M${-56 - 16 * lv / 190} ${-lv}L-56 0H56L${56 + 16 * lv / 190} ${-lv}Z`} fill={TE} /><path d={`M${8} ${-lv}L6 0H56L${56 + 16 * lv / 190} ${-lv}Z`} fill={MU} opacity={0.6} />
    <ellipse cy={-lv} rx={56 + 16 * lv / 190} ry={9} fill="#f3c65a" />
    <path d="M-68 -140H68L64 -92H-64Z" fill={c} opacity={0.92} />{[-48, -24, 0, 24, 48].map((q, i) => <path key={q} d={`M${q} -138L${q + 11} -116L${q} -94L${q - 11} -116Z`} fill={i % 2 ? MU : CR} />)}
    <path d="M-72 -190L-56 0H56L72 -190" fill="none" stroke={G} strokeWidth={7} strokeLinejoin="round" /><path d="M-54 -176L-49 -112M-46 -80L-42 -20" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
  </g>
);

export const M027TeaPourArc: React.FC = () => {
  const t = useT();
  const lift = 46 * wave(t, 2), tilt = 27 + 3 * wave(t, 2, 0.1);
  const TX = 1000, TY = 330 - lift; // pusat teko
  const rad = (tilt * Math.PI) / 180, sp = [232, -96]; // hujung muncung setempat
  const sx = TX + sp[0] * Math.cos(rad) - sp[1] * Math.sin(rad), sy = TY + sp[0] * Math.sin(rad) + sp[1] * Math.cos(rad), ey = GY - 116;
  const at = (u: number) => [sx + (GX - sx) * (1 - (1 - u) ** 2.1), sy + (ey - sy) * u ** 1.75];
  const strm = (w: number, o = 0) => { let a = '', b = ''; for (let i = 0; i <= 30; i++) { const u = i / 30, [x, y] = at(u), k = w * (1 - 0.45 * u) * (1 + 0.16 * Math.sin(TAU * (u * 3 - t * 8))); a += `${i ? 'L' : 'M'}${(x - k + o).toFixed(1)} ${y.toFixed(1)}`; b = `L${(x + k + o).toFixed(1)} ${y.toFixed(1)}` + b; } return a + b + 'Z'; };
  return (
    <AbsoluteFill style={{background: MU}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#eab545" />
        {/* bentuk besar latar: lengkung ladam + matahari jalur */}
        <path d="M940 1080V520C860 300 1080 90 1330 90C1580 90 1800 300 1720 520V1080Z" fill={CR} /><path d="M1000 1080V530C930 340 1110 150 1330 150C1550 150 1730 340 1660 530V1080Z" fill="#e6c98c" />
        <g transform={`translate(1330 520) rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d="M0 -236L15 -300L0 -340L-15 -300Z" fill={i % 2 ? RU : OL} />)}</g><circle cx={1330} cy={520} r={222} fill={RU} opacity={0.9} /><circle cx={1330} cy={520} r={168} fill="#c9552c" />
        <path d="M0 0H70V1080H0ZM96 0H112V1080H96Z" fill={G} opacity={0.9} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M35 ${8 + i * 80}L57 ${40 + i * 80}L35 ${72 + i * 80}L13 ${40 + i * 80}Z`} fill={i % 2 ? CR : MU} />)}
        {/* meja */}
        <path d={`M0 ${GY + 6}H1920V1080H0Z`} fill={G} /><path d={`M0 ${GY + 34}H1920V${GY + 44}H0Z`} fill={MU} /><path d={Array.from({length: 24}, (_, i) => `M${i * 84} 1080L${i * 84 + 42} ${GY + 84}L${i * 84 + 84} 1080Z`).join('')} fill={OL} />
        {/* dulang + gelas */}
        <path d={`M1130 ${GY - 2}H1840L1806 ${GY + 26}H1164Z`} fill="#dfe3d6" stroke={G} strokeWidth={7} strokeLinejoin="round" />
        <Glass x={1236} y={GY - 4} s={0.86} c={RU} lv={128} /><Glass x={1716} y={GY - 4} s={0.94} c={OL} lv={134} /><g transform={`rotate(${2 * wave(t, 2)} 1716 740)`}><Mint x={1722} y={744} r={16} s={0.62} /><Mint x={1712} y={748} r={-24} s={0.54} /></g>
        {/* aliran belakang gelas */}
        <path d={strm(15)} fill={TE} /><path d={strm(6, -4)} fill="#f3c65a" />
        {Array.from({length: 9}, (_, i) => { const u = (t * 6 + i / 9) % 1, [x, y] = at(u), [x2, y2] = at(Math.min(1, u + 0.05)); return <path key={i} d={`M${x + 4} ${y}L${x2 + 4} ${y2}`} stroke="#ffe7a4" strokeWidth={5} strokeLinecap="round" opacity={Math.min(1, u * 8, (1 - u) * 8)} />; })}
        <Glass x={GX} y={GY - 4} s={1.08} c="#2f7f7a" lv={108 + 5 * wave(t, 6)} />
        <g>{Array.from({length: 11}, (_, i) => { const u = (t * 4 + i / 11) % 1, a = -Math.PI / 2 + ((i * 7) % 11 - 5) * 0.26; return <circle key={i} cx={GX + Math.cos(a) * 74 * u} cy={ey - 6 + Math.sin(a) * 70 * u + 74 * u * u} r={7 * (1 - u)} fill={i % 2 ? '#f3c65a' : TE} />; })}{[-44, -22, 0, 22, 44].map((q, i) => <circle key={q} cx={GX + q} cy={ey - 2} r={11 + 3 * wave(t, 6, i * 0.2)} fill={CR} />)}</g>
        {/* teko */}
        <g transform={`translate(${TX} ${TY}) rotate(${tilt})`}>
          <path d="M-128 -36C-250 -92 -272 74 -146 72" fill="none" stroke={G} strokeWidth={31} strokeLinecap="round" /><path d="M-128 -36C-250 -92 -272 74 -146 72" fill="none" stroke={MU} strokeWidth={15} strokeLinecap="round" />
          <path d="M112 40C176 30 168 -50 206 -94L250 -100C240 -20 214 92 128 104Z" fill="#c9d1c4" stroke={G} strokeWidth={8} strokeLinejoin="round" /><path d="M200 -84L212 -106L252 -108L244 -88Z" fill={MU} stroke={G} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-84 -84C-170 -30 -176 74 -96 128H96C176 74 170 -30 84 -84Z" fill="#eef1e6" stroke={G} strokeWidth={9} strokeLinejoin="round" /><path d="M10 -84H84C170 -30 176 74 96 128H30C96 74 88 -30 10 -84Z" fill="#aeb9ac" />
          <path d="M-146 16C-60 44 60 44 146 16L144 46C60 74 -60 74 -144 46Z" fill="#2f7f7a" stroke={G} strokeWidth={5} />{[-108, -72, -36, 0, 36, 72, 108].map((x, i) => <path key={x} transform={`translate(${x} ${45 - Math.abs(x) * 0.13})`} d="M0 -13L11 0L0 13L-11 0Z" fill={i % 2 ? CR : MU} />)}
          <path d="M-112 -44C-126 -20 -130 -2 -128 8M-108 76C-100 94 -92 104 -82 112" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" />
          <path d="M-84 -84C-72 -150 72 -150 84 -84Z" fill="#eef1e6" stroke={G} strokeWidth={9} strokeLinejoin="round" /><path d="M14 -134C60 -128 80 -110 84 -84H34C36 -106 30 -122 14 -134Z" fill="#aeb9ac" /><path d="M-92 -92H92V-76H-92Z" fill={MU} stroke={G} strokeWidth={6} /><path d="M0 -136V-150" stroke={G} strokeWidth={10} /><path d="M0 -190C18 -178 18 -158 0 -146C-18 -158 -18 -178 0 -190Z" fill={MU} stroke={G} strokeWidth={7} />
          <path d="M-90 128H90L104 148H-104Z" fill={MU} stroke={G} strokeWidth={7} strokeLinejoin="round" />
        </g>
        {/* wap bentuk potong */}
        {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} transform={`translate(${GX - 150 - i * 26 + 14 * Math.sin(TAU * u)} ${GY - 200 - u * 190}) scale(${0.5 + 0.5 * Math.sin(Math.PI * u)})`} d="M0 60C-30 30 24 6 -4 -26C-24 -50 10 -70 14 -84C40 -56 2 -40 22 -14C46 16 -6 34 0 60Z" fill={CR} stroke={G} strokeWidth={5} opacity={Math.sin(Math.PI * u)} />; })}
        {/* pudina atas meja kiri */}
        <g transform={`translate(420 ${GY + 8}) rotate(${wave(t, 1) * 2})`}>{[-66, -40, -14, 14, 40, 66].map((a, i) => <Mint key={a} x={0} y={0} r={a} s={1.05 + (i % 2) * 0.35} />)}<path d="M-46 0C-52 -44 52 -44 46 0Z" fill={RU} stroke={G} strokeWidth={7} /></g>
        {[[640, 0], [712, 10], [676, -46]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${GY - 28 + (y < 0 ? -26 : 0)}) rotate(${i * 8 - 6})`}><path d="M-32 -30H32V32H-32Z" fill="#fff8e6" stroke={G} strokeWidth={6} /><path d="M8 -30H32V32H8Z" fill="#dccb9f" /></g>)}
        {DOT.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={d[2]} fill={i % 2 ? G : CR} opacity={0.16} />)}
      </svg>
    </AbsoluteFill>
  );
};
