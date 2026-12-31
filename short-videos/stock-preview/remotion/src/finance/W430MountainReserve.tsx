import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan kartun: stor simpanan dalam gunung salji; lif membawa balang syiling ke rak, tingkat demi tingkat. */
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const FL = [620, 800, 980], LX = 800, TOP = 330;
const Jar: React.FC<{c?: string; f?: number}> = ({c = '#f4b93a', f = 1}) => <g><path d="M-30 0V-62C-30 -76 -20 -78 -20 -88H20C20 -78 30 -76 30 -62V0Z" fill="#cdeef5" opacity={0.55} /><path d={`M-26 -3V${-3 - 56 * f}Q0 ${-12 - 56 * f} 26 ${-3 - 56 * f}V-3Z`} fill={c} />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-13 + (i % 2) * 24} cy={-10 - i * 11} rx={13} ry={5} fill="#ffe08a" stroke="#c98620" strokeWidth={2} />)}<rect x={-24} y={-98} width={48} height={13} rx={4} fill="#a5573a" /><path d="M-22 -58V-14" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} /></g>;
const ROCK = (() => { const r = mulberry32(13); return Array.from({length: 60}, () => [r() * W, 480 + r() * 600, 14 + r() * 34, r()]); })();
const SN = (() => { const r = mulberry32(5); return Array.from({length: 80}, () => [r() * W, r(), 2 + r() * 4, 1 + Math.floor(r() * 2), r()]); })();
export const W430MountainReserve: React.FC = () => {
  const t = useT();
  // tiga trip: setiap satu 1/3 kitar -> tingkat 0,1,2
  const k = Math.floor(t * 3) % 3, u = t * 3 - Math.floor(t * 3), dst = FL[k], go = ez(u / 0.32), rt = ez((u - 0.72) / 0.28), y = TOP + (dst - TOP) * (go - rt), put = ez((u - 0.36) / 0.26);
  const gx = 1700;
  const shelf = (fy: number, i: number) => { const n = 7; return <g key={i}><rect x={920} y={fy - 150} width={760} height={150} fill="#5e2f2a" /><rect x={920} y={fy - 150} width={760} height={18} fill="#7b4236" /><rect x={908} y={fy} width={790} height={16} fill="#f0d3a4" />{Array.from({length: n}, (_, j) => { const nw = j === 0, on = !nw || (k === i && put >= 1 && u < 1) || false; const x = 1000 + j * 98; return on && !nw ? <g key={j} transform={`translate(${x} ${fy})`}><Jar c={['#f4b93a', '#f7c95a', '#e6a32c'][j % 3]} f={0.75 + ((j * 3 + i) % 4) * 0.08} /></g> : null; })}<circle cx={1300} cy={fy - 132} r={13} fill="#fff1b8" /><circle cx={1300} cy={fy - 132} r={200} fill="url(#lg)" opacity={0.2 + 0.04 * wave(t, 3, i * 0.3)} /></g>; };
  const jx = LX + (1000 - LX) * put, fadeNew = (i: number) => i === k ? 0 : 0; void fadeNew;
  const stay = (i: number) => { const a = i / 3 + 0.62 / 3, age = ((t - a) % 1 + 1) % 1; return age < 0.7 ? 1 - ez((age - 0.6) / 0.08) : 0; };
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c3d6e" /><stop offset="1" stopColor="#9bd0df" /></linearGradient><radialGradient id="lg"><stop offset="0" stopColor="#ffdf8a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffdf8a" stopOpacity="0" /></radialGradient><linearGradient id="rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b86e52" /><stop offset="1" stopColor="#74382f" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {[0, 1, 2].map((i) => <path key={i} d={'M' + Array.from({length: 25}, (_, j) => `${j * 80} ${170 + i * 44 + 38 * Math.sin(j / 3.4 + i) + 12 * wave(t, 1, j / 16 + i * 0.3)}`).join('L')} stroke={['#66f0c0', '#4fd8d0', '#8ff0a8'][i]} strokeWidth={46} fill="none" opacity={0.13 + 0.04 * wave(t, 1, i * 0.33)} strokeLinecap="round" />)}
      <path d="M0 620L180 430L330 560L460 470L640 640V800H0Z" fill="#7fb4cf" /><path d="M180 430L250 492L210 520L170 494L120 514L128 486ZM460 470L520 524L470 540L420 510Z" fill="#fff" />
      {/* gunung keratan */}
      <path d="M260 1080L560 640L700 470L860 250L1000 330L1150 170L1330 330L1480 300L1700 480L1920 560V1080Z" fill="url(#rk)" /><path d="M700 470L860 250L1000 330L1150 170L1330 330L1480 300L1700 480L1920 560V610L1780 560L1700 590L1600 500L1500 470L1420 500L1330 420L1260 440L1150 330L1060 420L980 410L880 370L800 470L740 500L660 560L620 565Z" fill="#fff" /><path d="M860 250L880 370L800 470L740 500L660 560L620 565L700 470ZM1150 170L1150 330L1060 420L980 410L1000 330Z" fill="#cfe7f2" />
      {ROCK.map(([x, yy, s, p], i) => { const inside = yy > 1080 - (x - 260) * 1.2 + 80 && x > 420; return inside ? <path key={i} d={`M${x - s} ${yy}l${s * 0.6} ${-s * 0.5}l${s} ${s * 0.1}l${s * 0.3} ${s * 0.5}l${-s * 0.9} ${s * 0.3}Z`} fill={p > 0.5 ? '#c98566' : '#5e2f2a'} opacity={0.6} /> : null; })}
      <path d="M0 1080V1010C120 980 260 1000 420 1030V1080Z" fill="#e9f5fa" />
      {/* aci + bilik */}
      <rect x={LX - 84} y={250} width={168} height={760} fill="#3f1e1e" /><path d={`M${LX - 84} 250V1010M${LX + 84} 250V1010`} stroke="#f0d3a4" strokeWidth={12} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${LX - 78} ${300 + i * 62}H${LX + 78}`} stroke="#5e2f2a" strokeWidth={6} />)}
      {FL.map((f, i) => <g key={i}><rect x={LX + 70} y={f - 150} width={70} height={150} fill="#5e2f2a" />{shelf(f, i)}{stay(i) > 0.01 && <g transform={`translate(1000 ${f}) scale(${stay(i)})`}><Jar /></g>}</g>)}
      <rect x={LX - 84} y={996} width={960} height={16} fill="#f0d3a4" />
      {/* rumah pintu di puncak */}
      <path d={`M${LX - 110} 262V160L${LX} 96L${LX + 110} 160V262Z`} fill="#38658a" /><path d={`M${LX - 134} 172L${LX} 88L${LX + 134} 172L${LX + 120} 188L${LX} 116L${LX - 120} 188Z`} fill="#fff" /><rect x={LX - 60} y={180} width={120} height={82} rx={8} fill="#ffd98a" /><g transform={`translate(${LX} 214) rotate(${-y * 1.3})`}><circle r={26} fill="none" stroke="#38658a" strokeWidth={9} />{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M-26 0H26" stroke="#38658a" strokeWidth={6} />)}</g>
      <path d={`M${LX - 10} 214V${y - 128}M${LX + 10} 214V${y - 128}`} stroke="#d9c7b0" strokeWidth={5} />
      <g transform={`translate(${LX} ${y})`}><rect x={-68} y={-130} width={136} height={134} rx={8} fill="#38658a" /><rect x={-54} y={-116} width={108} height={106} fill="#ffe7b0" /><rect x={-72} y={-4} width={144} height={14} rx={5} fill="#24486a" /></g>
      {put < 1 && rt === 0 && <g transform={`translate(${jx} ${y - 6 - 26 * Math.sin(Math.PI * put)}) scale(${Math.min(1, u * 12)})`}><Jar /></g>}{put > 0.999 && null}
      <rect x={gx} y={0} width={0} height={0} />
      {SN.map(([x, p, s, kk, q], i) => { const v = (p + t * kk) % 1; return <circle key={i} cx={x + wave(t, 1, q) * 26} cy={v * 1120 - 20} r={s} fill="#fff" opacity={v * 1120 > 470 && x > 560 ? 0 : 0.85} />; })}
    </svg></AbsoluteFill>
  );
};
