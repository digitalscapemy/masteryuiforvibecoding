import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sebil (pancuran awam) sebagai relief marmar gading: air mengalir dari tiga paip tembaga, bayang dedaun melintas. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** relief timbul: bayang kanan bawah, cahaya kiri atas, badan */
const Re: React.FC<{d: string; f?: string; h?: number; inn?: boolean}> = ({d, f = 'url(#m)', h = 6, inn}) => <g fillRule="evenodd"><path d={d} fill={inn ? '#fffaf0' : '#8c7a66'} opacity={inn ? 0.9 : 0.55} transform={`translate(${h} ${h * 1.2})`} /><path d={d} fill={inn ? '#8c7a66' : '#fffdf6'} opacity={inn ? 0.6 : 1} transform={`translate(${-h * 0.6} ${-h * 0.7})`} /><path d={d} fill={f} /></g>;
const r = mulberry32(387);
const VEIN = N(13, () => { let x = r() * W, y = r() * H; const a = 0.5 + r() * 0.5; return `M${x.toFixed(0)} ${y.toFixed(0)}` + N(9, () => { x += Math.cos(a) * 90 + (r() - 0.5) * 70; y += Math.sin(a) * 70 + (r() - 0.5) * 60; return `L${x.toFixed(0)} ${y.toFixed(0)}`; }).join(''); });
const LEAF = N(30, () => ({x: r() * 900, y: r() * 560, a: r() * 360, s: 0.8 + r() * 0.9}));
const CX = 1260;
const arch = (w: number, top: number, bot: number) => `M${CX - w} ${bot}V${top + w * 0.95}C${CX - w} ${top + w * 0.42} ${CX - w * 0.42} ${top + w * 0.34} ${CX} ${top}C${CX + w * 0.42} ${top + w * 0.34} ${CX + w} ${top + w * 0.42} ${CX + w} ${top + w * 0.95}V${bot}Z`;
const star = (x: number, y: number, R: number, q: number, n = 8) => N(n * 2, (i) => { const a = (i / (n * 2)) * TAU - TAU / 4, k = i % 2 ? q : R; return `${i ? 'L' : 'M'}${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`; }).join('') + 'Z';
const flower = (x: number, y: number, s: number) => N(8, (i) => { const a = (i / 8) * TAU, c = Math.cos(a), q = Math.sin(a), P = (u: number, v: number) => `${(x + (c * u - q * v) * s).toFixed(1)} ${(y + (q * u + c * v) * s).toFixed(1)}`; return `M${P(6, 0)}C${P(14, 12)} ${P(28, 12)} ${P(36, 0)}C${P(28, -12)} ${P(14, -12)} ${P(6, 0)}Z`; }).join('');

