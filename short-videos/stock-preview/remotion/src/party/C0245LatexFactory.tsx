import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** acuan belon dicelup dalam lateks | rantai bergerak, acuan turun ke tangki | kilang | sisi | keratan mesin vektor | kuning, biru, krem | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const C = ['#ff5b5b', '#2f9bff'];

export const C0245LatexFactory: React.FC = () => {
  const t = useT();
const SP = 200, off = t * SP * 3, L = 12;
  const yAt = (x: number) => 420 + 210 * (Math.exp(-(((x - 560) / 130) ** 4)) + Math.exp(-(((x - 1240) / 130) ** 4)));
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#fdf3dc" />{Array.from({length: 13}, (_, i) => <rect key={i} x={i * 160} y={300} width={80} height={620} fill="#f8e8c4" />)}<rect y={300} width={W} height={12} fill="#e8cf96" /><rect y={920} width={W} height={160} fill="#e0bf7e" /><rect y={920} width={W} height={14} fill="#c79f58" />
    {[150, 905, 1740].map((x, i) => <g key={i}><rect x={x - 62} y={560} width={124} height={360} rx={14} fill="#37598f" /><rect x={x - 46} y={580} width={92} height={90} rx={8} fill="#bfe0ff" />{[0, 1, 2, 3].map((j) => <rect key={j} x={x - 36 + j * 20} y={656 - 22 - 40 * (0.5 + 0.5 * wave(t, 3, j * 0.23 + i * 0.3))} width={12} height={22 + 40 * (0.5 + 0.5 * wave(t, 3, j * 0.23 + i * 0.3))} fill="#ff9d3c" />)}{[0, 1, 2].map((j) => <circle key={j} cx={x - 28 + j * 28} cy={706} r={9} fill={Math.floor(t * 12 + j + i) % 3 ? '#1f3a66' : '#ffe05c'} />)}</g>)}
    <path d={pl(Array.from({length: 97}, (_, i) => [i * 20, yAt(i * 20) - 140]), false)} stroke="#37598f" strokeWidth={26} fill="none" /><path d={pl(Array.from({length: 97}, (_, i) => [i * 20, yAt(i * 20) - 140]), false)} stroke="#ffcf4a" strokeWidth={10} fill="none" strokeDasharray="14 11" strokeDashoffset={-off} />
    {[['#ff5b5b', 560], ['#2f9bff', 1240]].map(([c, x], i) => <g key={i}><rect x={(x as number) - 210} y={690} width={420} height={230} rx={16} fill={mix(c as string, '#14264a', 0.25)} /><rect x={(x as number) - 210} y={690} width={420} height={18} fill={mix(c as string, '#ffffff', 0.3)} /></g>)}
    {Array.from({length: L}, (_, i) => { const x = md((i * SP + off) / (L * SP)) * L * SP - 240, y = yAt(x), k = (Math.floor((i * SP + off) / 1e9) + i) % 2, c1 = x > 560, c2 = x > 1240; const body = 'M0 -96V-30C-10 -10 -46 10 -46 56C-46 98 -26 116 0 118C26 116 46 98 46 56C46 10 10 -10 0 -30Z'; return <g key={i} transform={`translate(${x} ${y})`}><path d="M0 -140V-90" stroke="#37598f" strokeWidth={12} /><circle cy={-140} r={17} fill="#fff" stroke="#37598f" strokeWidth={7} /><rect x={-19} y={-100} width={38} height={22} rx={5} fill="#8fa9cf" /><path d="M-9 -80H9V-30C12 -10 46 10 46 56C46 98 26 116 0 118C-26 116 -46 98 -46 56C-46 10 -12 -10 -9 -30Z" fill="#f4f7fb" stroke="#b9c9e0" strokeWidth={4} />{(c1 || c2) && <><path d="M-11 -46H11V-28C14 -8 50 10 50 56C50 100 28 121 0 122C-28 121 -50 100 -50 56C-50 10 -14 -8 -11 -28Z" fill={c2 ? '#8a4fd0' : C[0]} /><path d="M-13 -50H13V-38H-13Z" fill={mix(c2 ? '#8a4fd0' : C[0], '#14081e', 0.3)} /><path d="M-32 50Q-32 24 -14 8" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} /></>}{[640, 1320].map((d, j) => { const u = md((x - d + 60) / 200); return x > d - 60 && x < d + 140 ? <ellipse key={j} cy={128 + u * u * 150} rx={6} ry={10} fill={j ? '#8a4fd0' : C[0]} opacity={1 - u} /> : null; })}</g>; })}
    {[['#ff5b5b', 560], ['#2f9bff', 1240]].map(([c, x], i) => <g key={i}><path d={`M${(x as number) - 192} 905V${738 + wave(t, 3) * 4}` + Array.from({length: 8}, (_, j) => `Q${(x as number) - 192 + 24 + j * 48} ${738 + (j % 2 ? 9 : -9) * wave(t, 3, 0.1)} ${(x as number) - 144 + j * 48} ${738 + wave(t, 3) * 4}`).join('') + 'V905Z'} fill={c as string} opacity={0.86} /><path d={`M${(x as number) - 150} 780q40 14 90 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" /><rect x={(x as number) - 210} y={690} width={420} height={230} rx={16} fill="none" stroke="#14264a" strokeWidth={10} opacity={0.85} /><path d={`M${(x as number) + 210} 870h60v50`} stroke="#14264a" strokeWidth={22} fill="none" /></g>)}
    {[640, 1560].map((x, i) => <g key={i} transform={`translate(${i ? 1560 : 380} ${i ? 820 : 1e4})`}><g transform={`rotate(${t * 360 * 2})`}>{Array.from({length: 10}, (_, j) => <rect key={j} x={-13} y={-92} width={26} height={30} rx={4} fill="#ff9d3c" transform={`rotate(${j * 36})`} />)}<circle r={72} fill="#ff9d3c" /><circle r={26} fill="#fdf3dc" /></g></g>)}
  </Svg></AbsoluteFill>;
};
