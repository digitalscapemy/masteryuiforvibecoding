import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;
const Snow: React.FC<{t: number; n?: number; s?: number; c?: string; r?: number[]; o?: number; w?: number}> = ({t, n = 120, s = 5, c = '#ffffff', r = [1.5, 5], o = 0.9, w = 26}) => <g fill={c}>{rg(s, n, (q, i) => {
  const a = q(), b = q(), d = q(), k = d > 0.6 ? 2 : 1;
  return <circle key={i} cx={a * W + wave(t, 1 + (i % 2), q()) * w} cy={mod(b + k * t) * (H + 40) - 20} r={r[0] + d * d * (r[1] - r[0])} opacity={o * (0.45 + 0.55 * q())} />;
})}</g>;

const PK = '#f2668b', TL = '#0f7c86', CR = '#fbf1e2', DK = '#0b4a5c';
const Dots: React.FC<{id: string; c: string; s: number; r: number; a?: number}> = ({id, c, s, r, a = 30}) => <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><circle cx={s / 2} cy={s / 2} r={r} fill={c} /></pattern>;
const Gon: React.FC<{c: string}> = ({c}) => <g><path d="M-400 -96C-410 -60 -360 -10 -250 16C-100 44 130 44 270 10C370 -16 420 -70 428 -150C434 -180 420 -196 410 -180C400 -110 340 -66 250 -50C100 -28 -130 -30 -280 -54C-340 -64 -380 -80 -400 -96Z" fill={c} /><path d="M404 -178C400 -206 430 -226 452 -210C460 -190 440 -180 436 -160L444 -150H430L442 -136H426L436 -122H420Z" fill={c} /><path d="M-400 -94C-430 -112 -436 -140 -416 -150C-412 -128 -404 -116 -390 -100Z" fill={c} /></g>;
export const X0168VeniceSnow: React.FC = () => {
  const t = useT();

  const Bo = (x: number, y: number, s: number, p: number, d: number) => { const b = 11 * wave(t, 2, p), r = 2.2 * wave(t, 2, p + 0.25); return <g key={x} transform={`translate(${x} ${y + b}) scale(${s * d} ${s}) rotate(${r})`}><g transform="translate(9 7)"><Gon c={PK} /></g><Gon c={DK} /><path d="M-280 -40C-130 -14 100 -14 250 -36C330 -50 380 -90 400 -130C390 -70 340 -30 250 -6C100 20 -120 20 -260 -6C-330 -22 -370 -50 -390 -80C-360 -60 -320 -46 -280 -40Z" fill={TL} /><path d="M-60 -36C-60 -90 -30 -120 20 -120C60 -120 80 -90 84 -38Z" fill={PK} /><path d="M-60 -36C-60 -90 -30 -120 20 -120C60 -120 80 -90 84 -38Z" fill="url(#d2)" /><path d="M-70 -78C-50 -134 -10 -142 26 -140C66 -138 92 -110 92 -74C70 -92 50 -84 24 -92C-10 -84 -40 -96 -70 -78Z" fill={CR} /><path d="M-376 -84C-330 -96 -270 -84 -220 -76C-170 -86 -120 -66 -66 -64L-70 -36C-160 -36 -300 -50 -376 -84ZM92 -62C150 -66 200 -84 250 -82C310 -90 370 -120 402 -176C404 -110 340 -66 250 -50C200 -42 140 -36 92 -36Z" fill={CR} /><path d="M-150 -54L-170 -110L-140 -104L-120 -52Z" fill={DK} /></g>; };
  const wv = (y: number, a: number, k: number, d: number, p: number) => `M-20 ${y}` + seq(50).map((i) => `L${i * 40} ${(y + a * Math.sin(TAU * ((i / 48) * k - d * t + p))).toFixed(1)}`).join('') + 'V1100H-20Z';
  const pal = (x: number, w: number, y: number, c: string, ov: string, k: number) => { const n = Math.round(w / 92); return <g key={x}><rect x={x} y={y} width={w} height={720 - y} fill={c} /><rect x={x} y={y} width={w} height={720 - y} fill={`url(#${ov})`} /><path d={`M${x - 8} ${y}h${w + 16}v-20h${-w - 16}Z`} fill={DK} /><path d={`M${x - 12} ${y - 18}q${w * 0.25} -24 ${w * 0.5} -12q${w * 0.3} -18 ${w * 0.5 + 24} 10v8h${-w - 24}Z`} fill={CR} />{[0, 1].map((j) => seq(n).map((i) => { const cx = x + ((i + 0.5) * w) / n, cy = y + 50 + j * 170, on = 0.5 + 0.5 * wave(t, 1, i * 0.23 + j * 0.4 + k); return <g key={`${i}${j}`}><path d={`M${cx - 23} ${cy + 104}V${cy + 30}Q${cx - 23} ${cy + 8} ${cx} ${cy - 14}Q${cx + 23} ${cy + 8} ${cx + 23} ${cy + 30}V${cy + 104}Z`} fill={mix('#0b4a5c', '#ffd9b0', j ? on : 1 - on)} stroke={CR} strokeWidth={6} /><path d={`M${cx} ${cy + 104}V${cy - 8}`} stroke={CR} strokeWidth={4} /><path d={`M${cx - 32} ${cy + 108}h64v9h-64Z`} fill={CR} /></g>; }))}</g>; };
  return (
    <Svg bg={CR}>
      <defs><Dots id="d1" c={PK} s={15} r={3.4} /><Dots id="d2" c={DK} s={11} r={2.3} a={15} /><Dots id="d3" c={TL} s={13} r={3.2} a={60} /><Dots id="d4" c={CR} s={16} r={2.6} a={20} /><LG id="f" c={['#fff 0 1', '#fff 1 0']} /><mask id="m"><rect width={W} height={600} fill="url(#f)" /></mask></defs>
      <rect width={W} height={760} fill="#f9c9c6" /><g mask="url(#m)"><rect width={W} height={600} fill="url(#d1)" /></g><circle cx={1290} cy={250} r={92} fill={CR} /><circle cx={1298} cy={256} r={92} fill="none" stroke={PK} strokeWidth={6} />
      <path d="M760 720V470H800Q810 380 900 350V318L918 286L936 318V350Q1026 380 1036 470H1076V720Z" fill={TL} opacity={0.6} /><path d="M806 440Q820 380 900 352H936Q1000 372 1022 420Q960 390 900 400Q840 400 806 440Z" fill={CR} />
      {pal(-30, 380, 330, '#f58fa6', 'd1', 0)}{pal(350, 290, 400, '#2f9aa0', 'd2', 0.3)}{pal(640, 190, 470, '#fbd6c4', 'd1', 0.6)}{pal(1080, 200, 480, '#58b0b4', 'd3', 0.1)}{pal(1280, 300, 390, '#f9b4b8', 'd1', 0.5)}{pal(1580, 380, 320, '#1f8a92', 'd2', 0.8)}
      <rect y={712} width={W} height={20} fill={DK} /><path d="M0 704Q480 690 960 706T1920 702V718H0Z" fill={CR} /><path d={wv(740, 5, 4, 2, 0)} fill={TL} /><path d={wv(744, 5, 4, 2, 0)} fill="url(#d4)" opacity={0.45} />{rg(4, 46, (r, i) => { const y = 756 + r() * 110, L = 40 + r() * 110; return <rect key={i} x={r() * W + 22 * wave(t, 2, r()) - L / 2} y={y} width={L} height={6} rx={3} fill={i % 2 ? '#f9b4b8' : DK} opacity={0.75} />; })}
      {[[120, 1], [560, 0.86], [1020, 0.9], [1480, 1], [1800, 0.9]].map(([x, s], i) => <g key={i} transform={`translate(${x} 880) scale(${s}) rotate(${i % 2 ? 2 : -2})`}>{seq(12).map((k) => <path key={k} d={`M-13 ${-k * 30}L13 ${-k * 30 - 16}V${-k * 30 - 31}L-13 ${-k * 30 - 15}Z`} fill={PK} />)}<path d="M-13 20V-360H13V20Z" fill="none" stroke={DK} strokeWidth={5} /><path d="M-13 20V-360H13V20Z" fill={CR} opacity={0.25} /><path d="M-19 -356Q0 -390 19 -356Q0 -346 -19 -356Z" fill={CR} stroke={DK} strokeWidth={3} /></g>)}
      {Bo(1330, 880, 0.78, 0.4, -1)}<path d={wv(884, 9, 3, 2, 0.3)} fill="#0d6a78" />{Bo(620, 964, 1.06, 0, 1)}<path d={wv(972, 11, 2, 2, 0.6)} fill={DK} /><path d={wv(976, 11, 2, 2, 0.6)} fill="url(#d3)" opacity={0.7} />{rg(9, 30, (r, i) => { const y = 990 + r() * 80, L = 60 + r() * 160; return <rect key={i} x={r() * W + 26 * wave(t, 2, r()) - L / 2} y={y} width={L} height={7} rx={3.5} fill={i % 2 ? PK : '#58b0b4'} opacity={0.8} />; })}<Snow t={t} n={130} s={6} c={CR} r={[4, 9]} o={1} />
    </Svg>
  );
};
