import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, mix, pl, seq, Sv} from './P0601StartCorral';

const LP = 2400, hf = (x: number, k: number) => { const u = (x / LP) * TAU; return k === 2 ? 150 * Math.sin(u) + 86 * Math.sin(2 * u + 1) + 44 * Math.sin(5 * u + 0.6) + 14 * Math.sin(11 * u) : k === 1 ? 110 * Math.sin(u + 2) + 70 * Math.sin(3 * u) + 26 * Math.sin(7 * u + 1) : 90 * Math.sin(u + 4) + 60 * Math.sin(2 * u + 2) + 30 * Math.sin(6 * u); };
/** Profil ketinggian laluan: graf berlapis mengalir, penanda kekal di tengah. */
export const P0662ElevationProfile: React.FC = () => {
  const t = useT(), mx = 760, B = [470, 560, 690], area = (k: number, off: number) => seq(121, (i) => { const x = i * 16; return [x, B[k] - hf(x + off, k)]; });
  const off2 = t * LP, line = area(2, off2), my = B[2] - hf(mx + off2, 2), sl = Math.atan2(-(hf(mx + off2 + 8, 2) - hf(mx + off2 - 8, 2)), 16), g = Math.abs(sl);
  return (
    <Sv bg="#082b33">
      <defs><G id="b" s={[[0, '#0c3b45'], [1, '#05191f']]} /><G id="a0" s={[[0, '#1d6a72', 0.7], [1, '#0c3b45', 0]]} /><G id="a1" s={[[0, '#23909a', 0.7], [1, '#0f4750', 0.05]]} /><linearGradient id="a2" gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={400} y2={960}><stop offset={0} stopColor="#ffd34d" /><stop offset={0.28} stopColor="#54d3b4" /><stop offset={1} stopColor="#0e5f63" stopOpacity={0.35} /></linearGradient><G id="h" r s={[[0, '#fff3c0', 0.9], [1, '#ffd34d', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(8, (i) => <path key={i} d={`M0 ${300 + i * 84}H${W}`} stroke="#8fe0dc" strokeWidth={1.5} opacity={0.14} strokeDasharray="4 12" />)}
      {[0, 1].map((k) => <path key={k} d={pl(area(k, t * LP)).replace('Z', '') + `L${W} 960L0 960Z`} fill={`url(#a${k})`} transform={`translate(0 ${k * 10})`} />)}
      <path d={pl(line).replace('Z', '') + `L${W} 960L0 960Z`} fill="url(#a2)" opacity={0.95} />
      {/* bar kecerunan dalam graf */}
      {seq(49, (i) => { const s = 40, x0 = i * s - fr(off2 / (s * 1)) * s, y = B[2] - hf(x0 + off2, 2), sp = (hf(x0 + off2 + 20, 2) - hf(x0 + off2 - 20, 2)) / 40; return <rect key={i} x={x0 - 13} y={y + 16} width={26} height={Math.max(0, 946 - y)} rx={4} fill={sp > 0.35 ? '#ff7a4a' : sp > 0 ? '#ffd34d' : '#7ff0cf'} opacity={0.2 + Math.min(0.35, Math.abs(sp) * 0.5)} />; })}
      <path d={pl(line, false)} stroke="#04151a" strokeWidth={16} fill="none" opacity={0.35} transform="translate(0 8)" /><path d={pl(line, false)} stroke="#fff8dc" strokeWidth={9} fill="none" strokeLinejoin="round" />
      <path d={pl(line.slice(0, 48), false)} stroke="#ffb31a" strokeWidth={9} fill="none" strokeLinejoin="round" />
      <path d={`M${mx} ${my}V960`} stroke="#fff" strokeWidth={3} strokeDasharray="8 8" opacity={0.6} /><circle cx={mx} cy={my} r={74 + 10 * wave(t, 6)} fill="url(#h)" opacity={0.7} /><circle cx={mx} cy={my} r={23} fill="#fff" /><circle cx={mx} cy={my} r={14} fill="#ff7a4a" />
      {/* label bendera + tolok kecerunan */}
      <g transform={`translate(${mx} ${my - 60})`}><path d="M0 24L-16 0H-92Q-106 0 -106 -14V-92Q-106 -106 -92 -106H92Q106 -106 106 -92V-14Q106 0 92 0H16Z" fill="#fff" /><path d="M-58 -28A58 58 0 0 1 58 -28" stroke="#d6e6e8" strokeWidth={15} fill="none" strokeLinecap="round" transform="translate(0 8)" /><path d={`M0 -20L${-Math.sin(sl) * 0 + Math.cos(-Math.PI / 2 + sl * -1.5) * 48} ${-20 + Math.sin(-Math.PI / 2 + sl * -1.5) * 48}`} stroke={mix('#1f9a8c', '#ff5a3c', Math.min(1, g * 1.6))} strokeWidth={9} strokeLinecap="round" /><circle cy={-20} r={9} fill="#0c3b45" /></g>
      {/* paksi jarak + stesen bulat */}
      <rect y={958} width={W} height={122} fill="#04151a" opacity={0.55} /><path d={`M0 960H${W}`} stroke="#8fe0dc" strokeWidth={4} />
      {seq(13, (i) => { const x = i * 200 - fr(off2 / 200) * 200, id = (Math.floor(off2 / 200) + i) % 12; return <g key={i}><path d={`M${x} 960v${id % 3 ? 16 : 30}`} stroke="#8fe0dc" strokeWidth={4} />{id % 3 === 0 && <g transform={`translate(${x} 1022)`}><circle r={24} fill={['#ffd34d', '#54d3b4', '#ff7a4a', '#7cc4ff'][(id / 3) % 4]} />{id % 2 ? <path d="M0 -13C9 -2 10 4 10 6A10 10 0 0 1 -10 6C-10 4 -9 -2 0 -13Z" fill="#fff" /> : <path d="M-7 12V-12L10 -5L-7 2" stroke="#fff" strokeWidth={5} fill="none" strokeLinejoin="round" />}</g>}</g>; })}
    </Sv>
  );
};
