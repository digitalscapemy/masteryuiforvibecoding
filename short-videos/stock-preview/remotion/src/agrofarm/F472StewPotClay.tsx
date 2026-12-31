import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Claymation: sayur plastisin melompat satu demi satu ke dalam periuk sup, percikan dan buih, dapur ladang. */
const Bl: React.FC<{d: string; c: string; lo: string; hi?: string}> = ({d, c, lo, hi = '#fff'}) => <g><path d={d} fill={lo} /><path d={d} fill={c} transform="translate(-3 -4) scale(0.965)" /><path d={d} fill="none" stroke={hi} strokeWidth={5} strokeDasharray="70 900" strokeDashoffset={-20} strokeLinecap="round" opacity={0.55} transform="translate(-2 -3) scale(0.82)" /></g>;
const VEG: React.ReactNode[] = [
  <g key="c"><Bl d="M-14 -44C-34 -80 -30 -96 -20 -104C-10 -92 -4 -80 0 -62C2 -88 12 -104 24 -106C30 -90 24 -66 12 -44Z" c="#5cb85a" lo="#357a3c" /><Bl d="M-34 -40C-40 10 -14 80 0 96C14 80 40 10 34 -40C20 -56 -20 -56 -34 -40Z" c="#ff9440" lo="#c75a16" /><path d="M-26 -10q14 6 26 2M2 26q12 2 20 -4M-16 48q10 6 18 2" stroke="#c75a16" strokeWidth={5} fill="none" strokeLinecap="round" /></g>,
  <g key="p"><Bl d="M-62 4C-66 -34 -30 -58 6 -54C46 -52 72 -20 64 18C56 54 14 62 -18 56C-46 52 -60 34 -62 4Z" c="#dcae6c" lo="#9c6f38" />{[[-26, -14], [18, -26], [34, 10], [-8, 22], [-34, 20]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={6} ry={4} fill="#9c6f38" />)}</g>,
  <g key="t"><Bl d="M0 -46C38 -58 66 -28 62 8C58 44 28 58 0 54C-28 58 -58 44 -62 8C-66 -28 -38 -58 0 -46Z" c="#f0523f" lo="#a8261d" /><path d="M0 -44L-30 -50L-13 -36L-18 -18L0 -32L18 -18L13 -36L30 -50Z" fill="#4c9c4e" /></g>,
  <g key="o"><Bl d="M-8 -48C-6 -64 -10 -78 -4 -90L8 -88C6 -72 8 -62 10 -48C48 -34 60 -4 52 24C42 54 -42 54 -52 24C-60 -4 -46 -34 -8 -48Z" c="#c77bb0" lo="#83406f" /><path d="M-4 -46C-34 -20 -36 20 -18 46M4 -46C34 -20 36 20 18 46M0 -46V48" stroke="#83406f" strokeWidth={4} fill="none" opacity={0.75} /></g>,
  <g key="b"><Bl d="M-15 10L-18 62H18L16 10Z" c="#b9dc8a" lo="#7ea552" />{[[-36, 0, 27], [36, 0, 27], [-20, -30, 28], [22, -30, 28], [0, -6, 30], [0, -48, 24]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#2f7a41" /><circle cx={x - 3} cy={y - 4} r={r * 0.88} fill="#4fa858" /><circle cx={x - r * 0.35} cy={y - r * 0.4} r={r * 0.18} fill="#a9dc94" /></g>)}</g>,
];
const N = 10, PX = 1190, RIM = 520;
const FP = (() => { const r = mulberry32(5); return Array.from({length: 30}, () => [r() * W, r() * 860, r() * 360, 0.7 + r() * 0.8] as const); })();

export const F472StewPotClay: React.FC = () => {
  const t = useT(), sq = 1 + 0.02 * wave(t, N);
  const items = Array.from({length: N}, (_, i) => ({i, q: (t + i / N) % 1})).map((o) => ({...o, u: o.q / 0.34}));
  const veg = (o: {i: number; u: number}) => { const u = o.u, x = 1990 - (1990 - PX) * u, y = 760 - 1530 * u * (1 - u) * 1.02 - 190 * u; return {x, y, a: -430 * u + o.i * 30}; };
  return (
    <AbsoluteFill style={{background: '#2f9aa0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.42" cy="0.3" r="0.95"><stop offset="0" stopColor="#7fd3cd" /><stop offset="0.55" stopColor="#3fa9ab" /><stop offset="1" stopColor="#1f6f7a" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7b267" /><stop offset="1" stopColor="#d4803a" /></linearGradient>
          <linearGradient id="pot"><stop offset="0" stopColor="#7c2440" /><stop offset="0.22" stopColor="#f47a86" /><stop offset="0.5" stopColor="#d44a63" /><stop offset="1" stopColor="#6b1b38" /></linearGradient>
          <radialGradient id="soup" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffd27a" /><stop offset="1" stopColor="#e88a2a" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#5a2a12" stopOpacity="0.6" /><stop offset="1" stopColor="#5a2a12" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {FP.map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#fff" fill="none" strokeWidth={3} opacity={0.12}>{[12, 21, 30, 39].map((r) => <path key={r} d={`M${-r} 0A${r} ${r * 0.75} 0 0 1 ${r} 0`} />)}</g>)}
        {/* rak dengan periuk gantung */}
        <path d="M90 196H760" stroke="#1b5560" strokeWidth={26} strokeLinecap="round" transform="translate(6 10)" opacity={0.4} /><path d="M90 196H760" stroke="#f7b267" strokeWidth={24} strokeLinecap="round" /><path d="M100 189H740" stroke="#ffdcae" strokeWidth={6} strokeLinecap="round" />
        {[[190, 0.1, '#ffd35c', '#c99420', 0], [390, 0.4, '#ff9a8a', '#c4524c', 1], [600, 0.7, '#b8e07c', '#6f9f3c', 0]].map(([x, p, c, l, k], i) => <g key={i} transform={`translate(${x} 200) rotate(${5 * wave(t, 2, p as number)})`}><path d="M0 -8V44" stroke="#1b5560" strokeWidth={8} strokeLinecap="round" />{k ? <g><rect x={-9} y={40} width={18} height={120} rx={9} fill={l as string} /><rect x={-8} y={40} width={13} height={116} rx={7} fill={c as string} /><ellipse cy={186} rx={44} ry={50} fill={l as string} /><ellipse cx={-3} cy={182} rx={40} ry={46} fill={c as string} /></g> : <g><rect x={-10} y={40} width={20} height={86} rx={9} fill={l as string} /><circle cy={186} r={72} fill={l as string} /><circle cx={-4} cy={181} r={67} fill={c as string} /><circle cx={-4} cy={181} r={48} fill="none" stroke={l as string} strokeWidth={6} opacity={0.7} /><path d="M-48 160A52 52 0 0 1 -22 134" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6} /></g>}</g>)}
        <path d="M0 880C400 862 1300 868 1920 880V1080H0Z" fill="#a85f28" transform="translate(0 -9)" /><path d="M0 880C400 862 1300 868 1920 880V1080H0Z" fill="url(#tb)" />{[940, 1010].map((y, i) => <path key={y} d={`M0 ${y}C600 ${y - 14} 1200 ${y + 12} 1920 ${y - 4}`} stroke="#b96a2c" strokeWidth={6} fill="none" opacity={0.5} />)}
        <ellipse cx={PX + 20} cy={972} rx={500} ry={58} fill="url(#sh)" />
        {/* sayur di atas meja kiri */}
        {[[180, 926, 1, -8, 1.25], [330, 960, 2, 6, 1.2], [70, 980, 3, -14, 1.1], [500, 984, 0, 78, 1.1]].map(([x, y, k, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 2.4 * wave(t, 2, i * 0.23)}) scale(${s})`}><ellipse cx={10} cy={k === 0 ? 10 : 54} rx={70} ry={16} fill="#8a4a1c" opacity={0.45} transform={`rotate(${-a})`} />{VEG[k]}</g>)}
        {/* bibir belakang + sup */}
        <g transform={`translate(${PX} 960) scale(${1 / sq} ${sq}) translate(${-PX} -960)`}>
          <ellipse cx={PX} cy={RIM} rx={372} ry={92} fill="#6b1b38" /><ellipse cx={PX - 3} cy={RIM - 6} rx={368} ry={88} fill="#f47a86" /><ellipse cx={PX} cy={RIM} rx={334} ry={70} fill="#5a1730" /><ellipse cx={PX} cy={RIM + 16} rx={318} ry={56} fill="url(#soup)" />
          {Array.from({length: 11}, (_, i) => { const q = (i / 11 + t * 4) % 1, a = i * 2.4, x = PX + Math.cos(a) * (60 + ((i * 47) % 220)), y = RIM + 16 + Math.sin(a) * (12 + ((i * 13) % 30)); return <g key={i} opacity={q < 0.9 ? 1 : (1 - q) * 10}><circle cx={x} cy={y} r={20 * Math.sin(Math.PI * Math.min(1, q * 0.62))} fill="#ffc062" /><circle cx={x - 5} cy={y - 5} r={6 * Math.sin(Math.PI * Math.min(1, q * 0.62))} fill="#fff4d0" /></g>; })}
          {[[-190, 14, 0], [170, 24, 2], [-30, 40, 4], [80, 0, 1]].map(([x, y, k], i) => <g key={i}><clipPath id={`cl${i}`}><rect x={PX - 340} y={RIM - 160} width={680} height={160 + 18 + y} /></clipPath><g clipPath={`url(#cl${i})`}><g transform={`translate(${PX + x + 9 * wave(t, 1, i * 0.27)} ${RIM + y + 6 * wave(t, 3, i * 0.31)}) rotate(${12 * wave(t, 2, i * 0.2)}) scale(0.8)`}>{VEG[k]}</g></g><ellipse cx={PX + x} cy={RIM + 20 + y} rx={58} ry={9} fill="none" stroke="#fff0c0" strokeWidth={5} opacity={0.55} /></g>)}
        </g>
        {/* sayur melompat */}
        {items.filter((o) => o.u < 1).map((o) => { const v = veg(o); return <g key={o.i} transform={`translate(${v.x} ${v.y}) rotate(${v.a})`}><g transform="scale(1.12)">{VEG[o.i % 5]}</g></g>; })}
        {/* percikan */}
        {items.filter((o) => o.u >= 0.97 && o.u < 1.7).map((o) => { const s = (o.u - 0.97) / 0.73; return <g key={o.i}>{Array.from({length: 9}, (_, k) => { const a = -Math.PI * (0.12 + (0.76 * k) / 8), v = 190 + ((k * 53) % 90); return <circle key={k} cx={PX + Math.cos(a) * v * s} cy={RIM + 14 + Math.sin(a) * v * 1.5 * s + 330 * s * s} r={(13 - (k % 3) * 3) * (1 - s * 0.6) * Math.min(1, (1 - s) * 5)} fill={k % 2 ? '#ffc062' : '#f29a36'} />; })}<ellipse cx={PX} cy={RIM + 18} rx={60 + 220 * s} ry={10 + 38 * s} fill="none" stroke="#fff0c0" strokeWidth={9 * (1 - s)} opacity={1 - s} /></g>; })}
        {/* badan periuk hadapan */}
        <g transform={`translate(${PX} 960) scale(${1 / sq} ${sq}) translate(${-PX} -960)`}>
          <path d={`M${PX - 372} ${RIM}C${PX - 460} ${RIM + 30} ${PX - 470} ${RIM + 120} ${PX - 350} ${RIM + 130}M${PX + 372} ${RIM}C${PX + 460} ${RIM + 30} ${PX + 470} ${RIM + 120} ${PX + 350} ${RIM + 130}`} stroke="#6b1b38" strokeWidth={42} fill="none" strokeLinecap="round" /><path d={`M${PX - 374} ${RIM - 3}C${PX - 460} ${RIM + 28} ${PX - 468} ${RIM + 114} ${PX - 352} ${RIM + 124}M${PX + 370} ${RIM - 3}C${PX + 456} ${RIM + 28} ${PX + 464} ${RIM + 114} ${PX + 350} ${RIM + 124}`} stroke="#ee6a7c" strokeWidth={28} fill="none" strokeLinecap="round" />
          <path d={`M${PX - 370} ${RIM + 4}C${PX - 366} ${RIM + 220} ${PX - 330} ${RIM + 400} ${PX - 250} ${RIM + 440}C${PX - 120} ${RIM + 462} ${PX + 120} ${RIM + 462} ${PX + 250} ${RIM + 440}C${PX + 330} ${RIM + 400} ${PX + 366} ${RIM + 220} ${PX + 370} ${RIM + 4}C${PX + 260} ${RIM + 120} ${PX - 260} ${RIM + 120} ${PX - 370} ${RIM + 4}Z`} fill="url(#pot)" /><path d={`M${PX - 370} ${RIM + 2}C${PX - 260} ${RIM + 118} ${PX + 260} ${RIM + 118} ${PX + 370} ${RIM + 2}`} stroke="#ffb3b8" strokeWidth={17} fill="none" strokeLinecap="round" />
          <path d={`M${PX - 300} ${RIM + 130}C${PX - 290} ${RIM + 240} ${PX - 270} ${RIM + 330} ${PX - 236} ${RIM + 380}`} stroke="#ffd3d4" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.6} />
          {[-150, 0, 150].map((x, i) => <g key={i} transform={`translate(${PX + x} ${RIM + 260 - Math.abs(x) * 0.12})`}><path d="M0 44C-40 14 -34 -34 0 -50C34 -34 40 14 0 44Z" fill="#ffd35c" /><path d="M0 34V-34M0 6L-16 -10M0 6L16 -10" stroke="#c99420" strokeWidth={6} strokeLinecap="round" /></g>)}
          {[[-180, 190], [60, 170], [210, 330], [-60, 390]].map(([x, y], i) => <g key={i} transform={`translate(${PX + x} ${RIM + y}) rotate(${i * 70})`} stroke="#fff" fill="none" strokeWidth={2.6} opacity={0.14}>{[10, 18, 26].map((r) => <path key={r} d={`M${-r} 0A${r} ${r * 0.8} 0 0 1 ${r} 0`} />)}</g>)}
        </g>
        {/* wap */}
        {Array.from({length: 7}, (_, i) => { const q = (i / 7 + t * 2) % 1; return <circle key={i} cx={PX - 220 + i * 62 + 40 * wave(t, 1, i * 0.17) * q} cy={RIM - 40 - q * 330} r={24 + q * 52} fill="#f2fffb" opacity={0.3 * Math.sin(Math.PI * q)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
