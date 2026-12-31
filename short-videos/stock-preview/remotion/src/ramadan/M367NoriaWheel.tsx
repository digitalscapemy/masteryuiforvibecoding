import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Noria (roda air kayu) gergasi dalam gaya cukil kayu tiga warna: roda berputar menceduk air ke saluran batu. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const INK = '#1e1a1c', CRM = '#f2e2c0', RED = '#c1452c', OCH = '#dba14a';
const r = mulberry32(367);
const CX = 1210, CY = 566, R = 408;
/** goresan cukil: baji tirus */
const gouge = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${(x - c * l / 2).toFixed(1)} ${(y - s * l / 2).toFixed(1)}Q${(x - s * w).toFixed(1)} ${(y + c * w).toFixed(1)} ${(x + c * l / 2).toFixed(1)} ${(y + s * l / 2).toFixed(1)}Q${(x + s * w * 0.6).toFixed(1)} ${(y - c * w * 0.6).toFixed(1)} ${(x - c * l / 2).toFixed(1)} ${(y - s * l / 2).toFixed(1)}Z`; };
const MX = 380, MY = 250;
const SKY = N(620, () => { const x = r() * W, y = r() * 700, a = Math.atan2(y - MY, x - MX) + Math.PI / 2; return Math.hypot(x - MX, y - MY) > 128 ? gouge(x, y, a + (r() - 0.5) * 0.1, 44 + r() * 70, 1.6 + 3.4 * r() * (1 - y / 1100)) : ''; }).join('');
const RAYS = N(56, (i) => { const a = (i / 56) * TAU, q = 142 + (i % 2) * 16; return gouge(MX + Math.cos(a) * (q + 34), MY + Math.sin(a) * (q + 34), a, 64 + (i % 3) * 14, 5); }).join('');
const STON = N(9, (row) => N(17, (i) => ({x: i * 122 - 60 + (row % 2) * 60, y: 700 + row * 44, w: 112 + ((i * 7 + row) % 3) * 4, k: r()}))).flat();
const WAT = N(170, () => ({x: r(), y: 905 + r() * 175, l: 60 + r() * 150, w: 3 + r() * 6, k: r() < 0.5 ? 1 : 2, p: r()}));
const HOUSES = [[40, 470, 190, 240, 0], [220, 520, 150, 190, 1], [360, 440, 170, 270, 0], [520, 500, 190, 210, 2], [1640, 480, 170, 230, 0], [1790, 430, 180, 280, 1]];

export const M367NoriaWheel: React.FC = () => {
  const t = useT(), a = t * 90;
  return (
    <AbsoluteFill style={{background: INK}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={RED} /><path d={SKY} fill={INK} opacity={0.82} /><circle cx={MX} cy={MY} r={122} fill={CRM} /><g transform={`rotate(${wave(t, 1) * 2.5} ${MX} ${MY})`}><path d={RAYS} fill={CRM} /></g><circle cx={MX + 36} cy={MY - 22} r={92} fill={RED} /><path d={N(16, (i) => gouge(MX + 36, MY - 102 + i * 11, 0.1, 2 * Math.sqrt(Math.max(0, 86 * 86 - (i * 11 - 80) ** 2)) * 0.9, 2.6)).join('')} fill={INK} opacity={0.75} />
        {/* bandar */}
        {HOUSES.map(([x, y, w, h, k], i) => <g key={i}><rect x={x} y={y} width={w} height={h} fill={CRM} stroke={INK} strokeWidth={7} /><path d={N(Math.floor(h / 13), (q) => gouge(x + w * 0.76, y + 14 + q * 13, 0.05, w * 0.42, 4)).join('')} fill={INK} />{k === 1 && <path d={`M${x - 6} ${y}C${x - 14} ${y - 70} ${x + w * 0.38} ${y - 84} ${x + w / 2} ${y - 130}C${x + w * 0.62} ${y - 84} ${x + w + 14} ${y - 70} ${x + w + 6} ${y}Z`} fill={OCH} stroke={INK} strokeWidth={7} />}{k === 1 && <path d={N(7, (q) => gouge(x + w * 0.74, y - 12 - q * 12, 0.3, w * 0.36 - q * 5, 4)).join('')} fill={INK} />}{k === 2 && <path d={`M${x + w - 50} ${y}V${y - 190}H${x + w - 58}V${y - 204}H${x + w - 52}L${x + w - 34} ${y - 268}L${x + w - 16} ${y - 204}H${x + w - 10}V${y - 190}H${x + w - 18}V${y}Z`} fill={CRM} stroke={INK} strokeWidth={6} />}{k === 2 && <path d={`M${x + w - 32} ${y - 188}V${y}H${x + w - 20}V${y - 188}Z`} fill={INK} />}
          {N(3, (q) => <path key={q} d={`M${x + 16 + q * 44} ${y + 108}v-34a14 18 0 0 1 28 0v34z`} fill={OCH} stroke={INK} strokeWidth={5} opacity={0.75 + 0.25 * wave(t, 2, i * 0.3 + q * 0.2)} />)}</g>)}
        {/* akueduk */}
        <path d="M-10 640H880V700H-10Z" fill={CRM} stroke={INK} strokeWidth={8} /><path d={N(30, (i) => gouge(20 + i * 30, 684 - (i % 3) * 5, 0, 26, 6)).join('')} fill={INK} />
        {N(5, (i) => <g key={i}><path d={`M${-10 + i * 180} 700V910H${26 + i * 180}V800A72 72 0 0 1 ${170 + i * 180} 800V910H${170 + i * 180}V700Z`} fill={CRM} stroke={INK} strokeWidth={7} /><path d={N(12, (q) => gouge(8 + i * 180, 716 + q * 16, 0.12, 26, 5)).join('') + N(7, (q) => { const an = Math.PI + (q + 0.5) / 7 * Math.PI; return gouge(98 + i * 180 + Math.cos(an) * 86, 800 + Math.sin(an) * 86, an, 24, 3.4); }).join('')} fill={INK} /></g>)}
        <path d="M-10 640H880" stroke={OCH} strokeWidth={16} />{N(22, (i) => { const x = 900 - ((i / 22 + t * 2) % 1) * 960; return <path key={i} d={gouge(x, 634 + (i % 2) * 4, 0, 60, 5)} fill={i % 2 ? CRM : INK} />; })}
        {/* menara batu penyangga */}
        <g><path d="M1500 660H1960V920H1460Z" fill={CRM} stroke={INK} strokeWidth={8} />{STON.filter((s) => s.x > 1470).map((s, i) => <g key={i}><path d={gouge(s.x + s.w / 2, s.y + 36, 0, s.w, 7)} fill={INK} /><path d={gouge(s.x + s.w - 14, s.y + 18, 1.5, 34, 6)} fill={INK} /></g>)}</g>
        <path d="M0 895H1920V1080H0Z" fill={INK} />
        {/* roda */}
        <g transform={`translate(${CX} ${CY})`}>
          <g transform={`rotate(${a})`}>
            {[R, R - 74, R - 250].map((q, i) => <g key={i}><circle r={q} fill="none" stroke={INK} strokeWidth={34 - i * 5} /><circle r={q} fill="none" stroke={CRM} strokeWidth={20 - i * 4} /><circle r={q + 3} fill="none" stroke={INK} strokeWidth={3} strokeDasharray={`${(TAU * (q + 3)) / 96 * 0.7} ${(TAU * (q + 3)) / 96 * 0.3}`} /></g>)}
            {N(24, (i) => <g key={i} transform={`rotate(${i * 15})`}><path d={`M-9 -60L-7 ${-R}H7L9 -60Z`} fill={INK} /><path d={`M-4 -66L-3 ${-R + 6}H3L4 -66Z`} fill={i % 2 ? CRM : OCH} /><path d={`M${-Math.tan(TAU / 48) * (R - 90)} ${-(R - 90)}L0 ${-(R - 230)}L${Math.tan(TAU / 48) * (R - 90)} ${-(R - 90)}`} stroke={INK} strokeWidth={9} fill="none" />
              <path d={`M-32 ${-R - 42}L32 ${-R - 34}L30 ${-R + 14}L-34 ${-R + 14}Z`} fill={OCH} stroke={INK} strokeWidth={6} /><path d={gouge(4, -R - 10, 0, 50, 6) + gouge(6, -R + 2, 0, 44, 5)} fill={INK} /></g>)}
            {N(12, (i) => <path key={i} transform={`rotate(${i * 30})`} d="M-5 0L-9 -164H9L5 0Z" fill={CRM} stroke={INK} strokeWidth={5} />)}<circle r={62} fill={OCH} stroke={INK} strokeWidth={10} />{N(12, (i) => <path key={i} transform={`rotate(${i * 30})`} d={gouge(0, -44, Math.PI / 2, 26, 7)} fill={INK} />)}<circle r={24} fill={INK} /><circle r={10} fill={CRM} />
          </g>
        </g>
        {/* tiang depan roda */}
        <path d={`M${CX - 26} ${CY - 10}L${CX - 120} 925H${CX - 70}L${CX} ${CY + 60}L${CX + 70} 925H${CX + 120}L${CX + 26} ${CY - 10}Z`} fill={CRM} stroke={INK} strokeWidth={8} /><path d={N(16, (i) => gouge(CX + 40 + i * 3.6, CY + 60 + i * 18, 1.35, 30, 6)).join('')} fill={INK} /><circle cx={CX} cy={CY} r={22} fill={RED} stroke={INK} strokeWidth={7} />
        {/* air jatuh dari baldi atas kiri ke saluran */}
        {N(44, (i) => { const u = (t * 6 + i / 44) % 1, x = CX - 338 - u * 26 - ((i * 7) % 11) * 5.4, y = CY - 262 + u * u * 330 + (i % 3) * 8; return <path key={i} d={gouge(x, y, 1.66 - u * 0.05, 60 + u * 50, 8 + 4 * (1 - u))} fill={i % 4 ? CRM : OCH} stroke={INK} strokeWidth={2.5} />; })}
        {N(9, (i) => { const u = (t * 6 + i / 9) % 1; return <path key={i} d={gouge(CX - 366 + (i - 4) * 11 * (0.4 + u), 632 - Math.sin(u * Math.PI) * (20 + (i % 3) * 12), (i - 4) * 0.3 + 1.57, 20, 5)} fill={CRM} />; })}
        {/* sungai */}
        {WAT.map((w, i) => { const x = ((w.x - w.k * t + 2) % 1) * 2300 - 190; return <path key={i} d={gouge(x, w.y + wave(t, 2, w.p) * 4, Math.sin(w.p * 9) * 0.05, w.l, w.w * (0.6 + (w.y - 900) / 200))} fill={w.p > 0.86 ? RED : CRM} opacity={0.94} />; })}
        {N(26, (i) => { const u = (t * 4 + i / 26) % 1, s = i % 2 ? 1 : -1; return <path key={i} d={gouge(CX + s * (150 + u * 180), 912 - Math.sin(u * Math.PI) * (28 + (i % 4) * 12), s * (0.9 - u * 1.8) , 30, 7)} fill={CRM} opacity={1 - u * 0.4} />; })}
        <rect x={9} y={9} width={W - 18} height={H - 18} fill="none" stroke={INK} strokeWidth={18} />
      </svg>
    </AbsoluteFill>
  );
};
