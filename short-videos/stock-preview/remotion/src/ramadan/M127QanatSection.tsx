import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas Yazd: angin masuk menara badgir dan turun ke bilik, air qanat mengalir di bawah tanah ke takungan berkubah. */
const GL = 560; // paras tanah
const r = mulberry32(36);
const STONES = Array.from({length: 130}, () => ({x: r() * W, y: GL + 40 + r() * 460, a: 6 + r() * 20, b: 4 + r() * 10, q: r() * 40 - 20, c: r()}));
const LAY = [['#c98d57', GL], ['#b5743f', 640], ['#9c5b35', 745], ['#7f4530', 865], ['#5c3030', 985]] as [string, number][];
const layer = (y: number, i: number) => i === 0 ? `M0 ${y - 0}L300 ${y}H${W}V${H}H0Z` : `M0 ${y - 14}C300 ${y - 40} 520 ${y + 26} 900 ${y}S1500 ${y - 30} 1920 ${y + 8}V${H}H0Z`;
const WELLS = [470, 640, 800];
const QY = 792; // aliran
const WIND = ['M700 118C860 110 960 130 1010 160C1040 180 1042 240 1042 330V430C1044 500 1100 530 1190 520C1290 508 1330 470 1420 500', 'M690 160C840 158 950 166 1000 186C1022 200 1022 260 1022 340V470C1030 548 1120 560 1220 548', 'M720 80C880 70 1000 100 1040 140C1064 170 1064 240 1064 320V420C1070 470 1130 490 1200 478C1280 466 1310 420 1306 350'];
const OUT = ['M1090 330C1092 240 1090 190 1112 170C1150 140 1260 150 1400 110', 'M1106 340C1108 250 1106 210 1130 196C1190 172 1300 190 1420 170'];

