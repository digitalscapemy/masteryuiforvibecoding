import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {Dig, Svg, mod, sm, word} from './kit0104';
/** Line and wash: empat balang terarium, tumbuhan kecil membentuk digit 2028. */
const D = [0, 1, 2, 3].map((i) => word({txt: '2028'[i], font: 'round', cx: 0, y: -126, h: 218})), I = '#23312c', W1 = ['#7fb98a', '#6fb0a2', '#a3bf6a', '#86b3a0'];
export const N0077TerrariumJars: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fbf7ee'}}>
      <Svg>
        {[[300, 250, 340, '#bfe0dc'], [1000, 200, 420, '#dcebc9'], [1640, 300, 330, '#c9dff0'], [760, 560, 300, '#f6e3c5']].map(([x, y, r, c], i) => <circle key={i} cx={+x + 14 * wave(t, 1, i * 0.25)} cy={+y} r={+r} fill={String(c)} opacity={0.38} />)}
        <path d="M-10 900Q480 884 960 898T1930 892V1090H-10Z" fill="#e5c9a0" opacity={0.75} /><path d="M-10 900Q480 884 960 898T1930 892M-10 950Q600 940 1100 956T1930 948M40 1010Q500 1000 900 1014M1100 1020Q1500 1010 1880 1022" stroke={I} strokeWidth={4} fill="none" />
        {D.map((g, n) => { const x = 272 + n * 458, fog = 0.5 + 0.5 * wave(t, 1, n * 0.25), P = g[0].pts(19), jar = 'M-96 -322C-96 -270 -186 -262 -186 -160L-186 232C-186 290 -160 306 -110 306H110C160 306 186 290 186 232L186 -160C186 -262 96 -270 96 -322Z'; return (
          <g key={n} transform={`translate(${x} 590)`}>
            <ellipse cx={22} cy={312} rx={200} ry={17} fill={I} opacity={0.18} /><path d={jar} fill="#e6f4f1" opacity={0.7} transform="translate(5 3)" />
            <clipPath id={`tj${n}`}><path d={jar} /></clipPath><g clipPath={`url(#tj${n})`}><path d="M-200 196Q-90 168 10 190T200 178V320H-200Z" fill="#7a5a3e" /><path d="M-200 246Q-60 230 60 250T200 240V320H-200Z" fill="#c9b79a" />{Array.from({length: 22}, (_, i) => <ellipse key={i} cx={-176 + i * 17} cy={268 + (i % 3) * 13} rx={11} ry={8} fill={['#e8e2d4', '#a9b0ad', '#cfc4ae'][i % 3]} stroke={I} strokeWidth={2.4} />)}<path d="M-200 200C-160 150 -110 176 -80 186C-40 150 20 168 40 184C90 148 150 156 200 184V204Q90 190 0 208T-200 212Z" fill={W1[n]} stroke={I} strokeWidth={3.5} /></g>
            <g transform={`rotate(${1.6 * wave(t, 1, n * 0.2)} 0 200)`}><path d="M0 188V92" stroke="#4f6b45" strokeWidth={9} strokeLinecap="round" /><Dig g={g} w={21} c={I} /><Dig g={g} w={13} c="#5d8a55" />
              {P.map((p, i) => [-1, 1].map((s) => { const k = (0.8 + 0.28 * wave(t, 1, p.u * 0.7 - n * 0.15)) * (0.8 + ((i * 7) % 5) * 0.09); return <g key={`${i}${s}`} transform={`translate(${p.x} ${p.y}) rotate(${(p.a * 180) / Math.PI + s * 62 + 6 * wave(t, 2, i * 0.07)}) scale(${k})`}>{n === 1 ? <><path d="M6 0Q20 -2 26 0" stroke={I} strokeWidth={3} /><circle cx={33} r={10} fill="#8fc39a" stroke={I} strokeWidth={3} /></> : n === 2 ? <path d="M4 0C14 -16 34 -14 42 0C34 14 14 16 4 0Z" fill={i % 2 ? '#c5d67a' : '#a3bf6a'} stroke={I} strokeWidth={3} /> : n === 3 ? <path d="M4 0Q18 -10 46 -6Q24 0 46 6Q18 10 4 0Z" fill="#86b3a0" stroke={I} strokeWidth={3} /> : <path d="M4 0C10 -12 26 -16 38 -10C32 -4 32 4 38 10C26 16 10 12 4 0Z" fill={i % 2 ? '#7fb98a' : '#9ccf9a'} stroke={I} strokeWidth={3} />}</g>; }))}</g>
            <path d={jar} fill="#fff" opacity={0.1 + 0.16 * fog} /><path d={jar} fill="none" stroke={I} strokeWidth={6} strokeLinejoin="round" /><path d="M-158 -150V150M-144 -190Q-130 -218 -104 -232" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.95} /><path d="M160 -120V60" stroke={I} strokeWidth={2.5} strokeDasharray="40 14" opacity={0.5} />
            {Array.from({length: 7}, (_, i) => { const q = mod(t + i * 0.143 * 3 + n * 0.11); return <path key={i} d="M0 -9C7 1 7 8 0 8C-7 8 -7 1 0 -9Z" fill="#bfe0ea" stroke={I} strokeWidth={2} transform={`translate(${-120 + i * 40} ${-214 + 30 * Math.abs(i - 3) * 0.4 + q * q * 340}) scale(${Math.min(1, q * 6) * (1 - sm(0.9, 1, q))})`} />; })}
            <path d="M-104 -322V-382Q-104 -398 -88 -398H88Q104 -398 104 -382V-322Z" fill="#d9a871" stroke={I} strokeWidth={6} /><path d="M-70 -380v10M-30 -350v8M20 -376v10M60 -346v8M-50 -340v6M44 -388v5" stroke={I} strokeWidth={5} strokeLinecap="round" /><path d="M-104 -326H104" stroke={I} strokeWidth={9} />
          </g>); })}
      </Svg>
    </AbsoluteFill>
  );
};
