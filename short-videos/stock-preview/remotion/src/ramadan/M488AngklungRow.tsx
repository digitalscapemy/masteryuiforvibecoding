import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Deretan angklung buluh pada rak pentas senja, digoncang bergilir mengikut melodi, gelombang bunyi keemasan. */
const N = 8, X0 = 330, X1 = 1590, RY = 246, SEQ = [0, 2, 4, 7, 5, 4, 2, 3, 1, 3, 5, 6, 4, 2, 1, 7];
const xs = (i: number) => X0 + ((X1 - X0) * i) / (N - 1);
const STAR = (() => { const r = mulberry32(6); return Array.from({length: 70}, () => ({x: r() * W, y: r() * 560, s: 1 + r() * 2.2, p: r()})); })();
const Tube: React.FC<{x: number; top: number; h: number; w: number}> = ({x, top, h, w}) => (
  <g transform={`translate(${x} ${top})`}>
    <path d={`M${-w / 2} ${h}V${h * 0.46}C${-w / 2} ${h * 0.36} ${-w * 0.42} 30 ${-w * 0.36} 0H${w * 0.02}C${w * 0.1} ${h * 0.3} ${w / 2} ${h * 0.36} ${w / 2} ${h * 0.46}V${h}Q0 ${h + 15} ${-w / 2} ${h}Z`} fill="url(#bm)" stroke="#5e3510" strokeWidth={3} />
    <path d={`M${-w * 0.36} 0Q${-w * 0.17} -12 ${w * 0.02} 0L${w * 0.06} ${h * 0.2}Q${-w * 0.15} ${h * 0.27} ${-w * 0.4} ${h * 0.2}Z`} fill="#7a4715" opacity={0.75} />
    {[0.56, 0.93].map((q) => <g key={q}><path d={`M${-w / 2 - 2} ${h * q}Q0 ${h * q + 13} ${w / 2 + 2} ${h * q}`} stroke="#7a4715" strokeWidth={6} fill="none" /><path d={`M${-w / 2 - 2} ${h * q - 4}Q0 ${h * q + 9} ${w / 2 + 2} ${h * q - 4}`} stroke="#ffe9a8" strokeWidth={2.5} fill="none" opacity={0.8} /></g>)}
    <path d={`M${-w * 0.27} ${h * 0.6}V${h * 0.88}`} stroke="#fff3c4" strokeWidth={w * 0.13} strokeLinecap="round" opacity={0.6} />
  </g>
);

