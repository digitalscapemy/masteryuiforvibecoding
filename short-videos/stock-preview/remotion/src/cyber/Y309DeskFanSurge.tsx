import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kipas meja pintar mengamuk di tepi tingkap Mediterranean: kertas, langsir dan daun ditiup ke kanan. */
const FX = 560, FY = 500;
const PAP = (() => { const r = mulberry32(8); return Array.from({length: 11}, (_, i) => ({p: i / 11 + r() * 0.05, y: 330 + r() * 380, a: 60 + r() * 130, s: 0.65 + r() * 0.6, k: 1 + Math.floor(r() * 2), c: ['#fffaf0', '#ffe3c2', '#cdeee9'][i % 3]})); })();

export const Y309DeskFanSurge: React.FC = () => {
  const t = useT(), jit = wave(t, 18) * 2.4, osc = wave(t, 1) * 0.1;
  const blade = 'M0 -18C40 -60 60 -150 20 -214C-30 -250 -110 -214 -112 -150C-108 -90 -60 -50 0 -18Z';
  return (
    <AbsoluteFill style={{background: '#f3e7d3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf3e4" /><stop offset="1" stopColor="#e9cfae" /></linearGradient>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fb8d6" /><stop offset="1" stopColor="#cdeff0" /></linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f8fb0" /><stop offset="1" stopColor="#0f6d8f" /></linearGradient>
          <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8955a" /><stop offset="1" stopColor="#b95f35" /></linearGradient>
          <linearGradient id="teal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5fd0c6" /><stop offset="0.5" stopColor="#1f9c9c" /><stop offset="1" stopColor="#0e6470" /></linearGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd9b0" /><stop offset="1" stopColor="#f07f3c" /></linearGradient>
          <radialGradient id="disc"><stop offset="0.1" stopColor="#ffb27a" stopOpacity="0.75" /><stop offset="0.85" stopColor="#f28a48" stopOpacity="0.32" /><stop offset="1" stopColor="#f28a48" stopOpacity="0.1" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4a1d12" stopOpacity="0.55" /><stop offset="1" stopColor="#4a1d12" stopOpacity="0" /></radialGradient>
          <radialGradient id="led"><stop offset="0" stopColor="#ff2d3d" stopOpacity="0.9" /><stop offset="1" stopColor="#ff2d3d" stopOpacity="0" /></radialGradient>
          <clipPath id="win"><path d="M1120 700V330A270 270 0 0 1 1660 330V700Z" /></clipPath>
          <linearGradient id="sun" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.55" /><stop offset="1" stopColor="#fff6d8" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wall)" /><path d="M1120 700L300 1080H-200V760L1120 120Z" fill="url(#sun)" opacity={0.5} />
        {/* tingkap melengkung */}
        <path d="M1086 734V330A304 304 0 0 1 1694 330V734Z" fill="#d8b48c" /><path d="M1096 734V330A294 294 0 0 1 1684 330V734Z" fill="#fffaf0" />
        <g clipPath="url(#win)">
          <rect x={1100} y={40} width={580} height={480} fill="url(#sky)" /><circle cx={1500} cy={210} r={58} fill="#fff4c9" />
          {[0, 1].map((i) => { const x = 1100 + (((t + i * 0.5) % 1) * 900) - 160; return <g key={i} transform={`translate(${x} ${190 + i * 110})`} fill="#fff" opacity={0.9}><ellipse rx={90} ry={22} /><circle cx={-24} cy={-16} r={30} /><circle cx={24} cy={-22} r={38} /></g>; })}
          <rect x={1100} y={470} width={580} height={240} fill="url(#sea)" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${1110 + (i * 83) % 540} ${490 + i * 13}h${40 + (i % 4) * 16}`} stroke="#d5f7f5" strokeWidth={4} strokeLinecap="round" opacity={0.35 + 0.35 * wave(t, 3, i * 0.23)} />)}
          <path d="M1100 470C1180 430 1240 450 1300 470Z" fill="#6f9a86" />
          <g transform={`translate(${1440 + 20 * wave(t, 1)} 505) rotate(${3 * wave(t, 2)})`}><path d="M-46 0H46L30 20H-30Z" fill="#fff" /><path d="M0 -4V-96L48 -10ZM-6 -10V-78L-36 -10Z" fill="#ffb37e" /></g>
          <path d="M1100 700V620C1160 590 1230 610 1270 650L1300 700Z" fill="#fff6ea" /><rect x={1140} y={636} width={26} height={40} rx={13} fill="#2c86a8" />
        </g>
        <path d="M1390 66V700M1120 420H1660" stroke="#fffaf0" strokeWidth={14} /><rect x={1060} y={700} width={660} height={34} rx={8} fill="#fffaf0" /><rect x={1060} y={726} width={660} height={12} fill="#d8b48c" />
        {/* langsir berkibar */}
        {[1630, 1060].map((x0, s) => { const n = 14, edge = (off: number, q: number) => Array.from({length: n + 1}, (_, i) => { const k = i / n, b = k * k * (s ? 90 : 200); return `${x0 + off + b + Math.sin(TAU * (3 * t - k * 1.1 + q)) * 34 * k},${84 + k * 640}`; }); const a = edge(0, 0), b = edge(150, 0.12).reverse(); return <g key={s} opacity={0.94}><path d={`M${a.join('L')}L${b.join('L')}Z`} fill="#ff9d6e" />{[38, 78, 116].map((o, j) => <path key={o} d={`M${edge(o, 0.04 * j).join('L')}`} fill="none" stroke={j % 2 ? '#ffc6a3' : '#de7446'} strokeWidth={9} opacity={0.75} />)}</g>; })}
        <path d="M1010 84H1850" stroke="#8c5a3a" strokeWidth={14} strokeLinecap="round" />
        {/* meja */}
        <path d="M0 880H1920V1080H0Z" fill="url(#desk)" /><path d="M0 884H1920" stroke="#ffc899" strokeWidth={7} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${906 + i * 20}Q${600 + i * 90} ${896 + i * 21} 1920 ${908 + i * 20}`} stroke="#8c4526" strokeWidth={2} fill="none" opacity={0.25} />)}
        {/* angin */}
        {Array.from({length: 9}, (_, i) => { const y = 330 + i * 46; return <path key={i} d={`M${FX + 220} ${y}C${FX + 520} ${y - 60 + 24 * wave(t, 2, i * 0.13)} ${FX + 780} ${y + 80} ${FX + 1240} ${y - 40 + 34 * wave(t, 2, i * 0.13 + 0.3)}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeDasharray="150 450" strokeDashoffset={-t * 600 * 3 - i * 170} opacity={0.75} />; })}
        {/* pokok ditiup */}
        <ellipse cx={1500} cy={985} rx={150} ry={22} fill="url(#sh)" />
        <g transform="translate(1480 860)">{[-30, -8, 14, 34, 54, 70].map((a, i) => <g key={a} transform={`rotate(${a + 16 + 9 * wave(t, 4, i * 0.13)})`}><path d={`M0 10C-40 -70 -26 -190 20 -${250 - i * 14}C40 -170 34 -60 0 10Z`} fill={i % 2 ? '#3d9a72' : '#2b7d63'} /><path d={`M0 0C0 -90 8 -160 18 -${226 - i * 14}`} stroke="#9adcae" strokeWidth={4} fill="none" opacity={0.6} /></g>)}<path d="M-84 -6H84L62 122H-62Z" fill="#fffaf0" /><path d="M30 -6H84L62 122H20Z" fill="#dcc4a6" /><path d="M-78 30H78M-72 62H72" stroke="#1f9c9c" strokeWidth={9} /></g>
        {/* kipas */}
        <ellipse cx={FX} cy={975} rx={290} ry={34} fill="url(#sh)" />
        <g transform={`translate(${jit} 0)`}>
          <path d={`M${FX - 180} 962Q${FX - 180} 910 ${FX - 90} 902H${FX + 90}Q${FX + 180} 910 ${FX + 180} 962Q${FX} 984 ${FX - 180} 962Z`} fill="url(#teal)" /><path d={`M${FX - 26} 906L${FX - 18} ${FY + 200}H${FX + 18}L${FX + 26} 906Z`} fill="url(#teal)" /><path d={`M${FX - 14} 906L${FX - 8} ${FY + 200}`} stroke="#b5f0ea" strokeWidth={5} opacity={0.7} />
          <circle cx={FX} cy={936} r={84} fill="url(#led)" opacity={0.6 + 0.35 * wave(t, 8)} /><circle cx={FX} cy={936} r={15} fill="#ff4553" /><circle cx={FX - 4} cy={932} r={5} fill="#fff" />{[-1, 1].map((s) => <rect key={s} x={FX + s * 76 - 20} y={928} width={40} height={14} rx={7} fill="#0b4d57" />)}
          <g transform={`rotate(${osc * 30} ${FX} ${FY + 240})`}>
            <circle cx={FX + 14} cy={FY + 12} r={292} fill="#0b4d57" opacity={0.25} /><circle cx={FX} cy={FY} r={286} fill="#e4f6f2" opacity={0.5} />
            <circle cx={FX} cy={FY} r={246} fill="url(#disc)" />
            {[0, 1, 2].map((g) => <g key={g} transform={`translate(${FX} ${FY}) rotate(${t * 360 * 20 - g * 13})`} opacity={[0.95, 0.35, 0.16][g]}>{[0, 90, 180, 270].map((a) => <path key={a} d={blade} transform={`rotate(${a})`} fill="url(#bl)" />)}</g>)}
            <g fill="none" stroke="#0e7a80" strokeWidth={5}>{Array.from({length: 36}, (_, i) => { const a = (i / 36) * TAU, b = a + 0.3; return <path key={i} d={`M${FX + Math.cos(a) * 62} ${FY + Math.sin(a) * 62}Q${FX + Math.cos(a + 0.05) * 180} ${FY + Math.sin(a + 0.05) * 180} ${FX + Math.cos(b) * 280} ${FY + Math.sin(b) * 280}`} opacity={0.85} />; })}<circle cx={FX} cy={FY} r={176} strokeWidth={4} /><circle cx={FX} cy={FY} r={284} strokeWidth={18} /></g><circle cx={FX} cy={FY} r={288} fill="none" stroke="#a9efe6" strokeWidth={5} opacity={0.75} />
            <circle cx={FX} cy={FY} r={66} fill="url(#teal)" /><circle cx={FX} cy={FY} r={44} fill="#fffaf0" /><g transform={`translate(${FX} ${FY + 12})`} fill="none" stroke="#e23b3f" strokeWidth={7} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${-10 - i * 9} ${-8 - i * 10}A${14 + i * 12} ${14 + i * 12} 0 0 1 ${10 + i * 9} ${-8 - i * 10}`} opacity={0.35 + 0.65 * Math.max(0, wave(t, 6, -i / 5))} />)}<circle r={3} /></g>
          </g>
        </g>
        {/* kertas terbang */}
        {PAP.map((q, i) => { const k = (t * q.k + q.p) % 1, x = FX + 230 + k * 1250, y = q.y + Math.sin(k * 6 + i) * q.a + k * 60 - k * k * 120, s = q.s * Math.min(1, k * 7) * Math.min(1, (1 - k) * 7), b = 16 * Math.sin(k * 20 + i); return <g key={i} transform={`translate(${x} ${y}) rotate(${k * 360 + i * 50}) scale(${s} ${s * (0.55 + 0.45 * Math.cos(k * 15 + i))})`}><path d={`M-62 -80Q0 ${-80 + b} 62 -80L62 80Q0 ${80 + b} -62 80Z`} fill={q.c} stroke="#d9b48c" strokeWidth={3} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M-40 ${-46 + j * 28}H${j % 2 ? 14 : 38}`} stroke="#c99e78" strokeWidth={7} strokeLinecap="round" />)}</g>; })}
        {/* timbunan kertas dan cawan */}
        <ellipse cx={1010} cy={982} rx={190} ry={22} fill="url(#sh)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M860 ${968 - i * 13}L1140 ${972 - i * 13}L1${158 + (i === 3 ? Math.round(12 * wave(t, 6)) : 0)} ${952 - i * 13 - (i === 3 ? 34 + 14 * wave(t, 6) : 0)}L884 ${948 - i * 13}Z`} fill={i % 2 ? '#fff' : '#f6e3cb'} stroke="#d9b48c" strokeWidth={2} />)}
      </svg>
    </AbsoluteFill>
  );
};
