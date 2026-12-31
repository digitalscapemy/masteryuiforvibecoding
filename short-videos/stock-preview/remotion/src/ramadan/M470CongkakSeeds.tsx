import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Congkak dari atas: siput melompat dari rumah ke rumah mengelilingi papan ukir di atas tikar mengkuang. */
type Pt = [number, number];
const CX = 960, CY = 560, HR = 68, GAP = 160, ROW = 92;
const PIT: (Pt & {})[] = [...Array.from({length: 7}, (_, i): Pt => [CX - 3 * GAP + i * GAP, CY + ROW]), [CX + 4.22 * GAP, CY], ...Array.from({length: 7}, (_, i): Pt => [CX + 3 * GAP - i * GAP, CY - ROW]), [CX - 4.22 * GAP, CY]];
const N = 16, big = (i: number) => i === 7 || i === 15;
const SEED = (() => { const r = mulberry32(40); return PIT.map((_, i) => { const n = big(i) ? 15 : 5; return Array.from({length: n}, (_, k) => { const q = big(i) ? 24 * Math.sqrt(k + 0.4) : k === 0 ? 4 : 32, a = big(i) ? k * 2.4 : (k / (n - 1)) * TAU + r(); return {x: Math.cos(a) * q, y: Math.sin(a) * q * (big(i) ? 1.05 : 0.92), a: r() * 360, c: Math.floor(r() * 3)}; }); }); })();
const Cow: React.FC<{c?: number}> = ({c = 0}) => (
  <g><ellipse rx={23} ry={16.5} fill={['#f7ead2', '#efd9b4', '#fff6e6'][c]} /><ellipse rx={23} ry={16.5} fill="url(#cs)" /><path d="M-17 0Q0 -5 17 0Q0 5 -17 0Z" fill="#6b3f22" /><path d="M-12 -4v3M-7 -5v3M-2 -5.5v3M3 -5.5v3M8 -5v3M-12 4v-3M-7 5v-3M-2 5.5v-3M3 5.5v-3M8 5v-3" stroke="#fff8ea" strokeWidth={1.6} /><path d="M-15 -9Q0 -17 14 -10" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.8} /></g>
);
const WEAVE = (() => { const r = mulberry32(7), c = ['#d9b777', '#cda765', '#e3c58a', '#c49a57']; return Array.from({length: 33 * 19}, (_, i) => ({x: (i % 33) * 60 - 20, y: Math.floor(i / 33) * 60 - 20, v: (i % 33 + Math.floor(i / 33)) % 2 === 0, c: ((i % 33) % 8 === 3 && Math.floor(i / 33) % 2 === 0) || (Math.floor(i / 33) % 8 === 2 && i % 2) ? '#a2382f' : c[Math.floor(r() * 4)]})); })();
const board = 'M-770 0C-800 -40 -884 -52 -870 0C-884 52 -800 40 -770 0C-760 -150 -690 -206 -560 -196C-300 -214 300 -214 560 -196C690 -206 760 -150 770 0C800 -40 884 -52 870 0C884 52 800 40 770 0C760 150 690 206 560 196C300 214 -300 214 -560 196C-690 206 -760 150 -770 0Z';
const leaf = (x: number, y: number, a: number, s: number) => <path key={`${x}${y}${a}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M0 0C10 -12 34 -12 46 0C34 12 10 12 0 0ZM6 0H38" />;

export const M470CongkakSeeds: React.FC = () => {
  const t = useT(), RND = 2, u = t * RND, HOP = 1.7 / N;
  const hop = (i: number) => (((u - i / N) % 1) + 1) % 1;
  return (
    <AbsoluteFill style={{background: '#d2ae6c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="cs" cx=".4" cy=".3" r=".8"><stop offset=".5" stopColor="#8a5a30" stopOpacity="0" /><stop offset="1" stopColor="#6b3f1c" stopOpacity=".65" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a35d30" /><stop offset=".5" stopColor="#7c3f1d" /><stop offset="1" stopColor="#542611" /></linearGradient>
          <radialGradient id="pt" cx=".55" cy=".68" r=".75"><stop offset="0" stopColor="#8a4c26" /><stop offset=".6" stopColor="#50240f" /><stop offset="1" stopColor="#260e05" /></radialGradient>
          <linearGradient id="wv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a2c0c" stopOpacity=".5" /><stop offset=".3" stopColor="#fff" stopOpacity=".22" /><stop offset="1" stopColor="#4a2c0c" stopOpacity=".45" /></linearGradient><linearGradient id="wh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2c0c" stopOpacity=".5" /><stop offset=".3" stopColor="#fff" stopOpacity=".22" /><stop offset="1" stopColor="#4a2c0c" stopOpacity=".45" /></linearGradient>
          <radialGradient id="li" cx=".24" cy=".08" r="1.1"><stop offset="0" stopColor="#fff2cc" stopOpacity=".5" /><stop offset=".5" stopColor="#fff2cc" stopOpacity="0" /><stop offset="1" stopColor="#1c0b03" stopOpacity=".6" /></radialGradient>
        </defs>
        {WEAVE.map((w, i) => <g key={i}><rect x={w.x} y={w.y} width={60} height={60} fill={w.c} /><rect x={w.x} y={w.y} width={60} height={60} fill={w.v ? 'url(#wv)' : 'url(#wh)'} />{w.v ? <path d={`M${w.x + 20} ${w.y}v60M${w.x + 40} ${w.y}v60`} stroke="#6b4316" strokeWidth={1} opacity={0.25} /> : <path d={`M${w.x} ${w.y + 20}h60M${w.x} ${w.y + 40}h60`} stroke="#6b4316" strokeWidth={1} opacity={0.25} />}</g>)}
        <path d={board} transform={`translate(${CX + 20} ${CY + 34})`} fill="#1f0c03" opacity={0.5} />
        <g transform={`translate(${CX} ${CY})`}><path d={board} fill="#3c190a" transform="translate(0 12)" /><path d={board} fill="url(#wd)" stroke="#c98650" strokeWidth={4} />
          <path d="M-740 0C-732 -134 -676 -180 -556 -172C-300 -190 300 -190 556 -172C676 -180 732 -134 740 0C732 134 676 180 556 172C300 190 -300 190 -556 172C-676 180 -732 134 -740 0Z" fill="none" stroke="#e0a56a" strokeWidth={3} opacity={0.7} />
          <g stroke="#2c1106" strokeWidth={2} fill="none" opacity={0.28}>{Array.from({length: 14}, (_, i) => <path key={i} d={`M-745 ${-150 + i * 23}C-300 ${-160 + i * 23 + (i % 3) * 6} 300 ${-140 + i * 23 - (i % 2) * 8} 745 ${-150 + i * 23}`} />)}</g>
          <g fill="#c98a4c" stroke="#42200d" strokeWidth={2}>{Array.from({length: 6}, (_, i) => { const x = -400 + i * GAP; return [leaf(x, 0, 0, 0.8), leaf(x, 0, 180, 0.8), leaf(x, 0, 90, 0.8), leaf(x, 0, -90, 0.8), <circle key={'c' + i} cx={x} r={7} />]; })}</g>
        </g>
        {PIT.map(([x, y], i) => { const r = big(i) ? 104 : HR; return <g key={i}><ellipse cx={x} cy={y} rx={big(i) ? 92 : r + 7} ry={big(i) ? 128 : r + 7} fill="#d79a5e" /><ellipse cx={x} cy={y + 2} rx={big(i) ? 84 : r} ry={big(i) ? 120 : r} fill="url(#pt)" /></g>; })}
        {PIT.map(([x, y], i) => { const h = hop(i), into = hop((i + N - 1) % N); return <g key={i} transform={`translate(${x} ${y + 6}) scale(${big(i) ? 0.95 : 0.92})`}>{SEED[i].map((s, k) => { if (k === SEED[i].length - 1 && (h < HOP - 1 / N || into < HOP)) { if (into < HOP || h < HOP - 1 / N) return null; } const b = Math.exp(-((into - HOP) ** 2) / 0.0004) * 3; return <g key={k}><ellipse cx={s.x + 5} cy={s.y + 8} rx={24} ry={17} fill="#160702" opacity={0.45} /><g transform={`translate(${s.x} ${s.y - b * Math.abs(wave(t, 40, k * 0.2))}) rotate(${s.a})`}><Cow c={0} /></g></g>; })}</g>; })}
        {PIT.map(([x, y], i) => {
          const h = hop(i); if (h >= HOP) return null;
          const q = h / HOP, e = q * q * (3 - 2 * q), j = (i + 1) % N, S0 = SEED[i][SEED[i].length - 1], S1 = SEED[j][SEED[j].length - 1], z = 4 * q * (1 - q), x0 = x + S0.x * 0.92, y0 = y + 6 + S0.y * 0.92, x1 = PIT[j][0] + S1.x * 0.92, y1 = PIT[j][1] + 6 + S1.y * 0.92, px = x0 + (x1 - x0) * e, py = y0 + (y1 - y0) * e;
          return <g key={i}><ellipse cx={px + 10 + z * 46} cy={py + 10 + z * 60} rx={24 + z * 6} ry={17 + z * 5} fill="#160702" opacity={0.42 - z * 0.16} /><g transform={`translate(${px} ${py - z * 34}) scale(${0.92 + z * 0.75}) rotate(${S0.a + (S1.a - S0.a + 360) * e})`}><Cow /></g></g>;
        })}
        <rect width={W} height={H} fill="url(#li)" />
      </svg>
    </AbsoluteFill>
  );
};
