import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster retro: bot tunda kecil menarik kapal kontena besar yang kandas; tali tegang, kapal terangguk. */
const RED = '#b5402f', TEAL = '#1f6f73', DT = '#134a50', CR = '#f6e7c8', OR = '#e88b3c', NV = '#16303a';
export const W442TugboatRescue: React.FC = () => {
  const t = useT(), pull = Math.max(0, wave(t, 2)), ten = 0.5 + 0.5 * wave(t, 2), shipX = 60 + 16 * ten, roll = wave(t, 2, -0.08) * 0.8, tx = 1430 + wave(t, 2, 0.12) * 20, ty = 792 + wave(t, 4) * 6, tr = -4 - 3 * ten + wave(t, 4, 0.1) * 1.2;
  const wv = (y: number, a: number, k: number, sp: number, ph: number) => Array.from({length: 65}, (_, i) => { const x = i * 31 - 20; return `${x} ${(y + a * Math.abs(Math.sin((x / 1984) * Math.PI * k + Math.PI * sp * t + ph)) * -1 + a).toFixed(1)}`; }).join('L');
  const bow = [shipX + 960, 560 - roll * 9], hook = [tx - 150, ty - 58], sag = 60 * (1 - ten);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1b95f" /><stop offset="0.55" stopColor="#f6dba4" /><stop offset="1" stopColor={CR} /></linearGradient><pattern id="gr" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx={1.5} cy={2} r={0.8} fill="#6b3a1c" opacity={0.2} /><circle cx={4.5} cy={5} r={0.7} fill="#fff" opacity={0.25} /></pattern></defs>
      <rect width={W} height={H} fill="url(#s)" /><g transform="translate(1480 420)">{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + t * 15})`} d="M0 0L1700 -90V90Z" fill="#fff3d0" opacity={0.28} />)}<circle r={170} fill={OR} /><circle r={134} fill="#f3a857" /></g>
      <path d="M0 640L140 590L300 610L380 560L520 600L700 580L900 620V700H0ZM1200 640L1400 600L1600 620L1780 570L1920 600V700H1200Z" fill="#8fae9f" />
      {[[300, 150, 1], [1080, 110, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.5) * 24} ${y}) scale(${s})`} d="M-170 26H170C190 -6 130 -26 104 -10C90 -50 20 -56 4 -20C-26 -50 -80 -36 -82 -6C-120 -26 -180 -6 -170 26Z" fill="#fff8e6" />)}
      {[[760, 230, 0], [840, 270, 0.3], [700, 290, 0.6]].map(([x, y, p], i) => <path key={i} d={`M${x + 40 * wave(t, 1, p) - 34} ${y - 10 - 9 * wave(t, 6, p)}q18 -4 34 12q16 -16 34 -12`} stroke={NV} strokeWidth={7} fill="none" strokeLinecap="round" />)}
      <path d={`M${wv(720, 16, 9, -2, 0)}V1100H-20Z`} fill="#6fb0a6" />
      {/* kapal kontena */}
      <g transform={`translate(${shipX} 0) rotate(${roll + 1.2} 500 800)`}>
        {Array.from({length: 27}, (_, i) => { const c = i % 9, r = Math.floor(i / 9); if (r === 2 && c > 6) return null; return <g key={i} transform={`translate(${150 + c * 84} ${470 - r * 58})`}><rect width={80} height={54} fill={[RED, TEAL, OR, CR, '#d9a441', DT][(c * 5 + r * 3) % 6]} /><path d="M12 6V48M26 6V48M40 6V48M54 6V48M68 6V48" stroke={NV} strokeWidth={3} opacity={0.3} /><rect width={80} height={54} fill="none" stroke={NV} strokeWidth={4} /></g>; })}
        <path d="M-60 530V250H90V530Z" fill={CR} stroke={NV} strokeWidth={6} /><path d="M-90 256H112V230H-90Z" fill={RED} /><path d="M-42 276H74V306H-42ZM-42 330H74V350H-42ZM-42 376H74V396H-42ZM-42 422H74V442H-42Z" fill={DT} /><path d="M-30 230V150H30V230Z" fill={RED} /><path d="M-30 176H30V196H-30Z" fill={CR} /><path d="M70 230V120M50 150H92" stroke={NV} strokeWidth={7} />
        <path d="M-140 530H930L1010 500H1040L940 830H-60C-110 760 -140 650 -140 530Z" fill={DT} /><path d="M-116 690H982L940 830H-60C-84 790 -104 740 -116 690Z" fill={RED} /><path d="M-140 530H930L1010 500H1040L1030 534L950 558H-138Z" fill={CR} /><path d="M930 600L1006 588" stroke={CR} strokeWidth={8} /><circle cx={972} cy={616} r={13} fill={NV} />{Array.from({length: 12}, (_, i) => <circle key={i} cx={-60 + i * 78} cy={620} r={9} fill="#6fb0a6" />)}
      </g>
      {/* beting pasir */}
      <path d="M-20 850C120 780 380 760 560 780C760 800 900 850 980 900V1100H-20Z" fill="#dcb271" /><path d="M-20 880C160 820 420 800 620 830C740 850 820 880 880 910" stroke="#b98a4c" strokeWidth={9} fill="none" strokeDasharray="70 26" strokeLinecap="round" />
      {/* tali */}
      <path d={`M${bow}Q${(bow[0] + hook[0]) / 2} ${(bow[1] + hook[1]) / 2 + 30 + sag} ${hook}`} stroke={NV} strokeWidth={13} fill="none" /><path d={`M${bow}Q${(bow[0] + hook[0]) / 2} ${(bow[1] + hook[1]) / 2 + 30 + sag} ${hook}`} stroke="#e6c48a" strokeWidth={7} fill="none" strokeDasharray="14 7" />
      {pull > 0.6 && [0, 1, 2].map((i) => <path key={i} d={`M${(bow[0] + hook[0]) / 2 - 40 + i * 40} ${(bow[1] + hook[1]) / 2 - 40}v-34`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={(pull - 0.6) * 2.5} />)}
      {/* bot tunda */}
      <g transform={`translate(${tx} ${ty}) rotate(${tr})`}>
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 5 + i / 5) % 1; return <circle key={i} cx={-6 - u * 180} cy={-300 - u * 190} r={24 + u * 62} fill={i % 2 ? '#7d8c86' : '#5b6b68'} opacity={0.85 * (1 - u)} />; })}
        <path d="M-40 -140V-280H40V-140Z" fill={OR} stroke={NV} strokeWidth={7} /><path d="M-40 -236H40V-206H-40Z" fill={CR} /><path d="M-50 -280H50V-298H-50Z" fill={NV} />
        <path d="M30 -60V-190H190V-60Z" fill={CR} stroke={NV} strokeWidth={7} /><path d="M14 -190H212V-214H14Z" fill={RED} stroke={NV} strokeWidth={6} /><rect x={54} y={-168} width={44} height={46} rx={6} fill="#8fd0d6" stroke={NV} strokeWidth={5} /><rect x={118} y={-168} width={50} height={46} rx={6} fill="#8fd0d6" stroke={NV} strokeWidth={5} /><path d="M120 -214V-300M96 -280H146" stroke={NV} strokeWidth={7} />
        <path d="M-210 -70H250C262 -84 296 -96 318 -92C314 -20 270 60 210 70H-160C-200 40 -216 -10 -210 -70Z" fill={TEAL} stroke={NV} strokeWidth={8} strokeLinejoin="round" /><path d="M-206 0H296C276 40 246 66 210 70H-160C-186 50 -200 26 -206 0Z" fill={RED} /><path d="M-214 -70H250C262 -84 296 -96 318 -92L314 -66L258 -44H-212Z" fill={CR} stroke={NV} strokeWidth={6} />{[-120, -30, 60, 150].map((x) => <g key={x}><circle cx={x} cy={-14} r={24} fill={NV} /><circle cx={x} cy={-14} r={11} fill={TEAL} /></g>)}<path d="M-150 -70V-100M-176 -100H-124" stroke={NV} strokeWidth={14} strokeLinecap="round" />
      </g>
      {/* buih kipas */}
      {Array.from({length: 16}, (_, i) => { const u = (t * 6 + i * 0.13) % 1; return <circle key={i} cx={tx - 190 - u * 220} cy={866 + ((i * 29) % 40) - 50 * Math.sin(Math.PI * u) * (i % 3 ? 0.6 : 1)} r={(12 + (i % 4) * 7) * Math.sin(Math.PI * Math.min(1, u + 0.1))} fill="#fff8e6" />; })}
      <path d={`M${wv(836, 20, 8, 2, 0.6)}V1100H-20Z`} fill={TEAL} opacity={0} /><path d={`M860 1100V960Q930 ${886 + 8 * wave(t, 2)} 1010 866L${wv(850, 20, 8, 2, 0.6).split('L').filter((p) => +p.split(' ')[0] > 1010).join('L')}V1100Z`} fill={TEAL} /><path d={`M${wv(920, 22, 7, -2, 1)}V1100H-20Z`} fill={DT} /><path d={`M${wv(1000, 20, 6, 2, 2)}V1100H-20Z`} fill={NV} />
      {[[1100, 910], [1300, 900], [1650, 915], [1800, 895]].map(([x, y], i) => <path key={i} d={`M${x + wave(t, 1, i * 0.2) * 24} ${y}h${80 + i * 14}`} stroke="#8fd0c6" strokeWidth={7} strokeLinecap="round" />)}
      <rect width={W} height={H} fill="url(#gr)" /><path d="" strokeWidth={TAU} />
    </svg></AbsoluteFill>
  );
};
