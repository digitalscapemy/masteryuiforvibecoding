import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {cl, ez, fr, LG, lerp, mix, Svg} from './N0401Kit';

/** Empat musim 2.5 s setiap satu: barang di penyangkut bertukar dengan terbang lengkung; tingkap dan dinding ikut musim. */
const WALL = ['#9db8c9', '#e9b9c0', '#f3cf6b', '#d98f55'], SKY = ['#dfeaf2', '#cfe6ee', '#8fd3ef', '#f1d3a6'], TREE = ['#ffffff', '#f5a3bd', '#4f9a55', '#e0662e'];
const FL = (() => { const r = mulberry32(9); return Array.from({length: 26}, () => [r(), r(), 0.5 + r(), Math.round(1 + r() * 2)]); })();
export const N0411HatStandSeasons: React.FC = () => {
  const t = fr(useT() + 0.1), q = t * 4, s0 = Math.floor(q), f = q - s0, n = (s0 + 1) % 4, m = ez(f, 0.72, 1);
  const col = (a: string[]) => mix(a[s0], a[n], m);
  const show = (i: number) => (i === s0 ? 1 - ez(f, 0.7, 0.9) : i === n ? ez(f, 0.78, 1) : 0);
  const put = (i: number, k: number, x: number, y: number, el: React.ReactNode, side: number) => { const v = show(i); if (v < 0.003) return null; const u = 1 - v, out = i === s0, d = out ? side : -side; return <g key={`${i}${k}`} transform={`translate(${x + d * 900 * u} ${y - 260 * Math.sin(Math.PI * Math.min(1, u * 0.9))}) rotate(${d * 120 * u + 1.6 * wave(t, 4, k * 0.3)})`}>{el}</g>; };
  const hats: React.ReactNode[] = [
    <g><path d="M-92 10Q-96 -104 0 -108Q96 -104 92 10Z" fill="#c8313a" /><path d="M-70 -50L-46 -78L-22 -50L2 -78L26 -50L50 -78L74 -50" stroke="#fff" strokeWidth={10} fill="none" /><rect x={-104} y={-8} width={208} height={44} rx={20} fill="#f6efe4" /><circle cy={-120} r={34} fill="#f6efe4" /></g>,
    <g><path d="M-150 26Q-70 -6 -74 -40Q-70 -96 0 -96Q70 -96 74 -40Q70 -6 150 26Q0 62 -150 26Z" fill="#f2c230" /><path d="M-74 -36Q0 -10 74 -36" stroke="#c9921a" strokeWidth={9} fill="none" /></g>,
    <g><ellipse cy={10} rx={172} ry={36} fill="#f0d58c" /><path d="M-82 4Q-86 -98 0 -98Q86 -98 82 4Q0 26 -82 4Z" fill="#f7e3a8" /><path d="M-83 -22Q0 6 83 -22V4Q0 28 -83 4Z" fill="#2b7a9b" />{[-120, -60, 0, 60, 120].map((x) => <path key={x} d={`M${x} ${32 - Math.abs(x) * 0.1}l12 -14`} stroke="#c9a450" strokeWidth={4} />)}</g>,
    <g><ellipse cy={10} rx={150} ry={28} fill="#5d3a26" /><path d="M-78 8Q-92 -90 -40 -96Q0 -74 40 -96Q92 -90 78 8Z" fill="#7a4e33" /><path d="M-80 -14Q0 10 80 -14V6Q0 28 -80 6Z" fill="#2f2018" /><path d="M58 -8Q84 -70 70 -120Q34 -76 50 -8Z" fill="#e0662e" /></g>];
  const low: React.ReactNode[] = [
    <g>{[0, 1].map((i) => <path key={i} d={`M${-20 + i * 46} 0Q${-34 + i * 46} 130 ${-16 + i * 46} ${250 + i * 50}h46Q${44 + i * 46} 130 ${26 + i * 46} 0Z`} fill={i ? '#2b5f7a' : '#37799b'} />)}{[60, 120, 180].map((y) => <path key={y} d={`M-24 ${y}h48M22 ${y + 30}h48`} stroke="#f6efe4" strokeWidth={10} />)}</g>,
    <g><path d="M-8 -10Q26 -10 20 20V300" stroke="#3a2a22" strokeWidth={12} fill="none" /><path d="M-26 290Q-10 120 20 40Q50 120 66 290Q20 320 -26 290Z" fill="#e35d6a" /><path d="M20 44V302" stroke="#b93c4b" strokeWidth={5} /></g>,
    <g><path d="M-60 90Q20 -110 100 90" stroke="#a97c3f" strokeWidth={13} fill="none" /><path d="M-90 86H130L104 250H-64Z" fill="#e3bd72" />{[120, 160, 200].map((y) => <path key={y} d={`M-82 ${y}H122`} stroke="#b88a41" strokeWidth={6} strokeDasharray="18 10" />)}<circle cx={20} cy={165} r={30} fill="#e35d6a" /></g>,
    <g><path d="M-30 0Q20 -40 70 0L150 320H-110Z" fill="#a4582f" /><path d="M20 -18V320" stroke="#6e3a1f" strokeWidth={6} />{[90, 160, 230].map((y) => <circle key={y} cx={38} cy={y} r={9} fill="#f3cf6b" />)}<path d="M-50 190h44v60h-52ZM48 190h44l8 60h-52Z" fill="#8a4826" /></g>];
  return (
    <Svg bg="#ccc">
      <defs><LG i="fl" s={['#c89a68', '#a87745']} /><LG i="wd" s={['#5b3a24', '#8a5b39@0.4', '#4a2d1b']} v={[0, 0, 1, 0]} /><clipPath id="win"><rect x={930} y={130} width={420} height={500} rx={210} /></clipPath></defs>
      <rect width={1920} height={1080} fill={col(WALL)} />{Array.from({length: 20}, (_, i) => <rect key={i} x={i * 96} width={48} height={860} fill="#fff" opacity={0.07} />)}
      <rect x={912} y={112} width={456} height={536} rx={228} fill="#fff8ec" /><g clipPath="url(#win)"><rect x={930} y={130} width={420} height={500} fill={col(SKY)} /><path d="M900 560Q1100 470 1380 550V660H900Z" fill={mix(mix(TREE[s0], '#7a9a6a', 0.3), mix(TREE[n], '#7a9a6a', 0.3), m)} /><rect x={1128} y={380} width={22} height={180} fill="#5b3a24" />{[[1139, 300, 110], [1070, 350, 70], [1208, 350, 76], [1140, 230, 70]].map(([x, y, r], i) => <circle key={i} cx={x + 4 * wave(t, 2, i * 0.2)} cy={y} r={r} fill={col(TREE)} />)}
        {FL.map(([x, p, s, k], i) => { const u = fr(p + t * k); return <circle key={i} cx={930 + 420 * fr(x + 0.06 * Math.sin(TAU * (u + p)))} cy={120 + 530 * u} r={6 * s} fill={col(['#ffffff', '#ffd3df', '#fff3b0', '#c9461f'])} opacity={0.9 * Math.sin(Math.PI * u)} />; })}</g>
      <path d="M1140 112V648M912 400H1368" stroke="#fff8ec" strokeWidth={14} /><rect x={890} y={636} width={500} height={28} rx={8} fill="#fff8ec" />
      <rect y={840} width={1920} height={36} fill="#fff8ec" /><rect y={876} width={1920} height={204} fill="url(#fl)" />{[930, 990].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#8a5b39" strokeOpacity={0.5} strokeWidth={4} />)}
      <ellipse cx={500} cy={990} rx={270} ry={30} fill="#3a2414" opacity={0.35} /><path d="M500 900L350 990M500 900L650 990M500 900V1000" stroke="url(#wd)" strokeWidth={26} strokeLinecap="round" /><rect x={484} y={190} width={32} height={750} rx={14} fill="url(#wd)" /><circle cx={500} cy={176} r={32} fill="#8a5b39" />
      {[[250, -1], [250, 1], [420, -1], [420, 1]].map(([y, s], i) => <path key={i} d={`M500 ${y + 60}Q${500 + s * 110} ${y + 60} ${500 + s * 130} ${y - 10}`} stroke="#6b4229" strokeWidth={22} fill="none" strokeLinecap="round" />)}{[[370, 240], [630, 240], [370, 410], [630, 410]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={18} fill="#b07a4d" />)}
      {[0, 1, 2, 3].map((i) => put(i, 1, 628, 420, low[i], 1))}{[0, 1, 2, 3].map((i) => put(i, 0, 366, 222, hats[i], -1))}
      <g transform="translate(1560 870)"><ellipse cy={90} rx={170} ry={18} fill="#3a2414" opacity={0.3} /><rect x={-150} y={-30} width={300} height={22} rx={6} fill="#fff8ec" /><path d="M-120 -8L-136 88M120 -8L136 88" stroke="#fff8ec" strokeWidth={16} />{[0, 1].map((i) => <path key={i} d="M-50 -30V-116H-4V-62L46 -54Q58 -50 58 -30Z" fill={col(['#37799b', '#f2c230', '#e35d6a', '#7a4e33'])} transform={`translate(${-50 + i * 110} 0)`} stroke="#00000022" strokeWidth={3} />)}</g>
      <rect width={1920} height={1080} fill="#fff" opacity={0.12 * cl(lerp(0, 1, Math.sin(Math.PI * m)))} />
    </Svg>
  );
};
