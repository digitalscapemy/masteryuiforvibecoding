import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas pembalut jerami bulat: jerami disedut dari tanah, bergulung antara tali sawat, membesar dan dibalut. Kolaj kertas. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const rnd = mulberry32(273);
const C = {x: 760, y: 500};
const SPI = Array.from({length: 210}, () => ({r: Math.sqrt(rnd()), a: rnd() * 360, l: 0.25 + rnd() * 0.7, w: 4 + rnd() * 8, c: Math.floor(rnd() * 5)}));
const YE = ['#f7cf5e', '#e9ae3c', '#ffe293', '#c98a2a', '#dba03a'];
const FEED = Array.from({length: 80}, (_, i) => ({p: i / 80, o: rnd() - 0.5, l: 34 + rnd() * 60, a: rnd() * 60 - 30, c: Math.floor(rnd() * 5)}));
const GR = Array.from({length: 190}, () => ({x: rnd(), y: rnd(), l: 30 + rnd() * 70, a: rnd() * 50 - 25, c: Math.floor(rnd() * 5)}));
const FIB = Array.from({length: 340}, () => ({x: rnd() * W, y: rnd() * H, l: 6 + rnd() * 24, a: rnd() * 180, o: rnd() * 0.12}));
/** tepi kertas koyak */
const torn = (pts: [number, number][], seed: number, amp = 5) => { const r = mulberry32(seed); let d = ''; pts.forEach(([x, y], i) => { const [X, Y] = pts[(i + 1) % pts.length], n = Math.max(1, Math.round(Math.hypot(X - x, Y - y) / 26)); for (let k = 0; k < n; k++) d += `${d ? 'L' : 'M'}${(x + ((X - x) * k) / n + (r() - 0.5) * amp).toFixed(1)} ${(y + ((Y - y) * k) / n + (r() - 0.5) * amp).toFixed(1)}`; }); return d + 'Z'; };

