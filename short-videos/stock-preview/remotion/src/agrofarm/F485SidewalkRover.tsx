import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Vektor rata: robot penghantar enam roda membawa kotak sayur di kaki lima bandar, bangunan berlalu dengan parallax. */
const INK = '#3a2a4a', per = (x: number, p: number) => ((x % p) + p) % p;
const House: React.FC<{k: number}> = ({k}) => {
  const c = [['#ffd9b8', '#f2a57e'], ['#bfe3d0', '#7fbfa4'], ['#ffc4b8', '#ec8577'], ['#fff0cf', '#e8c48a'], ['#cfd8f2', '#96a6d8']][k], h = [430, 520, 380, 470, 560][k];
  return <g><rect y={-h} width={300} height={h} fill={c[0]} /><rect x={236} y={-h} width={64} height={h} fill={c[1]} opacity={0.35} />
    {k % 2 ? <path d={`M-14 ${-h}H314L286 ${-h - 70}H14Z`} fill={c[1]} /> : <g><rect x={-12} y={-h - 26} width={324} height={34} fill={c[1]} /><rect x={190} y={-h - 96} width={44} height={72} fill={c[1]} /></g>}
    {Array.from({length: Math.floor((h - 210) / 120)}, (_, r) => [0, 1, 2].map((i) => <g key={`${r}${i}`} transform={`translate(${36 + i * 84} ${-h + 36 + r * 122})`}><rect width={58} height={78} rx={k % 2 ? 29 : 5} fill="#fffaf0" /><rect x={6} y={6} width={46} height={66} rx={k % 2 ? 23 : 3} fill="#7fb8c9" /><path d="M6 44L52 12V30L6 62Z" fill="#fff" opacity={0.45} /><rect x={-5} y={74} width={68} height={12} fill={c[1]} />{(r + i) % 2 === 0 && <g>{[0, 1, 2, 3].map((q) => <circle key={q} cx={6 + q * 15} cy={71} r={8} fill={q % 2 ? '#ff7a66' : '#5da56b'} />)}</g>}</g>))}
    <rect x={24} y={-150} width={156} height={104} fill="#fffaf0" /><rect x={32} y={-142} width={140} height={90} fill="#8fcbd4" />{[0, 1, 2, 3].map((q) => <g key={q}><circle cx={50 + q * 35} cy={-68} r={17} fill={['#ff7a52', '#8cc46a', '#ffc24a', '#b06aa8'][(q + k) % 4]} /></g>)}<rect x={32} y={-60} width={140} height={14} fill={c[1]} />
    <rect x={202} y={-150} width={74} height={150} fill={INK} opacity={0.85} /><rect x={210} y={-142} width={58} height={78} fill="#ffe3a8" /><circle cx={260} cy={-44} r={5} fill="#ffd166" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${12 + i * 26} -190H${38 + i * 26}L${36 + i * 27} -152a13 13 0 0 1 -26 0Z`} fill={i % 2 ? '#fffaf0' : ['#ff7a66', '#5da56b', '#4f86b8', '#ff9a4d', '#c4588a'][k]} />)}</g>;
};
const Tree: React.FC<{t: number; p: number}> = ({t, p}) => <g><rect x={-7} y={-150} width={14} height={150} fill="#8a5a44" /><g transform={`translate(${4 * wave(t, 2, p)} 0)`}><circle cy={-210} r={82} fill="#5da56b" /><circle cx={-46} cy={-170} r={54} fill="#5da56b" /><circle cx={50} cy={-172} r={56} fill="#4a8d5a" /><circle cx={-26} cy={-232} r={44} fill="#86c47f" /></g><path d="M-44 0H44L36 -34H-36Z" fill="#c97a5a" /></g>;
const Wheel: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => <g transform={`translate(${x} ${y})`}><circle r={52} fill={INK} /><g transform={`rotate(${a})`}>{Array.from({length: 12}, (_, i) => <rect key={i} x={-7} y={-57} width={14} height={13} rx={3} fill={INK} transform={`rotate(${i * 30})`} />)}<circle r={31} fill="#fff3dc" />{[0, 1, 2, 3].map((i) => <path key={i} d="M0 0V-24" stroke="#ff7a66" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 90})`} />)}</g><circle r={10} fill={INK} /></g>;