export const M387SebilFountain: React.FC = () => {
  const t = useT(), sx = wave(t, 1) * 40, sy = wave(t, 1, 0.25) * 14;
  const TAP = [CX - 170, CX, CX + 170], BAS = 812;
  return (
    <AbsoluteFill style={{background: '#e9dcc6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f8efdf" /><stop offset="0.6" stopColor="#e9dcc6" /><stop offset="1" stopColor="#cdb99c" /></linearGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7eddb" /><stop offset="1" stopColor="#dfcfb3" /></linearGradient><linearGradient id="in" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#b5a186" /><stop offset="0.6" stopColor="#d6c5a8" /><stop offset="1" stopColor="#e6d8bf" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3b77a" /><stop offset="0.5" stopColor="#c4753a" /><stop offset="1" stopColor="#7a3f1c" /></linearGradient><linearGradient id="wa" x1="0" x2="1"><stop offset="0" stopColor="#8fcfd8" stopOpacity="0.8" /><stop offset="0.4" stopColor="#f4ffff" stopOpacity="0.95" /><stop offset="1" stopColor="#5fa9ba" stopOpacity="0.8" /></linearGradient><linearGradient id="po" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8dde0" /><stop offset="1" stopColor="#3f8fa3" /></linearGradient><clipPath id="bs"><path d={`M${CX - 330} ${BAS}H${CX + 330}C${CX + 330} ${BAS + 40} ${CX + 290} ${BAS + 50} ${CX + 270} ${BAS + 52}H${CX - 270}C${CX - 290} ${BAS + 50} ${CX - 330} ${BAS + 40} ${CX - 330} ${BAS}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#wl)" />{VEIN.map((v, i) => <path key={i} d={v} stroke={i % 3 ? '#b8a388' : '#a3b0a8'} strokeWidth={2 + (i % 3) * 2} fill="none" opacity={0.2} strokeLinejoin="round" />)}
        {/* bongkah marmar */}
        <path d={N(5, (i) => `M0 ${i * 238 + 60}H${W}`).join('') + N(4, (i) => `M${220 + i * 250} ${(i % 2) * 238 + 60}V${(i % 2) * 238 + 298}M${330 + i * 230} ${536 + (i % 2) * 238}V${774 + (i % 2) * 238}`).join('')} stroke="#a8957a" strokeWidth={4} opacity={0.55} /><path d={N(5, (i) => `M0 ${i * 238 + 64}H${W}`).join('')} stroke="#fffdf6" strokeWidth={3} opacity={0.8} />
        {/* panel utama */}
        <Re d={`M${CX - 500} 1100V40H${CX + 500}V1100Z`} h={12} /><Re d={`M${CX - 470} 1070V70H${CX + 470}V1070ZM${CX - 440} 1070H${CX + 440}V100H${CX - 440}Z`} h={5} />
        {N(15, (i) => <Re key={i} d={flower(CX - 455 + i * 65, 85, 0.36)} h={2.4} />)}
        {/* bucu berukir: arabes */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${CX} 0) scale(${s} 1)`}><Re d={star(330, 210, 74, 44)} h={5} /><Re d={star(330, 210, 40, 20)} f="#d9a441" h={2} /><Re d={flower(330, 210, 0.46)} h={2} />
          <g fill="none" strokeLinecap="round">{[['#8c7a66', 3, 4], ['#fffdf6', -2, -2.4], ['#ead9bd', 0, 0]].map(([c, dx, dy]) => <path key={c as string} d="M418 330C370 300 330 330 344 372C356 402 398 390 390 362M418 470C360 440 330 480 352 520C370 545 404 524 390 500M196 128C240 130 262 160 240 184C220 200 196 180 212 162M420 130C392 128 376 150 392 166" transform={`translate(${dx} ${dy})`} stroke={c as string} strokeWidth={13} />)}</g></g>)}
        {/* relung */}
        <Re d={arch(330, 170, 1100)} h={9} /><path d={arch(296, 218, 1100)} fill="url(#in)" /><path d={arch(296, 218, 1100)} fill="none" stroke="#7d6a54" strokeWidth={7} opacity={0.6} transform="translate(-3 -4)" /><path d={`M${CX - 296} 1100V${218 + 281}C${CX - 296} ${218 + 124} ${CX - 124} ${218 + 100} ${CX} 218L${CX - 40} 330C${CX - 150} 380 ${CX - 236} 420 ${CX - 236} 560V1100Z`} fill="#8c7a66" opacity={0.34} />
        {/* muqarnas */}
        {N(3, (row) => N(3 + row * 2, (i) => { const n = 3 + row * 2, w = 76, x = CX + (i - (n - 1) / 2) * w, y = 372 + row * 58; return <g key={row + '-' + i}><path d={`M${x - w / 2} ${y + 40}C${x - w / 2} ${y} ${x - 12} ${y - 8} ${x} ${y - 30}C${x + 12} ${y - 8} ${x + w / 2} ${y} ${x + w / 2} ${y + 40}Q${x} ${y + 66} ${x - w / 2} ${y + 40}Z`} fill={i % 2 ? '#e9dcc2' : '#f4e9d4'} stroke="#8c7a66" strokeWidth={2.4} /><path d={`M${x} ${y - 24}C${x + 12} ${y - 4} ${x + w / 2 - 5} ${y + 4} ${x + w / 2 - 5} ${y + 40}Q${x + 16} ${y + 52} ${x} ${y + 52}Z`} fill="#9c8870" opacity={0.4} /></g>; }))}
        {/* bulan sabit relief */}
        <g transform={`translate(${CX} 306) rotate(-22) scale(0.34)`}>{[['#8c7a66', 14, 16], ['#fff', -8, -9], ['#d9a441', 0, 0]].map(([c, a, b]) => <path key={c as string} transform={`translate(${a} ${b})`} d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={c as string} />)}</g>
        {/* jalur paip */}
        <Re d={`M${CX - 280} 566H${CX + 280}V640H${CX - 280}Z`} h={5} />{N(8, (i) => <Re key={i} d={star(CX - 252 + i * 72, 603, 19, 9, 4)} h={2} />)}
        {/* aliran air */}
        {TAP.map((x, i) => {
          const j = wave(t, 6, i * 0.3) * 1.5;
          return <g key={x}>
            <Re d={flower(x, 664, 0.95)} h={4} /><circle cx={x} cy={664} r={25} fill="url(#cu)" stroke="#6d3818" strokeWidth={3} /><path d={`M${x - 13} 664C${x - 13} 700 ${x - 15} 706 ${x - 16} 722H${x + 16}C${x + 15} 706 ${x + 13} 700 ${x + 13} 664Z`} fill="url(#cu)" stroke="#6d3818" strokeWidth={3} /><path d={`M${x - 26} 652H${x + 26}M${x} 652V632`} stroke="#c4753a" strokeWidth={9} strokeLinecap="round" /><path d={`M${x - 22} 650H${x + 14}`} stroke="#ffdcae" strokeWidth={3} strokeLinecap="round" />
            <path d={`M${x + 24} 726C${x + 30} 760 ${x + 26} 790 ${x + 30} ${BAS + 8}H${x + 52}C${x + 46} 780 ${x + 42} 750 ${x + 34} 726Z`} fill="#5d4c3a" opacity={0.2} />
            <path d={`M${x - 12} 722C${x - 11 + j} 756 ${x - 15 - j} 786 ${x - 19} ${BAS + 14}H${x + 19}C${x + 15 + j} 786 ${x + 11 - j} 756 ${x + 12} 722Z`} fill="url(#wa)" />
            {N(7, (k) => { const u = (t * 7 + k / 7 + i * 0.21) % 1; return <path key={k} d={`M${x - 8 + ((k * 5) % 17)} ${724 + u * 70}v${16 + u * 14}`} stroke={k % 2 ? '#fff' : '#6fb6c4'} strokeWidth={3.4} strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />; })}
          </g>;
        })}
        {/* besen */}
        <g clipPath="url(#bs)"><rect x={CX - 340} y={BAS - 2} width={680} height={80} fill="url(#po)" />{TAP.map((x, i) => N(4, (k) => { const u = (t * 3 + k / 4 + i * 0.17) % 1; return <ellipse key={i + '-' + k} cx={x} cy={BAS + 18} rx={14 + u * 120} ry={4 + u * 22} fill="none" stroke="#f4ffff" strokeWidth={4 * (1 - u) + 1} opacity={0.85 * (1 - u)} />; }))}{N(12, (i) => <path key={i} d={`M${CX - 310 + i * 54 + wave(t, 2, i * 0.13) * 12} ${BAS + 12 + (i % 3) * 12}q12 -5 24 0t24 0`} stroke="#e4fbfb" strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />)}</g>
        {TAP.map((x, i) => N(8, (k) => { const u = (t * 5 + k / 8 + i * 0.3) % 1, s = k % 2 ? 1 : -1; return <circle key={i + '-' + k} cx={x + s * u * (24 + (k % 4) * 11)} cy={BAS + 12 - Math.sin(u * Math.PI) * (20 + (k % 3) * 13)} r={4.6 * (1 - u * 0.5)} fill="#f4ffff" opacity={1 - u} />; }))}
        <Re d={`M${CX - 370} ${BAS - 12}H${CX - 326}C${CX - 326} ${BAS + 34} ${CX - 290} ${BAS + 46} ${CX - 260} ${BAS + 48}H${CX + 260}C${CX + 290} ${BAS + 46} ${CX + 326} ${BAS + 34} ${CX + 326} ${BAS - 12}H${CX + 370}C${CX + 366} ${BAS + 90} ${CX + 280} ${BAS + 150} ${CX + 160} ${BAS + 166}H${CX - 160}C${CX - 280} ${BAS + 150} ${CX - 366} ${BAS + 90} ${CX - 370} ${BAS - 12}Z`} h={8} />
        {N(9, (i) => { const x = CX - 240 + i * 60, k = 1 - Math.abs(i - 4) * 0.09; return <Re key={i} d={`M${x} ${BAS + 70}C${x + 22 * k} ${BAS + 90} ${x + 20 * k} ${BAS + 124} ${x} ${BAS + 148 - (1 - k) * 60}C${x - 20 * k} ${BAS + 124} ${x - 22 * k} ${BAS + 90} ${x} ${BAS + 70}Z`} h={3} />; })}
        {/* limpahan tengah */}
        <Re d={`M${CX - 90} ${BAS + 166}H${CX + 90}L${CX + 130} 1100H${CX - 130}Z`} h={6} />
        {/* cawan tembaga berantai */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${CX + s * 256} 640) rotate(${wave(t, 2, s * 0.13) * 5})`}><path d="M0 0V74" stroke="#8a5a34" strokeWidth={5} strokeDasharray="8 5" /><path d="M-22 74H22L16 122Q0 130 -16 122Z" fill="url(#cu)" stroke="#6d3818" strokeWidth={3} /><ellipse cy={75} rx={22} ry={6} fill="#6d3818" /><path d="M-14 84L-10 116" stroke="#ffdcae" strokeWidth={4} strokeLinecap="round" /></g>)}
        {/* bayang dedaun */}
        <g fill="#6b5a45" opacity={0.2}><g transform={`translate(${-60 + sx} ${-40 + sy}) rotate(${wave(t, 1, 0.1) * 2})`}><path d="M-40 30C200 60 420 180 760 520M180 80C300 40 420 60 560 20M330 160C340 280 300 360 240 440" stroke="#6b5a45" strokeWidth={13} fill="none" />{LEAF.map((l, i) => <path key={i} transform={`translate(${l.x * 0.8} ${l.x * 0.42 + (l.y - 280) * 0.55}) rotate(${l.a + wave(t, 2, i * 0.09) * 12}) scale(${l.s})`} d="M0 0C20 -28 62 -32 92 -4C62 16 22 16 0 0Z" />)}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