export const F273BalerCore: React.FC = () => {
  const t = (useT() + 0.45) % 1, tt = useT();
  // bale membesar 0..0.72, keluar (jatuh berguling ke belakang) 0.76..0.98
  const grow = ss(t / 0.7), R = 60 + 250 * grow, out = ss((t - 0.76) / 0.2), open = ss((t - 0.72) / 0.07) * (1 - ss((t - 0.93) / 0.07)), wrap = ss((t - 0.62) / 0.1);
  const rot = tt * 360 * 5;
  const Bale: React.FC<{r: number; a: number}> = ({r, a}) => (
    <g><circle r={r + 5} fill="#fff6da" /><circle r={r} fill="#e9ae3c" />
      <g transform={`rotate(${a})`}>{SPI.map((s, i) => { const q = s.r * r * 0.97, l = s.l; return q > 8 && <path key={i} transform={`rotate(${s.a})`} d={`M0 ${-q}A${q} ${q} 0 0 1 ${Math.sin(l) * q} ${-Math.cos(l) * q}`} stroke={YE[s.c]} strokeWidth={Math.min(s.w, r * 0.06 + 2)} fill="none" strokeLinecap="round" />; })}
        <path d={Array.from({length: 90}, (_, i) => { const q = (i / 90) * 6 * TAU, k = (i / 90) * r * 0.95; return `${i ? 'L' : 'M'}${(Math.cos(q) * k).toFixed(1)} ${(Math.sin(q) * k).toFixed(1)}`; }).join('')} stroke="#9c641b" strokeWidth={3.4} fill="none" opacity={0.6} /></g>
      <circle r={r + 2} fill="none" stroke="#fff" strokeWidth={11} strokeDasharray="30 12" opacity={wrap} transform={`rotate(${a})`} /></g>
  );
  const rollers = [[-352, 40], [-300, -200], [-120, -350], [110, -352], [300, -205], [352, 30], [250, 262]] as [number, number][];
  const slack = (1 - grow) * 1;
  const bx = C.x - out * 900, by = C.y + 0 + ss((t - 0.76) / 0.07) * 90, br = R;
  return (
    <AbsoluteFill style={{background: '#8fc3b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#9ccbb8" />
        <path d={torn([[-20, 640], [420, 560], [900, 620], [1400, 540], [1940, 610], [1940, 900], [-20, 900]], 5, 16)} fill="#cfe4c4" /><path d={torn([[-20, 720], [600, 660], [1300, 720], [1940, 660], [1940, 900], [-20, 900]], 6, 14)} fill="#7fb288" />
        <path d={torn([[-20, 868], [1940, 860], [1940, 1100], [-20, 1100]], 7, 12)} fill="#fff6e2" transform="translate(0 -6)" /><path d={torn([[-20, 870], [1940, 862], [1940, 1100], [-20, 1100]], 8, 10)} fill="#b8894e" />
        {/* jalur jerami di atas tanah bergerak ke mesin (kanan → kiri) */}
        {GR.map((g, i) => { const q = (g.x + tt * 3) % 1, x = 1960 - q * 860, y = 838 + g.y * 40 - (1 - g.y) * 10; return <path key={i} transform={`translate(${x} ${y}) rotate(${g.a})`} d={`M${-g.l / 2} 0H${g.l / 2}`} stroke={YE[g.c]} strokeWidth={8} strokeLinecap="round" opacity={Math.min(1, q * 20, (1 - q) * 16)} />; })}
        {/* badan mesin (belakang) */}
        <g transform="translate(9 14)" opacity={0.25}><path d={torn([[330, 900], [300, 420], [480, 110], [1040, 100], [1240, 380], [1330, 700], [1180, 880]], 11)} fill="#1b3b2e" /></g>
        <path d={torn([[326, 880], [300, 420], [480, 104], [1044, 96], [1246, 380], [1340, 700], [1186, 884]], 12, 9)} fill="#fffaf0" /><path d={torn([[342, 866], [318, 424], [490, 120], [1036, 112], [1230, 386], [1318, 698], [1176, 868]], 13, 6)} fill="#2f8f5b" />
        <circle cx={C.x} cy={C.y} r={362} fill="#1d4d38" />
        <path d={torn([[1250, 520], [1640, 560], [1660, 610], [1300, 640]], 15, 6)} fill="#246f48" stroke="#fffaf0" strokeWidth={5} />
        {/* sedutan: jerami melengkung naik ke ruang */}
        <path d="M1210 830C1130 820 1080 780 1010 700L950 730C1010 820 1080 870 1190 880Z" fill="#163d2c" />
        {FEED.map((f, i) => { const q = (f.p + tt * 3) % 1, x = 1240 - q * 260 - q * q * 30, y = 846 - q * q * 150 + f.o * 40 * (1 - q * 0.4), on = 1 - open; return <path key={i} transform={`translate(${x} ${y}) rotate(${f.a + q * 46})`} d={`M${-f.l / 2} 0H${f.l / 2}`} stroke={YE[f.c]} strokeWidth={9} strokeLinecap="round" opacity={on * Math.min(1, q * 9, (1 - q) * 9)} />; })}
        {/* tali sawat: ikut bale, longgar bila kecil */}
        {t < 0.74 || t > 0.95 ? <path d={`M${C.x + 250} ${C.y + 262}C${C.x + R + 30 + slack * 90} ${C.y + 90} ${C.x + R + 14} ${C.y - R * 0.6} ${C.x} ${C.y - R - 12}C${C.x - R - 14} ${C.y - R * 0.6} ${C.x - R - 30 - slack * 90} ${C.y + 90} ${C.x - 210} ${C.y + 290}`} stroke="#ff8f4a" strokeWidth={15} fill="none" strokeDasharray="40 8" strokeDashoffset={tt * 48 * 30} strokeLinejoin="round" opacity={Math.min(1, Math.abs(t < 0.74 ? 0.74 - t : t - 0.95) * 30)} /> : null}
        <path d={`M${C.x + rollers[6][0]} ${C.y + rollers[6][1]}${[5, 4, 3, 2, 1, 0].map((k) => `L${C.x + rollers[k][0]} ${C.y + rollers[k][1]}`).join('')}L${C.x - 210} ${C.y + 290}`} stroke="#d9642c" strokeWidth={13} fill="none" strokeDasharray="40 8" strokeDashoffset={-tt * 48 * 30} strokeLinejoin="round" />
        {/* bale dalam ruang / keluar */}
        <g transform={`translate(${bx} ${by})`} opacity={t > 0.965 ? 0 : 1}><Bale r={br} a={rot - out * 170} /></g>
        {t > 0.955 && <g transform={`translate(${C.x} ${C.y}) scale(${ss((t - 0.955) / 0.045)})`}><Bale r={60} a={rot} /></g>}
        {/* penggelek */}
        {[...rollers, [-210, 290] as [number, number]].map(([x, y], i) => <g key={i} transform={`translate(${C.x + x} ${C.y + y})`}><circle r={35} fill="#fffaf0" /><circle r={29} fill="#e2523d" /><g transform={`rotate(${tt * 360 * 14})`}><path d="M-20 0H20M0 -20V20" stroke="#ffd9c2" strokeWidth={8} strokeLinecap="round" /></g><circle r={8} fill="#5a1f19" /></g>)}
        {/* pintu belakang: engsel di atas, buka ke kiri */}
        <g transform={`rotate(${open * 52} 490 130)`}><path d={torn([[326, 872], [302, 424], [470, 120], [520, 150], [388, 436], [404, 860]], 21, 6)} fill="#ffcf4d" stroke="#fffaf0" strokeWidth={7} /><path d="M350 460L372 820" stroke="#c98a1a" strokeWidth={9} strokeLinecap="round" strokeDasharray="2 24" /></g><circle cx={490} cy={130} r={20} fill="#fffaf0" stroke="#5a1f19" strokeWidth={8} />
        {/* pengutip berjari */}
        <g transform={`translate(1226 806)`}><g transform={`rotate(${-tt * 360 * 6})`}>{Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M0 -40Q6 -66 -12 -84" stroke="#fffaf0" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g><circle r={46} fill="#e2523d" stroke="#fffaf0" strokeWidth={7} /><circle r={13} fill="#5a1f19" /></g>
        {/* roda */}
        <g transform="translate(560 846)"><circle r={124} fill="#fffaf0" /><circle r={115} fill="#2a2f33" /><circle r={62} fill="#ffcf4d" /><g transform={`rotate(${-tt * 360 * 2})`}>{Array.from({length: 18}, (_, i) => <path key={i} d="M-7 -112L7 -92" stroke="#5d666d" strokeWidth={12} transform={`rotate(${i * 20})`} />)}{[0, 72, 144, 216, 288].map((a) => <circle key={a} cy={-38} r={9} fill="#a86d14" transform={`rotate(${a})`} />)}</g><circle r={17} fill="#a86d14" /></g>
        {FIB.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M0 0q${f.l / 2} 4 ${f.l} 0`} stroke={i % 2 ? '#fff' : '#3d2a14'} strokeWidth={1.8} fill="none" opacity={f.o + 0.03} />)}
      </svg>
    </AbsoluteFill>
  );
};
