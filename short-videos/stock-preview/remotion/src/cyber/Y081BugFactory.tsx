import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const IN = '#0f1b30', GAP = 360, BY = 770, ST = [360, 780, 1200, 1620];
const OR = '#ff8a2e', NV = '#22385e', LT = '#5b7fb5';
/** Kilang malware: sawat bergerak satu petak, empat stesen menambah badan, kaki, mata dan cap pada robot pepijat. */
export const Y081BugFactory: React.FC = () => {
  const t = useT(), K = 4, q = t * K, n = Math.floor(q), f = q - n, mv = f < 0.4 ? 0 : (() => { const k = (f - 0.4) / 0.6; return k * k * (3 - 2 * k); })(), pr = f < 0.4 ? Math.sin((f / 0.4) * Math.PI) ** 0.7 : 0, hit = pulse(f, 0.2, 0.05), GP = 420, sh = mv * GP;
  const Bug: React.FC<{s: number; x: number}> = ({s, x}) => (
    <g transform={`translate(${x} ${BY - 6})`} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-92} y={-14} width={184} height={16} rx={5} fill={LT} stroke={IN} strokeWidth={6} />
      {s >= 2 && [-1, 1].map((d) => [0, 1, 2].map((k) => <path key={`${d}${k}`} d={`M${d * (18 + k * 20)} -46L${d * (56 + k * 20)} ${-72 + k * 10}L${d * (70 + k * 14)} -16`} stroke={IN} strokeWidth={11} fill="none" />))}
      {s >= 1 && <><path d="M-72 -46C-72 -112 -36 -132 0 -132S72 -112 72 -46Q72 -26 50 -26H-50Q-72 -26 -72 -46Z" fill={s >= 4 ? '#e8303a' : OR} stroke={IN} strokeWidth={9} /><path d="M26 -128C58 -118 72 -96 72 -46Q72 -26 50 -26H30C46 -60 46 -100 26 -128Z" fill={s >= 4 ? '#a81624' : '#cf5f12'} /><path d="M-54 -72C-52 -98 -36 -112 -20 -116" stroke="#ffe3c0" strokeWidth={9} fill="none" /></>}
      {s >= 3 && <>{[-1, 1].map((d) => <g key={d}><path d={`M${d * 24} -128Q${d * 34} -164 ${d * 54} -168`} stroke={IN} strokeWidth={8} fill="none" /><circle cx={d * 56} cy={-168} r={10} fill="#ffd84a" stroke={IN} strokeWidth={5} /><circle cx={d * 24} cy={-84} r={19} fill="#fff" stroke={IN} strokeWidth={7} /><circle cx={d * 24} cy={-82} r={8} fill={s >= 4 ? '#e8303a' : IN} /></g>)}<path d="M-26 -48L-14 -56L0 -46L14 -56L26 -48" stroke={IN} strokeWidth={7} fill="none" /></>}
      {s >= 4 && <path d="M0 -122V-108M-6 -30h12" stroke="#ffd84a" strokeWidth={7} />}
    </g>);
  return (
    <AbsoluteFill style={{background: '#16233f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2947" /><stop offset="1" stopColor="#3a5684" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffb45c" stopOpacity="0.6" /><stop offset="1" stopColor="#ff8a2e" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* siluet kilang, gear, paip */}
        {[[150, 380, 150, 1], [1010, 330, 110, -1], [1760, 400, 170, 1], [560, 300, 80, -1]].map(([x, y, q2, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${s * t * 90})`} opacity={0.5}>{Array.from({length: 12}, (_, k) => <rect key={k} x={-14} y={-q2 - 18} width={28} height={40} rx={5} fill="#2c4470" transform={`rotate(${k * 30})`} />)}<circle r={q2} fill="#2c4470" /><circle r={q2 * 0.62} fill="#1f3256" />{[0, 90].map((a) => <rect key={a} x={-q2 * 0.7} y={-11} width={q2 * 1.4} height={22} fill="#2c4470" transform={`rotate(${a})`} />)}<circle r={q2 * 0.24} fill="#4a6aa0" /></g>)}
        <path d="M0 250H260V120H700V210H1080V90H1500V230H1920" stroke={IN} strokeWidth={52} fill="none" strokeLinejoin="round" /><path d="M0 250H260V120H700V210H1080V90H1500V230H1920" stroke={LT} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d="M0 241H251V111H709V201H1071V81H1509V221H1920" stroke="#a9c6ee" strokeWidth={6} fill="none" opacity={0.6} /><path d="M0 250H260V120H700V210H1080V90H1500V230H1920" stroke={OR} strokeWidth={12} fill="none" strokeDasharray="50 190" strokeDashoffset={-t * 960} strokeLinecap="round" />{[[260, 185], [700, 165], [1080, 150], [1500, 160]].map(([x, y]) => <rect key={x} x={x - 32} y={y - 16} width={64} height={32} rx={7} fill="#7f9fd0" stroke={IN} strokeWidth={8} />)}
        {/* stesen */}
        {ST.map((x, i) => { const y = 430 + 190 * pr * (i === 1 ? 0.86 : 1); return (
          <g key={x} strokeLinejoin="round"><circle cx={x} cy={BY - 60} r={260} fill="url(#gl)" opacity={0.35 + 0.65 * hit} />
            <rect x={x - 130} y={330} width={260} height={96} rx={16} fill={NV} stroke={IN} strokeWidth={11} /><rect x={x - 112} y={346} width={110} height={12} rx={6} fill="#8fb2e6" opacity={0.6} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={x - 86 + k * 34} cy={392} r={11} fill={k <= i ? (wave(t, 8, k * 0.2) > -0.3 ? '#ffd84a' : '#c98a1e') : '#3a5684'} stroke={IN} strokeWidth={5} />)}<rect x={x + 64} y={352} width={46} height={52} rx={8} fill={hit > 0.3 ? '#7dffb0' : '#e8303a'} stroke={IN} strokeWidth={6} />
            <rect x={x - 24} y={420} width={48} height={y - 400} fill="#c3d4ec" stroke={IN} strokeWidth={9} /><rect x={x - 16} y={424} width={12} height={y - 412} fill="#fff" opacity={0.7} />
            {i === 0 && <><path d={`M${x - 90} ${y}H${x + 90}V${y + 62}Q${x} ${y - 26} ${x - 90} ${y + 62}Z`} fill={OR} stroke={IN} strokeWidth={10} /></>}
            {i === 1 && <>{[-1, 1].map((s) => <path key={s} d={`M${x} ${y + 10}L${x + s * 92} ${y + 34}L${x + s * (74 - 26 * hit)} ${y + 108}`} stroke={IN} strokeWidth={30} fill="none" strokeLinecap="round" />)}{[-1, 1].map((s) => <path key={s} d={`M${x} ${y + 10}L${x + s * 92} ${y + 34}L${x + s * (74 - 26 * hit)} ${y + 108}`} stroke={OR} strokeWidth={14} fill="none" strokeLinecap="round" />)}<circle cx={x} cy={y + 10} r={30} fill={LT} stroke={IN} strokeWidth={9} /></>}
            {i === 2 && <><rect x={x - 62} y={y - 6} width={124} height={44} rx={10} fill={OR} stroke={IN} strokeWidth={10} />{[-24, 24].map((k) => <path key={k} d={`M${x + k - 14} ${y + 38}h28l-6 34h-16Z`} fill="#c3d4ec" stroke={IN} strokeWidth={7} />)}{pr > 0.8 && [-24, 24].map((k) => <circle key={k} cx={x + k} cy={y + 74} r={30} fill="#fff3b0" opacity={(pr - 0.8) * 4} />)}</>}
            {i === 3 && <><path d={`M${x - 82} ${y - 4}H${x + 82}L${x + 70} ${y + 54}H${x - 70}Z`} fill="#e8303a" stroke={IN} strokeWidth={10} /><rect x={x - 74} y={y + 50} width={148} height={14} rx={5} fill="#7a0f1c" stroke={IN} strokeWidth={6} /></>}
            {hit > 0.04 && Array.from({length: 8}, (_, k) => { const a = -0.3 - (k / 7) * 2.5, d = 60 + 130 * Math.min(1, Math.max(0, (f - 0.14) / 0.2)); return <path key={k} d={`M${x + Math.cos(a) * d} ${BY - 90 + Math.sin(a) * d * 0.7}l${Math.cos(a) * 26} ${Math.sin(a) * 26}`} stroke={k % 2 ? '#ffd84a' : '#fff'} strokeWidth={8 * hit} strokeLinecap="round" />; })}
          </g>); })}
        {/* produk: indeks stesen; kedudukan bergerak kanan */}
        {[-2, -1, 0, 1, 2, 3, 4].map((i) => { const x = ST[0] + i * GP + sh, done = i + (f > 0.2 ? 1 : 0); return <Bug key={i} x={x} s={Math.max(0, Math.min(4, done))} />; })}
        {/* sawat */}
        <rect x={-40} y={BY - 4} width={2000} height={86} rx={43} fill="#2c3b58" stroke={IN} strokeWidth={11} /><path d={`M-40 ${BY + 6}H1960`} stroke="#7f9fd0" strokeWidth={8} strokeDasharray="42 18" strokeDashoffset={-(n * GP + sh)} />{Array.from({length: 15}, (_, i) => <g key={i} transform={`translate(${30 + i * 134} ${BY + 42}) rotate(${((n * GP + sh) / (TAU * 27)) * 360 * 0 + (n + mv) * 360})`}><circle r={27} fill="#7f9fd0" stroke={IN} strokeWidth={8} /><path d="M-15 0H15M0 -15V15" stroke={IN} strokeWidth={7} /></g>)}
        <rect y={BY + 96} width={W} height={300} fill="#101c33" /><path d={`M0 ${BY + 96}H1920`} stroke={OR} strokeWidth={8} />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${i * 96 - 30} ${BY + 150}h52l-40 60h-52Z`} fill={OR} opacity={0.75} />)}{[[180], [900], [1640]].map(([x]) => <rect key={x} x={x} y={BY + 78} width={44} height={150} fill="#2c3b58" stroke={IN} strokeWidth={8} />)}
        <rect width={0} height={0} strokeWidth={GAP} />
      </svg>
    </AbsoluteFill>
  );
};
