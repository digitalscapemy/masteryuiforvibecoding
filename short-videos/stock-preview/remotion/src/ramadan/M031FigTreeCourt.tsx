import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pokok tin di laman bertembok putih: dahan bergoyang, bayang daun ungu menyapu dinding terang. */
type B = {x: number; y: number; a: number; s: number; p: number; k: number};
const TX = 1370, TY = 905;
// dahan: [titik mula, kawalan, hujung]
const BR: [number, number, number, number, number, number, number][] = [
  [0, -330, -90, -430, -330, -500, 20], [0, -350, -40, -520, -180, -690, 18], [4, -360, 30, -540, 60, -760, 18], [8, -340, 120, -470, 260, -640, 18], [6, -310, 140, -390, 400, -430, 16], [-4, -290, -140, -340, -400, -330, 14], [2, -400, -60, -500, -60, -640, 12], [6, -400, 90, -500, 170, -560, 12],
];
const q2 = (b: number[], u: number) => { const v = 1 - u; return [v * v * b[0] + 2 * v * u * b[2] + u * u * b[4], v * v * b[1] + 2 * v * u * b[3] + u * u * b[5]]; };
const LV: B[][] = (() => { const r = mulberry32(11); return BR.map((b) => Array.from({length: 15}, (_, i) => { const u = 0.3 + (i / 14) * 0.72, [x, y] = q2(b, Math.min(1, u)), a = r() * 360; const d = r() * 74; return {x: x + Math.cos(a) * d, y: y + Math.sin(a) * d * 0.8, a: -70 + r() * 230, s: 0.66 + r() * 0.52, p: r(), k: Math.floor(r() * 4)}; })); })();
const FIG: [number, number, number][] = [[0, 0.62, 0], [0, 0.9, 1], [1, 0.72, 1], [3, 0.66, 0], [3, 0.95, 1], [4, 0.6, 1], [4, 0.88, 0], [5, 0.7, 1], [7, 0.8, 0], [2, 0.6, 0]];
const LEAF = 'M0 0C-8 -10 -34 -8 -50 -22C-44 -30 -30 -32 -26 -40C-44 -48 -62 -66 -58 -84C-42 -86 -26 -72 -18 -66C-22 -88 -16 -116 0 -128C16 -116 22 -88 18 -66C26 -72 42 -86 58 -84C62 -66 44 -48 26 -40C30 -32 44 -30 50 -22C34 -8 8 -10 0 0Z';
const GC = [['#5fa04a', '#3b7a34'], ['#7dbb55', '#4f8f3c'], ['#46883f', '#2c622c'], ['#9accc0', '#5c9a86']];
const PLA = (() => { const r = mulberry32(31); return Array.from({length: 120}, () => ({x: r() * W, y: r() * 850, w: 40 + r() * 190, h: 14 + r() * 50, a: r() * 60 - 30, o: 0.04 + r() * 0.07, k: r()})); })();

