import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah api pelabuhan lama, linocut garis putih atas biru: suluhan berputar menyapu langit, kapal layar turun naik. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const BL = '#10264a', MI = '#24508a', PA = '#efe6cf', OR = '#f2913d';
const r = mulberry32(383);
const cut = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a) * l / 2, s = Math.sin(a) * l / 2, nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}L${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)}L${(x + c).toFixed(1)} ${(y + s).toFixed(1)}L${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)}Z`; };
const LX = 1330, LY = 262;
const SKY = N(30, (j) => N(42, (i) => { const x = i * 48 + (j % 2) * 24 + r() * 16, y = 18 + j * 22 + r() * 8, a = Math.sin(x / 300 + y / 140) * 0.32; return {x, y, a, l: 26 + r() * 22, w: 2 + r() * 3.4 * (y / 640)}; })).flat().filter((q) => Math.hypot(q.x - 420, q.y - 200) > 130);
const WAV = N(17, (j) => N(8, (i) => ({x: i * 100 + r() * 60, y: 690 + j * 24 + j * j * 0.25, l: 40 + r() * 70, w: 4 + j * 0.7, p: r(), k: j % 2 ? 1 : -1}))).flat();
const TOWN = [[40, 120, 110, 0], [150, 96, 160, 1], [262, 130, 100, 0], [396, 90, 140, 2], [490, 128, 120, 0], [622, 104, 90, 1], [730, 120, 130, 0], [852, 96, 104, 0]];
export const M383HarbourLighthouse: React.FC = () => {
  const t = useT(), th = TAU * (t + 0.17); // satu putaran, dua suluhan bertentangan
  const beam = (ph: number) => { const s = Math.sin(th + ph), c = Math.cos(th + ph); return {s, c, L: s * 1500, half: 26 + 118 * Math.abs(s) + Math.max(0, c) * 60}; };
  const Beam: React.FC<{ph: number; front: boolean}> = ({ph, front}) => { const b = beam(ph); if ((b.c > 0) !== front) return null; const x = LX + b.L, y0 = LY - b.half * 0.9 - b.c * 40, y1 = LY + b.half * 1.0 + b.c * 60; return <g><path d={`M${LX} ${LY - 10}L${x} ${y0}V${y1}L${LX} ${LY + 10}Z`} fill={OR} opacity={0.32 + 0.2 * Math.abs(b.s)} /><path d={`M${LX} ${LY - 5}L${x} ${LY - b.half * 0.45 - b.c * 20}V${LY + b.half * 0.5 + b.c * 30}L${LX} ${LY + 5}Z`} fill={PA} opacity={0.6} />{N(7, (i) => <path key={i} d={`M${LX} ${LY}L${x} ${y0 + ((y1 - y0) * (i + 0.5)) / 7}`} stroke={BL} strokeWidth={1.5 + 2.5 * Math.abs(b.s)} opacity={0.35} strokeDasharray="60 26 110 34" />)}</g>; };
  const ship = (x: number, y: number, s: number, p: number, k: number) => <g transform={`translate(${x + wave(t, 1, p) * 14} ${y + wave(t, 2, p) * 7}) rotate(${wave(t, 2, p + 0.2) * 3}) scale(${s})`}><path d="M-120 0C-90 46 80 46 128 -14L96 -8H-110Z" fill={BL} stroke={PA} strokeWidth={6} /><path d={N(6, (i) => cut(-70 + i * 28, 16 - i * 0.6, 0.02, 24, 5)).join('')} fill={PA} /><path d="M-10 -8V-190" stroke={PA} strokeWidth={7} /><path d={`M-88 -40L58 -196C${84 + wave(t, 2, p) * 8} -120 ${74 + wave(t, 2, p) * 10} -70 50 -34C10 -24 -50 -26 -88 -40Z`} fill={k ? OR : PA} stroke={BL} strokeWidth={5} /><path d={N(7, (i) => cut(26 + i * 2 - 6, -60 - i * 16, -0.9, 60 - i * 5, 5)).join('')} fill={BL} /><g transform={`translate(-104 -10) rotate(${wave(t, 2, p) * 10})`}><path d="M0 0V14" stroke={PA} strokeWidth={4} /><path d="M-9 14H9L13 30L8 42H-8L-13 30Z" fill={OR} stroke={PA} strokeWidth={3} /></g></g>;
  return (
    <AbsoluteFill style={{background: BL}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={BL} /><rect y={430} width={W} height={260} fill={MI} opacity={0.75} />
        <path d={SKY.map((q) => cut(q.x, q.y, q.a, q.l, q.w)).join('')} fill={MI} />
        <Beam ph={0} front={false} /><Beam ph={Math.PI} front={false} />
        <g transform="translate(420 200) rotate(-24)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={PA} /><path d={N(12, (i) => { const a = 1.1 + i * 0.37; return cut(Math.cos(a) * 84, Math.sin(a) * 84, a + 1.57, 24, 4); }).join('')} fill={MI} /></g>
        <path d={N(40, (i) => { const a = (i / 40) * TAU, q = 142 + (i % 2) * 18 + wave(t, 2, i * 0.1) * 4; return cut(420 + Math.cos(a) * q, 200 + Math.sin(a) * q, a, 30, 5); }).join('')} fill={PA} opacity={0.75} />
        {N(26, (i) => <path key={i} transform={`translate(${(i * 257 + 90) % 1900} ${(i * 91) % 400 + 24}) scale(${0.6 + 0.4 * wave(t, 1 + (i % 3), i * 0.23)})`} d="M0 -14L3 -3L14 0L3 3L0 14L-3 3L-14 0L-3 -3Z" fill={PA} />)}
        {/* bandar pelabuhan */}
        {TOWN.map(([x, w, h, k], i) => <g key={i}><rect x={x} y={690 - h} width={w} height={h + 4} fill={BL} stroke={PA} strokeWidth={5} /><path d={N(Math.floor(h / 14), (q) => cut(x + w * 0.76, 700 - h + q * 14, 0, w * 0.36, 5)).join('')} fill={PA} opacity={0.85} />{k === 1 && <g><path d={`M${x - 4} ${690 - h}C${x - 12} ${640 - h} ${x + w * 0.38} ${626 - h} ${x + w / 2} ${586 - h}C${x + w * 0.62} ${626 - h} ${x + w + 12} ${640 - h} ${x + w + 4} ${690 - h}Z`} fill={BL} stroke={PA} strokeWidth={5} /><path d={N(6, (q) => cut(x + w * 0.72 - q * 3, 682 - h - q * 11, 0.2, w * 0.36 - q * 4, 5)).join('')} fill={PA} /><path transform={`translate(${x + w / 2} ${570 - h}) scale(0.13) rotate(-20)`} d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={PA} /></g>}{k === 2 && <path d={`M${x + 24} ${690 - h}V${520 - h}H${x + 16}V${508 - h}H${x + 26}L${x + 42} ${440 - h}L${x + 58} ${508 - h}H${x + 68}V${520 - h}H${x + 60}V${690 - h}Z`} fill={BL} stroke={PA} strokeWidth={5} />}
          {N(2, (q) => <path key={q} d={`M${x + 14 + q * 34} ${690 - h + 60}v-22a10 12 0 0 1 20 0v22z`} fill={OR} opacity={0.65 + 0.35 * wave(t, 2, i * 0.27 + q * 0.3)} />)}</g>)}
        {/* laut */}
        <rect y={690} width={W} height={400} fill={BL} /><path d="M0 690H1920" stroke={PA} strokeWidth={5} />
        {N(3, (c) => WAV.map((w) => ({...w, c}))).flat().map((q, i) => { const x = ((q.x + q.k * t * 800 + 1600) % 800) + q.c * 800 - 240, near = Math.abs(((x - (LX - 60)) / 520)); return <path key={i} d={cut(x, q.y + wave(t, 2, q.p) * 5, Math.sin(q.p * 7) * 0.06, q.l, q.w)} fill={near < 0.5 && q.p > 0.35 ? OR : (i % WAV.length) % 3 === 0 ? MI : PA} opacity={0.95} />; })}
        {ship(430, 842, 1.05, 0.1, 0)}{ship(820, 760, 0.62, 0.5, 1)}{ship(170, 746, 0.46, 0.8, 1)}
        {/* pulau batu + rumah api */}
        <path d="M1010 800C1050 740 1110 744 1150 700C1200 660 1240 668 1290 650H1400C1470 660 1500 700 1570 720C1640 744 1690 780 1740 812C1600 850 1140 850 1010 800Z" fill={BL} stroke={PA} strokeWidth={7} /><path d={N(46, (i) => cut(1090 + (i * 73) % 580, 712 + (i * 37) % 100 - (Math.abs(((i * 73) % 580) - 280) < 120 ? 24 : -10), 0.5 + (i % 5) * 0.22, 34 + (i % 4) * 9, 7)).join('')} fill={PA} opacity={0.9} />
        <path d={`M1262 664L1286 330H1374L1398 664Z`} fill={PA} stroke={BL} strokeWidth={6} />{N(3, (i) => <path key={i} d={`M${1283.5 - i * 7.6} ${372 + i * 106}H${1376.5 + i * 7.6}L${1380.3 + i * 7.6} ${425 + i * 106}H${1279.7 - i * 7.6}Z`} fill={OR} stroke={BL} strokeWidth={5} />)}<path d={N(21, (i) => cut(1366 + i * 0.7, 344 + i * 15, 0.05, 34 + i * 1.2, 7)).join('')} fill={BL} /><path d="M1318 664V622A12 16 0 0 1 1342 622V664Z" fill={BL} />
        <path d="M1266 334H1394V316H1266Z" fill={BL} stroke={PA} strokeWidth={5} /><path d={N(9, (i) => `M${1272 + i * 14.5} 316V292`).join('') + 'M1266 292H1394'} stroke={PA} strokeWidth={5} /><rect x={1294} y={222} width={72} height={84} fill={BL} stroke={PA} strokeWidth={6} /><rect x={1303} y={230} width={54} height={68} fill={OR} /><path d="M1330 230V298M1303 264H1357" stroke={BL} strokeWidth={5} /><path d="M1284 224C1290 180 1316 170 1330 138C1344 170 1370 180 1376 224Z" fill={BL} stroke={PA} strokeWidth={6} /><path d={N(5, (i) => cut(1348 - i * 2, 212 - i * 11, 0.3, 34 - i * 5, 6)).join('')} fill={PA} /><path transform="translate(1330 120) scale(0.15) rotate(-20)" d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill={PA} />
        <Beam ph={0} front /><Beam ph={Math.PI} front />
        {(() => { const f = Math.max(0, Math.max(Math.cos(th), Math.cos(th + Math.PI))) ** 10; return <g transform={`translate(${LX} ${LY})`}>{N(20, (i) => <path key={i} d={cut(0, 0, (i / 20) * Math.PI, 90 + f * 300 * (i % 2 ? 1 : 0.7), 8 + f * 16)} fill={i % 2 ? PA : OR} opacity={0.35 + 0.6 * f} />)}<circle r={18 + f * 40} fill={PA} /></g>; })()}
        {/* camar */}
        {N(4, (i) => { const a = TAU * (t + i / 4), x = 1000 + Math.cos(a) * 330, y = 470 + Math.sin(a) * 90 - i * 14, f = wave(t, 7, i * 0.2) * 16; return <path key={i} d={`M${x - 36} ${y - 6 - f}Q${x - 14} ${y - 18 - f * 0.3} ${x} ${y}Q${x + 14} ${y - 18 - f * 0.3} ${x + 36} ${y - 6 - f}Q${x + 14} ${y - 8} ${x} ${y + 9}Q${x - 14} ${y - 8} ${x - 36} ${y - 6 - f}Z`} fill={PA} stroke={BL} strokeWidth={3} />; })}
      </svg>
    </AbsoluteFill>
  );
};
