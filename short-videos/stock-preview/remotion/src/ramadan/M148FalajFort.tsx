import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster pelancongan retro Oman: menara kubu bulat Nizwa, gunung gersang, air falaj mengalir laju ke arah penonton antara kebun kurma. */
const r = mulberry32(148);
const CR = '#fbe3b4', OR = '#e8823a', RD = '#b8452c', BR = '#5a2a26', TE = '#1c7f86', TD = '#0f4a55', NV = '#22304f';
const VX = 1010, VY = 640; // titik lenyap saluran
const lane = (x: number, y: number) => `${(VX + (x - VX) * ((y - VY) / (H + 60 - VY))).toFixed(1)} ${y.toFixed(1)}`; // x = kedudukan di tepi bawah
const GR = Array.from({length: 480}, () => { const x = r() * W, y = r() * H, q = 1 + r() * 2.6; return `M${x.toFixed(0)} ${y.toFixed(0)}h${q.toFixed(1)}v${q.toFixed(1)}h${(-q).toFixed(1)}Z`; }).join('');
const palm = (n: number) => Array.from({length: n}, (_, i) => -190 + (i * 200) / (n - 1));
const CL = [[330, 190, 1.2, 0], [1500, 130, 1, 0.3], [980, 250, 0.7, 0.6]];

