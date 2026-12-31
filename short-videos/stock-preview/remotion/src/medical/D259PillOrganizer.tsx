import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Top-down bayang keras: kotak ubat tujuh petak, penutup membuka bergilir, ubat melompat keluar dan masuk semula. */
const C = [['#ff9aa2', '#e8707c'], ['#ffc48c', '#ea9a55'], ['#ffe58a', '#e3bd45'], ['#b5e8a4', '#7fc46c'], ['#9be3e0', '#5dbab8'], ['#a7c8ff', '#6f98e0'], ['#d3b5f5', '#a37fd6']];
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const PIL = [[['c', -34, -40, 30, '#ff5c7a', '#fff'], ['r', 34, 20, 0, '#fff', '#ffd166'], ['o', -20, 50, -20, '#5bc0eb', '#fff']], [['r', -30, -30, 0, '#ffd166', '#fff'], ['c', 20, 30, -40, '#7bc950', '#fff'], ['r', 36, -44, 0, '#fff', '#5bc0eb']], [['o', 0, -36, 20, '#ff8c42', '#fff'], ['c', -10, 36, 80, '#9b5de5', '#fff'], ['r', 40, 6, 0, '#fff', '#ff5c7a']]] as const;
const pill = (q: readonly (string | number)[], sh: boolean, k = 1) => {const [t, , , , a, b] = q as [string, number, number, number, string, string], f = (c: string) => (sh ? '#3a2350' : c); return <g transform={`scale(${k})`}>{t === 'c' ? <><path d="M0 -17H26A17 17 0 0 1 26 17H0Z" fill={f(b)} /><path d="M0 -17H-26A17 17 0 0 0 -26 17H0Z" fill={f(a)} />{!sh && <path d="M-26 -8H22" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />}</> : t === 'r' ? <><circle r={24} fill={f(a)} />{!sh && <><circle r={17} fill="none" stroke={b} strokeWidth={4} /><path d="M-12 0H12" stroke={b} strokeWidth={5} /></>}</> : <><ellipse rx={31} ry={19} fill={f(a)} />{!sh && <ellipse cx={-8} cy={-6} rx={12} ry={5} fill="#fff" opacity={0.7} />}</>}</g>;};
export const D259PillOrganizer: React.FC = () => {
  const t = useT(), PX = 236, X0 = 960 - PX * 3, Y = 560, w = 212, h = 270;
  return (
    <AbsoluteFill style={{background: '#fbe9f1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3f7" /><stop offset="1" stopColor="#f3cfe0" /></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.12" /><stop offset="1" stopColor="#fff" stopOpacity="0.35" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d="M-60 0L520 0L1180 1080H600Z" fill="#fff" opacity={0.35} /><path d="M640 0L820 0L1480 1080H1300Z" fill="#fff" opacity={0.3} />
        <g fill="#8a4a78" opacity={0.3}><rect x={X0 - 130 + 46} y={Y - 160 + 58} width={PX * 6 + 260} height={330} rx={46} /></g>
        <rect x={X0 - 130} y={Y - 160} width={PX * 6 + 260} height={330} rx={46} fill="#e9d6ea" /><rect x={X0 - 130} y={Y - 168} width={PX * 6 + 260} height={326} rx={46} fill="#ffffff" />
        {C.map(([c1, c2], i) => {
          const x = X0 + i * PX, u = (((t * 2 - i / 9 + 0.1) % 1) + 1) % 1, op = sm(0, 0.16, u) * (1 - sm(0.52, 0.68, u)), jump = Math.sin(Math.min(1, Math.max(0, (u - 0.17) / 0.34)) * Math.PI);
          // penutup berengsel di atas: skala y mengikut sudut
          const an = op * 2.05, cy = Math.cos(an), lift = Math.sin(an);
          const lidH = h * cy, hinge = Y - h / 2 - 6;
          return (
            <g key={i}>
              <rect x={x - w / 2} y={Y - h / 2} width={w} height={h} rx={26} fill={c2} /><path d={`M${x - w / 2} ${Y - h / 2 + 26}a26 26 0 0 1 26 -26H${x + w / 2 - 26}a26 26 0 0 1 26 26V${Y - h / 2 + 60}L${x - w / 2 + 40} ${Y + h / 2}H${x - w / 2 + 26}a26 26 0 0 1 -26 -26Z`} fill="#3a2350" opacity={0.2} />
              {PIL[i % 3].map((q, k) => {const z = jump * (0.75 + k * 0.22), px = x + (q[1] as number) * (1 + z * 0.75), py = Y + (q[2] as number) * (1 + z * 0.5) - z * 24, rt = (q[3] as number) + z * (k % 2 ? 170 : -170); return <g key={k}><g transform={`translate(${px + 7 + z * 58} ${py + 9 + z * 72}) rotate(${rt})`} opacity={0.3}>{pill(q, true)}</g></g>;})}
              {jump <= 0.01 && op > 0.01 && PIL[i % 3].map((q, k) => <g key={k} transform={`translate(${x + (q[1] as number)} ${Y + (q[2] as number)}) rotate(${q[3]})`}>{pill(q, false)}</g>)}
              {/* penutup */}
              {op > 0.01 && <path d={`M${x - w / 2 + lift * 40} ${hinge + lift * 40}H${x + w / 2 + lift * 40}V${hinge + lidH + lift * 74}H${x - w / 2 + lift * 40}Z`} fill="#8a4a78" opacity={0.22} />}
              <g>{(() => {const e = lift * 16, y1 = hinge + lidH; return <><path d={`M${x - w / 2} ${hinge}H${x + w / 2}L${x + w / 2 + e} ${y1}Q${x + w / 2 + e} ${y1 + 14 * cy} ${x + w / 2 - 22 + e} ${y1 + 14 * cy}H${x - w / 2 + 22 - e}Q${x - w / 2 - e} ${y1 + 14 * cy} ${x - w / 2 - e} ${y1}Z`} fill={cy < 0 ? c2 : c1} opacity={0.93} /><path d={`M${x - w / 2} ${hinge}H${x + w / 2}L${x + w / 2 + e} ${y1}H${x - w / 2 - e}Z`} fill="url(#gl)" />{cy > 0.1 && <g transform={`translate(${x} ${hinge + lidH * 0.5}) scale(1 ${cy})`}>{Array.from({length: i + 1}, (_, k) => <circle key={k} cx={(k % 4 - (Math.min(i + 1, 4) - 1) / 2) * 30} cy={i > 3 ? (k < 4 ? -16 : 16) : 0} r={9} fill="#fff" />)}</g>}<rect x={x - 34} y={y1 - 4} width={68} height={20 * Math.abs(cy) + 6} rx={8} fill={c2} /></>;})()}</g>
              <rect x={x - w / 2 + 14} y={hinge - 9} width={w - 28} height={17} rx={8} fill={c2} />
              {jump > 0.01 && PIL[i % 3].map((q, k) => {const z = jump * (0.75 + k * 0.22), px = x + (q[1] as number) * (1 + z * 0.75), py = Y + (q[2] as number) * (1 + z * 0.5) - z * 24, rt = (q[3] as number) + z * (k % 2 ? 170 : -170); return <g key={k} transform={`translate(${px} ${py}) rotate(${rt})`}>{pill(q, false, 1 + z * 0.5)}</g>;})}
            </g>
          );
        })}
        {/* gelas air & daun hiasan */}
        <g transform={`translate(1500 150) scale(0.8)`}><ellipse cx={34} cy={44} rx={112} ry={112} fill="#8a4a78" opacity={0.22} /><circle r={108} fill="#dff3fb" /><circle r={92} fill="#a9dcf2" /><circle r={92 * (0.4 + 0.5 * ((t * 2) % 1))} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - ((t * 2) % 1)} /><path d="M-62 -40A74 74 0 0 1 0 -74" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
        {[[190, 180, 30], [260, 130, 66], [150, 110, -10]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.2) * 5})`}><path d="M0 0C30 -46 110 -50 160 0C110 46 30 46 0 0Z" fill="#8a4a78" opacity={0.2} transform="translate(16 24)" /><path d="M0 0C30 -46 110 -50 160 0C110 46 30 46 0 0Z" fill={['#7cc49a', '#5fae84', '#94d3ab'][i]} /><path d="M6 0H150" stroke="#fff" strokeWidth={4} opacity={0.5} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
