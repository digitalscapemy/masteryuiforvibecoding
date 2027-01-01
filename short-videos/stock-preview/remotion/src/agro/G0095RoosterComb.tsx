import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Bentuk besar minimal: balung ayam jantan seperti gunung merah, mata berkelip, awan kecil. */
export const G0095RoosterComb: React.FC = () => {
  const t = useT(), j = (i: number) => wave(t, 4, -i * 0.07) * 9 + wave(t, 1, i * 0.1) * 5, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.4) / 0.03), lk = gate(t, 0.2, 0.26, 0.5, 0.56) * 16;
  const PK = [[470, 560], [610, 330], [800, 210], [990, 170], [1180, 240], [1330, 400]], V = [[540, 620], [710, 540], [900, 480], [1090, 480], [1260, 560]];
  const d = `M380 830C400 740 420 640 ${PK[0][0] + j(0)} ${PK[0][1]}` + PK.slice(1).map(([x, y], i) => `C${PK[i][0] + 50 + j(i) * 0.5} ${PK[i][1] + 30} ${V[i][0] - 30} ${V[i][1] - 30} ${V[i][0]} ${V[i][1]}C${V[i][0] + 30} ${V[i][1] - 60} ${x - 60 + j(i + 1)} ${y - 10} ${x + j(i + 1)} ${y}`).join('') + `C${PK[5][0] + 60} ${PK[5][1] + 60} 1440 640 1450 830Z`;
  return (
    <AbsoluteFill style={{background: '#37b5b0'}}><Svg>
      <defs>{lg('b', [[0, '#1f9a9c'], [1, '#7fd9c9']])}{lg('c', [[0, '#ff5a4a'], [1, '#c91f2a']], 0.2, 1)}</defs><rect width={W} height={H} fill="url(#b)" /><circle cx={1480} cy={250} r={120} fill="#ffe9ae" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((t + i / 3) % 1) * 2500 - 300} ${300 + i * 130}) scale(${0.8 + i * 0.15})`}><path d="M-130 20A40 40 0 0 1 -90 -34A64 64 0 0 1 30 -50A48 48 0 0 1 110 -10A20 20 0 0 1 130 20Z" fill="#fff" opacity={0.85} /></g>)}
      <path d={d} fill="#8f1420" opacity={0.25} transform="translate(26 20)" /><path d={d} fill="url(#c)" /><path d={`M440 800C460 700 470 640 ${PK[0][0] + j(0) + 14} 600M600 800C600 640 600 480 ${PK[1][0] + j(1) + 10} 380M790 780C780 600 780 420 ${PK[2][0] + j(2) + 8} 270M980 780C980 600 984 400 ${PK[3][0] + j(3)} 230M1170 790C1176 640 1180 440 ${PK[4][0] + j(4) - 4} 300M1330 800C1330 700 1336 560 ${PK[5][0] + j(5) - 4} 460`} stroke="#ff9a8a" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.55} />
      {[2, 3].map((i) => <path key={i} d={`M${PK[i][0] + j(i) - 32} ${PK[i][1] + 46}Q${PK[i][0] + j(i) - 20} ${PK[i][1] + 2} ${PK[i][0] + j(i)} ${PK[i][1]}Q${PK[i][0] + j(i) + 22} ${PK[i][1] + 6} ${PK[i][0] + j(i) + 32} ${PK[i][1] + 50}q-16 -18 -30 0t-34 -4z`} fill="#fff" opacity={0.9} />)}
      <path d="M-40 1100C100 900 260 800 480 760C760 700 1180 700 1420 780C1560 830 1640 930 1660 1100Z" fill="#fff3dc" /><path d="M-40 1100C100 900 260 800 480 760C560 744 640 732 720 726C520 800 380 920 340 1100Z" fill="#f2d9b0" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + i * 84} ${960 + (i % 2) * 40}q40 44 84 0`} stroke="#e2bf8a" strokeWidth={13} fill="none" strokeLinecap="round" />)}
      <path d={sm([940, 830, 1080, 770, 1260, 780, 1360, 860, 1340, 980, 1200, 1060, 1020, 1040, 930, 950], true)} fill="#e5343a" />{R(4, 34, (r, i) => <circle key={i} cx={980 + r() * 330} cy={800 + r() * 220} r={5 + r() * 6} fill="#ff8a7a" opacity={0.7} />)}
      <circle cx={1160} cy={900} r={92} fill="#ffc53a" /><circle cx={1160 + lk} cy={900} r={52} fill="#1a1420" /><circle cx={1140 + lk} cy={880} r={19} fill="#fff" /><path d={`M1060 900A100 100 0 0 1 1260 900Z`} fill="#c91f2a" transform={`translate(0 ${-100 + bl * 104})`} clipPath="url(#ey)" opacity={bl > 0.02 ? 1 : 0} /><circle cx={1160} cy={900} r={96} fill="none" stroke="#b5141f" strokeWidth={15} /><clipPath id="ey"><circle cx={1160} cy={900} r={92} /></clipPath>{bl > 0.02 && <g clipPath="url(#ey)"><rect x={1060} y={800} width={200} height={204 * bl} fill="#e5343a" /></g>}
      <path d="M1540 880C1660 870 1780 910 1880 1000C1780 1000 1680 1010 1600 1030Z" fill="#f5a623" /><path d="M1600 1030C1680 1010 1780 1000 1880 1000C1800 1050 1700 1090 1620 1100Z" fill="#d9831a" /><path d="M1640 930q30 -10 50 6" stroke="#9c5a10" strokeWidth={11} fill="none" strokeLinecap="round" />
    </Svg></AbsoluteFill>
  );
};
