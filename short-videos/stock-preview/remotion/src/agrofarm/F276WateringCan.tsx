import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: tin penyiram zink menyenget dan menuang ke deretan pasu anak benih; daun terangkat selepas disiram. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const rnd = mulberry32(276);
const blot = (r: number, seed: number, n = 14, k = 0.22) => { const q = mulberry32(seed), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, z = r * (1 - k / 2 + q() * k); return [Math.cos(a) * z, Math.sin(a) * z]; }); let d = ''; p.forEach((v, i) => { const m = [(v[0] + p[(i + 1) % n][0]) / 2, (v[1] + p[(i + 1) % n][1]) / 2]; d += i ? `Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }); return d + `Q${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} ${((p[0][0] + p[1][0]) / 2).toFixed(1)} ${((p[0][1] + p[1][1]) / 2).toFixed(1)}Z`; };
const Wash: React.FC<{x: number; y: number; r: number; c: string; s: number; o?: number; sx?: number; sy?: number}> = ({x, y, r, c, s, o = 0.3, sx = 1, sy = 1}) => <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`}><path d={blot(r, s)} fill={c} opacity={o} /><path d={blot(r * 0.93, s + 1)} fill={c} opacity={o * 0.7} /><path d={blot(r * 0.74, s + 2)} fill={c} opacity={o * 0.6} /><path d={blot(r, s)} fill="none" stroke={c} strokeWidth={4} opacity={o * 0.9} /></g>;
const SPL = Array.from({length: 46}, () => ({x: rnd() * W, y: rnd() * 700, r: 2 + rnd() * 9, c: Math.floor(rnd() * 4), o: 0.1 + rnd() * 0.25}));
const DR = Array.from({length: 130}, () => ({p: rnd(), u: rnd(), k: 9 + Math.floor(rnd() * 4), w: 2 + rnd() * 3}));
const POT = [380, 590, 800, 1010];
const PAPER = Array.from({length: 420}, () => ({x: rnd() * W, y: rnd() * H, r: 0.8 + rnd() * 1.6, o: rnd() * 0.12}));

export const F276WateringCan: React.FC = () => {
  const t = useT();
  const tilt = ss((t - 0.02) / 0.12) * (1 - ss((t - 0.8) / 0.14)), flow = ss((t - 0.12) / 0.05) * (1 - ss((t - 0.74) / 0.06));
  // tin bergerak perlahan dari kanan ke kiri sambil menuang
  const mv = ss((t - 0.12) / 0.6) * (1 - ss((t - 0.82) / 0.17)), cx = 1390 - mv * 560, cy = 330 - Math.sin(t * TAU) * 4, ang = -tilt * 34 + wave(t, 3) * 0.7;
  const a = (ang * Math.PI) / 180, rx = cx + (-300 * Math.cos(a) + 96 * Math.sin(a)), ry = cy + (-300 * Math.sin(a) - 96 * Math.cos(a));
  const wet = (x: number) => { const th = 0.12 + ((1010 - x) / 560) * 0.5; return ss((t - th - 0.04) / 0.12) * (1 - ss((t - 0.9) / 0.1)); };
  return (
    <AbsoluteFill style={{background: '#fdf9ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="s276" cx=".3" cy=".3" r=".9"><stop offset="0" stopColor="#fffdf4" /><stop offset="1" stopColor="#f3ecd6" /></radialGradient>
          <linearGradient id="z276" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfeaf0" /><stop offset=".4" stopColor="#a9c3d1" /><stop offset=".7" stopColor="#7e9fb3" /><stop offset="1" stopColor="#a4bfcc" /></linearGradient>
          <linearGradient id="p276" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#eda57c" /><stop offset=".5" stopColor="#d37f56" /><stop offset="1" stopColor="#a9583a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#s276)" />
        <Wash x={420} y={420} r={430} c="#b9dcc0" s={11} o={0.24} sx={1.5} /><Wash x={1500} y={620} r={360} c="#cfe3a6" s={21} o={0.26} sx={1.4} /><Wash x={980} y={300} r={300} c="#bfe0e6" s={31} o={0.22} sx={1.6} /><Wash x={1680} y={250} r={150} c="#ffe08a" s={41} o={0.3} />
        {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={['#8cc69c', '#9fd0da', '#e8c86a', '#7db38b'][s.c]} opacity={s.o} />)}
        {/* semak belakang */}
        {Array.from({length: 18}, (_, i) => { const x = 40 + i * 110, h = 150 + ((i * 67) % 130), w = wave(t, 1, i * 0.11) * 3; return <g key={i} transform={`translate(${x} 800) rotate(${w + ((i * 13) % 17) - 8})`} opacity={0.34}><path d={`M0 0Q4 ${-h * 0.5} 0 ${-h}`} stroke="#5f9f76" strokeWidth={6} fill="none" />{[0.35, 0.55, 0.75, 0.95].map((q, k) => <path key={k} transform={`translate(0 ${-h * q}) rotate(${k % 2 ? 40 : -40})`} d="M0 0C-24 -20 -22 -56 0 -80C22 -56 24 -20 0 0Z" fill={['#7dbb8a', '#9ccf8c', '#64a884'][(i + k) % 3]} />)}</g>; })}
        {/* bangku */}
        <path d="M120 826C600 818 1300 832 1790 822L1800 868C1300 876 600 864 112 872Z" fill="#c79a6a" opacity={0.9} /><path d="M120 826C600 818 1300 832 1790 822L1792 836C1300 844 600 832 118 840Z" fill="#e6c392" opacity={0.9} /><path d={[200, 460, 720, 1100, 1400].map((x) => `M${x} 852q90 -8 190 2`).join('')} stroke="#8a6238" strokeWidth={3} fill="none" opacity={0.5} />
        <path d="M230 868L212 1080H262L276 868ZM1640 868L1656 1080H1706L1690 868Z" fill="#b08455" opacity={0.85} /><Wash x={940} y={1070} r={90} c="#8fae7e" s={51} o={0.3} sx={9} />
        {/* air jatuh */}
        {flow > 0.01 && DR.map((d, i) => { const q = (t * d.k + d.p) % 1, x0 = rx + (d.u - 0.5) * 74 * Math.cos(a) - 6, y0 = ry + (d.u - 0.5) * 74 * Math.sin(a) + 8, vx = -(60 + d.u * 90), T = q * 1.05, x = x0 + vx * T, y = y0 + 60 * T + 400 * T * T, y2 = y0 + 60 * (T + 0.04) + 400 * (T + 0.04) ** 2; return y < 720 && <path key={i} d={`M${x} ${y}L${x + vx * 0.04} ${y2}`} stroke={i % 3 ? '#6fb4cf' : '#a9dbe8'} strokeWidth={d.w} strokeLinecap="round" opacity={flow * 0.8 * Math.min(1, q * 9)} />; })}
        {/* pasu */}
        {POT.map((x, i) => {
          const w = wet(x), g = 0.86 + 0.14 * w, droop = (1 - w) * 20, sh = wave(t, 2, i * 0.2) * 2.4;
          return (
            <g key={x} transform={`translate(${x} 822)`}>
              <ellipse cx={8} cy={4} rx={86} ry={10} fill="#6b4a2a" opacity={0.3} />
              <g transform={`translate(0 -108) scale(${g})`}>
                <path d={`M0 6C${sh} -30 ${sh * 2} -70 ${sh * 3} ${-128 - i % 2 * 22}`} stroke="#5d9e5c" strokeWidth={8} fill="none" strokeLinecap="round" />
                {[[-34, -1], [-66, 1], [-96, -1], [-122, 1]].map(([y, s], k) => <g key={k} transform={`translate(${sh * (-y / 45)} ${y}) scale(${s} 1) rotate(${droop - 12 + k * 3})`}><path d="M0 0C16 -34 60 -42 92 -20C76 10 30 20 0 0Z" fill={['#7cc06a', '#96d07a', '#62ad66', '#a9da86'][(k + i) % 4]} opacity={0.88} /><path d="M0 0C16 -34 60 -42 92 -20" stroke="#4c8f52" strokeWidth={2.6} fill="none" opacity={0.6} /><path d="M4 0Q40 -18 82 -19" stroke="#e9f7d6" strokeWidth={2.6} fill="none" opacity={0.8} /></g>)}
                <path transform={`translate(${sh * 3} ${-126 - i % 2 * 22}) rotate(${-8 + sh * 2})`} d="M0 0C-26 -22 -24 -60 2 -84C28 -58 24 -22 0 0Z" fill="#b2e08e" opacity={0.92} />
              </g>
              <ellipse cy={-104} rx={62} ry={11} fill={`rgb(${120 - w * 44},${82 - w * 34},${54 - w * 20})`} />
              <path d="M-72 -110H72L68 -78H-68Z" fill="url(#p276)" opacity={0.94} /><path d="M-62 -78H62L48 0C30 8 -30 8 -48 0Z" fill="url(#p276)" opacity={0.9} /><path d="M-62 -78H62L60 -66H-60Z" fill="#7d3a22" opacity={0.35} /><path d="M-52 -60L-40 -10" stroke="#ffd9bd" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><path d="M-72 -110H72L68 -78H-68Z" fill="none" stroke="#8c4529" strokeWidth={2.5} opacity={0.6} />
              {w > 0.05 && w < 0.98 && [0, 1, 2].map((k) => { const q = (t * 11 + k / 3) % 1; return <ellipse key={k} cx={(k - 1) * 28} cy={-106} rx={18 * q} ry={4 * q} fill="none" stroke="#bfe7f0" strokeWidth={3} opacity={(1 - q) * flow} />; })}
            </g>
          );
        })}
        {/* tin penyiram */}
        <g transform={`translate(${cx} ${cy}) rotate(${ang})`}>
          <path d="M150 -92C250 -110 270 40 146 84" stroke="#7e9fb3" strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M150 -96C240 -110 256 26 146 76" stroke="#e6f0f4" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d="M-96 -96C-70 -190 90 -190 120 -98" stroke="#7e9fb3" strokeWidth={18} fill="none" /><path d="M-90 -100C-64 -180 84 -182 112 -104" stroke="#e6f0f4" strokeWidth={5} fill="none" opacity={0.8} />
          <path d="M-112 70L-270 -74L-250 -96L-108 14Z" fill="url(#z276)" /><path d="M-112 26L-252 -88" stroke="#eef6f9" strokeWidth={6} opacity={0.7} />
          <path d="M-272 -58L-326 -118C-318 -140 -278 -148 -262 -134L-236 -92Z" fill="url(#z276)" stroke="#5f8295" strokeWidth={3} /><ellipse cx={-297} cy={-129} rx={42} ry={12} transform="rotate(-18 -297 -129)" fill="#6d8fa3" /><g fill="#d9e8ee">{[-24, -8, 8, 24].map((d) => <circle key={d} cx={-297 + d} cy={-129 - d * 0.32} r={3} />)}</g>
          <path d="M-126 -104C-60 -92 70 -92 140 -104L150 118C80 138 -66 138 -134 118Z" fill="url(#z276)" /><ellipse cx={7} cy={-104} rx={133} ry={18} fill="#6d8fa3" /><ellipse cx={7} cy={-102} rx={118} ry={12} fill="#48697c" /><path d="M-129 -48C-60 -34 74 -34 143 -48M-132 62C-64 78 76 78 147 62" stroke="#5f8295" strokeWidth={5} fill="none" opacity={0.7} /><path d="M-98 -80L-104 104" stroke="#f3f9fb" strokeWidth={15} strokeLinecap="round" opacity={0.65} /><path d="M112 -76L122 100" stroke="#54788c" strokeWidth={18} strokeLinecap="round" opacity={0.35} />
          <path d={blot(44, 71)} transform="translate(30 18) scale(1.3 .8)" fill="#8fb4a4" opacity={0.3} />
        </g>
        {PAPER.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i % 2 ? '#fff' : '#9a8a63'} opacity={p.o + 0.03} />)}
      </svg>
    </AbsoluteFill>
  );
};
