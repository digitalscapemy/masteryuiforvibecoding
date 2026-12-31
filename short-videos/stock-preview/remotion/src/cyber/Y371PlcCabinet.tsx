import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Kabinet kawalan industri: modul PLC pada rel DIN dengan LED berkelip; wayar berdenyut merah merambat dari satu modul. */
const MOD = Array.from({length: 9}, (_, i) => ({x: 180 + i * 122, k: i === 0 ? 'cpu' : i % 4 === 3 ? 'rel' : 'io'}));
const WR = (() => { const r = mulberry32(44), o: {d: string; c: string; p: number; m: number}[] = []; const C = ['#3f6fd0', '#e8c13a', '#6b7280', '#d9dde3', '#3f9f6a', '#e07b2e']; for (let i = 0; i < 40; i++) { const m = Math.floor(i / 4.45), x = 176 + i * 27.6, x2 = 176 + ((i * 17) % 40) * 27.6, y = 790 + ((i * 13) % 9) * 9; o.push({d: `M${x} 640V${730 + (i % 5) * 7}Q${x} ${y} ${x + (x2 > x ? 24 : -24)} ${y}H${x2 + (x2 > x ? -24 : 24)}Q${x2} ${y} ${x2} ${y + 34}V960`, c: C[Math.floor(r() * 6)], p: r(), m}); } return o; })();
const ON = 3;

