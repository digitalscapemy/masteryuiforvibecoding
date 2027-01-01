import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Isometrik paip: litar tertutup; jalur aliran bergerak sepanjang paip, ikan berkeliling dalam tangki. */
const P = (x: number, y: number, z = 0) => [960 + (x - y) * 0.866, 520 + (x + y) * 0.5 - z];
const PIPE: [number[][], string][] = [[[[-330, 170, 60], [-330, 330, 60], [30, 330, 60]], '#4aa3dc'], [[[130, 330, 60], [400, 330, 60], [400, 190, 60]], '#4aa3dc'], [[[400, 60, 200], [400, -120, 200], [400, -230, 200]], '#35c0b4'], [[[350, -300, 90], [110, -300, 90]], '#9a7fe8'], [[[-10, -300, 90], [-330, -300, 90], [-330, -150, 90]], '#ffb52e']];
export const G0731RasLoop: React.FC = () => {
  const t = useT();
  const cyl = (x: number, y: number, r: number, h: number, a: string, b: string, top: string, z = 0) => { const c = P(x, y, z), R1 = r * 1.22, R2 = r * 0.7; return <g><ellipse cx={c[0] + 12} cy={c[1] + 12} rx={R1 * 1.1} ry={R2 * 1.1} fill="#8fb0c9" opacity={0.3} /><path d={`M${c[0] - R1} ${c[1] - h}V${c[1]}A${R1} ${R2} 0 0 0 ${c[0] + R1} ${c[1]}V${c[1] - h}Z`} fill={b} /><path d={`M${c[0] - R1} ${c[1] - h}V${c[1]}A${R1} ${R2} 0 0 0 ${c[0] - R1 * 0.2} ${c[1] + R2 * 0.98}V${c[1] - h}Z`} fill={a} /><ellipse cx={c[0]} cy={c[1] - h} rx={R1} ry={R2} fill={top} /></g>; };
  const Pipe = (i: number) => { const d = 'M' + PIPE[i][0].map((p) => P(p[0], p[1], p[2]).join(' ')).join('L'); return <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke="#9db9cd" strokeWidth={42} /><path d={d} stroke="#f7fbfe" strokeWidth={34} /><path d={d} stroke={PIPE[i][1]} strokeWidth={21} /><path d={d} stroke="#ffffff" strokeWidth={9} strokeDasharray="30 50" strokeDashoffset={-t * 80 * 14} opacity={0.85} /></g>; };
  const c1 = P(-330, 20, 130), F = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <Sv bg="#eef5fa">
      <defs><G id="b" c={['#ffffff', '#dfebf4']} /></defs><rect width={W} height={H} fill="url(#b)" /><g transform="translate(125 165) scale(0.86)">
      <path d={pa([P(-620, -470), P(560, -470), P(560, 500), P(-620, 500)])} fill="#d3e3ee" /><path d={pa([P(-620, 500), P(560, 500), P(560, 500, -26), P(-620, 500, -26)])} fill="#a9c3d6" /><path d={pa([P(560, -470), P(560, 500), P(560, 500, -26), P(560, -470, -26)])} fill="#90afc6" />{R(9, (i) => <path key={i} d={`M${P(-620 + i * 147.5, -470)}L${P(-620 + i * 147.5, 500)}M${P(-620, -470 + i * 121)}L${P(560, -470 + i * 121)}`} stroke="#fff" strokeWidth={3} opacity={0.6} />)}
      {Pipe(4)}{Pipe(3)}
      {/* UV */}
      <g>{(() => { const a = P(-10, -300, 90), b = P(110, -300, 90), g = 0.6 + 0.4 * wave(t, 3); return <g strokeLinecap="round"><path d={`M${a}L${b}`} stroke="#5b46a8" strokeWidth={112} /><path d={`M${a}L${b}`} stroke="#c9b8ff" strokeWidth={88} /><path d={`M${a}L${b}`} stroke="#8f5cff" strokeWidth={40 + 14 * g} opacity={0.6} /><path d={`M${a}L${b}`} stroke="#fff" strokeWidth={13} opacity={0.6 + 0.4 * g} /></g>; })()}</g>
      {/* kon oksigen */}
      {cyl(400, -290, 62, 40, '#d9a01f', '#b97f10', '#ffd76a')}{(() => { const c = P(400, -290, 40); return <g><path d={`M${c[0] - 30} ${c[1]}L${c[0] - 84} ${c[1] - 190}A84 46 0 0 0 ${c[0] + 84} ${c[1] - 190}L${c[0] + 30} ${c[1]}Z`} fill="#ffc53d" /><path d={`M${c[0] - 30} ${c[1]}L${c[0] - 84} ${c[1] - 190}A84 46 0 0 0 ${c[0] - 20} ${c[1] - 146}L${c[0] - 6} ${c[1]}Z`} fill="#ffdf8a" /><ellipse cx={c[0]} cy={c[1] - 190} rx={84} ry={46} fill="#fff0c0" />{R(9, (i) => { const u = fr(t * 2 + i / 9); return <circle key={i} cx={c[0] + Math.sin(i * 2.4) * 50} cy={c[1] - 190 - 70 * u} r={7 + (i % 3) * 3} fill="#fff" stroke="#ffb52e" strokeWidth={4} opacity={hp(u)} />; })}</g>; })()}
      {Pipe(2)}
      {/* tangki ikan */}
      {cyl(-330, 20, 190, 150, '#5bb8ec', '#2f86c4', '#eaf7fd')}<ellipse cx={c1[0]} cy={c1[1] - 12} rx={210} ry={120} fill="#3fa6e0" />{[0, 1, 2].map((i) => <ellipse key={i} cx={c1[0]} cy={c1[1] - 12} rx={60 + i * 62} ry={34 + i * 35} fill="none" stroke="#bfe9fb" strokeWidth={6} strokeDasharray="90 60" pathLength={600} strokeDashoffset={-t * 600} strokeLinecap="round" opacity={0.7} />)}{F.map((i) => { const a = TAU * (i / 9 + t * 1), q = 0.5 + (i % 3) * 0.17, x = c1[0] + Math.cos(a) * 210 * q, y = c1[1] - 12 + Math.sin(a) * 120 * q, an = Math.atan2(Math.cos(a) * 120, -Math.sin(a) * 210) * 57.3; return <g key={i} transform={`translate(${x} ${y}) rotate(${an})`}><path d={`M-20 0L-40 ${-11 + 6 * wave(t, 14, i * 0.3)}V${11 + 6 * wave(t, 14, i * 0.3)}Z`} fill="#ff8a3c" /><ellipse rx={27} ry={11} fill="#ffa95c" /></g>; })}
      {Pipe(0)}
      {/* penapis mekanikal */}
      {cyl(80, 330, 74, 130, '#e9f2f8', '#b4cbdb', '#f9fcfe')}{(() => { const c = P(80, 330, 130); return <g><ellipse cx={c[0]} cy={c[1]} rx={72} ry={41} fill="#4f7f9e" />{R(8, (i) => { const a = TAU * (i / 8 + t); return <path key={i} d={`M${c[0]} ${c[1]}L${c[0] + Math.cos(a) * 70} ${c[1] + Math.sin(a) * 40}`} stroke="#cfe6f4" strokeWidth={9} strokeLinecap="round" />; })}<circle cx={c[0]} cy={c[1]} r={13} fill="#ffb52e" /></g>; })()}
      {/* biofilter */}
      {cyl(400, 120, 96, 210, '#6fd9cc', '#2fa79a', '#dff8f4')}{(() => { const c = P(400, 120, 210); return <g><ellipse cx={c[0]} cy={c[1]} rx={100} ry={56} fill="#35b5a9" />{R(16, (i) => { const a = TAU * (i * 0.381 + t * (i % 2 ? 1 : -1)), q = 0.25 + (i % 4) * 0.2; return <circle key={i} cx={c[0] + Math.cos(a) * 94 * q} cy={c[1] + Math.sin(a) * 50 * q} r={11} fill={i % 3 ? '#fff' : '#ffd24a'} stroke="#1f8a80" strokeWidth={4} />; })}</g>; })()}
      {Pipe(1)}
      {[[-330, 330, 60], [400, 330, 60], [-330, -300, 90]].map((p, i) => { const c = P(p[0], p[1], p[2]); return <g key={i}><circle cx={c[0]} cy={c[1]} r={30} fill="#ffb52e" stroke="#c98510" strokeWidth={6} /><g transform={`translate(${c[0]} ${c[1]}) rotate(${i === 1 ? t * 720 : 18 * wave(t, 1, i * 0.3)})`}><path d="M-17 0H17M0 -17V17" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g></g>; })}</g>
    </Sv>
  );
};