export const F485SidewalkRover: React.FC = () => {
  const t = useT(), S = 1650, sc = t * S * 1, bob = 3 * wave(t, 9) + 2 * wave(t, 14), a = t * 360 * 5; // 5 * 2π*52 ≈ 1634
  const w = (i: number) => 4 * wave(t, 7, i * 0.21);
  return (
    <AbsoluteFill style={{background: '#ffe9d2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0d8" /><stop offset="0.6" stopColor="#ffe6cc" /><stop offset="1" stopColor="#ffd0b0" /></linearGradient><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e9e0ea" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[[200, 120, 1], [900, 200, 0.7], [1500, 110, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${per(x - t * 2200, 2200) - 140} ${y}) scale(${s})`}><path d="M-110 26C-120 -4 -76 -20 -50 -10C-34 -50 34 -48 46 -16C82 -28 118 -2 104 26Z" fill="#fff" opacity={0.85} /></g>)}
        {/* bandar jauh */}
        <g fill="#f2b9a0">{Array.from({length: 26}, (_, i) => { const x = per(i * 90 - t * 780, 2340) - 120, h = [260, 330, 210, 390, 280, 240, 350, 300, 220, 370, 260, 320, 230][i % 13]; return <g key={i}><rect x={x} y={830 - h} width={78} height={h} />{i % 3 === 0 && <path d={`M${x} ${830 - h}L${x + 39} ${780 - h}L${x + 78} ${830 - h}Z`} />}</g>; })}</g>
        {/* rumah kedai */}
        {Array.from({length: 7}, (_, i) => { const x = per(i * 330 - sc * 0.7 * (2310 / (S * 0.7)), 2310) - 340; return <g key={i} transform={`translate(${x} 850)`}><House k={i % 5} /></g>; })}
        <rect y={846} width={W} height={234} fill="#e9d3c4" /><rect y={846} width={W} height={12} fill="#c9a996" />
        {Array.from({length: 4}, (_, i) => { const x = per(i * 825 - 2 * sc, 3300) - 300; return <g key={i} transform={`translate(${x} 872)`}><Tree t={t} p={i * 0.2} /></g>; })}
        {Array.from({length: 2}, (_, i) => { const x = per(i * 1650 + 400 - 2 * sc, 3300) - 300; return <g key={i} transform={`translate(${x} 872)`}><rect x={-6} y={-420} width={12} height={420} fill={INK} /><path d="M0 -416H64" stroke={INK} strokeWidth={10} strokeLinecap="round" /><path d="M40 -410C40 -440 88 -440 88 -410Z" fill={INK} /><circle cx={64} cy={-402} r={13} fill="#fff3b0" /></g>; })}
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${per(i * 165 - 2 * sc, 2145) - 100} 862L${per(i * 165 - 2 * sc, 2145) - 190} 1080`} stroke="#c9a996" strokeWidth={5} />)}<path d="M0 940H1920" stroke="#c9a996" strokeWidth={5} />
        <rect y={1046} width={W} height={40} fill="#b9a0a8" /><rect y={1040} width={W} height={10} fill="#fff3e6" />
        <ellipse cx={900} cy={1020} rx={400} ry={24} fill={INK} opacity={0.28} />
        {/* rover */}
        <g transform={`translate(0 ${bob})`}>
          <path d={`M1130 616C${1136 + 10 * wave(t, 6)} 470 ${1128 + 22 * wave(t, 6)} 400 ${1130 + 34 * wave(t, 6)} 330`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M${1130 + 34 * wave(t, 6)} 330C${1090 + 30 * wave(t, 6)} ${322 + 8 * wave(t, 8)} ${1060 + 26 * wave(t, 6)} ${344 - 8 * wave(t, 8)} ${1024 + 24 * wave(t, 6)} 336L${1030 + 26 * wave(t, 6)} 392C${1066 + 26 * wave(t, 6)} ${398 - 8 * wave(t, 8)} ${1096 + 28 * wave(t, 6)} ${376 + 8 * wave(t, 8)} ${1131 + 27 * wave(t, 6)} 388Z`} fill="#5da56b" />
          {/* sayur di atas */}
          <g transform={`translate(0 ${2 * wave(t, 9, 0.3)})`}>
            {[[700, 566, -16], [760, 548, 6], [1010, 560, 18]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + 2 * wave(t, 9, i * 0.2)})`}>{i === 1 ? <g><path d="M-16 40C-20 -20 -12 -90 0 -130C12 -90 20 -20 16 40Z" fill="#f0e6b0" /><path d="M0 -60C-40 -100 -30 -150 -20 -170C-6 -150 0 -130 0 -100C4 -140 20 -166 36 -170C40 -140 30 -90 0 -60Z" fill="#5da56b" /></g> : <g><path d="M-30 -40C-34 10 -12 60 0 90C12 60 34 10 30 -40C18 -54 -18 -54 -30 -40Z" fill="#ff8a3d" /><path d="M0 -46C-30 -76 -30 -100 -24 -112C-8 -100 -2 -84 0 -70C4 -96 16 -110 28 -114C30 -90 20 -64 0 -46Z" fill="#4a8d5a" /></g>}</g>)}
            <circle cx={850} cy={566} r={66} fill="#86c47f" /><path d="M790 560C810 510 890 510 910 560M810 590C830 530 870 530 892 590M850 502V620" stroke="#4a8d5a" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={940} cy={572} r={50} fill="#ec5a48" /><path d="M940 530L914 518L930 540L920 556L940 546L960 556L950 540L966 518Z" fill="#4a8d5a" /><path d="M906 566A36 36 0 0 1 924 542" stroke="#ffb0a0" strokeWidth={8} strokeLinecap="round" fill="none" />
          </g>
          <path d="M640 620C640 596 656 588 676 588H1090C1150 588 1180 640 1190 710L1200 800C1200 836 1184 850 1150 850H680C652 850 640 836 640 810Z" fill="url(#bd)" /><path d="M640 780H1198L1200 800C1200 836 1184 850 1150 850H680C652 850 640 836 640 810Z" fill="#ff7a66" /><rect x={630} y={596} width={440} height={34} rx={17} fill="#ff7a66" />
          <path d="M1100 640C1136 640 1150 676 1156 716H1086C1076 716 1072 710 1072 700V660C1072 648 1082 640 1100 640Z" fill={INK} /><circle cx={1106} cy={682} r={9} fill="#8ff0e0" /><circle cx={1134} cy={686} r={9} fill="#8ff0e0" /><rect x={1099} y={673} width={14} height={18 * Math.max(0, wave(t, 2, 0.1) - 0.96) * 25} fill={INK} /><circle cx={1184} cy={762} r={13} fill="#fff3b0" /><path d="M1196 752L1420 700V850L1196 774Z" fill="#fff3b0" opacity={0.35} />
          <g transform="translate(856 712)"><circle r={50} fill="#5da56b" /><path d="M-24 24C-30 -10 -6 -28 30 -26C32 8 12 28 -18 22M-26 30L10 -8" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /></g>{[0, 1, 2].map((i) => <rect key={i} x={680} y={690 + i * 20} width={70} height={8} rx={4} fill="#c9bccb" />)}
          
        </g>
        <path d={`M815 ${846 + bob}L730 ${964 + w(0)}M815 ${846 + bob}L900 ${964 + w(1)}M1010 ${846 + bob}L1090 ${964 + w(2)}`} stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" /><circle cx={815} cy={852 + bob} r={17} fill={INK} /><circle cx={1010} cy={852 + bob} r={17} fill={INK} />
        <Wheel x={730} y={964 + w(0)} a={a} /><Wheel x={900} y={964 + w(1)} a={a} /><Wheel x={1090} y={964 + w(2)} a={a} />
        {Array.from({length: 5}, (_, i) => { const q = (i / 5 + t * 6) % 1; return <circle key={i} cx={650 - q * 160} cy={1004 - q * 30} r={8 + q * 20} fill="#fff" opacity={0.6 * Math.sin(Math.PI * q)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