const Tree: React.FC<{t: number; shade?: string}> = ({t, shade}) => (
  <g>
    <path d="M-34 0C-22 -90 -40 -170 -18 -250C-10 -300 -20 -340 -10 -380H22C16 -330 26 -300 24 -250C30 -170 18 -80 40 0C20 10 -20 10 -34 0Z" fill={shade ?? 'url(#bark)'} />
    {!shade && <path d="M-14 -20C-6 -110 -18 -180 0 -270M10 -30C14 -110 4 -180 12 -250M-8 -200q12 -10 22 2" stroke="#6b5446" strokeWidth={4} fill="none" opacity={0.6} />}
    {BR.map((b, i) => {
      const w = 2.4 * wave(t, 1, i * 0.11) + 1.1 * wave(t, 2, i * 0.23);
      return <g key={i} transform={`rotate(${w} ${b[0]} ${b[1]})`}>
        <path d={`M${b[0]} ${b[1]}Q${b[2]} ${b[3]} ${b[4]} ${b[5]}`} stroke={shade ?? '#8f7663'} strokeWidth={b[6]} fill="none" strokeLinecap="round" />{!shade && <path d={`M${b[0]} ${b[1] - 4}Q${b[2]} ${b[3] - 4} ${b[4]} ${b[5]}`} stroke="#c9b29a" strokeWidth={b[6] * 0.3} fill="none" strokeLinecap="round" />}
        {FIG.filter((f) => f[0] === i).map((f, j) => { const [x, y] = q2(b, f[1]); return <g key={j} transform={`translate(${x} ${y}) rotate(${-w * 2 + 6 * wave(t, 2, f[1])}) scale(1.12)`}><path d="M0 -4V14" stroke={shade ?? '#6b8a3a'} strokeWidth={7} /><path d="M-6 12C-14 26 -34 38 -32 62C-30 84 30 84 32 62C34 38 14 26 6 12Z" fill={shade ?? (f[2] ? 'url(#fig)' : 'url(#figg)')} />{!shade && <><path d="M-12 30C-22 42 -24 54 -22 66M0 22V76M12 30C22 42 24 54 22 66" stroke="#fff" strokeWidth={2.4} opacity={0.28} fill="none" /><ellipse cx={-13} cy={48} rx={5} ry={12} fill="#fff" opacity={0.45} transform="rotate(16 -13 48)" /><circle cy={79} r={4.5} fill="#e8b0a0" /></>}</g>; })}
        {LV[i].map((l, j) => <g key={j} transform={`translate(${l.x} ${l.y}) rotate(${l.a + 7 * wave(t, 2, l.p) + 3 * wave(t, 3, l.p * 2)}) scale(${l.s})`}><path d="M0 0V26" stroke={shade ?? '#8aa552'} strokeWidth={5} /><path d={LEAF} fill={shade ?? GC[l.k][0]} />{!shade && <><path d="M0 0C8 -10 34 -8 50 -22C44 -30 30 -32 26 -40C44 -48 62 -66 58 -84C42 -86 26 -72 18 -66C22 -88 16 -116 0 -128Z" fill={GC[l.k][1]} opacity={0.75} /><path d="M0 0V-112M0 -22L-42 -72M0 -22L42 -72M0 -10L-34 -22M0 -10L34 -22" stroke="#d9ecb0" strokeWidth={3} opacity={0.75} /></>}</g>)}
      </g>;
    })}
  </g>
);