export const Y371PlcCabinet: React.FC = () => {
  const t = useT(), hot = (m: number) => Math.min(1, pulse(t, 0.24 + Math.abs(m - ON) * 0.05, 0.1) + pulse(t, 0.46, 0.16) + pulse(t, 0.66, 0.1)) , al = Math.min(1, pulse(t, 0.46, 0.22) * 1.25);
  return (
    <AbsoluteFill style={{background: '#aab2bb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e2e6ea" /><stop offset="0.6" stopColor="#bcc4cc" /><stop offset="1" stopColor="#8f99a4" /></linearGradient><linearGradient id="dn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f5f7f9" /><stop offset="0.5" stopColor="#a5aeb8" /><stop offset="1" stopColor="#6f7984" /></linearGradient>
          <linearGradient id="md" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5b636e" /><stop offset="0.12" stopColor="#3e454f" /><stop offset="1" stopColor="#23282f" /></linearGradient><linearGradient id="lt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f3f5f7" /><stop offset="1" stopColor="#c3cad2" /></linearGradient><linearGradient id="dc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b95a0" /><stop offset="1" stopColor="#b9c1c9" /></linearGradient>
          <radialGradient id="g"><stop offset="0" stopColor="#5dffa0" stopOpacity="0.9" /><stop offset="1" stopColor="#5dffa0" stopOpacity="0" /></radialGradient><radialGradient id="r"><stop offset="0" stopColor="#ff3a46" stopOpacity="0.9" /><stop offset="1" stopColor="#ff3a46" stopOpacity="0" /></radialGradient><linearGradient id="dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7f8a96" /><stop offset="0.2" stopColor="#dfe4e9" /><stop offset="1" stopColor="#b3bcc6" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bk)" /><rect x={90} y={60} width={1300} height={980} rx={10} fill="#0e1216" opacity={0.12} />
        {[[120, 96], [1360, 96], [120, 1004], [1360, 1004]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={15} fill="#8b95a0" /><circle cx={x - 2} cy={y - 2} r={12} fill="#dfe4e9" /><path d={`M${x - 8} ${y + 4}l12 -10`} stroke="#6f7984" strokeWidth={4} /></g>)}
        {/* saluran wayar atas */}
        <rect x={140} y={130} width={1210} height={96} rx={5} fill="url(#dc)" />{Array.from({length: 50}, (_, i) => <rect key={i} x={150 + i * 24} y={138} width={11} height={80} rx={4} fill="#6f7984" opacity={0.65} />)}<path d="M140 178H1350" stroke="#dfe4e9" strokeWidth={5} opacity={0.6} />
        {/* wayar atas ke modul */}
        {MOD.map((m, i) => [18, 44, 70].map((o, k) => <path key={`${i}${k}`} d={`M${m.x + o} 226C${m.x + o - 4} 256 ${m.x + o + 6} 280 ${m.x + o} 316`} stroke={['#d23b3b', '#30363f', '#3f6fd0'][k]} strokeWidth={9} fill="none" />))}
        {/* rel DIN */}
        <rect x={120} y={452} width={1250} height={74} fill="url(#dn)" /><path d="M120 466H1370M120 512H1370" stroke="#5c6670" strokeWidth={3} opacity={0.6} />
        {/* wayar bawah */}
        {WR.map((w, i) => { const h = hot(w.m); return <g key={i} fill="none" strokeLinejoin="round"><path d={w.d} stroke="#1c2127" strokeWidth={12} opacity={0.35} transform="translate(5 7)" /><path d={w.d} stroke={w.c} strokeWidth={10} /><path d={w.d} stroke="#fff" strokeWidth={2.4} opacity={0.45} transform="translate(-2 -2)" />{h > 0.03 && <path d={w.d} stroke="#ff3a46" strokeWidth={10} strokeDasharray="46 90" strokeDashoffset={-t * 136 * 12 - i * 30} opacity={h} strokeLinecap="round" />}</g>; })}
        <rect x={140} y={920} width={1210} height={96} rx={5} fill="url(#dc)" />{Array.from({length: 50}, (_, i) => <rect key={i} x={150 + i * 24} y={928} width={11} height={80} rx={4} fill="#6f7984" opacity={0.65} />)}
        {/* modul */}
        {MOD.map((m, i) => { const h = hot(i), bad = i === ON; return <g key={i} transform={`translate(${m.x} 306)`}><rect x={8} y={12} width={112} height={344} rx={8} fill="#0e1216" opacity={0.4} /><rect width={112} height={344} rx={8} fill={m.k === 'rel' ? 'url(#lt)' : 'url(#md)'} /><path d="M4 8H108" stroke="#fff" strokeWidth={3} opacity={0.3} />
          {[0, 1, 2, 3].map((k) => <g key={k}><rect x={10 + k * 24} y={8} width={19} height={26} rx={3} fill={m.k === 'rel' ? '#8b95a0' : '#59b07c'} /><circle cx={19.5 + k * 24} cy={21} r={6} fill="#cfd6dd" /><rect x={10 + k * 24} y={310} width={19} height={26} rx={3} fill={m.k === 'rel' ? '#8b95a0' : '#59b07c'} /><circle cx={19.5 + k * 24} cy={323} r={6} fill="#cfd6dd" /></g>)}
          {m.k === 'cpu' ? <><rect x={12} y={48} width={88} height={92} rx={6} fill="#0a1512" /><path d={`M20 ${96}${Array.from({length: 13}, (_, k) => `L${20 + (k + 1) * 5.6} ${96 + 24 * wave(t, 4, k * 0.13) * (1 - al) + 26 * al * wave(t, 19, k * 0.41)}`).join('')}`} stroke={al > 0.4 ? '#ff5a62' : '#5dffa0'} strokeWidth={4} fill="none" strokeLinejoin="round" />{[0, 1].map((k) => <g key={k}><rect x={16 + k * 44} y={228} width={36} height={34} rx={4} fill="#0e1216" /><path d={`M${22 + k * 44} 250h24v-12h-6v-5h-12v5h-6z`} fill="#c9a23f" /><circle cx={22 + k * 44} cy={222} r={3.5} fill={wave(t, 15, k * 0.4) > 0 ? '#ffb03a' : '#5c4a20'} /></g>)}<circle cx={56} cy={286} r={11} fill="#c9402f" /></> : m.k === 'rel' ? <><rect x={14} y={52} width={84} height={190} rx={6} fill={bad ? '#c9402f' : '#3f6fd0'} opacity={0.9} /><rect x={24} y={64} width={64} height={76} rx={4} fill="#fff" opacity={0.25} /><rect x={36} y={156} width={40} height={64} rx={6} fill="#23282f" /><rect x={40} y={h > 0.4 && bad ? 188 : 160} width={32} height={28} rx={5} fill="#f3f5f7" /></> : null}
          {Array.from({length: m.k === 'io' ? 16 : m.k === 'cpu' ? 4 : 2}, (_, k) => { const x = m.k === 'io' ? 34 + (k % 2) * 44 : m.k === 'cpu' ? 24 + k * 21 : 38 + k * 38, y = m.k === 'io' ? 60 + Math.floor(k / 2) * 27 : m.k === 'cpu' ? 170 : 270, on = Math.sin(6.283 * (t * (2 + ((k * 5 + i * 3) % 5)) + k * 0.21 + i * 0.37)) > -0.1, rd = h > 0.35; const c = rd ? '#ff3a46' : '#5dffa0', lit = rd ? wave(t, 14, k * 0.13) > -0.2 : on; return <g key={k}>{lit && <circle cx={x} cy={y} r={19} fill={rd ? 'url(#r)' : 'url(#g)'} />}<circle cx={x} cy={y} r={6.5} fill={lit ? c : '#4b535d'} />{lit && <circle cx={x - 2} cy={y - 2} r={2.4} fill="#fff" />}</g>; })}</g>; })}
        <circle cx={MOD[ON].x + 56} cy={470} r={330} fill="url(#r)" opacity={al * (0.35 + 0.15 * wave(t, 8))} />
        {/* pintu kabinet terbuka di kanan */}
        <path d="M1470 0H1540V1080H1470Z" fill="#5c6670" /><path d="M1470 0H1480V1080H1470Z" fill="#dfe4e9" /><path d="M1540 0H1940V1080H1540Z" fill="url(#dr)" /><path d="M1580 40H1890V1040H1580Z" fill="none" stroke="#8f99a4" strokeWidth={6} /><path d="M1586 46H1884" stroke="#fff" strokeWidth={4} opacity={0.7} />{[180, 880].map((y) => <g key={y}><rect x={1492} y={y - 50} width={36} height={100} rx={8} fill="#8b95a0" /><circle cx={1510} cy={y} r={9} fill="#dfe4e9" /></g>)}
        {Array.from({length: 7}, (_, i) => <g key={i}><rect x={1640} y={800 + i * 28} width={190} height={12} rx={6} fill="#6f7984" /><rect x={1640} y={810 + i * 28} width={190} height={3} rx={1} fill="#fff" opacity={0.7} /></g>)}
        <g transform="translate(1735 190)"><path d="M0 -74L82 66H-82Z" fill="#ffc928" stroke="#23282f" strokeWidth={11} strokeLinejoin="round" /><path d="M12 -34L-20 18H4L-10 52L26 4H2Z" fill="#23282f" /></g>
        <path d="M0 0H620L200 1080H0Z" fill="#fff" opacity={0.1} />
      </svg>
    </AbsoluteFill>
  );
};
