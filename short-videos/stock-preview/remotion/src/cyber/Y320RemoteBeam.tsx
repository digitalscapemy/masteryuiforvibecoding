import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papercut: alat kawalan jauh memancar kipas kertas berwarna; satu jalur merah menyelit di antaranya. */
const OX = 470, OY = 720;
const FAN = ['#2f6b4f', '#5b9c63', '#b9c95a', '#f2cf57', '#eea24a', '#d9713f', '#a94a35', '#6e3338'];
const wob = (r: number, a0: number, a1: number, t: number, ph: number, amp: number) => { const n = 16, A = Array.from({length: n + 1}, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; const q = r + amp * Math.sin(i * 1.3 + ph + TAU * t); return `${(OX + Math.cos(a) * q).toFixed(1)} ${(OY + Math.sin(a) * q).toFixed(1)}`; }); return `M${OX} ${OY}L${A.join('L')}Z`; };
const FIB = (() => { const r = mulberry32(3); return Array.from({length: 240}, () => { const x = r() * W, y = r() * H, a = r() * 6.3, l = 8 + r() * 26; return `M${x.toFixed(0)} ${y.toFixed(0)}q${(Math.cos(a) * l).toFixed(0)} ${(Math.sin(a) * l).toFixed(0)} ${(Math.cos(a + 0.6) * l * 1.6).toFixed(0)} ${(Math.sin(a + 0.6) * l * 1.6).toFixed(0)}`; }).join(''); })();
const Paper: React.FC<{d: string; c: string; dx?: number; dy?: number; tr?: string}> = ({d, c, dx = 7, dy = 12, tr}) => <g transform={tr}><path d={d} fill="#2a1410" opacity={0.13} transform={`translate(${dx * 1.9} ${dy * 1.9})`} /><path d={d} fill="#2a1410" opacity={0.2} transform={`translate(${dx} ${dy})`} /><path d={d} fill={c} /><path d={d} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.35} /></g>;
const rr = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

export const Y320RemoteBeam: React.FC = () => {
  const t = useT(), red = 0.5 - 0.5 * Math.cos(TAU * t), press = Math.max(0, wave(t, 4)) ** 4;
  return (
    <AbsoluteFill style={{background: '#f3e2c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f4e4c8" />
        {[1500, 1290, 1080].map((r, i) => <Paper key={r} d={`M${OX} ${OY - r}A${r} ${r} 0 1 1 ${OX - 1} ${OY - r}Z`} c={['#efd8b2', '#ead0a4', '#e4c795'][i]} dx={4} dy={7} tr={`rotate(${2 * wave(t, 1, i * 0.2)} ${OX} ${OY})`} />)}
        {/* kipas */}
        {FAN.map((c, i) => { const a0 = -1.42 + i * 0.205, sw = 0.035 * wave(t, 2, -i * 0.1); return <Paper key={i} c={c} dx={3} dy={9} d={wob(980 - Math.abs(i - 3.5) * 46 + 46 * wave(t, 2, -i * 0.12), a0 + sw, a0 + 0.235 + sw, t, i, 9)} />; })}
        {/* lengkung gelombang berlubang di atas kipas */}
        {Array.from({length: 5}, (_, j) => { const k = (t * 2 + j / 5) % 1, r = 330 + k * 560; return FAN.map((_, i) => { const a0 = -1.4 + i * 0.205 + 0.035 * wave(t, 2, -i * 0.1), w = 0.17, o = Math.sin(Math.PI * k), p = (q: number, a: number) => `${OX + Math.cos(a) * q} ${OY + Math.sin(a) * q}`; return <path key={`${j}${i}`} d={`M${p(r, a0 + 0.03)}A${r} ${r} 0 0 1 ${p(r, a0 + w)}`} stroke="#fff6e2" strokeWidth={15 * o + 0.01} strokeLinecap="round" fill="none" opacity={0.85} />; }); })}
        {/* jalur merah penceroboh */}
        <g><Paper c="#d11f2f" dx={8} dy={15} d={wob(420 + 740 * red, -0.63 + 0.02 * wave(t, 5), -0.5 + 0.02 * wave(t, 5), t, 2, 13)} />{(() => { const r = 420 + 740 * red - 74, a = -0.565 + 0.02 * wave(t, 5); return <g transform={`translate(${OX + Math.cos(a) * r} ${OY + Math.sin(a) * r}) rotate(${(a * 180) / Math.PI + 90}) scale(${0.5 + 0.65 * red})`}><Paper c="#fff6e2" dx={3} dy={6} d="M0 -46L44 32H-44Z" /><path d="M0 -20V8M0 20v1" stroke="#d11f2f" strokeWidth={10} strokeLinecap="round" /></g>; })()}</g>
        {/* alat kawalan */}
        <g transform={`rotate(${39 + 1.6 * wave(t, 2)} ${OX} ${OY})`}>
          <Paper c="#1e2f3f" dx={-6} dy={22} d={rr(OX - 122, OY - 130, 244, 620, 58)} /><Paper c="#2c4356" dx={2} dy={6} d={rr(OX - 102, OY - 110, 204, 580, 44)} />
          <Paper c="#d11f2f" dx={2} dy={6} d={rr(OX - 46, OY - 162, 92, 48, 18)} /><circle cx={OX} cy={OY - 140} r={9 + 4 * wave(t, 8)} fill="#fff6e2" />
          <Paper c="#e4c795" dx={3} dy={7} d={`M${OX - 72} ${OY + 60}A72 72 0 1 1 ${OX + 72} ${OY + 60}A72 72 0 1 1 ${OX - 72} ${OY + 60}Z`} /><Paper c="#f3e2c4" dx={1} dy={3 + 4 * (1 - press)} d={`M${OX - 32} ${OY + 60}A32 32 0 1 1 ${OX + 32} ${OY + 60}A32 32 0 1 1 ${OX - 32} ${OY + 60}Z`} />
          {[0, 90, 180, 270].map((a) => <path key={a} d={`M${OX} ${OY + 2}l11 15h-22Z`} fill="#2c4356" transform={`rotate(${a} ${OX} ${OY + 60})`} />)}<Paper c="#d11f2f" dx={1} dy={4} d={rr(OX - 74, OY - 74, 42, 42, 21)} /><Paper c="#f2cf57" dx={1} dy={4} d={rr(OX + 32, OY - 74, 42, 42, 21)} />
          {Array.from({length: 9}, (_, i) => <Paper key={i} c={['#5b9c63', '#eea24a', '#f3e2c4'][(i * 2) % 3]} dx={1} dy={i === Math.floor(t * 18) % 9 ? 1.5 : 5} d={rr(OX - 76 + (i % 3) * 56, OY + 170 + Math.floor(i / 3) * 62, 40, 40, 12)} />)}<Paper c="#b9c95a" dx={1} dy={4} d={rr(OX - 76, OY + 370, 152, 34, 17)} />
        </g>
        {/* daun kertas penjuru */}
        {[[1850, 1010, -60, '#2f6b4f'], [1760, 1070, -30, '#5b9c63'], [1910, 900, -88, '#b9c95a']].map(([x, y, a, c], i) => <Paper key={i} c={c as string} tr={`translate(${x} ${y}) rotate(${+a + 4 * wave(t, 1, i * 0.2)})`} d="M0 0C-70 -70 -70 -210 0 -290C70 -210 70 -70 0 0Z" />)}
        <path d={FIB} stroke="#7a4d2a" strokeWidth={1.4} fill="none" opacity={0.22} />
      </svg>
    </AbsoluteFill>
  );
};