const Palm: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string; c2: string; tr: string}> = ({x, y, s, t, ph, c, c2, tr}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-14 0L-9 -330H9L16 0Z`} fill={tr} />{Array.from({length: 10}, (_, i) => <path key={i} d={`M${-14 + i * 0.4} ${-i * 33 - 8}L0 ${-i * 33 - 24}L${15 - i * 0.6} ${-i * 33 - 8}`} stroke={NV} strokeWidth={4} fill="none" opacity={0.4} />)}
    {palm(11).map((a, i) => <g key={a} transform={`translate(0 -332) rotate(${a + wave(t, 2, ph + i * 0.09) * 4})`}><path d="M0 -6C60 -46 138 -30 190 40C130 6 62 0 0 12Z" fill={i % 2 ? c : c2} /><path d="M10 0C64 -24 128 -14 176 30" stroke={CR} strokeWidth={3} fill="none" opacity={0.4} /></g>)}
    {[-24, 22].map((q) => <g key={q} transform={`rotate(${wave(t, 2, ph) * 3} 0 -320)`}><path d={`M${q * 0.4} -322Q${q} -300 ${q} -270`} stroke={OR} strokeWidth={6} fill="none" /><path d={`M${q - 17} -272Q${q} -290 ${q + 17} -272Q${q + 13} -226 ${q} -214Q${q - 13} -226 ${q - 17} -272Z`} fill={RD} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={q - 9 + (k % 2) * 17} cy={-262 + k * 11} r={5} fill="#f2b544" />)}</g>)}</g>
);

export const M148FalajFort: React.FC = () => {
  const t = useT();
  const strip = (x0: number, x1: number, y0: number, y1: number) => `M${lane(x0, y0)}L${lane(x1, y0)}L${lane(x1, y1)}L${lane(x0, y1)}Z`;
  const yz = (p: number) => VY + 14 + (H + 60 - VY - 14) * (Math.pow(9, p) - 1) / 8; // laju perspektif
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f9d592" /><rect width={W} height={190} fill="#f4b860" /><path d="M0 190Q480 160 960 192T1920 186V310Q1400 280 960 312T0 306Z" fill="#f7c878" />
        <g transform="translate(560 300)">{Array.from({length: 20}, (_, i) => <path key={i} d="M-15 -170L0 -760L15 -170Z" fill="#fbe3b4" opacity={0.5} transform={`rotate(${i * 18 + t * 18})`} />)}<circle r={118} fill={OR} /><circle r={94} fill="#f2a24a" /></g>
        {CL.map(([x, y, s, p], i) => <path key={i} transform={`translate(${x + wave(t, 1, p) * 28} ${y}) scale(${s})`} d="M-170 0H-120A44 44 0 0 1 -40 -24A56 56 0 0 1 66 -18A34 34 0 0 1 120 0H180A14 14 0 0 1 180 28H-170A14 14 0 0 1 -170 0Z" fill={CR} />)}
        {/* gunung Hajar */}
        <path d="M0 560L150 430L240 480L420 330L560 450L700 390L860 520L1060 400L1200 470L1420 320L1580 440L1720 380L1920 500V720H0Z" fill="#d9764a" /><path d="M420 330L560 450L520 560L460 470ZM1420 320L1580 440L1540 580L1470 460ZM150 430L240 480L210 600ZM1060 400L1200 470L1150 580Z" fill={RD} opacity={0.75} /><path d="M0 640L260 540L520 620L820 560L1160 630L1460 560L1920 630V760H0Z" fill={RD} />
        {/* kebun kurma jauh */}
        <path d={'M0 700' + Array.from({length: 33}, (_, i) => `Q${i * 60 + 15} ${636 - (i % 3) * 14} ${i * 60 + 30} ${668 - (i % 2) * 12}T${i * 60 + 60} 694`).join('') + 'V780H0Z'} fill={TD} />
        {/* kubu */}
        <g>
          <path d="M1130 760V500H1880V760Z" fill="#e0a263" /><path d="M1130 760V500H1880V560H1200V760Z" fill="#eebc7c" /><path d={'M1130 502' + 'v-24h18q9 -18 18 0h18v24h22'.repeat(10)} fill="#eebc7c" stroke="none" />
          <path d="M1330 780L1350 300H1690L1712 780Z" fill="#f3c98a" /><path d="M1560 780L1552 300H1690L1712 780Z" fill="#b9693c" /><path d="M1480 780L1478 300H1556L1566 780Z" fill="#dc9a5a" /><path d="M1330 780L1350 300H1380L1364 780Z" fill={CR} />
          <path d="M1336 330V292H1704V330Z" fill="#a5562f" /><path d="M1336 330V292H1556V330Z" fill="#e8ae6c" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${1340 + i * 53} 294V258Q${1340 + i * 53} 236 ${1360 + i * 53} 230Q${1380 + i * 53} 236 ${1380 + i * 53} 258V294Z`} fill={i > 3 ? '#b9693c' : '#f3c98a'} />)}
          {[[1420, 400], [1500, 400], [1600, 400], [1420, 560], [1500, 560], [1600, 560]].map(([x, y], i) => <path key={i} d={`M${x - 13} ${y + 44}V${y + 14}Q${x} ${y - 10} ${x + 13} ${y + 14}V${y + 44}Z`} fill={BR} />)}<rect x={1340} y={490} width={366} height={13} fill={BR} opacity={0.25} />
          {/* bendera kain polos */}
          <path d="M1520 232V96" stroke={BR} strokeWidth={8} /><path d={`M1524 100${Array.from({length: 9}, (_, i) => `L${1524 + i * 15} ${100 + i * 1.5 + Math.sin(TAU * (3 * t - i * 0.11)) * i * 1.4}`).join('')}${Array.from({length: 9}, (_, i) => `L${1524 + (8 - i) * 15} ${156 - (8 - i) * 1.5 + Math.sin(TAU * (3 * t - (8 - i) * 0.11)) * (8 - i) * 1.4}`).join('')}Z`} fill={OR} />
          <path d="M1180 760V640Q1186 590 1232 576Q1278 590 1284 640V760Z" fill={CR} /><path d="M1196 760V646Q1202 606 1232 596Q1262 606 1268 646V760Z" fill={BR} /><path d="M1232 596V760M1196 690H1268" stroke={OR} strokeWidth={4} />{[1770, 1840].map((x) => <path key={x} d={`M${x - 16} 660V620Q${x} 596 ${x + 16} 620V660Z`} fill={BR} />)}
        </g>
        {/* tanah + saluran perspektif */}
        <path d={`M0 740Q500 720 960 742T1920 734V${H}H0Z`} fill="#e59a52" />{[-1500, -700, -100, 1900, 2600, 3500].map((x, i) => <path key={x} d={strip(x, x + 260, 752, H + 60)} fill={i % 2 ? '#d98544' : '#efb06a'} />)}
        <path d={`M0 780C200 770 420 776 640 790L300 1080H0Z`} fill="#6f8f3e" /><path d="M0 850C160 836 330 850 500 872L330 1080H0Z" fill="#8fac4c" /><path d="M1920 800C1720 790 1540 800 1400 812L1660 1080H1920Z" fill="#6f8f3e" /><path d="M1920 880C1780 870 1660 884 1540 906L1680 1080H1920Z" fill="#8fac4c" />
        <path d={strip(190, 1830, 742, H + 60)} fill={CR} /><path d={strip(1590, 1830, 742, H + 60)} fill="#d9a468" /><path d={strip(400, 1590, 742, H + 60)} fill={BR} /><path d={strip(400, 520, 742, H + 60)} fill="#93503a" /><path d={strip(480, 1560, 744, H + 60)} fill={TE} />
        {Array.from({length: 11}, (_, i) => { const y = yz(((i + 0.5) / 11)); return <g key={i}><path d={`M${lane(190, y)}L${lane(400, y)}`} stroke={BR} strokeWidth={1.5 + (y - VY) / 90} opacity={0.45} /><path d={`M${lane(1590, y)}L${lane(1830, y)}`} stroke={BR} strokeWidth={1.5 + (y - VY) / 90} opacity={0.45} /></g>; })}
        {/* jalur air bergerak ke hadapan */}
        {Array.from({length: 40}, (_, i) => { const p = (t * 3 + ((i * 0.618) % 1)) % 1, x = 540 + ((i * 263) % 960), p1 = Math.min(1, p + 0.13), y0 = yz(p), y1 = yz(p1), w = 14 + (i % 4) * 9; return y0 > 746 ? <path key={i} d={`M${lane(x, y0)}Q${lane(x + w * 1.6, (y0 + y1) / 2)} ${lane(x + w * 0.5, y1)}Q${lane(x - w * 0.4, (y0 + y1) / 2)} ${lane(x, y0)}Z`} fill={i % 3 === 0 ? CR : i % 3 === 1 ? '#5cc2bd' : TD} opacity={Math.min(1, (y0 - 746) / 30)} /> : null; })}
        {[0, 1, 2, 3].map((i) => { const p = (t * 3 + i / 4) % 1, y = yz(p), a = 5 + (y - VY) / 16; return y > 748 ? <path key={i} d={`M${lane(500, y)}Q${lane(760, y - a)} ${lane(1020, y)}T${lane(1540, y)}`} stroke={CR} strokeWidth={1 + (y - VY) / 55} fill="none" opacity={0.8 * Math.min(1, (y - 748) / 30)} strokeLinecap="round" strokeDasharray={`${(y - VY) * 0.7} ${(y - VY) * 0.36}`} /> : null; })}
        {/* daun hanyut */}
        {[0, 1].map((i) => { const p = (t * 1 + i * 0.5 + 0.2) % 1, pp = Math.pow(p, 0.9), y = yz(pp), s = (y - VY) / 300, x = 860 + i * 330 + Math.sin(p * TAU * 2) * 60, [px, py] = lane(x, y).split(' ').map(Number); return y > 752 ? <path key={i} d="M-46 0C-20 -24 24 -22 50 0C24 18 -20 20 -46 0ZM-46 0H50" fill={i ? '#f2b544' : '#c94f32'} stroke={BR} strokeWidth={4} transform={`translate(${px} ${py}) rotate(${p * 360 + i * 90}) scale(${s} ${s * 0.6})`} opacity={Math.min(1, (y - 752) / 24)} /> : null; })}
        <Palm x={880} y={790} s={0.62} t={t} ph={0.6} c={TE} c2={TD} tr="#8a4a30" /><Palm x={640} y={820} s={0.86} t={t} ph={0.3} c={TE} c2={TD} tr="#8a4a30" /><Palm x={150} y={930} s={1.5} t={t} ph={0} c="#1c7f86" c2="#0f4a55" tr={BR} /><Palm x={1850} y={960} s={1.25} t={t} ph={0.45} c="#1c7f86" c2="#0f4a55" tr={BR} />
        <path d={GR} fill={CR} opacity={0.7} /><rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={CR} strokeWidth={40} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={BR} strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
