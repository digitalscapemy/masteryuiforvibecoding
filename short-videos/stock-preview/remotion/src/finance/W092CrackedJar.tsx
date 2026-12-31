import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Still life tingkap pagi: balang simpanan retak di sisi; syiling mengalir keluar ke ambang, parasnya turun, kemudian terisi semula dari atas. */
const r = mulberry32(192), CX = 700, B = 850, JR = 235, MOUTH = 300;
const CN = Array.from({length: 128}, (_, i) => { const row = Math.floor(i / 8), k = i % 8; return {x: -186 + k * 53 + (row % 2) * 13 + (r() - 0.5) * 16, y: 24 + row * 31 + (r() - 0.5) * 10, a: r() * 180, f: 0.35 + r() * 0.65, l: r()}; });
const HOLE = {x: CX + 206, y: 740};
const OUT = Array.from({length: 13}, (_, i) => ({p: i / 13, v: 90 + r() * 190, s: 0.85 + r() * 0.3})), INN = Array.from({length: 6}, (_, i) => ({p: i / 6, x: (r() - 0.5) * 180}));
const SPL = Array.from({length: 16}, (_, i) => ({x: CX + 300 + (i % 8) * 74 + r() * 34, y: B + 18 + Math.floor(i / 8) * 30 + r() * 10, a: r() * 50 - 25}));
const Coin: React.FC<{x: number; y: number; a: number; f: number; l?: number; s?: number}> = ({x, y, a, f, l = 0.5, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><ellipse cy={5} rx={36} ry={36 * f} fill="#8a540f" /><ellipse rx={36} ry={36 * f} fill={l > 0.66 ? '#f7cf62' : l > 0.33 ? '#eab53f' : '#d99b2b'} /><ellipse rx={25} ry={25 * f} fill="none" stroke="#a86c18" strokeWidth={3.6} /><path d={`M-28 ${-9 * f}A30 ${30 * f} 0 0 1 -8 ${-28 * f}`} stroke="#fff6cf" strokeWidth={5} strokeLinecap="round" fill="none" /></g>;
export const W092CrackedJar: React.FC = () => {
  const t = useT(), v = 0.5 - 0.5 * Math.cos(TAU * t), h = 430 - 270 * v, top = B - 20 - h, fl = Math.max(0, wave(t, 1)), fill = Math.max(0, -wave(t, 1));
  return (
    <AbsoluteFill style={{background: '#a9b99a'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w92w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9d4b8" /><stop offset="1" stopColor="#7f9374" /></linearGradient><linearGradient id="w92k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf3d8" /><stop offset=".6" stopColor="#f7dcae" /><stop offset="1" stopColor="#cfe0c0" /></linearGradient>
          <linearGradient id="w92g" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset=".12" stopColor="#e6f3ea" stopOpacity=".2" /><stop offset=".5" stopColor="#fff" stopOpacity=".05" /><stop offset=".88" stopColor="#cfe4d8" stopOpacity=".22" /><stop offset="1" stopColor="#fff" stopOpacity=".55" /></linearGradient>
          <linearGradient id="w92s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7efdc" /><stop offset=".25" stopColor="#e4d6b8" /><stop offset="1" stopColor="#a8956f" /></linearGradient><linearGradient id="w92b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3cf" stopOpacity=".55" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></linearGradient>
          <clipPath id="w92c"><path d={`M${CX - JR + 12} ${MOUTH + 100}V${B - 52}Q${CX - JR + 12} ${B - 12} ${CX - JR + 56} ${B - 12}H${CX + JR - 56}Q${CX + JR - 12} ${B - 12} ${CX + JR - 12} ${B - 52}V${MOUTH + 100}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#w92w)" />
        <rect x={150} y={-40} width={1010} height={850} fill="#f4ecd8" /><rect x={186} y={-40} width={938} height={816} fill="url(#w92k)" /><path d={`M186 700C360 610 480 680 640 620S980 600 1124 660V776H186Z`} fill="#a8c49a" opacity={0.8} />
        {[[300, 0.9, 0], [980, 1.2, 0.4]].map(([x, s, p], i) => <g key={i} transform={`translate(${x} 720) scale(${s}) rotate(${1.5 * wave(t, 1, p)})`} opacity={0.75}><path d="M-6 0L-3 -160H4L7 0Z" fill="#7d8f68" /><ellipse cy={-190} rx={80} ry={96} fill="#8fae82" /><ellipse cx={34} cy={-150} rx={56} ry={64} fill="#9dbb8f" /></g>)}
        <path d="M640 -40V776M186 380H1124" stroke="#f4ecd8" strokeWidth={26} /><path d="M653 -40V776M186 393H1124" stroke="#cdbf9f" strokeWidth={5} />
        <path d={`M-20 0C160 200 ${150 + 26 * wave(t, 1)} 520 ${70 + 34 * wave(t, 1, 0.1)} 800H-20Z`} fill="#fdf6e6" opacity={0.92} /><path d={`M60 0C190 220 ${120 + 26 * wave(t, 1)} 520 ${20 + 34 * wave(t, 1, 0.1)} 800`} stroke="#d9ccb0" strokeWidth={9} fill="none" />
        <path d="M1124 0L1960 520V1080H1500L640 776H1124Z" fill="url(#w92b)" />
        <rect y={806} width={W} height={280} fill="url(#w92s)" /><path d="M0 808H1920" stroke="#fff" strokeWidth={6} opacity={0.8} />
        <path d={`M${CX - 200} ${B + 10}H${CX + 230}L${CX + 780} ${B + 170}H${CX + 170}Z`} fill="#8a7448" opacity={0.35} />
        <path d={`M${CX - JR} ${MOUTH + 90}V${B - 50}Q${CX - JR} ${B} ${CX - JR + 54} ${B}H${CX + JR - 54}Q${CX + JR} ${B} ${CX + JR} ${B - 50}V${MOUTH + 90}Q${CX + JR} ${MOUTH + 30} ${CX + JR - 60} ${MOUTH + 10}H${CX - JR + 60}Q${CX - JR} ${MOUTH + 30} ${CX - JR} ${MOUTH + 90}Z`} fill="#eaf4ea" opacity={0.4} />
        <g clipPath="url(#w92c)"><path d={`M${CX - JR} ${top + 40}Q${CX} ${top + 20 + 40 * v} ${CX + JR} ${top + 60}V${B}H${CX - JR}Z`} fill="#8a540f" />{CN.map((c, i) => ({...c, i, yy: top + c.y + 26 * v * (c.x / 190) - 14 * Math.cos((c.x / 200) * 1.5)})).filter((c) => c.yy < B + 20).reverse().map((c) => <Coin key={c.i} x={CX + c.x} y={c.yy} a={c.a * 0.25 - 20} f={c.f} l={c.l} />)}</g>
        {INN.map((c, i) => { const u = (t * 6 + c.p) % 1, y = 60 + (top - 40) * u * u; return fill > 0.02 && <Coin key={i} x={CX + c.x * (0.5 + 0.5 * u)} y={y} a={u * 300} f={0.4 + 0.6 * Math.abs(Math.cos(u * 8))} s={Math.min(1, fill * 3) * Math.min(1, u * 5)} l={0.8} />; })}
        <path d={`M${CX - JR} ${MOUTH + 90}V${B - 50}Q${CX - JR} ${B} ${CX - JR + 54} ${B}H${CX + JR - 54}Q${CX + JR} ${B} ${CX + JR} ${B - 50}V${MOUTH + 90}Q${CX + JR} ${MOUTH + 30} ${CX + JR - 60} ${MOUTH + 10}H${CX - JR + 60}Q${CX - JR} ${MOUTH + 30} ${CX - JR} ${MOUTH + 90}Z`} fill="url(#w92g)" stroke="#fff" strokeWidth={6} strokeOpacity={0.85} />
        <path d={`M${CX - JR + 46} ${MOUTH - 26}H${CX + JR - 46}V${MOUTH + 14}H${CX - JR + 46}Z`} fill="#dcebe0" opacity={0.6} stroke="#fff" strokeWidth={5} /><ellipse cx={CX} cy={MOUTH - 26} rx={JR - 46} ry={17} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={6} />
        <path d={`M${CX - JR + 34} ${MOUTH + 110}V${B - 120}`} stroke="#fff" strokeWidth={19} strokeLinecap="round" opacity={0.8} /><path d={`M${CX - JR + 68} ${MOUTH + 100}V${MOUTH + 230}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
        <g strokeLinejoin="round"><path d={`M${HOLE.x - 34} ${HOLE.y - 34}L${HOLE.x + 4} ${HOLE.y - 50}L${HOLE.x + 34} ${HOLE.y - 24}L${HOLE.x + 32} ${HOLE.y + 26}L${HOLE.x + 2} ${HOLE.y + 40}L${HOLE.x - 38} ${HOLE.y + 14}Z`} fill="#5a4a24" stroke="#fff" strokeWidth={5} /><path d={`M${HOLE.x - 34} ${HOLE.y - 34}l-50 -40l-8 -50l-46 -26M${HOLE.x + 4} ${HOLE.y - 50}l-12 -70l16 -52l-20 -60M${HOLE.x - 38} ${HOLE.y + 14}l-60 14l-40 -20`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.95} /></g>
        {SPL.map((c, i) => <Coin key={i} x={c.x} y={c.y} a={c.a * 0.3} f={0.4} l={(i * 0.37) % 1} />)}
        {OUT.map((c, i) => { const u = (t * 6 + c.p) % 1, tf = 0.42, x = HOLE.x + c.v * u * 1.5, y = u < tf ? HOLE.y + (B + 24 - HOLE.y) * (u / tf) ** 2 : B + 24 - 34 * Math.sin(Math.min(1, (u - tf) / 0.3) * Math.PI) + 16 * (u - tf); return fl > 0.02 && <Coin key={i} x={x} y={y} a={u * 340} f={u < tf ? 0.5 + 0.5 * Math.abs(Math.cos(u * 9)) : 0.5} s={c.s * Math.min(1, u * 8) * Math.min(1, fl * 3) * (u > 0.85 ? (1 - u) / 0.15 : 1)} l={0.7} />; })}
        {Array.from({length: 18}, (_, i) => { const u = (t + i * 0.271) % 1; return <circle key={i} cx={760 + (i * 127) % 900 + 30 * wave(t, 1, i * 0.1)} cy={760 - u * 560} r={3.6 * Math.sin(u * Math.PI)} fill="#fff8df" opacity={0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