export const M127QanatSection: React.FC = () => {
  const t = useT();
  const fl = (d: string, i: number, c: string, w: number, n = 1) => <path key={d} d={d} pathLength={100} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray="11 14" strokeDashoffset={-((t * 4 * n + i * 0.37) % 1) * 25} />;
  const ty = QY + 34;
  return (
    <AbsoluteFill style={{background: '#fbe6c3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0dc" /><stop offset="0.6" stopColor="#d6ecdc" /><stop offset="1" stopColor="#fdeac8" /></linearGradient>
          <linearGradient id="md" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#efc792" /><stop offset="1" stopColor="#cf9860" /></linearGradient>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fd0d6" /><stop offset="1" stopColor="#1b6f93" /></linearGradient>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3d8" /><stop offset="1" stopColor="#f3cf9d" /></linearGradient>
          <radialGradient id="lm"><stop offset="0" stopColor="#ffe9a8" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={GL + 10} fill="url(#sk)" />
        {[[560, 210, 1], [1640, 130, 1.1], [1560, 330, 0.7], [300, 120, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 4) * 26} ${y}) scale(${s})`} d="M-120 16C-128 -10 -88 -20 -70 -12C-56 -44 -4 -44 12 -16C40 -34 84 -20 86 0C120 -4 128 14 118 18Z" fill="#fff" opacity={0.75} />)}
        {/* gunung bersalji (punca air) */}
        <path d={`M-40 ${GL}L150 250L230 330L320 190L470 400L540 360L700 ${GL}Z`} fill="#9a7c8c" /><path d={`M320 190L470 400L540 360L700 ${GL}H380Z`} fill="#7d6078" /><path d="M150 250L104 326L140 316L162 344L190 312L212 336L230 330ZM320 190L262 270L300 258L322 296L352 262L392 290Z" fill="#fff" />
        <path d={`M700 ${GL}C760 520 860 540 960 536S1240 520 1400 540S1720 510 1920 536V${GL + 8}H700Z`} fill="#dcae74" />
        {/* tanah berlapis */}
        {LAY.map(([c, y], i) => <path key={i} d={layer(y, i)} fill={c} />)}
        {STONES.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.a} ry={s.b} fill={s.c > 0.5 ? '#f0c08a' : '#4a2526'} opacity={0.22} transform={`rotate(${s.q} ${s.x} ${s.y})`} />)}
        <path d={`M0 ${GL}H${W}`} stroke="#7a4a2a" strokeWidth={7} />
        {/* akuifer + terowong */}
        <path d="M-20 700C80 690 190 720 250 760V850C160 880 60 880 -20 870Z" fill="#3f9db0" opacity={0.7} />{Array.from({length: 16}, (_, i) => { const p = (t * 2 + i / 16) % 1; return <circle key={i} cx={40 + ((i * 47) % 190)} cy={590 + p * 160} r={5 * Math.sin(p * Math.PI)} fill="#8fe0e6" />; })}
        <path d={`M150 ${QY - 34}C420 ${QY - 50} 900 ${QY - 30} 1330 ${QY - 14}V${ty + 26}C900 ${ty + 12} 420 ${ty + 4} 150 ${ty}Z`} fill="#3a1d22" stroke="#f0c08a" strokeWidth={5} />
        <path d={`M150 ${QY + 4}C420 ${QY - 6} 900 ${QY + 8} 1330 ${QY + 24}V${ty + 23}C900 ${ty + 9} 420 ${ty + 1} 150 ${ty - 3}Z`} fill="url(#wt)" />
        {[0, 1, 2].map((i) => <path key={i} d={`M150 ${QY + 9 + i * 8}C420 ${QY - 1 + i * 8} 900 ${QY + 13 + i * 8} 1330 ${QY + 29 + i * 8}`} pathLength={1200} fill="none" stroke="#d9fbf6" strokeWidth={3.6} strokeLinecap="round" strokeDasharray={`${40 + i * 16} ${60 - i * 16}`} strokeDashoffset={-t * 100 * (6 + i * 2) - i * 40} opacity={0.85} />)}
        {WELLS.map((x, i) => <g key={x}><path d={`M${x - 20} ${GL - 8}H${x + 20}V${QY - 30}H${x - 20}Z`} fill="#3a1d22" stroke="#f0c08a" strokeWidth={5} /><path d={`M${x - 62} ${GL}Q${x - 44} ${GL - 38} ${x - 20} ${GL - 32}V${GL}ZM${x + 62} ${GL}Q${x + 44} ${GL - 38} ${x + 20} ${GL - 32}V${GL}Z`} fill="#dcae74" stroke="#7a4a2a" strokeWidth={4} /><path d={`M${x - 14} ${GL}V${QY - 20}H${x + 14}V${GL}Z`} fill="#ffeab4" opacity={0.28 + 0.1 * wave(t, 1, i / 3)} /></g>)}
        {/* takungan berkubah (ab anbar) */}
        <path d={`M1330 ${QY - 30}V980H1760V${QY - 30}C1760 ${QY - 190} 1640 ${QY - 220} 1545 ${QY - 220}S1330 ${QY - 190} 1330 ${QY - 30}Z`} fill="#4a2a2c" stroke="#efc792" strokeWidth={14} /><path d={`M1337 ${880 + wave(t, 1) * 4}Q1440 ${872 + wave(t, 2) * 6} 1545 ${880 + wave(t, 2, 0.3) * 6}T1753 ${880 + wave(t, 1, 0.5) * 4}V973H1337Z`} fill="url(#wt)" />
        <path d={`M1326 ${QY + 26}H1346Q1368 ${QY + 30} 1372 884H1340Q1342 ${QY + 58} 1326 ${ty + 22}Z`} fill="#8fe6e6" />{[0, 1, 2].map((k) => { const p = (t * 4 + k / 3) % 1; return <ellipse key={k} cx={1360} cy={886} rx={12 + p * 130} ry={4 + p * 13} fill="none" stroke="#e6fffb" strokeWidth={3} opacity={Math.sin(p * Math.PI) * 0.8} />; })}{[0, 1, 2, 3].map((k) => <path key={k} d={`M${1345 + k * 8} ${QY + 32}V880`} stroke="#fff" strokeWidth={2.4} strokeDasharray="16 12" strokeDashoffset={-t * 28 * 24 - k * 9} opacity={0.8} />)}
        <path d={`M1480 ${QY - 224}V${GL + 12}H1610V${QY - 224}`} fill="#b5743f" opacity={0} />
        {/* tangga ke takungan */}
        <path d={`M1920 ${GL}H1890L1770 940V973H1748V900H1762L1860 ${GL}`} fill="#3a1d22" /><path d={'M1898 560' + 'v32h-13'.repeat(10) + 'V973H1740V958H1762L1880 560Z'} fill="#efc792" stroke="#7a4a2a" strokeWidth={3} />
        <path d={`M1440 ${GL}C1440 440 1500 408 1545 394C1590 408 1650 440 1650 ${GL}Z`} fill="url(#md)" stroke="#7a4a2a" strokeWidth={5} /><path d="M1470 520C1474 460 1510 430 1540 418" stroke="#fff0cf" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} /><circle cx={1545} cy={390} r={9} fill="#2b8f9c" />
        {[1424, 1666].map((x, i) => <g key={x}><path d={`M${x - 24} ${GL}V340H${x + 24}V${GL}Z`} fill="url(#md)" stroke="#7a4a2a" strokeWidth={4} />{[-12, 0, 12].map((d) => <path key={d} d={`M${x + d} 420V356`} stroke="#5c3030" strokeWidth={6} />)}<path d={`M${x - 30} 340H${x + 30}V328H${x - 30}Z`} fill={i ? '#dcae74' : '#efc792'} stroke="#7a4a2a" strokeWidth={3} /></g>)}
        {/* rumah + menara angin dipotong */}
        <path d={`M900 ${GL + 90}V330H1000V110H1130V330H1390V${GL + 90}Z`} fill="url(#md)" stroke="#7a4a2a" strokeWidth={6} />
        <path d={`M930 ${GL + 70}V360H1008V200H1074V360H1364V${GL + 70}Z`} fill="url(#in)" /><path d={`M1084 200H1122V346H1084Z`} fill="#f7dcae" /><path d="M1078 130V404" stroke="#a56a38" strokeWidth={11} />
        <path d="M986 110H1144V92H986Z" fill="#efc792" stroke="#7a4a2a" strokeWidth={4} /><path d="M1000 200H1008V128H1000ZM1122 200H1130V128H1122Z" fill="#efc792" />{[0, 1, 2].map((i) => <path key={i} d={`M${1014 + i * 20} 128V190M${1092 + i * 13} 128V190`} stroke="#a56a38" strokeWidth={5} />)}
        <path d="M1136 330Q1250 236 1376 330Z" fill="url(#md)" stroke="#7a4a2a" strokeWidth={5} /><path d="M1160 360Q1250 288 1352 360Z" fill="#fff3d8" /><circle cx={1250} cy={262} r={12} fill="#2b8f9c" />
        <path d={`M930 ${GL + 70}H1364V${GL + 52}H930Z`} fill="#2b8f9c" /><path d={'M936 621' + 'l14 -10l14 10'.repeat(15)} stroke="#fff3d8" strokeWidth={3} fill="none" />
        {/* isi bilik: bantal, dulang, pelita, kolam kecil */}
        <g><path d="M1180 612V588Q1184 576 1200 576H1340Q1352 576 1354 588V612Z" fill="#b83f36" /><path d="M1190 578Q1188 540 1222 542Q1250 542 1250 578ZM1256 578Q1256 540 1288 542Q1318 542 1316 578Z" fill="#e58a3c" stroke="#7a2f2a" strokeWidth={3} /><path d="M960 612Q962 586 1000 586H1046Q1082 586 1086 612Z" fill="#d9e6d6" stroke="#2b6f7c" strokeWidth={4} /><ellipse cx={1023} cy={592} rx={48} ry={7} fill="#5fd0d6" /><g transform={`translate(1250 360) rotate(${wave(t, 2) * 4})`}><path d="M0 0V56" stroke="#7a4a2a" strokeWidth={4} /><circle cy={74} r={62} fill="url(#lm)" /><path d="M-15 56H15L20 76L0 94L-20 76Z" fill="#ffcf66" stroke="#7a4a2a" strokeWidth={3} /></g></g>
        {/* aliran angin */}
        <g opacity={0.95}>{WIND.map((d, i) => fl(d, i, i === 1 ? '#ffffff' : '#43b3c4', i === 1 ? 6 : 8))}{OUT.map((d, i) => fl(d, i, '#f0894a', 7))}</g>
        {Array.from({length: 7}, (_, i) => { const p = (t * 2 + i / 7) % 1; return <path key={i} d="M-9 0C-9 -6 9 -6 9 0" stroke="#fff" strokeWidth={3} fill="none" opacity={Math.sin(p * Math.PI) * 0.7} transform={`translate(${1023 + Math.sin(p * TAU + i) * 20} ${584 - p * 90})`} />; })}
        {/* pokok kurma */}
        {[[760, 0.9], [1820, 1.15]].map(([x, s], i) => <g key={x} transform={`translate(${x} ${GL}) scale(${s})`}><path d="M-9 0C-4 -80 -12 -130 4 -200L16 -198C6 -130 14 -80 12 0Z" fill="#8a5a36" />{[-176, -148, -118, -90, -62, -32, -4].map((a) => <path key={a} d="M0 0C34 -20 78 -12 104 24C70 6 34 4 0 10Z" fill={a < -90 ? '#3f8a55' : '#5fa65a'} transform={`translate(10 -200) rotate(${a + wave(t, 2, i * 0.3 + a / 500) * 5})`} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
