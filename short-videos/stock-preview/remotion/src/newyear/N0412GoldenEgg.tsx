import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {ez, fr, hold, LG, lerp, RG, row, Svg} from './N0401Kit';

/** Telur emas: bahagian atas terangkat ikut garis retak zigzag, 2028 naik keluar dengan sinar berputar. */
const CX = 1180, CY = 700, RX = 250, RY = 320, ZN = 11;
const Z = (() => { const r = mulberry32(7); return Array.from({length: ZN + 1}, (_, i) => { const x = -RX * 0.985 + (i / ZN) * 2 * RX * 0.985; return [x, (i % 2 ? -34 : 26) + (r() - 0.5) * 16]; }); })();
const zz = Z.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(0)} ${p[1].toFixed(0)}`).join('');
const SP = (() => { const r = mulberry32(17); return Array.from({length: 60}, () => [r() * TAU, 0.3 + r() * 0.7, r(), 1 + Math.floor(r() * 2), 2 + r() * 5]); })();
export const N0412GoldenEgg: React.FC = () => {
  const t = fr(useT() + 0.5), cr = hold(t, 0.05, 0.16, 0.9, 0.99), o = hold(t, 0.15, 0.34, 0.78, 0.92), up = hold(t, 0.2, 0.42, 0.74, 0.88), sk = t < 0.18 ? 2.2 * wave(t, 40) * ez(t, 0.02, 0.06) * (1 - ez(t, 0.14, 0.18)) : 0;
  const top = `${zz}L${RX * 0.985} 0A${RX} ${RY * 1.18} 0 0 0 ${-RX * 0.985} 0Z`, bot = `${zz}A${RX} ${RY * 0.86} 0 0 1 ${-RX * 0.985} 0Z`;
  return (
    <Svg bg="#06261f">
      <defs>
        <RG i="bg" s={['#17644f', '#0b3d31@0.5', '#031a14']} c={[0.66, 0.5, 0.8]} /><RG i="eg" s={['#fff8d0', '#f7cf5c@0.3', '#d1921b@0.66', '#6e4206']} c={[0.34, 0.26, 0.86]} /><RG i="eg2" s={['#ffe890', '#e0a52a@0.45', '#8a5509@0.85', '#4b2c03']} c={[0.34, -0.1, 1.1]} />
        <RG i="gl" s={['#fff3b8/0.95', '#ffd65c/0.45@0.35', '#ffd65c/0']} /><LG i="au" s={['#fffbe0', '#ffd65c@0.45', '#c27a0c']} /><RG i="vl" s={['#2b8f72', '#0e5542@0.6', '#062c22']} c={[0.5, 0.2, 0.8]} /><LG i="ray" s={['#ffe79a/0.5', '#ffe79a/0']} v={[CX, 560, CX, -300]} u />
      </defs>
      <rect width={1920} height={1080} fill="url(#bg)" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 - 60} -20C${i * 240 + 30} 300 ${i * 240 - 90} 600 ${i * 240 + 20} 900`} stroke="#0a3328" strokeWidth={70} fill="none" opacity={0.45} />)}
      <g opacity={o} transform={`translate(${CX} 560)`}>{Array.from({length: 18}, (_, i) => <path key={i} d="M0 0L-60 -900H60Z" fill="url(#ray2)" transform={`rotate(${i * 20 + 20 * t * 2})`} />)}</g><LG i="ray2" s={['#ffe79a/0.5', '#ffe79a/0']} v={[0, 0, 0, -820]} u />
      <circle cx={CX} cy={600} r={620} fill="url(#gl)" opacity={o * 0.8} />
      <path d={`M560 1080Q600 880 880 850Q${CX} 800 1660 850Q1900 880 1960 1080Z`} fill="url(#vl)" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${640 + i * 50} 1080Q${760 + i * 70} ${900 + i * 8} ${1000 + i * 60} ${880 + i * 14}M${1900 - i * 50} 1080Q${1780 - i * 70} ${900 + i * 8} ${1540 - i * 60} ${880 + i * 14}`} stroke={i % 2 ? '#3fae8d' : '#04241b'} strokeOpacity={0.4} strokeWidth={9} fill="none" />)}
      <ellipse cx={CX} cy={948} rx={290} ry={44} fill="#02120d" opacity={0.6} />
      <g transform={`translate(${CX} ${CY}) rotate(${sk} 0 260)`}>
        <ellipse rx={RX * 0.97} ry={60} fill="#5a3504" opacity={o} /><ellipse rx={RX * 0.9} ry={48} fill="#fff1b0" opacity={o} />
      </g>
      {row('F', '2028', CX, lerp(620, 250, up), lerp(60, 190, up), lerp(90, 300, up), lerp(6, 22, up)).map((g) => <g key={g.i} fillRule="evenodd" opacity={Math.min(1, up * 4)}>{[12, 9, 6, 3].map((k) => <path key={k} d={g.d} fill="#8a5206" transform={`translate(${k * 0.5} ${k})`} />)}<path d={g.d} fill="url(#au)" stroke="#fff9dc" strokeWidth={2} /></g>)}
      <g transform={`translate(${CX} ${CY}) rotate(${sk} 0 260)`}>
        <path d={bot} fill="url(#eg2)" /><path d={zz} stroke="#fff6cf" strokeWidth={7} fill="none" opacity={o} /><path d="M-196 66Q-182 140 -138 186" stroke="#fff3c0" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.5} />
        <g transform={`translate(${o * 262} ${-o * 100 + o * o * 190}) rotate(${o * 104} ${RX * 0.6} 0)`}><path d={top} fill="url(#eg)" /><ellipse cx={-80} cy={-230} rx={54} ry={84} fill="#fff" opacity={0.55} transform="rotate(28 -80 -230)" /><path d={zz} stroke="#8a5a10" strokeWidth={6} fill="none" opacity={0.8} /></g>
        {o < 0.02 && <path d={zz} pathLength={1} strokeDasharray={`${cr} 2`} stroke="#fff6cf" strokeWidth={9} fill="none" />}
      </g>
      {SP.map(([a, r, p, k, s], i) => { const u = fr(p + t * k), R0 = 120 + 620 * r * u; return <path key={i} d={`M0 ${-s * 2.4}L${s * 0.5} ${-s * 0.5}L${s * 2.4} 0L${s * 0.5} ${s * 0.5}L0 ${s * 2.4}L${-s * 0.5} ${s * 0.5}L${-s * 2.4} 0L${-s * 0.5} ${-s * 0.5}Z`} transform={`translate(${CX + R0 * Math.cos(a)} ${560 + R0 * Math.sin(a) * 0.8 - 60 * u})`} fill="#fff0b0" opacity={o * Math.sin(Math.PI * u)} />; })}
    </Svg>
  );
};
