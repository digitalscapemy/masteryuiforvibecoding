import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas bunker insiden: lif, bilik operasi, bilik pelayan, janakuasa, stor. */
const smooth = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const ROCK = (() => { const r = mulberry32(44); return Array.from({length: 130}, () => ({x: r() * W, y: 440 + r() * 640, s: 6 + r() * 24, a: r() * 180, c: r() > 0.5 ? '#6b4632' : '#3a2620'})); })();
const FL = [500, 690, 880], RH = 156;
const Room: React.FC<{x: number; y: number; w: number; c: string; children?: React.ReactNode; lit?: number}> = ({x, y, w, c, children, lit = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-9} y={-9} width={w + 18} height={RH + 18} rx={12} fill="#c9c3b4" /><rect x={-9} y={RH - 2} width={w + 18} height={11} fill="#8b8578" /><rect width={w} height={RH} rx={5} fill={c} />
    <path d={`M0 0H${w}V${RH}H0Z`} fill="#ffdf9e" opacity={0.06 + 0.13 * lit} />
    {Array.from({length: Math.floor(w / 130)}, (_, i) => { const lx = 65 + i * ((w - 130) / Math.max(1, Math.floor(w / 130) - 1)); return <g key={i}><path d={`M${lx - 16} 0H${lx + 16}L${lx + 9} 9H${lx - 9}Z`} fill="#2a3f44" /><ellipse cx={lx} cy={11} rx={10} ry={4} fill="#fff4cf" /><path d={`M${lx - 9} 11L${lx - 58} ${RH}H${lx + 58}L${lx + 9} 11Z`} fill="#ffe7ad" opacity={0.1 + 0.05 * lit} /></g>; })}
    {children}
  </g>
);
const Scr: React.FC<{x: number; y: number; w: number; h: number; t: number; k: number}> = ({x, y, w, h, t, k}) => <g><rect x={x} y={y} width={w} height={h} rx={3} fill="#0c2a30" stroke="#0a1719" strokeWidth={3} />{k % 2 ? [0, 1, 2, 3].map((i) => { const q = h * (0.3 + 0.25 * (1 + wave(t, 1 + i % 3, i * 0.2 + k))); return <rect key={i} x={x + 5 + (i * (w - 8)) / 4} y={y + h - 4 - q * 0.9} width={(w - 8) / 4 - 4} height={q * 0.9} fill={i === 2 ? '#ffb14a' : '#4fd6c4'} />; }) : <path d={'M' + Array.from({length: 13}, (_, i) => `${x + 5 + (i * (w - 10)) / 12} ${y + h / 2 + h * 0.3 * wave(t, 3, i / 9 + k * 0.3)}`).join('L')} stroke="#7df0e0" strokeWidth={3} fill="none" />}</g>;
const Rack: React.FC<{x: number; t: number; k: number}> = ({x, t, k}) => <g transform={`translate(${x} 34)`}><rect width={52} height={122} rx={4} fill="#1a2f36" />{Array.from({length: 8}, (_, i) => <g key={i}><rect x={5} y={6 + i * 14} width={42} height={10} fill="#2c4a52" /><circle cx={12} cy={11 + i * 14} r={3} fill={wave(t, 2 + ((i * 3 + k) % 6), i * 0.27 + k * 0.4) > 0 ? '#6dffb8' : '#ffb14a'} /><rect x={20} y={9 + i * 14} width={8 + 14 * Math.abs(wave(t, 1 + ((i + k) % 3), i * 0.2))} height={4} fill="#4fd6c4" opacity={0.7} /></g>)}</g>;
export const Y413BunkerCutaway: React.FC = () => {
  const t = useT();
  const lift = FL[0] - 206 + (206) * smooth((t - 0.04) / 0.12) + 190 * smooth((t - 0.26) / 0.1) + 190 * smooth((t - 0.46) / 0.1) - 586 * smooth((t - 0.7) / 0.22);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f3c78b'}}>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2e6f7c" /><stop offset="0.55" stopColor="#8fb9a4" /><stop offset="1" stopColor="#ffd394" /></linearGradient>
        <linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d5138" /><stop offset="0.3" stopColor="#5a3a2c" /><stop offset="1" stopColor="#2c1d1c" /></linearGradient>
        <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8aa15a" /><stop offset="1" stopColor="#4f6e42" /></linearGradient>
        <radialGradient id="sun"><stop offset="0" stopColor="#fff6d8" /><stop offset="0.25" stopColor="#ffe6a8" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd394" stopOpacity="0" /></radialGradient>
        <linearGradient id="cab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2c6" /><stop offset="1" stopColor="#f0b65a" /></linearGradient>
      </defs>
      <rect width={W} height={480} fill="url(#sk)" /><circle cx={420} cy={330} r={340} fill="url(#sun)" /><circle cx={420} cy={330} r={46} fill="#fff8e2" />
      {[[260, 120, 1], [980, 90, 0.8], [1640, 170, 1.15]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 46 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} d="M-120 14C-126 -10 -84 -18 -66 -8C-50 -42 6 -40 18 -14C46 -28 84 -14 80 6C104 4 112 20 98 24H-112Z" fill="#fff" opacity={0.55} />)}
      <path d="M0 400C200 330 420 350 620 380C900 420 1200 330 1500 350C1700 362 1820 340 1920 330V520H0Z" fill="#7fa08a" /><path d="M0 440C260 390 560 400 820 392C1020 330 1240 310 1440 372C1620 420 1780 400 1920 396V560H0Z" fill="url(#hl)" />
      <path d="M0 462C280 420 560 424 820 416C1040 362 1230 344 1430 398C1620 446 1780 424 1920 420V1080H0Z" fill="url(#so)" />
      <path d="M0 462C280 420 560 424 820 416C1040 362 1230 344 1430 398C1620 446 1780 424 1920 420" stroke="#a9bf6a" strokeWidth={14} fill="none" />
      {ROCK.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y + 30}) rotate(${q.a})`} d={`M${-q.s} 0L${-q.s * 0.4} ${-q.s * 0.6}L${q.s * 0.7} ${-q.s * 0.45}L${q.s} ${q.s * 0.2}L0 ${q.s * 0.55}Z`} fill={q.c} opacity={0.55} />)}
      <path d="M0 640C500 610 1300 670 1920 626M0 850C600 880 1200 820 1920 862" stroke="#7d5138" strokeWidth={6} fill="none" opacity={0.5} />
      {Array.from({length: 9}, (_, i) => { const x = [60, 160, 270, 560, 690, 1560, 1660, 1780, 1880][i], y = 432 - (i > 4 ? 14 : 4); return <g key={i} transform={`translate(${x} ${y}) scale(${0.8 + (i % 3) * 0.2})`}><rect x={-4} y={-20} width={8} height={24} fill="#4a3024" /><path d={`M${3 * wave(t, 2, i * 0.2)} -104L-28 -14H28Z`} fill={i % 2 ? '#2f5544' : '#3b6a4c'} /></g>; })}
      {/* piring antena + pintu masuk */}
      <g transform="translate(1290 366)"><path d="M-34 0L-6 -92H6L34 0" stroke="#d9d4c6" strokeWidth={8} fill="none" /><g transform={`translate(0 -96) rotate(${-28 + 16 * wave(t, 1)})`}><path d="M-62 -10A64 64 0 0 0 62 -10Z" fill="#f4efe2" /><ellipse cy={-10} rx={62} ry={14} fill="#c9c3b4" /><path d="M0 -10V-58" stroke="#8b8578" strokeWidth={6} /><circle cy={-60} r={8} fill="#ff6a4a" />{[0, 1, 2].map((i) => { const e = (t * 5 + i / 3) % 1; return <path key={i} d={`M${-26 - e * 60} ${-78 - e * 60}A${40 + e * 80} ${40 + e * 80} 0 0 1 ${26 + e * 60} ${-78 - e * 60}`} stroke="#fff" strokeWidth={6} fill="none" opacity={Math.sin(Math.PI * e)} />; })}</g></g>
      <path d="M880 440V330H1040V420Z" fill="#c9c3b4" /><path d="M868 330H1052L1036 306H884Z" fill="#8b8578" /><rect x={912} y={346} width={96} height={90} fill="#2a3f44" />
      {/* syaf lif */}
      <rect x={904} y={346} width={112} height={710} fill="#c9c3b4" /><rect x={914} y={346} width={92} height={700} fill="#1b2a2e" /><path d="M930 346V1046M990 346V1046" stroke="#4a6166" strokeWidth={5} />
      {Array.from({length: 17}, (_, i) => <path key={i} d={`M930 ${370 + i * 41}H990`} stroke="#33484d" strokeWidth={4} />)}
      <path d={`M954 340V${lift}M966 340V${lift}`} stroke="#d9d4c6" strokeWidth={3} />
      <g transform={`translate(918 ${lift})`}><rect width={84} height={RH - 14} rx={6} fill="url(#cab)" stroke="#8b8578" strokeWidth={6} /><path d={`M42 6V${RH - 20}`} stroke="#c98f3c" strokeWidth={4} /><rect x={30} y={-10} width={24} height={12} fill="#8b8578" /><rect x={10} y={92} width={34} height={44} fill="#3f8f8a" /><path d="M10 104H44M27 92V136" stroke="#9ce0d4" strokeWidth={4} /></g>
      {/* bilik operasi */}
      <Room x={250} y={FL[0]} w={636} c="#1d5a60" lit={0.6 + 0.4 * wave(t, 1)}>
        <Scr x={60} y={26} w={120} h={62} t={t} k={0} /><Scr x={192} y={26} w={170} h={62} t={t} k={1} /><Scr x={374} y={26} w={120} h={62} t={t} k={2} />
        <path d="M50 122H510V132H50Z" fill="#c98f5a" />{[70, 280, 490].map((x) => <rect key={x} x={x - 5} y={132} width={10} height={24} fill="#7d5138" />)}
        {[110, 210, 330, 430].map((x, i) => <g key={x}><Scr x={x - 26} y={92} w={50} h={28} t={t} k={i} /><path d={`M${x - 22} 156V136H${x + 14}V108`} stroke="#0f2a2d" strokeWidth={9} fill="none" strokeLinejoin="round" transform="translate(6 0)" /></g>)}
        <g transform="translate(572 84)"><circle r={36} fill="#0c2a30" stroke="#c9c3b4" strokeWidth={6} /><path d={`M0 0L${28 * Math.cos(TAU * 3 * t)} ${28 * Math.sin(TAU * 3 * t)}`} stroke="#7df0e0" strokeWidth={5} /><circle r={19} stroke="#4fd6c4" strokeOpacity={0.5} strokeWidth={3} fill="none" /></g>
      </Room>
      {/* bilik pelayan */}
      <Room x={1034} y={FL[0]} w={560} c="#274a5c">{[24, 84, 144, 204, 264, 324, 384, 444].map((x, i) => <Rack key={x} x={x} t={t} k={i} />)}</Room>
      {/* stor + katil */}
      <Room x={250} y={FL[1]} w={380} c="#6a5a3a">{[[30, 98, 56], [92, 98, 56], [60, 42, 54], [160, 108, 46], [212, 88, 66], [216, 40, 46]].map(([x, y, s], i) => <g key={i}><rect x={x} y={y} width={s} height={s} fill={['#d9a05a', '#c98945', '#e2b473'][i % 3]} /><path d={`M${x + s / 2} ${y}v${s}M${x} ${y + 12}h${s}`} stroke="#8a5b2c" strokeWidth={4} /></g>)}<path d="M300 40V156M366 40V156M300 84H366M300 134H366" stroke="#c9c3b4" strokeWidth={6} /><rect x={304} y={68} width={58} height={14} rx={6} fill="#8fd0c4" /><rect x={304} y={118} width={58} height={14} rx={6} fill="#f3c78b" /></Room>
      <Room x={654} y={FL[1]} w={232} c="#2f5f52">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${44 + i * 70} 156)`}><path d="M-24 0L-18 -28H18L24 0Z" fill="#c98f5a" /><path d={`M0 -28Q${-20 + 4 * wave(t, 2, i * 0.3)} -60 ${-26 + 6 * wave(t, 2, i * 0.3)} -88M0 -28Q4 -70 ${5 * wave(t, 2, 0.2 + i * 0.3)} -108M0 -28Q20 -60 ${26 + 6 * wave(t, 2, 0.1 + i * 0.3)} -84`} stroke="#8fd07a" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}<rect x={14} y={18} width={204} height={8} fill="#ff9ad0" opacity={0.8} /></Room>
      {/* janakuasa */}
      <Room x={1034} y={FL[1]} w={560} c="#4a3f3a">
        <g transform="translate(140 88)"><circle r={60} fill="#c9702f" /><circle r={60} fill="none" stroke="#7c3f16" strokeWidth={8} /><g transform={`rotate(${360 * 4 * t})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M-7 0V-50H7V0Z" fill="#ffd394" transform={`rotate(${a})`} />)}</g><circle r={15} fill="#2a1a12" /></g>
        <rect x={212} y={64} width={190} height={92} rx={10} fill="#d98a3a" /><path d="M230 82H384M230 98H384M230 114H384" stroke="#8a4d18" strokeWidth={6} /><rect x={196} y={76} width={18} height={26} fill="#7c3f16" /><circle cx={360} cy={138} r={8} fill="#6dffb8" opacity={0.5 + 0.5 * wave(t, 6)} />
        <path d="M402 90H450V24H560" stroke="#8b8578" strokeWidth={14} fill="none" /><rect x={450} y={66} width={86} height={90} rx={14} fill="#3f8f8a" /><path d={`M456 ${104 + 4 * wave(t, 2)}Q474 ${96 - 5 * wave(t, 2)} 493 ${104}T530 ${104 - 4 * wave(t, 2)}V146Q530 150 526 150H460Q456 150 456 146Z`} fill="#9ce0d4" />
      </Room>
      {/* tingkat bawah: pusat data + kipas */}
      <Room x={330} y={FL[2]} w={556} c="#20384a">{[20, 80, 140, 200, 260, 320].map((x, i) => <Rack key={x} x={x} t={t} k={i + 3} />)}<g transform="translate(468 86)"><circle r={58} fill="#14252b" stroke="#c9c3b4" strokeWidth={8} />{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a + 360 * 5 * t})`} d="M0 0C30 -14 36 -40 16 -50C2 -44 -8 -22 0 0Z" fill="#7fb3b8" />)}<circle r={10} fill="#c9c3b4" /></g></Room>
      <Room x={1034} y={FL[2]} w={420} c="#5a2f33" lit={wave(t, 5)}><circle cx={210} cy={80} r={62} fill="#c9c3b4" /><circle cx={210} cy={80} r={50} fill="#8b8578" /><g transform={`rotate(${90 * smooth((t - 0.6) / 0.08) + 270 * smooth((t - 0.9) / 0.08)} 210 80)`}>{[0, 45, 90, 135].map((a) => <rect key={a} x={206} y={40} width={8} height={80} rx={4} fill="#e8e2d2" transform={`rotate(${a} 210 80)`} />)}<circle cx={210} cy={80} r={14} fill="#c98f3c" /></g>{[50, 370].map((x) => <g key={x}><rect x={x - 20} y={24} width={40} height={20} rx={9} fill="#ff6a4a" opacity={0.6 + 0.4 * wave(t, 5)} /><rect x={x - 26} y={96} width={52} height={60} fill="#7a4347" stroke="#c9c3b4" strokeWidth={4} /></g>)}</Room>
      {[0, 1, 2].flatMap((k) => [[886, 1], [1016, 1]].map(([x], i) => <rect key={k * 9 + i} x={x} y={FL[k] + 40} width={18} height={RH - 40} fill="#ffcf7a" />))}
    </svg>
  );
};
