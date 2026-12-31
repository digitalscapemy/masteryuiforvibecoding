import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Hantu comel (malware tanpa fail) keluar dari skrin komputer, terapung mengelilingi bilik malam, kemudian menyelinap masuk semula. */
export const Y073GhostScreen: React.FC = () => {
  const t = useT(), u = (t + 0.42) % 1, o = ss(0.04, 0.3, u) - ss(0.72, 0.96, u), SX = 640, SY = 470;
  const gx = SX + 560 * o + wave(t, 2) * 40 * o, gy = SY + 10 - 150 * Math.sin(Math.PI * o * 0.75) + wave(t, 3, 0.2) * 22 * o, s = 0.16 + 1.02 * o, fl = 0.9 + 0.1 * wave(t, 9) * wave(t, 4);
  const hem = (y: number, a: number) => Array.from({length: 25}, (_, i) => { const x = 130 - i * 10.83; return `${x.toFixed(1)} ${(y + Math.sin(i * 0.78 + t * 6.283 * 4) * a).toFixed(1)}`; }).join('L');
  const tail = (k: number) => { const x = SX + (gx - SX) * k, y = SY + (gy + 60 * s - SY) * k + Math.sin(k * 7 + t * 6.283 * 3) * 26 * k * (1 - k) * 4; return [x, y]; };
  return (
    <AbsoluteFill style={{background: '#1c2350'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a4488" /><stop offset="1" stopColor="#1a1f48" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#a8c8ff" stopOpacity="0.75" /><stop offset="1" stopColor="#7fa8ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="gh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#dcd6ff" /><stop offset="1" stopColor="#a9a4f5" stopOpacity="0.75" /></linearGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1538" /><stop offset="1" stopColor="#4a57a8" /></linearGradient>
          <linearGradient id="ds" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a6fa8" /><stop offset="1" stopColor="#4d3a6b" /></linearGradient>
          <radialGradient id="sc"><stop offset="0" stopColor="#eaf4ff" /><stop offset="1" stopColor="#6f9af0" /></radialGradient>
          <clipPath id="wn"><rect x={1330} y={120} width={430} height={420} rx={12} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 40}, (_, i) => <path key={i} d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" fill="#8f9ae0" opacity={0.2} transform={`translate(${(i % 10) * 200 + (Math.floor(i / 10) % 2) * 100} ${90 + Math.floor(i / 10) * 190})`} />)}
        {/* tingkap */}
        <g clipPath="url(#wn)"><rect x={1330} y={120} width={430} height={420} fill="url(#sk)" /><circle cx={1640} cy={230} r={54} fill="#fff3cf" /><circle cx={1662} cy={216} r={48} fill="#141b45" />{Array.from({length: 16}, (_, i) => <circle key={i} cx={1340 + ((i * 97) % 410)} cy={136 + ((i * 53) % 260)} r={2 + (i % 2)} fill="#fff" opacity={0.6 + 0.4 * wave(t, 1 + (i % 3), i * 0.19)} />)}<path d="M1330 540V440L1390 410V460L1440 380L1500 450V420H1560V470L1620 400L1680 460L1760 430V540Z" fill="#1a214f" /></g><rect x={1330} y={120} width={430} height={420} rx={12} fill="none" stroke="#c9b8f0" strokeWidth={20} /><path d="M1545 120V540M1330 330H1760" stroke="#c9b8f0" strokeWidth={12} /><rect x={1306} y={540} width={478} height={26} rx={9} fill="#e0d4ff" />
        {[[1270, 1], [1820, -1]].map(([x, s]) => <path key={x} d={`M${x} 90C${x + s * 70} 200 ${x + s * (60 + wave(t, 1, s * 0.1) * 12)} 420 ${x + s * (10 + wave(t, 1, s * 0.2) * 16)} 640H${x - s * 70}V90Z`} fill="#6f5fc0" />)}<rect x={1200} y={76} width={690} height={18} rx={9} fill="#c9b8f0" />
        {/* rak buku */}
        <rect x={60} y={250} width={270} height={18} rx={6} fill="#c9b8f0" />{[[80, 34, 110, '#ff9ab8'], [118, 28, 130, '#7fd8e8'], [150, 38, 96, '#ffd27a'], [192, 30, 122, '#a98bf0']].map(([x, w, h, c]) => <rect key={x as number} x={x} y={250 - (h as number)} width={w} height={h} rx={5} fill={c as string} />)}<g transform="translate(272 250)"><path d="M-24 -40H24L18 0H-18Z" fill="#ff9ab8" />{[-34, -10, 14, 36].map((a, i) => <path key={a} d="M0 -38C-12 -70 -8 -96 0 -110C8 -96 12 -70 0 -38Z" fill="#6fcf9a" transform={`rotate(${a + wave(t, 1, i * 0.2) * 3} 0 -38)`} />)}</g>
        <circle cx={SX} cy={SY} r={620} fill="url(#gl)" opacity={0.5 * fl} />
        {/* meja */}
        <rect y={810} width={W} height={270} fill="url(#ds)" /><rect y={810} width={W} height={12} fill="#c9b0e8" /><ellipse cx={SX} cy={850} rx={480} ry={40} fill="url(#gl)" opacity={0.7 * fl} />
        {/* monitor */}
        <path d={`M${SX - 60} 720H${SX + 60}L${SX + 84} 812H${SX - 84}Z`} fill="#8f9ae0" /><rect x={SX - 160} y={804} width={320} height={22} rx={11} fill="#c5cdf8" />
        <rect x={SX - 340} y={250} width={680} height={476} rx={36} fill="#c5cdf8" /><rect x={SX - 340} y={250} width={680} height={476} rx={36} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} /><rect x={SX - 306} y={284} width={612} height={376} rx={20} fill="url(#sc)" opacity={0.75 + 0.25 * fl} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={SX - 270} y={322 + i * 62} width={[330, 240, 410, 180, 300][i]} height={20} rx={10} fill="#fff" opacity={0.5} />)}{[0, 1, 2, 3].map((i) => { const v = (t * 3 + i / 4) % 1; return <ellipse key={i} cx={SX} cy={SY} rx={40 + 250 * v} ry={30 + 150 * v} fill="none" stroke="#7a6bf0" strokeWidth={7 * (1 - v)} opacity={(1 - v) * (0.35 + 0.65 * (o > 0.02 && o < 0.98 ? 1 : 0.2))} />; })}<ellipse cx={SX} cy={SY} rx={66 * (0.6 + 0.4 * o)} ry={44 * (0.6 + 0.4 * o)} fill="#5a4bd0" opacity={0.75} /><circle cx={SX} cy={694} r={9} fill="#7a6bf0" />
        {/* papan kekunci, cawan */}
        <path d={`M${SX - 260} 880H${SX + 260}L${SX + 300} 980H${SX - 300}Z`} fill="#c5cdf8" />{Array.from({length: 36}, (_, i) => <rect key={i} x={SX - 262 + (i % 12) * 44} y={892 + Math.floor(i / 12) * 28} width={36} height={20} rx={5} fill={i % 7 === 2 ? '#ff9ab8' : '#eef1ff'} />)}<g transform="translate(1120 880)"><path d="M56 -70q56 0 56 40t-60 40" stroke="#ff9ab8" strokeWidth={15} fill="none" /><path d="M-60 -100H60L48 20H-48Z" fill="#ff9ab8" /><path d="M-60 -100H-24L-20 20H-48Z" fill="#ffc4d6" />{[-18, 18].map((x, i) => <path key={x} d={`M${x} -120q${14 * wave(t, 2, i * 0.3)} -26 0 -52t0 -46`} stroke="#fff" strokeWidth={8} opacity={0.35} fill="none" strokeLinecap="round" />)}</g>
        {/* ekor + hantu */}
        {o > 0.01 && <path d={`M${SX} ${SY - 16}` + [0.2, 0.4, 0.6, 0.8, 1].map((k) => { const [x, y] = tail(k); return `L${x} ${y - 14 - 64 * k * s}`; }).join('') + [1, 0.8, 0.6, 0.4, 0.2].map((k) => { const [x, y] = tail(k); return `L${x} ${y + 14 + 64 * k * s}`; }).join('') + `L${SX} ${SY + 16}Z`} fill="#cfc9ff" opacity={0.42} strokeLinejoin="round" stroke="#cfc9ff" strokeWidth={18} />}
        <circle cx={gx} cy={gy} r={360 * s} fill="url(#gl)" opacity={0.8} />
        <g transform={`translate(${gx} ${gy}) rotate(${wave(t, 2, 0.1) * 7}) scale(${s})`} opacity={Math.min(1, o * 8 + 0.02)}><path d={`M-130 130V-20A130 140 0 0 1 130 -20V130L${hem(146, 24)}Z`} fill="url(#gh)" stroke="#8f86e8" strokeWidth={7} strokeLinejoin="round" /><path d="M-100 0A104 112 0 0 1 -30 -118" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" />
          {[-1, 1].map((q) => <g key={q}><path d={`M${q * 124} 20Q${q * 180} ${10 + 20 * wave(t, 4, q * 0.2)} ${q * 176} ${-34 + 20 * wave(t, 4, q * 0.2)}`} stroke="#8f86e8" strokeWidth={46} fill="none" strokeLinecap="round" /><path d={`M${q * 120} 20Q${q * 180} ${10 + 20 * wave(t, 4, q * 0.2)} ${q * 176} ${-34 + 20 * wave(t, 4, q * 0.2)}`} stroke="#eae6ff" strokeWidth={33} fill="none" strokeLinecap="round" /><ellipse cx={q * 46} cy={-30} rx={19} ry={Math.abs(((t * 4) % 1) - 0.5) < 0.03 ? 3 : 27} fill="#2a2560" /><circle cx={q * 46 + 6} cy={-40} r={7} fill="#fff" /><ellipse cx={q * 80} cy={8} rx={20} ry={11} fill="#ff9ab8" opacity={0.75} /></g>)}<ellipse cy={26} rx={20} ry={15 + 9 * Math.abs(wave(t, 3))} fill="#2a2560" /><ellipse cy={38} rx={11} ry={7} fill="#ff7a9a" /></g>
        {Array.from({length: 24}, (_, i) => { const v = (i * 0.071 + t * 2) % 1; return <rect key={i} x={gx - 160 * s + ((i * 67) % 320) * s} y={gy + 130 * s + v * 150 * s} width={13 * (1 - v) * s} height={13 * (1 - v) * s} fill={i % 2 ? '#fff' : '#b3a9ff'} opacity={(1 - v) * o} />; })}
      </svg>
    </AbsoluteFill>
  );
};
