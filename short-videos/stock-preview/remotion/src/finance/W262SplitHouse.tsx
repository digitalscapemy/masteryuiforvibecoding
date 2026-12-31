import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut: rumah terbelah dua menjauh dan bercantum semula, bahagian dalam berlapis dan retak zigzag di tanah. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const pth = (p: (readonly number[])[], z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const ZZ = [[0, -640], [26, -560], [-22, -470], [30, -380], [-16, -290], [24, -200], [-26, -110], [18, -40], [0, 40]];
const S: React.FC<{d: string; f: string; o?: number; x?: number; y?: number}> = ({d, f, o = 0.22, x = 7, y = 11}) => <><path d={d} fill="#1f3350" opacity={o} transform={`translate(${x} ${y})`} /><path d={d} fill={f} /></>;
const side = (s: number, w: number, y0: number, y1: number) => { const p = ZZ.filter(([, y]) => y >= y0 - 1 && y <= y1 + 1).map(([x, y]) => `${x + s * 0} ${y}`); return `M${p.join('L')}L${s * w} ${y1}L${s * w} ${y0}Z`; };
const CL = 'M0 0c-46 0-52-44-10-50c2-46 66-54 84-18c28-26 82-8 76 28c36 2 36 40 0 40Z';

export const W262SplitHouse: React.FC = () => {
  const t = useT();
  const g = ss(0.1, 0.4, t) - ss(0.62, 0.9, t), dx = g * 190, an = g * 5;
  const Half = ({s}: {s: number}) => <g transform={`translate(${960 + s * dx} 850) rotate(${s * an} ${s * 260} 0)`}>
    <clipPath id={`h${s + 1}`}><path d={side(s, 520, -640, 40)} /></clipPath><g clipPath={`url(#h${s + 1})`}>
      <path d="M-300 0V-350H300V0Z" fill="#f7ead2" /><path d="M-300 -330H300V-350H-300Z" fill="#e0c79c" />{seq(9).map((i) => <path key={i} d={`M-300 ${-36 - i * 34}H300`} stroke="#e6d2aa" strokeWidth={4} />)}
      <path d="M-370 -330L0 -600L370 -330Z" fill="#1f3350" opacity={0.2} transform="translate(6 12)" /><path d="M-370 -340L0 -610L370 -340Z" fill="#e8705a" /><path d="M-280 -362L0 -566L280 -362Z" fill="#f08e78" />{seq(5).map((i) => <path key={i} d={`M${-250 + i * 52} ${-376 - i * 38}H${250 - i * 52}`} stroke="#d95c47" strokeWidth={7} strokeDasharray="30 9" />)}
      {[-210, 120].map((x) => <g key={x}><S d={`M${x} -260h92v104h-92Z`} f="#2f6a94" o={0.18} x={4} y={6} /><path d={`M${x + 8} -252h34v40h-34zM${x + 50} -252h34v40h-34zM${x + 8} -204h34v40h-34zM${x + 50} -204h34v40h-34z`} fill={0.5 + 0.5 * wave(t, 1, x > 0 ? 0.2 : 0.7) > 0.2 ? '#ffe29a' : '#bfe0ee'} /><path d={`M${x - 10} -150h112v14h-112z`} fill="#e8705a" /></g>)}
      <path d="M-52 0V-128a52 52 0 0 1 104 0V0Z" fill="#2f6a94" /><path d="M-36 0V-124a36 36 0 0 1 72 0V0Z" fill="#4f8fb8" /><circle cx={22} cy={-66} r={6} fill="#ffe29a" />
    </g>
    {g > 0.01 && <path d={`M${ZZ.filter(([, y]) => y > -605 && y <= 0).map(([x, y]) => `${x} ${y}`).join('L')}`} stroke="#fffaf0" strokeWidth={11 * Math.min(1, g * 4)} fill="none" strokeLinejoin="bevel" />}
  </g>;
  return (
    <AbsoluteFill style={{background: '#9cc7dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#7fb4d4', '#d9ecee')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{[[960, 470, 520], [960, 470, 400], [960, 470, 280]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + wave(t, 1, i * 0.2) * 8} fill="#fff" opacity={0.16} />)}
        {[[0.05, 170, 1.2], [0.38, 90, 0.9], [0.7, 250, 1], [0.88, 130, 0.7]].map(([p, y, s], i) => <g key={i} transform={`translate(${-260 + fr(p + t) * 2440} ${y}) scale(${s})`}><S d={CL} f="#fff" o={0.13} /></g>)}
        <S d="M0 720Q240 560 520 690T1080 640T1560 680T1920 600V1100H0Z" f="#a9cdb8" /><S d="M0 790Q340 660 700 770T1400 740T1920 760V1100H0Z" f="#7fb094" />
        {[[170, 800, 1.1], [330, 830, 0.8], [1640, 810, 1.15], [1800, 830, 0.85]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.3) * 1.2})`}><S d="M-9 0V-60H9V0Z" f="#a86a4a" /><S d="M-74 -50L0 -190L74 -50Z" f="#3f8a72" /><S d="M-58 -120L0 -240L58 -120Z" f="#55a088" /></g>)}
        <S d="M0 850H1920V1100H0Z" f="#5a9478" />{[[1.35, '#1f3350'], [0.8, '#0f1c2e']].map(([k, f]) => { const p = [[0, 850], [26, 880], [-18, 920], [30, 965], [-14, 1010], [34, 1050], [10, 1095]], w = (y: number) => g * (16 + (y - 850) * 0.62) * +k; return <path key={k} d={pth([...p.map(([x, y]) => [960 + x - w(y), y]), ...[...p].reverse().map(([x, y]) => [960 + x + w(y), y])])} fill={String(f)} opacity={Math.min(1, g * 6)} />; })}
        <g opacity={0.25}><ellipse cx={960 - dx - 160} cy={858} rx={230} ry={16} fill="#1f3350" /><ellipse cx={960 + dx + 160} cy={858} rx={230} ry={16} fill="#1f3350" /></g>
        <Half s={-1} /><Half s={1} />
        {seq(12).map((i) => { const r = mulberry32(i + 5), a = r() * 260 - 130, y = 300 + r() * 460, o = Math.sin(Math.min(1, g) * Math.PI * 0.5); return <g key={i} transform={`translate(${960 + a * g * 0.9} ${y + wave(t, 1, r()) * 26}) rotate(${wave(t, 1, r()) * 50 + r() * 200}) scale(${o})`}><S d="M-14 -10L12 -14L16 8L-8 14Z" f={['#f7ead2', '#e8705a', '#f08e78'][i % 3]} x={3} y={5} /></g>; })}
        <S d="M0 1000Q300 960 620 1010T1280 1000T1920 980V1100H0Z" f="#3f7a62" />
      </svg>
    </AbsoluteFill>
  );
};
