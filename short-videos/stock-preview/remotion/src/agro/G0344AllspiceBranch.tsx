import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0344AllspiceBranch: React.FC = () => {
  const t = useT(), C = [['#2fb8ae', '#1f948e'], ['#ff7f66', '#e0604a'], ['#ffd066', '#eab23c'], ['#1f5f7a', '#174a60']];
  const pat = (k: number, x: number, y: number) => k === 0 ? <path d={`M${x} ${y + 30}q24 -40 48 0t48 0`} stroke="#fff" strokeOpacity={0.35} strokeWidth={9} fill="none" /> : k === 1 ? <path d={`M${x} ${y}l34 34l-34 34l-34 -34Z`} fill="#fff" opacity={0.22} /> : k === 2 ? <path d={`M${x - 30} ${y + 60}L${x} ${y}L${x + 30} ${y + 60}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={9} fill="none" /> : <circle cx={x} cy={y + 30} r={17} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={8} />;
  return (
    <Svg bg="#fff3dc">
      {R(4).map((j) => { const y = j * 270, d = j % 2 ? -1 : 1; return <g key={j}><path d={`M0 ${y}H1920V${y + 270}H0Z`} fill={C[j][0]} />{R(22).map((i) => <g key={i}>{pat(j, i * 96 + 20, y + 24)}{pat(j, i * 96 + 20, y + 180)}</g>)}
        <path d={`M0 ${y + 66}H1920V${y + 206}H0Z`} fill={C[j][1]} /><path d={`M0 ${y + 60}H1920M0 ${y + 210}H1920`} stroke="#fff3dc" strokeWidth={13} />
        {R(21).map((i) => { const x = ((i * 100 + d * t * 300) % 2100 + 2100) % 2100 - 90, k = x / 1920, roll = (x / 46) * 57.3, rp = d > 0 ? k : 1 - k, c = rp < 0.5 ? mix('#7fbf4a', '#b98a3c', rp * 2) : mix('#b98a3c', '#5a2c18', rp * 2 - 1); return <g key={i}><ellipse cx={x + 8} cy={y + 184} rx={42} ry={9} fill="#000" opacity={0.22} /><g transform={`translate(${x} ${y + 138 - Math.abs(Math.sin((x / 50))) * 5})`}><circle r={46} fill={mix(c, '#2c140a', 0.4)} /><circle r={42} fill={c} /><g transform={`rotate(${roll})`}><circle cy={-26} r={11} fill={mix(c, '#2c140a', 0.55)} />{R(4).map((q) => <path key={q} d="M0 -26L-5 -42L5 -42Z" transform={`rotate(${q * 90} 0 -26)`} fill={mix(c, '#2c140a', 0.5)} />)}{R(5).map((q) => <circle key={q} cx={Math.cos(q * 1.3 + 0.6) * 25} cy={Math.sin(q * 1.3 + 0.6) * 25} r={4} fill={mix(c, '#ffffff', 0.3)} />)}</g><path d="M-26 -18A32 32 0 0 1 -6 -33" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.75} fill="none" /></g></g>; })}</g>; })}
      {[[230, 250, 20], [820, 268, -30], [1420, 252, 40], [500, 530, 160], [1120, 540, 200], [1740, 528, 150], [260, 806, -20], [900, 812, 30], [1540, 800, -40]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.13) * 7})`}>{[-44, 0, 44].map((b) => <g key={b} transform={`rotate(${b})`}><path d="M0 0C-40 -34 -38 -110 0 -152C38 -110 40 -34 0 0Z" transform="translate(7 9)" fill="#0c2a34" opacity={0.25} /><path d="M0 0C-40 -34 -38 -110 0 -152C38 -110 40 -34 0 0Z" fill={b ? '#1f7a4c' : '#3fa85c'} /><path d="M0 -10V-134M0 -50L-18 -72M0 -50L18 -72M0 -84L-16 -104M0 -84L16 -104" stroke="#d6f2a8" strokeWidth={5} strokeLinecap="round" /></g>)}{[[-14, 12], [13, 15], [0, 30]].map(([p, q]) => <circle key={p} cx={p} cy={q} r={15} fill={i % 2 ? '#8a4a24' : '#8fcf5a'} stroke="#fff3dc" strokeWidth={4} />)}</g>)}
    </Svg>
  );
};
