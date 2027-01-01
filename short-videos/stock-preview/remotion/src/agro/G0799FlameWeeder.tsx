import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Grafik api: rangka pembakar kekal di tengah, tanah bergerak; rumpai hangus bila tiba di bawah lidah api. */
const BN = [620, 960, 1300];
export const G0799FlameWeeder: React.FC = () => {
  const t = useT();
  const K = '#150d0a', GY = 860, SP = 1920 * 1, off = t * SP;
  const fl = (s: number, p: number) => { const n = 5; return R(n, (i) => { const u = i / (n - 1) * 2 - 1, h = (150 - 54 * Math.abs(u)) * (0.8 + 0.3 * Math.sin(TAU * (8 * t + i * 0.37 + p))) * s, x = u * 84 * s, lean = -46 * s + 15 * Math.sin(TAU * (5 * t + i * 0.3 + p)); return `M${x - 32 * s} 0C${x - 38 * s} ${-h * 0.4} ${x + lean * 0.4} ${-h * 0.6} ${x + lean} ${-h}C${x + lean * 0.3 + 15 * s} ${-h * 0.6} ${x + 42 * s} ${-h * 0.4} ${x + 32 * s} 0Z`; }).join(''); };
  return (
    <Sv bg="#ff8a1f">
      <defs><G id="b" c={['#ffb03c', '#ff8a1f 1 .6', '#f2601a']} /><G id="gl" r c={['#fff0a0 .9', '#ffb02c .4 .5', '#ffb02c 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={1480} cy={330} r={170} fill="#ffe08a" />{[0, 1, 2].map((i) => <rect key={i} x={fr(i / 3 - t + 1) * 2600 - 500} y={170 + i * 100} width={330 - i * 40} height={26} rx={13} fill="#ffcf7a" />)}
      <path d={'M-10 640' + R(97, (i) => { const x = i * 20; return `L${x} ${620 - 60 * Math.abs(Math.sin(TAU * (x + off) / 1920 * 1.5)) - 15 * Math.sin(TAU * (x + off) / 384)}`; }).join('') + 'V1090H-10Z'} fill="#c93c12" /><path d={`M-10 ${GY}H1930V1090H-10Z`} fill={K} />
      {/* rangka */}
      <path d="M-20 440H420L500 560" stroke={K} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d="M420 560H1500" stroke={K} strokeWidth={44} strokeLinecap="round" /><path d="M440 550H1480" stroke="#ffcf7a" strokeWidth={6} strokeLinecap="round" />
      <g transform={`translate(0 ${3 * wave(t, 6)})`}><rect x={690} y={350} width={500} height={170} rx={85} fill={K} /><rect x={712} y={372} width={456} height={126} rx={63} fill="#e8e0d0" /><path d="M760 396H1100" stroke="#fff" strokeWidth={15} strokeLinecap="round" /><path d="M800 498V372M1080 498V372" stroke={K} strokeWidth={17} /><rect x={906} y={316} width={68} height={42} rx={9} fill={K} /><circle cx={940} cy={306} r={17} fill="#e8322c" stroke={K} strokeWidth={8} /></g>
      <g transform={`translate(1450 ${GY - 74}) rotate(${t * 360 * 5})`}><circle r={78} fill={K} /><circle r={46} fill="#ffcf7a" />{R(5, (i) => <path key={i} d="M0 0V-46" stroke={K} strokeWidth={11} transform={`rotate(${i * 72})`} />)}<circle r={13} fill={K} /></g><path d={`M1450 560V${GY - 74}`} stroke={K} strokeWidth={26} />
      {BN.map((x, i) => <g key={x}><path d={`M${x + 50} 540C${x + 80} 480 ${x + 10} 490 ${x} ${520}`} stroke="#e8322c" strokeWidth={11} fill="none" /><path d={`M${x + 50} 560L${x + 20} 690`} stroke={K} strokeWidth={21} /><g transform={`translate(${x + 14} 712) rotate(13)`}><path d="M-34 -36H34L56 46H-56Z" fill={K} /><path d="M-24 -20H24" stroke="#ffcf7a" strokeWidth={7} strokeLinecap="round" /></g></g>)}
      {/* lidah api */}
      {BN.map((x, i) => <g key={x}><ellipse cx={x} cy={GY - 20} rx={250} ry={150} fill="url(#gl)" opacity={0.7 + 0.25 * wave(t, 9, i * 0.3)} /><g transform={`translate(${x} ${GY + 6})`}><path d={fl(1.15, i * 0.3)} fill="#e8322c" /><path d={fl(0.86, i * 0.3 + 0.2)} fill="#ff8a1f" /><path d={fl(0.58, i * 0.3 + 0.45)} fill="#ffd23c" /><path d={fl(0.32, i * 0.3 + 0.7)} fill="#fffbe0" /></g></g>)}
      {/* tanah bergerak: lobak + rumpai */}
      {R(12, (i) => { const x = fr(i / 12 - t + 1) * 2240 - 160; return <g key={i} transform={`translate(${x} ${GY + 30})`}><path d="M-26 0C-22 60 -8 130 0 168C8 130 22 60 26 0Q0 -15 -26 0Z" fill="#ff8a1f" /><path d="M-18 30h17M2 62h12M-10 96h10" stroke="#c9501c" strokeWidth={6} strokeLinecap="round" />{[-44, -18, 8, 34].map((a, k) => <g key={k} transform={`translate(0 -4) rotate(${a + 4 * wave(t, 3, (i % 3) * 0.3)})`}><path d="M0 0V-72" stroke="#3f8a34" strokeWidth={8} strokeLinecap="round" />{[24, 42, 60].map((q) => <path key={q} d={`M0 ${-q}l-15 -13M0 ${-q}l15 -13`} stroke="#5fb040" strokeWidth={7} strokeLinecap="round" />)}</g>)}</g>; })}
      {R(12, (i) => { const x = fr((i + 0.5) / 12 - t + 1) * 2240 - 160, b = ss(1340, 1240, x), s = mix(1, 0.34, b); return <g key={i} transform={`translate(${x} ${GY + 28}) scale(1 ${s})`}>{[-50, -22, 6, 34, 58].map((a, k) => <path key={k} d="M-8 0C-16 -30 -9 -66 0 -88C9 -66 16 -30 8 0Z" fill={b > 0.5 ? '#5a4038' : ['#8fd45f', '#6fb84a'][k % 2]} transform={`rotate(${a + 15 * b * (a > 0 ? 1 : -1)})`} />)}{b > 0.5 && <circle cy={-30} r={9} fill="#ff8a1f" opacity={0.5 + 0.5 * wave(t, 8, i * 0.3)} />}</g>; })}
      {R(40, (i) => { const u = fr(t * 3 + i * 0.381), x = BN[i % 3] - 40 - 180 * u + 50 * Math.sin(i * 2.4), y = GY - 100 - 430 * u * (0.5 + (i % 4) * 0.17); return <circle key={i} cx={x} cy={y} r={(4 + (i % 3) * 3) * (1 - u)} fill={i % 2 ? '#fff0a0' : '#e8322c'} />; })}
    </Sv>
  );
};
