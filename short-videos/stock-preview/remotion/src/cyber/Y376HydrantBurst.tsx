import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pili bomba merah memancut di kaki lima: arus air melengkung, titisan makro berkilau, lopak beriak. */
const D = (() => { const r = mulberry32(61); return Array.from({length: 210}, () => ({p: r(), k: 2 + Math.floor(r() * 3), v: 0.78 + r() * 0.42, sp: (r() - 0.5), s: 4 + r() * r() * 24, q: r()})); })();
const MIST = (() => { const r = mulberry32(13); return Array.from({length: 26}, () => ({p: r(), x: r(), y: r(), s: 40 + r() * 90})); })();
const OX = 700, OY = 520, G = 930;
const traj = (k: number, v: number, sp: number): [number, number] => { const T = k * 1.12; return [OX + 90 + T * 900 * v, OY + sp * 60 * (0.4 + T) - T * 330 * v + T * T * 700]; };

export const Y376HydrantBurst: React.FC = () => {
  const t = useT(), sh = wave(t, 22) * 2.5, pu = 1 + 0.05 * wave(t, 5) + 0.03 * wave(t, 9);
  const strand = (a: number, w: number, c: string, o: number, ph: number) => { const n = 26, up: string[] = [], dn: string[] = []; for (let i = 0; i <= n; i++) { const k = i / n, [x, y] = traj(k, pu, a), th = w * (0.45 + k * 1.5) * (1 + 0.24 * Math.sin(k * 15 - 6.283 * (6 * t) + ph)), wb = (6 + k * 26) * Math.sin(k * 11 - 6.283 * 5 * t + ph); up.push(`${x.toFixed(1)} ${(Math.min(G + 30, y - th + wb)).toFixed(1)}`); dn.push(`${x.toFixed(1)} ${(Math.min(G + 40, y + th + wb)).toFixed(1)}`); } return <path d={`M${up.join('L')}L${dn.reverse().join('L')}Z`} fill={c} opacity={o} />; };
  return (
    <AbsoluteFill style={{background: '#93a7b5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c7d7e2" /><stop offset="1" stopColor="#8ea5b4" /></linearGradient><linearGradient id="r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7c0f12" /><stop offset="0.22" stopColor="#d92b26" /><stop offset="0.36" stopColor="#ff8a78" /><stop offset="0.5" stopColor="#dd2f29" /><stop offset="1" stopColor="#6d0b10" /></linearGradient><linearGradient id="rh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7f6c" /><stop offset="0.4" stopColor="#d92b26" /><stop offset="1" stopColor="#6d0b10" /></linearGradient>
          <linearGradient id="ch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdfefe" /><stop offset="0.45" stopColor="#a9b8c2" /><stop offset="0.55" stopColor="#5e707c" /><stop offset="1" stopColor="#cfd9e0" /></linearGradient><radialGradient id="dp" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#cdeeff" /><stop offset="0.75" stopColor="#5fb4e2" /><stop offset="1" stopColor="#2b79ad" /></radialGradient>
          <radialGradient id="ms"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><linearGradient id="pv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9b3b8" /><stop offset="1" stopColor="#6f7c84" /></linearGradient><linearGradient id="pd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd6f0" stopOpacity="0.95" /><stop offset="1" stopColor="#3f8fbf" stopOpacity="0.95" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#1c2a33" stopOpacity="0.65" /><stop offset="1" stopColor="#1c2a33" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* bandar kabur: blok lembut + bokeh */}
        {Array.from({length: 12}, (_, i) => <g key={i}><rect x={i * 172 - 40} y={260 - ((i * 73) % 190)} width={150} height={700} fill={['#a3b7c5', '#b2c4d0', '#98adbc'][i % 3]} opacity={0.75} />{Array.from({length: 8}, (_, k) => <rect key={k} x={i * 172 - 16 + (k % 2) * 60} y={320 - ((i * 73) % 190) + Math.floor(k / 2) * 110} width={40} height={66} rx={4} fill="#dfeaf1" opacity={0.4} />)}</g>)}
        {[[180, 380, 46, '#ff8f7a'], [430, 300, 30, '#ffd98a'], [1650, 420, 52, '#ffd98a'], [1810, 300, 34, '#8fe0b8'], [1420, 250, 26, '#ff8f7a']].map(([x, y, r, c], i) => <circle key={i} cx={x} cy={y} r={r} fill={c as string} opacity={0.32 + 0.1 * wave(t, 2, i * 0.3)} />)}
        <path d="M0 800H1920V880H0Z" fill="#7d8d98" /><path d="M0 870H1920V1080H0Z" fill="url(#pv)" />{[-2, -1, 0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 330 + 200} 870L${i * 460 - 100} 1080`} stroke="#5c6a72" strokeWidth={6} opacity={0.6} />)}<path d="M0 960H1920" stroke="#5c6a72" strokeWidth={5} opacity={0.5} /><path d="M0 872H1920" stroke="#c9d3d8" strokeWidth={6} />
        {/* lopak */}
        <path d={`M900 ${948}C1100 ${916 + 4 * wave(t, 4)} 1500 ${906 + 5 * wave(t, 5)} 1780 ${922 + 4 * wave(t, 4, 0.4)}S2000 1010 1900 1044S1200 1078 960 1052S800 980 900 948Z`} fill="url(#pd)" /><path d="M960 1000C1120 960 1420 950 1700 966" stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" />
        {Array.from({length: 9}, (_, i) => { const k = (t * 5 + i * 0.37) % 1, x = 1240 + ((i * 131) % 520), y = 950 + ((i * 47) % 76); return <ellipse key={i} cx={x} cy={y} rx={14 + k * 96} ry={4 + k * 22} fill="none" stroke="#eaf8ff" strokeWidth={5 * (1 - k) + 1} opacity={1 - k} />; })}
        {/* arus air belakang */}
        {strand(-0.35, 40, '#4c9fce', 0.75, 0)}{strand(0.3, 36, '#6fbce2', 0.75, 2)}{strand(0, 42, '#a9ddf4', 0.8, 4)}{strand(-0.12, 20, '#e4f6ff', 0.85, 1)}{strand(0.14, 9, '#ffffff', 0.95, 3)}
        {D.filter((d) => d.s < 12).map((d, i) => { const k = (t * d.k + d.p) % 1, [x, y] = traj(k, d.v, d.sp * 4.4); return y < G + 60 ? <circle key={i} cx={x} cy={y} r={d.s * Math.min(1, k * 9)} fill="url(#dp)" /> : null; })}
        {Array.from({length: 16}, (_, i) => { const k = (t * (5 + (i % 3)) + i * 0.618) % 1, a = -2.7 + (i / 15) * 2.3; return <ellipse key={i} cx={1745 + Math.cos(a) * k * 190} cy={962 + Math.sin(a) * k * 130 + k * k * 110} rx={(46 - (i % 4) * 7) * (1 - k * 0.6)} ry={(28 - (i % 4) * 4) * (1 - k * 0.5)} fill={i % 3 ? '#f2fbff' : '#bfe6f8'} opacity={(1 - k) * 0.9} />; })}<ellipse cx={1745} cy={966} rx={130 + 9 * wave(t, 7)} ry={24} fill="#eaf8ff" opacity={0.9} />
        {/* pili bomba */}
        <ellipse cx={560} cy={1004} rx={270} ry={34} fill="url(#sh)" />
        <g transform={`translate(${sh} 0)`}>
          <path d="M400 960H720L700 1006H420Z" fill="url(#r)" />{[430, 500, 620, 690].map((x) => <circle key={x} cx={x} cy={978} r={13} fill="url(#ch)" />)}<path d="M440 440H680V962H440Z" fill="url(#r)" /><path d="M424 836H696V880H424Z" fill="url(#r)" /><path d="M424 836H696" stroke="#ffb3a6" strokeWidth={5} opacity={0.8} />
          <path d="M420 420H700V468H420Z" fill="url(#r)" /><path d="M446 420C446 290 500 236 560 236S674 290 674 420Z" fill="url(#r)" /><path d="M534 236V196H586V236Z" fill="url(#ch)" /><path d="M524 176H596V204H524Z" fill="url(#ch)" /><path d="M424 424H696" stroke="#ffb3a6" strokeWidth={6} opacity={0.8} />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${474 + i * 43} 412C${476 + i * 42} 330 ${512 + i * 24} 270 ${538 + i * 11} 246`} stroke="#5a080c" strokeWidth={6} fill="none" opacity={0.5} />)}
          {/* muncung kiri tertutup */}
          <path d="M448 470H372V590H448Z" fill="url(#rh)" /><path d="M376 456H340V604H376Z" fill="url(#ch)" /><path d="M340 500H314V560H340Z" fill="url(#ch)" />
          {/* muncung tengah */}
          <circle cx={560} cy={660} r={92} fill="#5a080c" /><circle cx={560} cy={654} r={88} fill="url(#rh)" /><circle cx={560} cy={654} r={62} fill="url(#ch)" /><circle cx={560} cy={654} r={30} fill="#5e707c" /><path d="M560 624L586 639V669L560 684L534 669V639Z" fill="url(#ch)" />
          {/* muncung kanan terbuka */}
          <path d="M672 462H764V590H672Z" fill="url(#rh)" /><path d="M756 446H800V606H756Z" fill="url(#ch)" /><ellipse cx={800} cy={526} rx={20} ry={78} fill="#33444f" /><ellipse cx={804} cy={526} rx={14} ry={62} fill="#cdeeff" />
          {/* penutup tergantung pada rantai */}
          <g transform={`rotate(${12 * wave(t, 6)} 700 610)`}><path d="M700 606L716 640L704 668L720 700" stroke="#a9b8c2" strokeWidth={9} fill="none" strokeDasharray="12 5" /><circle cx={722} cy={742} r={46} fill="url(#ch)" /><circle cx={722} cy={742} r={28} fill="#5e707c" /></g>
          <path d="M470 480V820" stroke="#ffb3a6" strokeWidth={13} strokeLinecap="round" opacity={0.65} />
        </g>
        {D.filter((d) => d.s >= 12).map((d, i) => { const k = (t * d.k + d.p) % 1, [x, y] = traj(k, d.v, d.sp * 5); return y < G + 80 ? <g key={i} transform={`translate(${x} ${y}) rotate(${-20 + k * 100}) scale(${Math.min(1, k * 8)})`}><ellipse rx={d.s * 1.25} ry={d.s * 0.9} fill="url(#dp)" /><ellipse cx={-d.s * 0.4} cy={-d.s * 0.35} rx={d.s * 0.28} ry={d.s * 0.16} fill="#fff" /></g> : null; })}
        {MIST.map((m, i) => { const k = (t * 3 + m.p) % 1; return <circle key={i} cx={1120 + m.x * 640} cy={920 - k * 160 - m.y * 60} r={m.s * (0.5 + k)} fill="url(#ms)" opacity={Math.sin(Math.PI * k) * 0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