export const M031FigTreeCourt: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fffaf0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffdf7" /><stop offset="1" stopColor="#f6ead8" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8cdb0" /><stop offset="1" stopColor="#c99d78" /></linearGradient>
          <linearGradient id="bark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c2aa92" /><stop offset="1" stopColor="#7d6452" /></linearGradient>
          <radialGradient id="fig" cx="0.35" cy="0.35" r="0.8"><stop offset="0" stopColor="#a06aa8" /><stop offset="0.6" stopColor="#5e2f6b" /><stop offset="1" stopColor="#331640" /></radialGradient><radialGradient id="figg" cx="0.35" cy="0.35" r="0.8"><stop offset="0" stopColor="#d3dc7c" /><stop offset="1" stopColor="#77963a" /></radialGradient>
          <filter id="b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>
        <rect width={W} height={870} fill="url(#wl)" />
        {PLA.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.w} ry={p.h} transform={`rotate(${p.a} ${p.x} ${p.y})`} fill={p.k > 0.5 ? '#fff' : '#dcc7ac'} opacity={p.o * 1.6} />)}
        {/* bumbung genting */}
        <path d="M0 0H1920V44H0Z" fill="#b75c3c" />{Array.from({length: 41}, (_, i) => <g key={i}><path d={`M${i * 48 - 10} -10H${i * 48 + 30}V52A20 20 0 0 1 ${i * 48 - 10} 52Z`} fill={i % 3 ? '#cf6f49' : '#c0623e'} /><path d={`M${i * 48 - 4} 0V50`} stroke="#eda07a" strokeWidth={5} opacity={0.7} /></g>)}<path d="M0 74C400 84 1500 84 1920 74V96H0Z" fill="#7a5a8c" opacity={0.22} />
        <rect y={870} width={W} height={210} fill="url(#fl)" />{Array.from({length: 34}, (_, i) => { const r = Math.floor(i / 12), y = [872, 922, 996][r], h = [48, 72, 90][r], w = [170, 200, 240][r], x = (i % 12) * w - (r % 2) * w / 2; return <rect key={i} x={x} y={y} width={w - 7} height={h - 6} rx={3} fill={['#e6c6a4', '#dcb690', '#d3a981'][(i * 5) % 3]} opacity={0.75} />; })}<path d="M0 870H1920" stroke="#b98a68" strokeWidth={5} opacity={0.5} />
        {/* bayang pokok atas dinding + lantai */}
        <g transform={`translate(${TX - 330} ${TY - 46}) skewX(9) scale(1.12 1.03)`} opacity={0.36} filter="url(#b)"><Tree t={t - 0.03} shade="#8a76b8" /></g>
        <path d={`M${TX - 60} 930C${TX - 260} 950 ${TX - 420} 890 ${TX - 420} 868H${TX - 330}C${TX - 300} 890 ${TX - 160} 905 ${TX + 10} 905Z`} fill="#8a76b8" opacity={0.32} />
        {/* dinding: tingkap biru + kendi */}
        <g transform="translate(1770 470)"><path d="M-90 190V-60C-90 -140 -30 -160 0 -196C30 -160 90 -140 90 -60V190Z" fill="#e6d6be" /><path d="M-70 176V-54C-70 -118 -24 -136 0 -164C24 -136 70 -118 70 -54V176Z" fill="#2f6f9c" /><path d="M-6 -150H6V176H-6ZM-70 10H70V22H-70Z" fill="#dbeaf0" />{[-52, -30, 24, 46].map((x) => <path key={x} d={`M${x} -70V0M${x} 34V166`} stroke="#1c4d72" strokeWidth={7} />)}<path d="M-104 190H104V212H-104Z" fill="#e6d6be" /></g>
        {/* bekas batu + tanah */}
        <ellipse cx={TX} cy={TY + 34} rx={220} ry={34} fill="#6b4a5e" opacity={0.35} /><path d={`M${TX - 170} ${TY - 10}H${TX + 170}L${TX + 150} ${TY + 44}H${TX - 150}Z`} fill="#f3e6d2" /><path d={`M${TX + 60} ${TY - 10}H${TX + 170}L${TX + 150} ${TY + 44}H${TX + 40}Z`} fill="#cdb79d" /><ellipse cx={TX} cy={TY - 10} rx={170} ry={25} fill="#fff6e6" /><ellipse cx={TX} cy={TY - 8} rx={146} ry={18} fill="#7a5238" />
        <g transform={`translate(${TX} ${TY - 6})`}><Tree t={t} /></g>
        {/* bakul buah tin */}
        <g transform="translate(1040 960)"><ellipse cx={-20} cy={62} rx={150} ry={20} fill="#6b4a8a" opacity={0.3} />{[[-62, -14], [-18, -24], [28, -22], [70, -12], [4, -52]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y - 34}) rotate(${i * 26 - 50})`}><path d="M-6 12C-14 26 -34 38 -32 62C-30 84 30 84 32 62C34 38 14 26 6 12Z" fill={i % 3 === 1 ? 'url(#figg)' : 'url(#fig)'} /><path d="M0 -2V14" stroke="#6b8a3a" strokeWidth={7} /></g>)}<path d="M-118 0H118L92 64H-92Z" fill="#d19a5a" /><path d={Array.from({length: 14}, (_, i) => `M${-110 + i * 17} 4L${-90 + i * 14} 62`).join('')} stroke="#8a5a2c" strokeWidth={5} opacity={0.7} /><path d="M-108 24H108M-100 44H100" stroke="#f3cf94" strokeWidth={6} opacity={0.8} /><path d="M-124 -6H124V10H-124Z" fill="#e8b878" /></g>
        <path d={`M0 0H${620 + 20 * wave(t, 1)}L0 700Z`} fill="#fff6cf" opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
