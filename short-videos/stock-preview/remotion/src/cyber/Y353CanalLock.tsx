import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Keratan rentas pintu air terusan: kebuk diisi dan dikosongkan, kapal naik turun, injap merah terbuka sendiri. */
const LO = 690, HI = 440;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

export const Y353CanalLock: React.FC = () => {
  const t = useT(), f = ss(0.1, 0.42, t) - ss(0.6, 0.92, t), lv = LO + (HI - LO) * f, fill = Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 0.08) / 0.36)) * Math.PI)), drain = Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 0.58) / 0.36)) * Math.PI));
  const surf = (x1: number, x2: number, y: number, a: number) => Array.from({length: 25}, (_, i) => { const x = x1 + ((x2 - x1) * i) / 24; return `${x.toFixed(0)} ${(y + a * Math.sin(x / 60 + TAU * 3 * t) + a * 0.6 * Math.sin(x / 31 - TAU * 4 * t)).toFixed(1)}`; }).join('L');
  const Water: React.FC<{x1: number; x2: number; y: number; a?: number}> = ({x1, x2, y, a = 4}) => <g><path d={`M${surf(x1, x2, y, a)}L${x2} 850H${x1}Z`} fill="url(#wt)" /><path d={`M${surf(x1, x2, y, a)}`} fill="none" stroke="#e6fbff" strokeWidth={7} /></g>;
  const Gate: React.FC<{x: number; hot: number}> = ({x, hot}) => <g><rect x={x - 21} y={350} width={42} height={500} fill="#5d6b7d" /><rect x={x - 21} y={350} width={12} height={500} fill="#93a4b8" />{Array.from({length: 8}, (_, i) => <rect key={i} x={x - 27} y={372 + i * 58} width={54} height={12} rx={4} fill="#3c4858" />)}<rect x={x - 60} y={318} width={120} height={40} rx={8} fill="#3c4858" /><rect x={x - 52} y={288} width={104} height={34} rx={8} fill={hot > 0.15 ? '#ff4b4b' : '#4cc98f'} /><circle cx={x} cy={305} r={10} fill="#fff" opacity={0.6 + 0.4 * wave(t, 8)} /></g>;
  const cx = 960, by = lv;
  return (
    <AbsoluteFill style={{background: '#cfe5ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8d3e6" /><stop offset="1" stopColor="#f3efe2" /></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fb0d2" /><stop offset="1" stopColor="#1c5f8a" /></linearGradient><linearGradient id="cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c3cad2" /><stop offset="1" stopColor="#8b95a1" /></linearGradient><pattern id="hc" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="20" height="20" fill="#a5aeb9" /><rect width="3" height="20" fill="#7f8995" /></pattern><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e2574a" /><stop offset="1" stopColor="#93291f" /></linearGradient></defs>
        <rect width={W} height={720} fill="url(#sk)" />
        {[[260, 120, 1, 0], [1360, 90, 1.25, 0.4], [1740, 190, 0.8, 0.7]].map(([x, y, s, q], i) => <g key={i} transform={`translate(${x + 46 * wave(t, 1, q)} ${y}) scale(${s})`} fill="#fff" opacity={0.9}><ellipse rx={130} ry={24} /><circle cx={-36} cy={-20} r={38} /><circle cx={26} cy={-30} r={50} /></g>)}
        <path d="M-20 440C200 360 420 420 660 400S1100 350 1330 410S1700 400 1940 380V860H-20Z" fill="#a9c9b4" /><path d="M-20 520C260 460 520 500 760 480S1240 450 1500 500S1780 490 1940 470V860H-20Z" fill="#86b094" />{Array.from({length: 17}, (_, i) => <g key={i} transform={`translate(${i * 122 + 20} ${470 + ((i * 37) % 40)})`}><path d="M0 -66C24 -40 24 -6 0 0C-24 -6 -24 -40 0 -66Z" fill={i % 2 ? '#5f9674' : '#6fa583'} /></g>)}
        {/* menara kawalan */}
        <path d="M1440 330V170H1600V330Z" fill="#f4f1e8" /><path d="M1420 176H1620L1600 128H1440Z" fill="#3c5a78" /><path d="M1456 196H1584V250H1456Z" fill={fill + drain > 0.2 ? '#ffb3a8' : '#bfe4f5'} /><path d="M1520 196V250" stroke="#f4f1e8" strokeWidth={8} /><path d="M1520 128V70" stroke="#3c5a78" strokeWidth={7} /><circle cx={1520} cy={64} r={11} fill="#ff4b4b" opacity={0.5 + 0.5 * wave(t, 6)} />{[0, 1, 2].map((i) => { const k = (t * 5 + i / 3) % 1; return <path key={i} d={`M${1520 - 30 - k * 60} ${64 + 20 + k * 30}A${36 + k * 66} ${36 + k * 66} 0 0 1 ${1520 - 30 - k * 60} ${64 - 20 - k * 30}M${1520 + 30 + k * 60} ${64 + 20 + k * 30}A${36 + k * 66} ${36 + k * 66} 0 0 0 ${1520 + 30 + k * 60} ${64 - 20 - k * 30}`} fill="none" stroke="#ff4b4b" strokeWidth={6} opacity={Math.sin(Math.PI * k) * 0.8} strokeLinecap="round" />; })}
        {/* air: hulu kiri, kebuk, hilir kanan */}
        <Water x1={-20} x2={480} y={HI} /><Water x1={480} x2={1440} y={lv} a={4 + 5 * (fill + drain)} /><Water x1={1440} x2={1940} y={LO} />
        {/* kapal */}
        <g transform={`translate(${cx} ${by}) rotate(${0.7 * wave(t, 2) * (1 + fill + drain)})`}>
          <path d="M-350 -62H350L300 62Q296 74 276 74H-300Q-322 74 -328 56Z" fill="url(#hl)" /><path d="M-342 -38H340L334 -22H-338Z" fill="#fff" opacity={0.9} /><path d="M-331 30H314L300 62Q296 74 276 74H-300Q-322 74 -328 56Z" fill="#2d3947" />
          {[0, 1, 2, 3, 4].map((i) => [0, 1].map((j) => (j && i === 4 ? null : <g key={`${i}${j}`}><rect x={-160 + i * 92} y={-114 - j * 52} width={88} height={50} fill={['#3f8fd0', '#f0a33c', '#4cb08a', '#d9d4c5', '#8a6fc0'][(i * 2 + j) % 5]} /><path d={Array.from({length: 7}, (_, k) => `M${-150 + i * 92 + k * 11.4} ${-108 - j * 52}v38`).join('')} stroke="#1b2733" strokeWidth={3} opacity={0.35} /></g>)))}
          <path d="M-320 -62V-190H-200V-62Z" fill="#f7f7f2" /><path d="M-332 -190H-188V-206H-332Z" fill="#2d3947" /><path d="M-308 -172H-212V-140H-308Z" fill="#9fd6ee" /><path d="M-284 -206V-256H-254V-206Z" fill="#e2574a" /><path d="M-284 -240H-254" stroke="#fff" strokeWidth={9} />{[0, 1, 2].map((i) => <circle key={i} cx={-300 + i * 40} cy={-96} r={10} fill="#5d8fb0" />)}</g>
        {/* air di hadapan kapal: jalur lut sinar */}
        <path d={`M${surf(502, 1418, lv, 4)}L1418 850H502Z`} fill="#2f86b0" opacity={0.34} />
        {/* konkrit keratan */}
        <path d="M-20 850H1940V1100H-20Z" fill="url(#hc)" /><path d="M-20 850H1940" stroke="#5d6b7d" strokeWidth={9} />
        {/* saluran bawah */}
        <path d="M300 850V930H620V850M1300 850V930H1620V850" fill="none" stroke="#5d6b7d" strokeWidth={66} strokeLinejoin="round" /><path d="M300 846V930H620V846M1300 846V930H1620V846" fill="none" stroke="#2f86b0" strokeWidth={50} strokeLinejoin="round" />
        {[['M300 846V930H620V846', fill], ['M1300 846V930H1620V846', drain]].map(([d, a], i) => <path key={i} d={d as string} fill="none" stroke="#dff6ff" strokeWidth={11} strokeDasharray="26 34" strokeDashoffset={-t * 60 * 20} opacity={a as number} strokeLinejoin="round" />)}
        {[[460, fill], [1460, drain]].map(([x, a], i) => <g key={i} transform={`translate(${x} 930)`}><circle r={74} fill={+a > 0.1 ? '#ff4b4b' : '#4cc98f'} opacity={0.3 + 0.25 * wave(t, 6) * +a} /><circle r={50} fill="#f4f1e8" stroke="#3c4858" strokeWidth={9} /><g transform={`rotate(${90 * (i ? ss(0.56, 0.62, t) - ss(0.9, 0.96, t) : ss(0.06, 0.12, t) - ss(0.42, 0.48, t))})`}><path d="M0 -36V36" stroke={+a > 0.1 ? '#ff4b4b' : '#4cc98f'} strokeWidth={17} strokeLinecap="round" /></g></g>)}
        {/* gelembung ketika mengisi */}
        {Array.from({length: 26}, (_, i) => { const k = (t * 6 + i * 0.37) % 1, x = (i % 2 ? 620 : 1300) + Math.sin(i * 5 + k * 5) * 50, y = 846 - k * (846 - lv); return <circle key={i} cx={x} cy={y} r={(4 + (i % 4) * 3) * Math.sin(Math.PI * k)} fill="#e6fbff" opacity={0.8 * (i % 2 ? fill : drain)} />; })}
        {/* tembok tepi + pintu */}
        <Gate x={480} hot={fill} /><Gate x={1440} hot={drain} />
        {/* tolok aras di dinding */}
        <g><rect x={536} y={400} width={36} height={420} rx={8} fill="#fff" stroke="#3c4858" strokeWidth={5} />{Array.from({length: 14}, (_, i) => <rect key={i} x={536} y={414 + i * 28} width={i % 2 ? 18 : 28} height={12} fill={i % 2 ? '#3c4858' : '#e2574a'} />)}<path d={`M604 ${lv}l-28 -17v34Z`} fill="#ffcf3f" stroke="#3c4858" strokeWidth={5} strokeLinejoin="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
