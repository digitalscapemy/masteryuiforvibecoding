import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kristal low-poly: rak pelayan beku di dalam gua ais; satu lampu masih bernyawa, kilauan menyapu permukaan ais. */
type P = [number, number];
const hx = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
const mix = (a: string, b: string, k: number) => '#' + [0, 1, 2].map((i) => Math.round(hx(a, i) + (hx(b, i) - hx(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join('');
const r0 = mulberry32(199), J = Array.from({length: 700}, () => r0());
const T: React.FC<{p: P[]; f: string; o?: number}> = ({p, f, o}) => <path d={'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'} fill={f} stroke={f} strokeWidth={1.2} strokeLinejoin="round" opacity={o} />;
const G: P[] = Array.from({length: 13 * 8}, (_, i) => { const a = i % 13, b = Math.floor(i / 13), e = a % 12 === 0, f = b % 7 === 0; return [a * 160 + (e ? 0 : (J[i] - 0.5) * 120), (b * H) / 7 + (f ? 0 : (J[i + 200] - 0.5) * 100)]; });
// bongkah ais mengelilingi rak: poligon luar + titik dalam
const X0 = 1010, X1 = 1530, Y0 = 170, Y1 = 960;
const OUT: P[] = [[960, 330], [1040, 170], [1190, 96], [1350, 130], [1480, 84], [1600, 220], [1660, 420], [1630, 640], [1690, 820], [1610, 980], [1380, 1010], [1160, 990], [950, 1006], [880, 830], [930, 620], [890, 470]];
const INN: P[] = [[1060, 380], [1180, 260], [1330, 300], [1470, 280], [1540, 470], [1500, 660], [1560, 830], [1400, 880], [1230, 850], [1050, 870], [1010, 690], [1080, 540]];
const TRI: [P, P, P][] = (() => { const o: [P, P, P][] = [], n = OUT.length, m = INN.length; for (let i = 0; i < n; i++) { const j = Math.round((i / n) * m) % m, k = Math.round(((i + 1) / n) * m) % m; o.push([OUT[i], OUT[(i + 1) % n], INN[k]]); if (j !== k) o.push([OUT[i], INN[j], INN[k]]); else o.push([OUT[i], INN[(j + m - 1) % m], INN[j]]); } const c: P = [1290, 570]; for (let i = 0; i < m; i++) o.push([INN[i], INN[(i + 1) % m], c]); return o; })();
const SNOW = Array.from({length: 80}, () => ({x: r0() * W, p: r0(), k: 1 + Math.floor(r0() * 2), s: 3 + r0() * 8, d: r0()}));
const Cry: React.FC<{x: number; y: number; h: number; w: number; a: number; i: number; g: number}> = ({x, y, h, w, a, i, g}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><T p={[[-w, 0], [-w * 0.8, -h * 0.7], [0, -h], [0, 0]]} f={mix('#8fd2f0', '#ffffff', 0.25 + g * 0.6)} /><T p={[[0, 0], [0, -h], [w * 0.7, -h * 0.62], [w, 0]]} f={mix('#3f8fc4', '#a9e2f7', 0.2 + (i % 3) * 0.12)} /><T p={[[-w * 0.35, 0], [-w * 0.2, -h * 0.74], [0, -h], [w * 0.1, 0]]} f="#e9fbff" o={0.35} /></g>;

export const Y199FrozenRack: React.FC = () => {
  const t = useT();
  const sw = (x: number, y: number) => { const d = (((x + y * 0.6) / 2600 - t * 1 + 2) % 1); return Math.exp(-(((d - 0.5) / 0.07) ** 2)); };
  const br = 0.5 + 0.5 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#1c4a78'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="gl"><stop offset="0" stopColor="#ff8a5c" stopOpacity=".95" /><stop offset=".3" stopColor="#ff6a4a" stopOpacity=".4" /><stop offset="1" stopColor="#ff6a4a" stopOpacity="0" /></radialGradient><radialGradient id="li"><stop offset="0" stopColor="#eafcff" stopOpacity=".85" /><stop offset="1" stopColor="#bdeeff" stopOpacity="0" /></radialGradient><clipPath id="ic"><path d={'M' + OUT.map((p) => p.join(' ')).join('L') + 'Z'} /></clipPath></defs>
        {/* dinding gua */}
        {Array.from({length: 12 * 7}, (_, i) => { const a = (i % 12) + Math.floor(i / 12) * 13, p = G[a], q = G[a + 1], r = G[a + 13], s = G[a + 14], c = (u: P, v: P, w: P, k: number) => { const x = (u[0] + v[0] + w[0]) / 3, y = (u[1] + v[1] + w[1]) / 3, d = Math.hypot(x - 760, (y - 330) * 1.2) / 1150; return mix(mix('#a9e4f7', '#1f4f86', d), '#123260', Math.max(0, J[(i * 2 + k) % 700] - 0.35) * 0.55 + 0.05 * wave(t, 1, i * 0.1)); }; return <g key={i}><T p={[p, q, r]} f={c(p, q, r, 0)} /><T p={[q, s, r]} f={c(q, s, r, 1)} /></g>; })}
        <circle cx={760} cy={330} r={620} fill="url(#li)" opacity={0.7 + 0.12 * wave(t, 1)} />
        {/* ais tergantung */}
        {Array.from({length: 17}, (_, i) => { const x = i * 124 - 20 + J[i] * 60, h = 90 + J[i + 40] * 220, w = 26 + J[i + 80] * 26; return <g key={i}><T p={[[x - w, -10], [x, -10], [x - 3, h]]} f={mix('#9adbf3', '#ffffff', 0.3 + 0.5 * sw(x, 60))} /><T p={[[x, -10], [x + w, -10], [x - 3, h]]} f="#4a97c9" />{i % 4 === 1 && (() => { const u = (t * 2 + J[i + 9]) % 1, d = Math.max(0, u - 0.4) / 0.6; return <path transform={`translate(${x - 3} ${h + d * d * (930 - h)}) scale(${Math.min(1, u / 0.4)})`} d="M0 -14C8 0 10 6 0 12C-10 6 -8 0 0 -14Z" fill="#dff8ff" opacity={u > 0.95 ? (1 - u) * 20 : 0.9} />; })()}</g>; })}
        {/* lantai */}
        {Array.from({length: 12}, (_, i) => { const x = i * 170 - 40, y = 930 + J[i] * 34, n = 930 + J[i + 1] * 34, m: P = [x + 90 + J[i + 30] * 40, 1010 + J[i + 60] * 40]; return <g key={i}><T p={[[x, y], [x + 170, n], m]} f={mix('#cdf1fb', '#ffffff', J[i + 90] * 0.8)} /><T p={[[x, y], m, [x - 30, 1090]]} f={mix('#8fcbe6', '#dff6ff', J[i + 120])} /><T p={[m, [x + 170, n], [x + 150, 1090]]} f={mix('#7dbede', '#cdeffb', J[i + 150])} /><T p={[m, [x - 30, 1090], [x + 150, 1090]]} f={mix('#6fb2d6', '#b9e6f6', J[i + 180])} /></g>; })}
        <ellipse cx={1290} cy={990} rx={470} ry={46} fill="#1f4f86" opacity={0.4} />
        {/* rak */}
        <T p={[[X0 + 60, Y0 + 60], [X1 - 60, Y0 + 60], [X1 - 60, Y1], [X0 + 60, Y1]]} f="#1b3358" /><T p={[[X1 - 60, Y0 + 60], [X1 + 6, Y0 + 100], [X1 + 6, Y1 - 24], [X1 - 60, Y1]]} f="#0f2242" /><T p={[[X0 + 60, Y0 + 60], [X0 + 130, Y0 + 30], [X1 + 6, Y0 + 100], [X1 - 60, Y0 + 60]]} f="#36588c" />
        {Array.from({length: 9}, (_, i) => { const y = Y0 + 86 + i * 78; return <g key={i}><rect x={X0 + 84} y={y} width={X1 - X0 - 168} height={60} fill="#2b4a7a" /><T p={[[X0 + 84, y], [X1 - 84, y], [X0 + 84, y + 26]]} f="#3f679e" />{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={X0 + 100 + k * 31} y={y + 16} width={20} height={30} fill="#13274a" />)}{[0, 1, 2].map((k) => <circle key={k} cx={X0 + 316 + k * 32} cy={y + 31} r={8} fill={i === 4 && k === 1 ? '#ff6a4a' : '#5f8fc4'} opacity={i === 4 && k === 1 ? 0.5 + 0.5 * br : 0.5} />)}</g>; })}
        <circle cx={X0 + 348} cy={Y0 + 86 + 4 * 78 + 31} r={210} fill="url(#gl)" opacity={0.35 + 0.6 * br} />
        {/* ais lut sinar */}
        <g>{TRI.map((p, i) => { const x = (p[0][0] + p[1][0] + p[2][0]) / 3, y = (p[0][1] + p[1][1] + p[2][1]) / 3, g = sw(x, y), c = i >= 32; return <T key={i} p={p} f={mix(J[i + 300] > 0.5 ? '#bfeaf8' : '#7cc3e6', '#ffffff', g * 0.95)} o={(c ? 0.3 : 0.62) + g * 0.3 + J[i + 340] * 0.12} />; })}</g>
        <path d={'M' + OUT.map((p) => p.join(' ')).join('L') + 'Z'} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" opacity={0.75} /><path d="M1180 260L1130 420L1190 500L1150 620M1470 280L1420 400L1460 520M1400 880L1360 760L1420 690" stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} strokeLinejoin="round" />
        {/* salji atas bongkah */}
        <T p={[[1030, 190], [1190, 84], [1350, 118], [1480, 70], [1610, 226], [1520, 190], [1440, 176], [1350, 206], [1240, 160], [1130, 210]]} f="#ffffff" /><T p={[[1190, 84], [1350, 118], [1350, 206], [1240, 160]]} f="#e3f6fc" />
        {[[900, 1010, 210, 48, -17], [830, 1030, 130, 36, -30], [980, 1030, 120, 34, 6], [1670, 1020, 240, 54, 14], [1770, 1040, 150, 40, 27], [1580, 1040, 110, 34, -6], [150, 1040, 230, 56, -10], [260, 1050, 140, 40, 14], [60, 1060, 150, 44, -24]].map(([x, y, h, w, a], i) => <Cry key={i} x={x} y={y} h={h} w={w} a={a} i={i} g={sw(x, y - h / 2)} />)}
        {SNOW.map((s, i) => { const u = (t * s.k + s.p) % 1; return <path key={i} transform={`translate(${s.x + Math.sin(TAU * (u + s.d)) * 46} ${u * (H + 60) - 30}) rotate(${u * 360 + i * 30})`} d={`M0 ${-s.s}L${s.s * 0.8} 0L0 ${s.s}L${-s.s * 0.8} 0Z`} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
