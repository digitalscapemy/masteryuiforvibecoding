import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Exploded: bahagian terapung membuka & menutup; omboh bergerak, cecair mengalir dalam hos, semburan di hujung. */
export const G0780KnapsackCutaway: React.FC = () => {
  const t = useT();
  const e = 0.5 - 0.5 * Math.cos(TAU * t), pm = wave(t, 4), CX = 1180, ly = (x: number) => 560 + 6 * Math.sin(TAU * (x / 150 - 2 * t)), tp = -46 - 70 * e, rt = 40 + 60 * e;
  const hose = `M${CX + 30} 880C${CX + 130} 960 ${CX + 330} 940 ${CX + 360 + rt * 0.4} 800C${CX + 380 + rt * 0.4} 690 ${CX + 400 + rt} 640 ${CX + 420 + rt} 590`, lx = CX + 420 + rt;
  const TK = `M${CX - 220} 330Q${CX - 220} 270 ${CX - 160} 264H${CX + 160}Q${CX + 220} 270 ${CX + 220} 330V800Q${CX + 216} 860 ${CX + 160} 866H${CX - 160}Q${CX - 216} 860 ${CX - 220} 800Z`;
  return (
    <Sv bg="#f2f6fa">
      <defs><G id="b" r c={['#ffffff', '#eaf1f7 1 .6', '#c6d6e4']} u="0.6 0.45 0.85" /><G id="tk" h c={['#1d5fc0', '#5fa3f5 1 .25', '#3a80e0 1 .6', '#184f9f']} /><G id="ye" h c={['#d99a10', '#ffe07a 1 .3', '#ffc62c 1 .6', '#c98a0c']} /><G id="st" h c={['#7f8f9f', '#ffffff 1 .35', '#c3d0db 1 .65', '#6f7f8f']} /><G id="lq" c={['#a3ecd6 .85', '#3fbf9a .95']} /><G id="sh" r c={['#3f5a78 .35', '#3f5a78 0']} /><clipPath id="t"><path d={TK} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" /><ellipse cx={CX + 60} cy={985} rx={560} ry={50} fill="url(#sh)" />
      {[[CX, 120, CX, 300], [CX - 60, 430, CX - 430, 430], [CX + 110, 480, CX + 330, 330]].map((l, i) => <path key={i} d={`M${l[0]} ${l[1]}L${l[2]} ${l[3]}`} stroke="#8fa9c0" strokeWidth={4} strokeDasharray="13 13" opacity={0.6} />)}
      {/* penutup + penapis terapung */}
      <g transform={`translate(0 ${tp})`}><path d={`M${CX - 96} 196Q${CX} 160 ${CX + 96} 196V240H${CX - 96}Z`} fill="url(#ye)" />{R(13, (i) => <path key={i} d={`M${CX - 88 + i * 14.6} 200v38`} stroke="#b87a08" strokeWidth={4} opacity={0.6} />)}<path d={`M${CX - 30} 172Q${CX} 130 ${CX + 30} 172`} stroke="#c98a0c" strokeWidth={15} fill="none" /></g>
      <g transform={`translate(0 ${tp * 0.34 + 6})`}><path d={`M${CX - 76} 216H${CX + 76}L${CX + 60} 268Q${CX} 284 ${CX - 60} 268Z`} fill="#dfe9f2" stroke="#8fa3b5" strokeWidth={5} />{R(7, (i) => <path key={i} d={`M${CX - 56 + i * 18} 222v44`} stroke="#8fa3b5" strokeWidth={3} />)}{[234, 250].map((y) => <path key={y} d={`M${CX - 70} ${y}h140`} stroke="#8fa3b5" strokeWidth={3} />)}</g>
      {/* tali bahu kiri */}
      <g transform={`translate(${-60 - 70 * e} 0)`}><path d={`M${CX - 250} 320C${CX - 360} 340 ${CX - 390} 560 ${CX - 260} 800`} stroke="#2c3a4a" strokeWidth={54} fill="none" strokeLinecap="round" /><path d={`M${CX - 250} 320C${CX - 360} 340 ${CX - 390} 560 ${CX - 260} 800`} stroke="#4a5f78" strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M${CX - 250} 320C${CX - 360} 340 ${CX - 390} 560 ${CX - 260} 800`} stroke="#ffc62c" strokeWidth={5} strokeDasharray="15 13" fill="none" /><rect x={CX - 372} y={610} width={74} height={50} rx={9} fill="url(#ye)" transform={`rotate(12 ${CX - 335} 635)`} /></g>
      {/* tangki dibelah */}
      <path d={TK} fill="url(#tk)" /><path d={`M${CX - 180} 306H${CX + 130}Q${CX + 176} 310 ${CX + 176} 350V780Q${CX + 172} 826 ${CX + 130} 830H${CX - 130}Q${CX - 180} 826 ${CX - 180} 780Z`} fill="#e9f3fc" stroke="#9fc4ee" strokeWidth={8} /><g clipPath="url(#t)"><path d={wl(CX - 176, CX + 172, 40, ly) + `V826H${CX - 176}Z`} fill="url(#lq)" /><path d={wl(CX - 176, CX + 172, 40, ly)} stroke="#fff" strokeWidth={8} fill="none" />{R(9, (i) => { const u = fr(t * 2 + i * 0.381); return <circle key={i} cx={CX - 140 + (i * 67) % 290} cy={810 - 240 * u} r={6 + (i % 3) * 4} fill="#fff" opacity={0.5 * hp(u)} />; })}</g>
      {/* silinder pam */}
      <rect x={CX - 52} y={430} width={104} height={420} rx={24} fill="#dfeaf3" fillOpacity={0.55} stroke="#6f8aa5" strokeWidth={7} /><rect x={CX - 44} y={690 + 60 * pm} width={88} height={150 - 60 * pm} rx={9} fill="#3fbf9a" opacity={0.75} /><rect x={CX - 9} y={330 + 60 * pm} width={18} height={340} fill="url(#st)" /><rect x={CX - 46} y={646 + 60 * pm} width={92} height={42} rx={9} fill="#2c3a4a" /><rect x={CX - 46} y={656 + 60 * pm} width={92} height={9} fill="#ffc62c" />{R(7, (i) => { const a = 470, b = 640 + 60 * pm, y = mix(a, b, i / 7); return <path key={i} d={`M${CX - 30} ${y}L${CX + 30} ${y + (b - a) / 14}L${CX - 30} ${y + (b - a) / 7}`} stroke="#8f9fae" strokeWidth={7} fill="none" strokeLinejoin="round" />; })}<path d={`M${CX - 40} 450V820`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
      {/* tuil */}
      <g transform={`translate(${CX} ${330 + 60 * pm})`}><circle r={19} fill="url(#ye)" /></g><path d={`M${CX} ${330 + 60 * pm}L${CX + 250} ${420 + 20 * pm}L${CX + 300} ${560 - 70 * pm}`} stroke="#3c4c5e" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${CX} ${330 + 60 * pm}L${CX + 250} ${420 + 20 * pm}L${CX + 300} ${560 - 70 * pm}`} stroke="#9fb0c0" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={CX + 250} cy={420 + 20 * pm} r={17} fill="url(#ye)" /><rect x={CX + 276} y={536 - 70 * pm} width={54} height={104} rx={25} fill="url(#ye)" transform={`rotate(-15 ${CX + 300} ${580 - 70 * pm})`} />
      {/* tapak */}
      <g transform={`translate(0 ${26 + 40 * e})`}><path d={`M${CX - 250} 890H${CX + 250}L${CX + 276} 944H${CX - 276}Z`} fill="url(#ye)" /><path d={`M${CX - 226} 904H${CX + 190}`} stroke="#fff3c0" strokeWidth={9} strokeLinecap="round" /></g>
      {/* hos */}
      <path d={hose} stroke="#2c3a4a" strokeWidth={34} fill="none" strokeLinecap="round" /><path d={hose} stroke="#8fe6cd" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={hose} stroke="#fff" strokeWidth={10} pathLength={200} strokeDasharray="5 15" strokeDashoffset={-t * 20 * 12} fill="none" strokeLinecap="round" />
      <g transform={`translate(${lx} 590) rotate(4)`}><rect x={-24} y={-90} width={48} height={110} rx={17} fill="url(#ye)" /><path d="M24 -60Q56 -40 44 6" stroke="#c98a0c" strokeWidth={13} fill="none" strokeLinecap="round" /><rect x={-8} y={-370} width={16} height={286} fill="url(#st)" /><g transform={`translate(0 ${-20 - 46 * e})`}><path d="M-19 -372H19V-340H-19Z" fill="#2c3a4a" /><path d="M-15 -372L-10 -400H10L15 -372Z" fill="url(#ye)" />{R(40, (i) => { const u = fr(t * 4 + i * 0.381), a = (((i * 7) % 40) / 39 - 0.5) * 1.1; return <circle key={i} cx={Math.sin(a) * 150 * u} cy={-402 - Math.cos(a) * 130 * u} r={3 + (i % 3) * 1.6} fill="#3fbf9a" opacity={1 - u} />; })}</g></g>
      <path d={`M${CX - 200} 340V760`} stroke="#bfe0ff" strokeWidth={13} strokeLinecap="round" opacity={0.8} />
      {R(8, (i) => <circle key={i} cx={130 + ((i * 173) % 560)} cy={170 + ((i * 239) % 720)} r={24 + (i % 3) * 30 + 5 * wave(t, 1, i * 0.2)} fill="none" stroke="#c9dae8" strokeWidth={5} opacity={0.5} />)}
    </Sv>
  );
};
