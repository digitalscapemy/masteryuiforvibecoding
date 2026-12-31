import React from 'react';
import {f1, H, Lg, lit, mulberry32, Rg, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Selimut tampalan: blok haiwan ladang mengembung bergilir, jahitan larian bergerak; blok tengah besar dikosongkan. */
const S = 270, st = {fill: 'none', stroke: '#fffaf0', strokeWidth: 3.4, strokeDasharray: '9 9', strokeLinecap: 'round' as const};
const A: Record<string, React.ReactNode> = {
  sheep: <g><path d="M-40 34V74M-14 38V74M20 38V74M42 30V74" stroke="#3b3a4a" strokeWidth={13} strokeLinecap="round" /><path d="M-66 10C-86 -14 -64 -44 -44 -38C-36 -66 -4 -68 8 -50C28 -68 58 -52 56 -30C80 -22 76 14 58 20C52 46 22 48 10 38C-6 54 -34 50 -42 34C-58 38 -70 26 -66 10Z" fill="#fffaf0" /><path d="M50 -34C74 -52 100 -36 96 -12C90 8 64 8 54 -6Z" fill="#3b3a4a" /><path d="M-52 4C-68 -12 -52 -32 -36 -26C-28 -50 -4 -52 4 -36C22 -52 44 -40 42 -20" {...st} stroke="#b9a88a" /></g>,
  barn: <g><path d="M-70 74V-14L0 -72L70 -14V74Z" fill="#c4473a" /><path d="M-86 -6L0 -84L86 -6L74 8L0 -58L-74 8Z" fill="#3b4a63" /><rect x={-28} y={14} width={56} height={60} fill="#fffaf0" /><path d="M-28 14L28 74M28 14L-28 74" stroke="#c4473a" strokeWidth={7} /><rect x={-14} y={-34} width={28} height={26} fill="#f3d27a" /></g>,
  hen: <g><path d="M-20 50V78M10 50V78" stroke="#e08a2c" strokeWidth={8} strokeLinecap="round" /><path d="M-78 -30C-64 -14 -44 -14 -30 -20C-6 -22 8 -34 14 -58C26 -80 58 -72 56 -46C60 -4 44 50 -6 54C-54 54 -78 14 -78 -30Z" fill="#d9713c" /><path d="M12 -60C6 -78 20 -84 26 -74C30 -90 46 -84 44 -72C56 -76 60 -62 52 -56Z" fill="#b82f2f" /><path d="M56 -48L78 -38L56 -30Z" fill="#f3b63a" /><circle cx={38} cy={-46} r={5} fill="#2b2430" /><path d="M-44 4C-30 32 4 30 14 2" {...st} /></g>,
  cow: <g><path d="M-52 -40C-74 -46 -84 -30 -78 -12C-60 -8 -50 -14 -44 -22ZM52 -40C74 -46 84 -30 78 -12C60 -8 50 -14 44 -22Z" fill="#6b4a3a" /><path d="M-36 -52C-48 -66 -46 -80 -38 -86M36 -52C48 -66 46 -80 38 -86" stroke="#e8d3a4" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-46 -34C-40 -64 40 -64 46 -34C48 0 36 40 30 56C20 74 -20 74 -30 56C-36 40 -48 0 -46 -34Z" fill="#8a6350" /><path d="M-12 -56C-14 -10 -26 20 -34 38C-30 78 30 78 34 38C26 20 14 -10 12 -56Z" fill="#fffaf0" /><ellipse cy={50} rx={34} ry={22} fill="#eab3a6" /><circle cx={-13} cy={50} r={5} fill="#6b4a3a" /><circle cx={13} cy={50} r={5} fill="#6b4a3a" /><circle cx={-26} cy={-10} r={6} fill="#2b2430" /><circle cx={26} cy={-10} r={6} fill="#2b2430" /></g>,
  sun: <g>{times(12, (i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -28C-18 -48 -14 -74 0 -86C14 -74 18 -48 0 -28Z" fill={i % 2 ? '#f0b429' : '#f6cf63'} />)}<circle r={34} fill="#6b4a3a" /><circle r={22} {...st} stroke="#e8c98a" /></g>,
  goose: <g><path d="M-10 54L-16 78M14 54L20 78" stroke="#e08a2c" strokeWidth={8} strokeLinecap="round" /><path d="M-82 4C-50 -14 -14 -16 10 -8C24 -14 22 -40 20 -58C20 -84 54 -86 58 -64L80 -56L58 -50C54 -20 60 10 40 38C20 62 -36 62 -56 38C-68 26 -76 16 -82 4Z" fill="#fffaf0" /><path d="M58 -66L84 -56L58 -48Z" fill="#e08a2c" /><circle cx={42} cy={-64} r={4.6} fill="#2b2430" /><path d="M-46 14C-24 34 6 32 20 10" {...st} stroke="#b9a88a" /></g>,
};
const G: [string, string, string][] = [['sheep', '#7fa8c9', 'd'], ['sun', '#5b7fa6', 's'], ['barn', '#cfe0d2', 'c'], ['', '#e3a08d', 'p'], ['cow', '#f2d9a0', 's'], ['hen', '#86b59b', 'd'], ['', '#3f5d86', 'p'], ['hen', '#f4dcb8', 'c'], ['', '#8fb8a8', 'p'], ['goose', '#e79c86', 's'], ['sheep', '#6f8f73', 'd'], ['', '#e8c77e', 'p'], ['cow', '#a9c6de', 'c'], ['goose', '#4f7a8f', 's'], ['', '#d98b78', 'p'], ['sun', '#c9dcc4', 'd'], ['barn', '#8db0cf', 's'], ['', '#5f8a78', 'p']];
export const K418AppliqueQuilt: React.FC = () => {
  const t = useT(), r = mulberry32(2);
  const cells: [number, number][] = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) if (!(i >= 2 && i <= 4 && j >= 1 && j <= 2)) cells.push([i, j]);
  const puff = (x: number, y: number) => wave(t, 1, -(x + y) / 2600);
  return (
    <Svg bg="#f1e4cd">
      <defs>
        <Rg id="pf" cx={0.4} cy={0.35} r={0.75} s={[[0, '#ffffff', 0.42], [0.5, '#ffffff', 0], [1, '#1d1a2e', 0.42]]} />
        <pattern id="cl" width={5} height={5} patternUnits="userSpaceOnUse"><path d="M0 1H5M1 0V5" stroke="#000" strokeOpacity={0.07} /></pattern><Lg id="lt" x2={1} s={[[0, '#fff3d6', 0.35], [0.6, '#fff3d6', 0], [1, '#20183a', 0.3]]} />
      </defs>
      <rect width={W} height={H} fill="#f1e4cd" />
      {cells.map(([i, j], n) => {
        const [a, c, k] = G[n % G.length], x = i * S + 15 + S / 2, y = j * S + S / 2, p = puff(x, y), z = 1 + 0.022 * p;
        return (
          <g key={n} transform={`translate(${x} ${y})`}>
            <g transform={`scale(${z})`}>
              <rect x={-126} y={-126} width={252} height={252} rx={10} fill={c} />
              {k === 'p' && times(4, (q) => <path key={q} transform={`rotate(${q * 90})`} d="M0 0L126 -126H0ZM0 0L126 0V-63Z" fill={q % 2 ? lit(c, 0.28) : '#fbf2df'} />)}
              {k === 'd' && times(9, (q) => <circle key={q} cx={-84 + (q % 3) * 84} cy={-84 + Math.floor(q / 3) * 84} r={13} fill={lit(c, 0.25)} />)}
              {k === 's' && times(5, (q) => <rect key={q} x={-126 + q * 56} y={-126} width={22} height={252} fill={lit(c, 0.17)} />)}
              {k === 'c' && times(25, (q) => q % 2 ? <rect key={q} x={-126 + (q % 5) * 50.4} y={-126 + Math.floor(q / 5) * 50.4} width={50.4} height={50.4} fill={lit(c, -0.07)} /> : null)}
              {a && <g transform={`translate(0 4) rotate(${f1(3.4 * wave(t, 1, n * 0.19))}) scale(1.08)`}><g transform="translate(5 8)" opacity={0.22}><circle r={74} fill="#1d1a2e" /></g>{A[a]}</g>}
              <rect x={-126} y={-126} width={252} height={252} rx={10} fill="url(#pf)" opacity={0.62 + 0.3 * p} />
              <rect x={-112} y={-112} width={224} height={224} rx={8} {...st} strokeDashoffset={f1((n % 2 ? 1 : -1) * t * 72)} />
            </g>
          </g>
        );
      })}
      <g transform={`translate(${15 + 3.5 * S} ${2 * S}) scale(${1 + 0.008 * puff(960, 540)})`}>
        <rect x={-396} y={-261} width={792} height={522} rx={12} fill="#fdf5e4" /><rect x={-396} y={-261} width={792} height={522} rx={12} fill="url(#pf)" opacity={0.4} /><rect x={-372} y={-237} width={744} height={474} rx={8} fill="none" stroke="#c4473a" strokeWidth={10} /><rect x={-350} y={-215} width={700} height={430} rx={6} {...st} stroke="#5b7fa6" strokeDashoffset={f1(-t * 90)} />
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <g key={i} transform={`translate(${a * 330} ${b * 194})`}>{times(6, (q) => <ellipse key={q} rx={7} ry={15} cy={-14} transform={`rotate(${q * 60 + 20 * wave(t, 1, i / 4)})`} fill={i % 2 ? '#e3a08d' : '#5b7fa6'} />)}<circle r={7} fill="#f0b429" /></g>)}
      </g>
      <rect width={W} height={H} fill="url(#cl)" /><rect width={W} height={H} fill="url(#lt)" />
      <path d={times(60, () => `M${f1(r() * W)} ${f1(r() * H)}q6 -5 12 2`).join('')} stroke="#fff" strokeOpacity={0.35} strokeWidth={1.6} fill="none" /><Vig c="#20183a" o={0.35} />
    </Svg>
  );
};
