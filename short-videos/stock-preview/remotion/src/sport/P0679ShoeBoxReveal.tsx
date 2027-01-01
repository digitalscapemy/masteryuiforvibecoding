import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {ease, fr, G, hold, lerp, pl, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(431), CF = seq(46, () => ({a: -Math.PI / 2 + (r() - 0.5) * 1.9, v: 300 + r() * 620, s: 9 + r() * 14, c: ['#ffcf3f', '#ff7a5c', '#4fb7a5', '#fff6e2', '#6d8fe0'][Math.floor(r() * 5)], p: r(), w: r()}));
/** Kotak kasut kertas berlapis membuka; kasut naik bercahaya. */
export const P0679ShoeBoxReveal: React.FC = () => {
  const t = fr(useT() + 0.42), o = hold(t, 0.05, 0.22, 0.8, 0.97), up = ease(hold(t, 0.16, 0.36, 0.7, 0.9)), fl = 9 * wave(t, 2) * up, cx = 960, by = 800;
  const Sh = ({d, c, e = 8}: {d: string; c: string; e?: number}) => <g><path d={d} fill="#4a2c12" opacity={0.22} transform={`translate(${e} ${e * 1.3})`} /><path d={d} fill={c} /></g>;
  const tissue = (k: number, c: string) => { const n = 11; return <Sh c={c} e={5} d={`M${cx - 400} ${by}` + seq(n, (i) => { const x = cx - 400 + (i / (n - 1)) * 800, h = (40 + 80 * fr(i * 0.618 + k * 0.31) + (i === 0 || i === n - 1 ? 30 : 0)) * (0.25 + 0.75 * o) + 9 * wave(t, 3, i * 0.17 + k * 0.3) * o; return `L${x} ${by - h}L${x + 36} ${by - h * 0.35}`; }).join('') + `L${cx + 400} ${by}Z`} />; };
  return (
    <Sv>
      <defs><G id="b" r a={[0.5, 0.5, 0.75]} s={[[0, '#ffe08a'], [0.6, '#f9b84c'], [1, '#e8953a']]} /><G id="ry" s={[[0, '#fffbe0', 0], [1, '#fffbe0', 0.9]]} /><G id="gl" r s={[[0, '#fffbe6', 0.95], [1, '#fff3b0', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {seq(18, (i) => { const a = (i / 18) * TAU + (t * TAU) / 18; return <path key={i} d={pl([[cx, 560], [cx + Math.cos(a) * 1500, 560 + Math.sin(a) * 1500], [cx + Math.cos(a + 0.17) * 1500, 560 + Math.sin(a + 0.17) * 1500]])} fill="#fff" opacity={0.13} />; })}
      {seq(3, (k) => <Sh key={k} e={6} c={['#e2873a', '#cf6f31', '#b65a2b'][k]} d={sm(seq(14, (i) => [i * 160 - 80, 905 + k * 48 + 14 * Math.sin(i * 1.3 + k * 2)])) + 'V1120H-80Z'} />)}
      <ellipse cx={cx} cy={1000} rx={600} ry={34} fill="#4a2c12" opacity={0.3} />
      {/* penutup terbuka di belakang */}
      {(() => { const h = lerp(-18, 190, o), q = [[cx - 440, by - 20], [cx + 440, by - 20], [cx + 440 + 46 * o, by - 20 - h], [cx - 440 - 46 * o, by - 20 - h]]; return <g><Sh c="#a8683a" d={pl(q)} /><path d={pl([[q[0][0] + 24, q[0][1] - 8], [q[1][0] - 24, q[1][1] - 8], [q[2][0] - 30, q[2][1] + 16 * o], [q[3][0] + 30, q[3][1] + 16 * o]])} fill="#d99b5f" opacity={o} /><Sh e={4} c="#c58248" d={pl([q[3], q[2], [q[2][0] + 6, q[2][1] - 34], [q[3][0] - 6, q[3][1] - 34]])} /></g>; })()}
      <path d={pl([[cx - 380, by - 10], [cx + 380, by - 10], [cx + 560 + 30 * wave(t, 1), 60], [cx - 560 - 30 * wave(t, 1), 60]])} fill="url(#ry)" opacity={0.6 * o} /><circle cx={cx} cy={by - 260 * up} r={430} fill="url(#gl)" opacity={o * 0.9} />
      {tissue(0, '#fdf3dd')}
      {/* kasut */}
      <g transform={`translate(${cx} ${lerp(by + 120, by - 300, up) + fl}) rotate(${lerp(0, -11, up)}) scale(1.35)`} opacity={ease(up * 6)}>
        <Sh e={9} c="#fff6e2" d="M-236 48C-262 58 -262 96 -236 104C-120 126 120 126 240 102C276 92 276 58 248 48Z" /><path d="M-250 84C-120 110 120 110 262 80C258 92 250 99 240 102C120 126 -120 126 -236 104C-244 100 -248 92 -250 84Z" fill="#ff7a5c" />
        <Sh e={5} c="#2f8f86" d="M-236 52C-254 -14 -250 -92 -226 -150C-210 -168 -184 -160 -170 -138C-138 -104 -86 -108 -58 -146C-44 -164 -18 -160 -4 -140C44 -66 116 -34 196 -12C246 2 268 28 250 54C110 74 -110 74 -236 52Z" />
        <Sh e={4} c="#1d5f5c" d="M-236 52C-248 10 -250 -40 -244 -86C-194 -82 -160 -38 -156 64C-184 61 -212 57 -236 52Z" /><Sh e={4} c="#55c0ae" d="M132 -30C104 0 98 32 106 68C158 66 206 61 250 54C268 28 246 2 196 -12C174 -18 152 -24 132 -30Z" /><Sh e={4} c="#ffcf3f" d="M-98 24L-60 -36L-22 24L-60 50Z" />
        {seq(5, (i) => <path key={i} d={`M${-8 + i * 27} ${-116 + i * 22}l-34 36`} stroke="#fff6e2" strokeWidth={13} strokeLinecap="round" />)}<path d="M-226 -150C-210 -168 -184 -160 -170 -138C-138 -104 -86 -108 -58 -146" stroke="#1d5f5c" strokeWidth={17} fill="none" strokeLinecap="round" />
      </g>
      {CF.map((c, i) => { const u = (t - 0.17 - c.p * 0.06) / 0.5; if (u < 0 || u > 1) return null; const x = cx + Math.cos(c.a) * c.v * u * 1.3, y = by - 40 + Math.sin(c.a) * c.v * 1.5 * u + 900 * u * u; return <g key={i} transform={`translate(${x} ${y}) rotate(${720 * u * (c.w - 0.5) * 3}) scale(1 ${Math.cos(TAU * (u * 3 + c.w))})`} opacity={Math.min(1, 6 * (1 - u))}><rect x={-c.s} y={-c.s * 0.55} width={c.s * 2} height={c.s * 1.1} fill={c.c} /></g>; })}
      {tissue(1, '#fffaf0')}
      {/* kotak depan */}
      <Sh e={10} c="#c98a4e" d={pl([[cx - 430, by - 14], [cx + 430, by - 14], [cx + 410, 990], [cx - 410, 990]])} /><path d={pl([[cx + 120, by - 14], [cx + 430, by - 14], [cx + 410, 990], [cx + 90, 990]])} fill="#b5763d" opacity={0.5} /><path d={pl([[cx - 430, by - 14], [cx + 430, by - 14], [cx + 428, by + 8], [cx - 428, by + 8]])} fill="#e7b57e" />
      <Sh e={4} c="#fff6e2" d={pl([[cx - 190, by + 44], [cx + 190, by + 44], [cx + 184, by + 140], [cx - 184, by + 140]])} />{seq(3, (i) => <path key={i} d={`M${cx - 92 + i * 62} ${by + 64}l38 28l-38 28`} stroke={i === Math.floor(t * 12) % 3 ? '#ff7a5c' : '#2f8f86'} strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" />)}
    </Sv>
  );
};
