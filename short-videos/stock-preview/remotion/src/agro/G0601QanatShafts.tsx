import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Papercut berlapis: terowong qanat dari bukit ke kebun, aci tegak bercahaya, baldi naik turun, air mengalir. */
const top = (x: number) => 770 - 400 * ss(300, 1900, x) + 10 * Math.sin(x / 90);
const ch = (x: number) => 838 + (x - 300) * 0.028;
const SH = [560, 770, 980, 1190, 1400, 1610, 1820];
const band = (o: number, a: number, f: number) => wl(-20, W + 20, 60, (x) => top(x) + o + a * Math.sin(x / f)) + `V1100H-20Z`;
const r = mulberry32(5), ST = R(70, () => ({x: r() * W, d: 40 + r() * 420, s: 5 + r() * 14, a: r() * 180}));
export const G0601QanatShafts: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#f6dcb0">
      <defs><G id="sk" c={['#f9e9c9', '#f3c98b', '#eaa66a']} /><G id="wt" c={['#66e0d8', '#1f9aa8']} /><G id="bm" c={['#fff3c8 .75', '#fff3c8 .12']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <circle cx={1180} cy={250} r={96} fill="#fff4d6" /><circle cx={1180} cy={250} r={150} fill="#fff4d6" opacity={0.3} />
      {[['#e3a877', 470, 120, 260, 0], ['#d48c5f', 540, 90, 190, 2], ['#c0744d', 620, 70, 150, 4]].map(([c, y, a, f, p], i) => {
        const d = wl(-20, W + 20, 50, (x) => +y - +a * Math.abs(Math.sin(x / +f + +p)) - ((x / W) ** 2) * 190) + 'V1100H-20Z';
        return <g key={i}><path d={d} fill="#7a3f26" opacity={0.22} transform="translate(0 -9)" /><path d={d} fill={c as string} /></g>; })}
      {[['#a95f3c', 0, 0], ['#8f4c31', 70, 12], ['#763c29', 150, 16], ['#5d2e23', 250, 18]].map(([c, o, a], i) => <g key={i}><path d={band(+o, +a, 120 + i * 40)} transform="translate(0 -10)" fill="#2d130c" opacity={0.28} /><path d={band(+o, +a, 120 + i * 40)} fill={c as string} /></g>)}
      {ST.map((s, i) => <rect key={i} x={s.x} y={top(s.x) + s.d} width={s.s * 1.7} height={s.s} rx={4} fill={i % 2 ? '#c98a5c' : '#4b231b'} opacity={0.55} transform={`rotate(${s.a} ${s.x} ${top(s.x) + s.d})`} />)}
      {/* aci + busut kawah */}
      {SH.map((x, i) => <g key={i}>
        <path d={`M${x - 34} ${ch(x)}V${top(x) - 6}H${x + 34}V${ch(x)}Z`} fill="#2b120d" /><path d={`M${x - 22} ${ch(x)}V${top(x) - 2}H${x + 22}V${ch(x)}Z`} fill="url(#bm)" opacity={0.6 + 0.3 * wave(t, 1, i / 7)} />
        {[-1, 1].map((s) => <path key={s} d={`M${x + s * 30} ${top(x) + 12}Q${x + s * 34} ${top(x) - 34} ${x + s * 52} ${top(x) - 36}Q${x + s * 84} ${top(x) - 30} ${x + s * 112} ${top(x) + 18}Z`} fill="#dd9d66" stroke="#7a3f26" strokeWidth={3} />)}
      </g>)}
      {/* terowong + air */}
      <path d={wl(260, W + 20, 40, (x) => ch(x) - 62) + `L${W + 20} ${ch(W) + 48}` + wl(W + 20, 260, 40, (x) => ch(x) + 46).replace('M', 'L') + 'Z'} fill="#2b120d" />
      {SH.map((x, i) => <ellipse key={i} cx={x} cy={ch(x) + 8} rx={60} ry={14} fill="#fff3c8" opacity={0.5} />)}
      <path d={wl(200, W + 20, 90, (x) => ch(x) + 6 + 5 * Math.sin(TAU * (x / 172 + 3 * t))) + `L${W + 20} ${ch(W) + 48}` + wl(W + 20, 200, 40, (x) => ch(x) + 46).replace('M', 'L') + 'Z'} fill="url(#wt)" />
      {[14, 26, 37].map((o, i) => <path key={i} d={wl(210, W + 20, 60, (x) => ch(x) + o + 2)} fill="none" stroke="#dcfff8" strokeWidth={5 - i} strokeLinecap="round" strokeDasharray={`${60 - i * 12} ${100 + i * 12}`} strokeDashoffset={t * 160 * (5 - i)} opacity={0.75} />)}
      {/* baldi pada dua aci */}
      {[1, 4].map((k, i) => { const x = SH[k], y0 = top(x) - 60, y = mix(top(x) + 30, ch(x) - 14, 0.5 - 0.5 * Math.cos(TAU * (t + i * 0.5))); return <g key={k}>
        <path d={`M${x - 52} ${top(x) - 30}L${x - 40} ${y0 - 34}M${x + 52} ${top(x) - 30}L${x + 40} ${y0 - 34}`} stroke="#4a2416" strokeWidth={11} strokeLinecap="round" /><path d={`M${x - 58} ${y0 - 30}H${x + 58}`} stroke="#6b3a20" strokeWidth={17} strokeLinecap="round" />
        <g transform={`translate(${x + 70} ${y0 - 30}) rotate(${Math.cos(TAU * (t + i * 0.5)) * 540})`}><path d="M-26 0H26M0 -26V26" stroke="#4a2416" strokeWidth={8} strokeLinecap="round" /></g>
        <path d={`M${x} ${y0 - 24}V${y - 22}`} stroke="#f2d9a4" strokeWidth={4} /><path d={`M${x - 16} ${y}Q${x} ${y - 42} ${x + 16} ${y}`} stroke="#f2d9a4" strokeWidth={4} fill="none" /><path d={`M${x - 19} ${y - 2}H${x + 19}L${x + 14} ${y + 32}H${x - 14}Z`} fill="#d88a3a" stroke="#5d2e10" strokeWidth={3} /><path d={`M${x - 16} ${y}H${x + 16}`} stroke="#66e0d8" strokeWidth={6} /></g>; })}
      {/* kebun + kolam */}
      <path d="M-20 800Q120 782 330 800L360 1100H-20Z" fill="#4f7a3a" /><path d="M-20 846Q150 832 300 842L340 1100H-20Z" fill="#35602f" />
      <ellipse cx={196} cy={872} rx={150} ry={30} fill="#1b3c22" /><ellipse cx={196} cy={868} rx={140} ry={25} fill="url(#wt)" />{[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3); return <ellipse key={i} cx={250} cy={868} rx={80 * u + 4} ry={14 * u + 1} fill="none" stroke="#eafffb" strokeWidth={3} opacity={1 - u} />; })}
      {[[70, 815, 1.15], [190, 802, 0.9], [318, 812, 1.25]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-9 0C-4 -70 -12 -120 2 -190L14 -190C6 -120 10 -60 11 0Z" fill="#6b3a20" />{R(5, (j) => <path key={j} d={`M${-8 + j} ${-24 - j * 34}h17`} stroke="#3d1e10" strokeWidth={4} />)}
        {[-170, -140, -105, -75, -40, -10].map((a, j) => <path key={j} transform={`translate(8 -190) rotate(${a + 4 * wave(t, 2, i * 0.3 + j * 0.1)})`} d="M0 -5Q56 -34 112 20Q56 -4 0 8Z" fill={j % 2 ? '#2f6b34' : '#4a8c3c'} />)}<circle cx={2} cy={-180} r={9} fill="#d8862c" /><circle cx={17} cy={-178} r={9} fill="#b8641e" /></g>)}
      {R(12, (i) => <path key={i} d={`M${20 + i * 27} 930q-13 -30 ${3 * wave(t, 2, i / 6)} -52q15 22 0 52z`} fill={i % 2 ? '#8fc153' : '#6ea544'} />)}
      {R(11, (i) => <path key={i} d={`M${10 + i * 30} 1010q-17 -36 ${4 * wave(t, 2, i / 5)} -66q19 30 0 66z`} fill={i % 2 ? '#a7d163' : '#7cb34c'} />)}
    </Sv>
  );
};