export const M488AngklungRow: React.FC = () => {
  const t = useT(), S = SEQ.length, u = t * S + 0.4;
  const age = (i: number) => { let b = 99; SEQ.forEach((q, k) => { if (q === i) b = Math.min(b, (((u - k) % S) + S) % S); }); return b; };
  return (
    <AbsoluteFill style={{background: '#4a2a6a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2d1b56" /><stop offset=".45" stopColor="#7a3a78" /><stop offset=".78" stopColor="#e8785a" /><stop offset="1" stopColor="#ffc26a" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b9782a" /><stop offset=".28" stopColor="#ffdf8e" /><stop offset=".6" stopColor="#dfa348" /><stop offset="1" stopColor="#85501a" /></linearGradient>
          <linearGradient id="rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d99a50" /><stop offset=".4" stopColor="#8f5626" /><stop offset="1" stopColor="#452209" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#fff0b0" stopOpacity=".8" /><stop offset="1" stopColor="#ffc25a" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b3324" /><stop offset="1" stopColor="#2a1018" /></linearGradient>
        </defs>
        <rect width={W} height={940} fill="url(#sk)" />{STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff3d9" opacity={(1 - s.y / 600) * (0.55 + 0.4 * wave(t, 2, s.p))} />)}
        <path d="M0 780Q240 640 520 730T1040 690T1520 720T1920 650V940H0Z" fill="#8f3f68" opacity={0.7} /><path d="M0 850Q300 740 700 810T1400 790T1920 800V940H0Z" fill="#5b2752" />
        <g fill="#3a1840"><path d="M1160 850V776H1360V850ZM1130 782L1200 690H1320L1390 782ZM1210 690L1190 664M1310 690L1330 664" stroke="#3a1840" strokeWidth={8} /><rect x={1190} y={796} width={34} height={36} fill="#ffc26a" /><rect x={1296} y={796} width={34} height={36} fill="#ffc26a" /></g>
        {[[120, 1.2, 0], [1790, 1.35, 0.4], [250, 0.8, 0.7]].map(([x, s, p], i) => <g key={i} transform={`translate(${x} 890) scale(${s})`} fill="#3a1840"><path d="M-9 0C0 -120 6 -210 26 -300L38 -297C22 -200 14 -110 12 0Z" />{[-185, -155, -122, -90, -58, -28, 2].map((a, k) => <path key={k} transform={`translate(32 -298) rotate(${a + 4 * wave(t, 1, p + k * 0.1)})`} d="M0 -4C48 -38 104 -26 146 30C96 4 48 0 0 8Z" />)}</g>)}
        {/* pentas */}
        <path d="M0 900H1920V1080H0Z" fill="url(#fl)" /><path d="M0 902H1920" stroke="#ffb066" strokeWidth={5} opacity={0.7} />{[944, 1000].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#1c0a10" strokeWidth={4} opacity={0.5} />)}
        <ellipse cx={960} cy={962} rx={820} ry={34} fill="#12060c" opacity={0.5} />
        {/* rak */}
        {[210, 1710].map((x) => <g key={x}><path d={`M${x - 90} 968Q${x} 916 ${x + 90} 968L${x + 78} 984Q${x} 944 ${x - 78} 984Z`} fill="url(#rd)" /><rect x={x - 17} y={210} width={34} height={740} rx={8} fill="#8f5626" /><rect x={x - 11} y={210} width={9} height={740} fill="#e9b26a" opacity={0.7} /><path d={`M${x - 30} 214C${x - 30} 170 ${x - 8} 164 ${x} 134C${x + 8} 164 ${x + 30} 170 ${x + 30} 214Z`} fill="#e0a04a" /><path d={`M${x - 24} 500H${x + 24}V520H${x - 24}ZM${x - 24} 760H${x + 24}V780H${x - 24}Z`} fill="#e0a04a" /></g>)}
        <rect x={170} y={RY - 22} width={1580} height={34} rx={14} fill="url(#rd)" /><g fill="#ffdc8a">{Array.from({length: 27}, (_, i) => <path key={i} transform={`translate(${240 + i * 55.5} ${RY - 5})`} d="M0 -9L3 -3L9 0L3 3L0 9L-3 3L-9 0L-3 -3Z" />)}</g>
        {/* gelombang bunyi */}
        {SEQ.map((b, k) => { const g = (((u - k) % S) + S) % S; if (g > 3) return null; const q = g / 3, x = xs(b); return <g key={k}><circle cx={x} cy={610} r={150 * (1 - q * 0.4) + 60} fill="url(#gl)" opacity={0.55 * (1 - q)} />{[0, 1].map((j) => { const r = 110 + 210 * Math.max(0, q - j * 0.12); return <g key={j} fill="none" stroke="#ffe39a" strokeWidth={6 * (1 - q)} strokeLinecap="round" opacity={(1 - q) * 0.75}><path d={`M${x - r} ${610 - 70}Q${x - r - 26} 610 ${x - r} ${610 + 70}`} /><path d={`M${x + r} ${610 - 70}Q${x + r + 26} 610 ${x + r} ${610 + 70}`} /></g>; })}{[0, 1, 2].map((j) => <path key={'s' + j} transform={`translate(${x + (j - 1) * 46 + 20 * Math.sin(q * 5 + j)} ${440 - q * 300 - j * 16}) scale(${1.7 * Math.sin(Math.PI * Math.min(1, q))})`} d="M0 -13L3.500 -3.500L13 0L3.500 3.500L0 13L-3.500 3.500L-13 0L-3.500 -3.500Z" fill="#ffe9a8" />)}</g>; })}
        {Array.from({length: N}, (_, i) => {
          const g = age(i), a = Math.exp(-g * 1.15) * Math.min(1, g * 8), sh = 27 * a * Math.sin(g * 27), tl = 20 * a * Math.sin(g * 27 - 0.9), x = xs(i), k = 1.06 - i * 0.055, h1 = 420 * k, h2 = 280 * k, bt = 800 - i * 20;
          return (
            <g key={i}><ellipse cx={x} cy={962} rx={70} ry={7} fill="#000" opacity={0.2} />
              <g transform={`rotate(${sh * 0.12} ${x} ${RY})`}>
                <path d={`M${x - 42} ${RY - 26}V${RY + 60}M${x + 42} ${RY - 26}V${RY + 60}`} stroke="#c23a4a" strokeWidth={7} />
                <g transform={`translate(${sh * 0.5} 0)`}>
                  <g stroke="#6b3d14" strokeWidth={9} strokeLinecap="round"><path d={`M${x - 78} ${RY + 58}V${bt + 34}M${x + 14} ${RY + 58}V${bt + 34}M${x + 82} ${RY + 120}V${bt + 34}`} /><path d={`M${x - 90} ${RY + 62}H${x + 60}`} strokeWidth={12} /><path d={`M${x - 86} ${RY + 134}H${x + 92}`} /></g><path d={`M${x - 78} ${RY + 62}V${bt + 34}M${x + 14} ${RY + 62}V${bt + 34}`} stroke="#d9a35a" strokeWidth={3} />
                  <g transform={`rotate(${tl * 0.2} ${x - 32} ${RY + 134})`}><Tube x={x - 32} top={bt - h1} h={h1} w={64} /></g><g transform={`rotate(${tl * 0.27} ${x + 48} ${RY + 134})`}><Tube x={x + 48} top={bt - h2} h={h2} w={50} /></g>
                  <path d={`M${x - 104} ${bt + 14}Q${x} ${bt + 5} ${x + 108} ${bt + 14}V${bt + 48}Q${x} ${bt + 60} ${x - 104} ${bt + 48}Z`} fill="url(#rd)" stroke="#3a1a08" strokeWidth={3} /><path d={`M${x - 92} ${bt + 24}Q${x} ${bt + 16} ${x + 96} ${bt + 24}`} stroke="#ffcf86" strokeWidth={4} fill="none" opacity={0.7} />
                  {[-84, 92].map((q, j) => <g key={j} transform={`translate(${x + q} ${bt + 50}) rotate(${-tl * 1.3})`}><path d="M-9 0H9L12 54H-12Z" fill={j ? '#f3b53f' : '#c23a4a'} /><path d="M-10 44V64M-3 46V68M4 46V68M10 44V64" stroke={j ? '#f3b53f' : '#c23a4a'} strokeWidth={4} /></g>)}
                </g>
              </g></g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
