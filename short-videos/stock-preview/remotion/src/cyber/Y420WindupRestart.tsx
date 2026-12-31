import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Low-poly: robot mainan dihidupkan semula. Kunci pusing berputar, mata menyala, kaki melangkah di tempat. */
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const F: React.FC<{p: string; c: string}> = ({p, c}) => <path d={p} fill={c} stroke={c} strokeWidth={1.2} strokeLinejoin="round" />;
const BGT = (() => { const o: {d: string; k: number}[] = [], nx = 11, ny = 6, P = (i: number, j: number) => [i * 192 + 60 * Math.sin(i * 7.3 + j * 3.1) * (i % nx ? 1 : 0), j * 150 + 44 * Math.cos(i * 4.7 + j * 5.9) * (j % ny ? 1 : 0)]; for (let i = 0; i < nx - 1; i++) for (let j = 0; j < ny; j++) { const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1); o.push({d: `M${a}L${b}L${c}Z`, k: Math.abs(Math.sin(i * 3.3 + j * 8.1))}, {d: `M${a}L${c}L${d}Z`, k: Math.abs(Math.sin(i * 5.1 + j * 2.7 + 1))}); } return o; })();
const Leg: React.FC<{x: number; up: number}> = ({x, up}) => <g transform={`translate(${x} ${-38 * up})`}><F p="M-34 190L34 190L30 290L-30 290Z" c="#3b8f98" /><F p="M34 190L56 180L50 278L30 290Z" c="#226069" /><F p="M-52 290L34 290L46 344L-66 344Z" c="#f5b93a" /><F p="M34 290L66 276L78 330L46 344Z" c="#b87a16" /><F p="M-52 290L-30 276L66 276L34 290Z" c="#ffdb80" /></g>;
export const Y420WindupRestart: React.FC = () => {
  const t = (useT() + 0.4) % 1;
  const wind = 0.5 * sm((t - 0.03) / 0.08) + 0.5 * sm((t - 0.13) / 0.08) + 0.5 * sm((t - 0.23) / 0.08), un = sm((t - 0.33) / 0.62) * 1.5, key = (wind - un) * 360;
  const on = sm((t - 0.31) / 0.05) * (1 - sm((t - 0.9) / 0.08)), st = on * Math.max(0, wave(t, 8)), st2 = on * Math.max(0, wave(t, 8, 0.5)), bob = -12 * on * Math.abs(wave(t, 8)), lean = 3 * on * wave(t, 8);
  const kx = Math.cos((key * Math.PI) / 180), eye = on > 0.5 ? '#7dfff0' : '#1d2340';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#5b3f9e'}}>
      <defs><radialGradient id="g"><stop offset="0" stopColor="#7dfff0" stopOpacity="0.7" /><stop offset="1" stopColor="#7dfff0" stopOpacity="0" /></radialGradient><radialGradient id="sp"><stop offset="0" stopColor="#ffd7f2" stopOpacity="0.5" /><stop offset="1" stopColor="#ffd7f2" stopOpacity="0" /></radialGradient></defs>
      {BGT.map((q, i) => <path key={i} d={q.d} fill={`hsl(${262 - q.k * 14} 44% ${42 + q.k * 12 + 2.5 * wave(t, 1, i * 0.07)}%)`} stroke={`hsl(${262 - q.k * 14} 44% ${42 + q.k * 12}%)`} />)}
      <F p="M0 850L520 830L1100 846L1920 824V1080H0Z" c="#2f9aa0" /><F p="M0 850L520 830L700 1080H0Z" c="#3cb0b2" /><F p="M1100 846L1920 824V1080H1360Z" c="#26828b" /><F p="M520 830L1100 846L960 1080H700Z" c="#35a5a9" />
      <circle cx={1290} cy={520} r={640} fill="url(#sp)" />
      <F p="M960 966L1100 926L1480 920L1680 950L1560 1000L1160 1010Z" c="#1d6670" />
      {/* roda gigi dan skru di lantai */}
      {[[260, 950, 50, 1], [440, 1010, 34, -1], [1770, 1010, 44, 1]].map(([x, y, s, d], i) => <g key={i} transform={`translate(${x} ${y}) scale(1 0.55) rotate(${d * 45 * 2 * t})`}>{Array.from({length: 8}, (_, k) => <F key={k} p={`M${-s * 0.2} ${-s * 0.9}L${-s * 0.14} ${-s * 1.25}H${s * 0.14}L${s * 0.2} ${-s * 0.9}Z`} c="#f5b93a" />).map((e, k) => <g key={k} transform={`rotate(${k * 45})`}>{e}</g>)}<circle r={s} fill="#ffcf5e" /><path d={`M0 0L${s} 0A${s} ${s} 0 0 1 0 ${s}Z`} fill="#d9962a" /><circle r={s * 0.4} fill="#2f8f97" /></g>)}
      <g transform={`translate(1290 622)`}>
        <Leg x={-86} up={st} /><Leg x={88} up={st2} />
        <g transform={`translate(0 ${bob}) rotate(${lean} 0 200)`}>
          {/* kunci di sisi kiri */}
          <g transform="translate(-196 40)"><F p="M-84 -13H40V13H-84Z" c="#c9d3e6" /><F p="M-84 0H40V13H-84Z" c="#8290b0" />
            <g transform={`translate(-104 0) scale(1 ${Math.max(0.12, Math.abs(kx)) * (kx < 0 ? -1 : 1)})`}><path d="M0 -14C-26 -110 -104 -108 -104 -58S-30 -20 0 -14ZM0 14C-26 110 -104 108 -104 58S-30 20 0 14Z" fill="#ffcf5e" stroke="#b87a16" strokeWidth={9} strokeLinejoin="round" /><path d="M-26 -34C-44 -78 -78 -84 -78 -60S-50 -40 -26 -34ZM-26 34C-44 78 -78 84 -78 60S-50 40 -26 34Z" fill="#5b3f9e" /><F p="M-14 -20H20V20H-14Z" c="#ffe39a" /></g></g>
          {/* badan */}
          <F p="M-172 -40L150 -40L172 190L-186 190Z" c="#49b9c0" /><F p="M-172 -40L-10 70L-186 190Z" c="#5ed0d2" /><F p="M-10 70L172 190L-186 190Z" c="#379ea8" /><F p="M150 -40L212 -78L226 146L172 190Z" c="#24707c" /><F p="M-172 -40L-108 -78L212 -78L150 -40Z" c="#8ee9e4" />
          <F p="M-104 24H92V142H-104Z" c="#1d2340" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-88 + i * 30} y={126 - 84 * (0.12 + on * (0.45 + 0.4 * wave(t, 3 + (i % 3), i * 0.19)))} width={20} height={84 * (0.12 + on * (0.45 + 0.4 * wave(t, 3 + (i % 3), i * 0.19)))} fill={i % 2 ? '#ffcf5e' : '#7dfff0'} />)}
          {/* lengan */}
          <g transform={`rotate(${-24 * st + 24 * st2} 190 0)`}><F p="M196 -16L250 0L262 120L214 128Z" c="#f5b93a" /><F p="M250 0L272 -14L284 108L262 120Z" c="#b87a16" /><F p="M206 128H276L262 178H224Z" c="#c9d3e6" /></g>
          <g transform={`rotate(${24 * st - 24 * st2} -150 -10)`}><F p="M-206 -18L-158 -26L-150 104L-200 112Z" c="#ffcf5e" /><F p="M-206 -18L-150 104L-200 112Z" c="#f5b93a" /><F p="M-210 112H-142L-152 162H-196Z" c="#c9d3e6" /></g>
          {/* kepala */}
          <g transform={`translate(0 ${26 - 6 * on * Math.abs(wave(t, 8, 0.1)) + 12 * (1 - on)}) rotate(${7 * (1 - on)})`}>
            <F p="M-40 -78H60V-104H-40Z" c="#8290b0" /><circle cx={0} cy={-200} r={250} fill="url(#g)" opacity={0.7 * on} />
            <F p="M-150 -288L140 -288L156 -100L-162 -100Z" c="#f07aa8" /><F p="M-150 -288L0 -190L-162 -100Z" c="#ff9cc0" /><F p="M0 -190L156 -100L-162 -100Z" c="#d95f92" /><F p="M140 -288L198 -322L212 -138L156 -100Z" c="#9c3a68" /><F p="M-150 -288L-90 -322L198 -322L140 -288Z" c="#ffc4da" />
            <F p="M-122 -252H112V-146H-122Z" c="#1d2340" />{[-66, 54].map((x) => <g key={x}><path d={on > 0.5 ? `M${x} -234L${x + 30} -216V-184L${x} -166L${x - 30} -184V-216Z` : `M${x - 30} -202H${x + 30}V-194H${x - 30}Z`} fill={on > 0.5 ? eye : '#5a6390'} />{on > 0.5 && <path d={`M${x} -234L${x + 30} -216L${x} -200Z`} fill="#d8fffa" />}</g>)}
            <F p="M12 -322H34V-372H12Z" c="#8290b0" /><path d="M23 -418L50 -400V-372L23 -354L-4 -372V-400Z" fill={on > 0.5 && wave(t, 10) > 0 ? '#ffe28a' : '#d9962a'} /><path d="M23 -418L50 -400L23 -386L-4 -400Z" fill="#fff3c4" opacity={0.7} />
          </g>
        </g>
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => { const a = -0.3 - i * 0.5, R = 470 + 40 * wave(t, 4, i * 0.2); return <path key={i} transform={`translate(${1290 + R * Math.cos(a)} ${430 + R * 0.8 * Math.sin(a)}) rotate(${(a * 360) / TAU + 90}) scale(${on})`} d="M-11 0L0 -46L11 0L0 16Z" fill={i % 2 ? '#ffcf5e' : '#7dfff0'} />; })}
    </svg>
  );
};
