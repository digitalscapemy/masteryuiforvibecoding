import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Rubah fennec di pintu sarang waktu malam: telinga gergasi berpusing, mata berkelip, kepala condong. */
type Pt = [number, number];
const mixc = (a: string, b: string, k: number) => { const f = (c: string) => (c[0] === '#' ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : c.slice(4, -1).split(',').map(Number)), x = f(a), y = f(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * Math.min(1, Math.max(0, k)))).join(',')})`; };
const Poly: React.FC<{p: Pt[]; c: string}> = ({p, c}) => <path d={`M${p.map((q) => q.join(' ')).join('L')}Z`} fill={c} stroke={c} strokeWidth={1.4} strokeLinejoin="round" />;
const both = (l: [Pt[], string, string?][]) => <>{l.map(([p, c, d], i) => <g key={i}><Poly p={p} c={c} /><Poly p={p.map((q) => [-q[0], q[1]] as Pt)} c={d ?? mixc(c, '#1c2450', 0.24)} /></g>)}</>;
const Ear: React.FC<{a: number; s: number}> = ({a, s}) => (
  <g transform={`translate(${s * 96} -148) rotate(${s * (a + 13)}) scale(${s * 1.42} 0.93)`}>
    {([[[[-70, 20], [20, -120], [58, -60]], '#e2b98a'], [[[20, -120], [128, -300], [58, -60]], '#f3d6ad'], [[[128, -300], [190, -330], [150, -180]], '#fbe7c8'], [[[128, -300], [150, -180], [58, -60]], '#e9c496'], [[[190, -330], [196, -190], [150, -180]], '#d6a676'], [[[196, -190], [120, 40], [150, -180]], '#c18f63'], [[[150, -180], [120, 40], [58, -60]], '#b98457'], [[[58, -60], [120, 40], [-70, 20]], '#d6a676']] as [Pt[], string][]).map(([p, c], i) => <Poly key={i} p={p} c={s < 0 ? c : mixc(c, '#1c2450', 0.2)} />)}
    {([[[[-14, 4], [40, -100], [66, -30]], '#f2a99a'], [[[40, -100], [142, -262], [66, -30]], '#ffc9b4'], [[[142, -262], [166, -170], [66, -30]], '#e58f86'], [[[166, -170], [98, 24], [66, -30]], '#c56f74'], [[[66, -30], [98, 24], [-14, 4]], '#d98079']] as [Pt[], string][]).map(([p, c], i) => <Poly key={i} p={p} c={s < 0 ? c : mixc(c, '#1c2450', 0.2)} />)}
    {[0, 1, 2].map((k) => <path key={k} d={`M${-10 + k * 16} 8L${34 + k * 22} ${-86 + k * 10}`} stroke="#fff1dc" strokeWidth={6} strokeLinecap="round" />)}
  </g>
);
export const M323FennecDen: React.FC = () => {
  const t = useT(), r = mulberry32(23), tilt = wave(t, 1) * 7, blink = Math.max(0, 1 - Math.abs((((t * 2 + 0.2) % 1) - 0.5) * 30)), eL = 6 * wave(t, 2) + 16 * Math.max(0, wave(t, 1, 0.1)) ** 5, eR = 6 * wave(t, 2, 0.3) + 18 * Math.max(0, wave(t, 1, 0.55)) ** 5, br = wave(t, 3) * 4;
  const C = 20, R = 12, g = Array.from({length: (C + 1) * (R + 1)}, (_, i) => { const x = i % (C + 1), y = Math.floor(i / (C + 1)); return [(x * W) / C + (x && x < C ? (r() - 0.5) * 66 : 0), (y * H) / R + (y && y < R ? (r() - 0.5) * 62 : 0)] as Pt; });
  const CX = 1290, CY = 640;
  return (
    <AbsoluteFill style={{background: '#141c46'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="mg"><stop offset="0" stopColor="#ffeec2" stopOpacity="0.55" /><stop offset="1" stopColor="#ffeec2" stopOpacity="0" /></radialGradient></defs>
        {Array.from({length: C * R * 2}, (_, i) => { const q = i >> 1, x = q % C, y = Math.floor(q / C), a = y * (C + 1) + x, T = (i % 2 ? [a, a + 1, a + C + 2] : [a, a + C + 2, a + C + 1]).map((k) => g[k]), mx = (T[0][0] + T[1][0] + T[2][0]) / 3, my = (T[0][1] + T[1][1] + T[2][1]) / 3, j = r();
          const hill = 640 + 60 * Math.sin(mx / 260) - 50 * Math.exp(-(((mx - CX) / 520) ** 2)) * 5.6; const den = ((mx - CX) / 400) ** 2 + ((my - 660) / 400) ** 2 < 1 && my > 200;
          let c; if (den) c = mixc('#2a1c3c', '#120e28', 0.4 + j * 0.6); else if (my > hill) c = mixc(mixc('#c98f7a', '#5a3f72', (my - hill) / 480 + j * 0.24), '#fff0d0', mx < CX && my < hill + 110 ? 0.16 : 0); else c = mixc('#121a48', '#5a5aa8', my / 700 + (j - 0.5) * 0.16 + 0.03 * wave(t, 1, mx / 1900));
          return <Poly key={i} p={T} c={c} />; })}
        {Array.from({length: 40}, (_, i) => { const x = r() * W, y = r() * 480, s = 3 + r() * 6, o = 0.6 + 0.4 * wave(t, 1 + (i % 3), r()); if (Math.hypot(x - CX, y - 560) < 470) return null; return <path key={i} d={`M${x} ${y - s * 1.7}L${x + s} ${y}L${x} ${y + s * 1.7}L${x - s} ${y}Z`} fill="#ffe9bd" opacity={o} />; })}
        <circle cx={380} cy={240} r={300} fill="url(#mg)" />
        <g transform="translate(380 240)">{([[[0, -120], [-70, -96], [-34, -70]], [[-70, -96], [-116, -30], [-72, -22]], [[-70, -96], [-34, -70], [-72, -22]], [[-116, -30], [-108, 50], [-70, 34]], [[-116, -30], [-72, -22], [-70, 34]], [[-108, 50], [-50, 108], [-34, 72]], [[-108, 50], [-70, 34], [-34, 72]], [[-50, 108], [34, 116], [20, 82]], [[-50, 108], [-34, 72], [20, 82]], [[34, 116], [100, 66], [20, 82]]] as Pt[][]).map((p, i) => <Poly key={i} p={p} c={['#fff6da', '#ffe9b4', '#f6d592', '#ffefc4', '#f0c987'][i % 5]} />)}</g>
        {/* bingkai batu sarang */}
        {([[[860, 760], [930, 470], [990, 640], [960, 900]], [[930, 470], [1060, 330], [1090, 440], [990, 640]], [[1060, 330], [1240, 240], [1250, 330], [1090, 440]], [[1240, 240], [1440, 270], [1400, 350], [1250, 330]], [[1440, 270], [1620, 420], [1530, 500], [1400, 350]], [[1620, 420], [1730, 680], [1620, 730], [1530, 500]], [[1730, 680], [1750, 960], [1610, 960], [1620, 730]], [[860, 760], [960, 900], [940, 1000], [820, 980]]] as Pt[][]).map((p, i) => { const c = ['#dba488', '#e9b896', '#f3cda4', '#d79c84', '#b87c7a', '#93607a', '#7b4f74', '#c48a7c'][i]; return <g key={i}><Poly p={[p[0], p[1], p[2]]} c={c} /><Poly p={[p[0], p[2], p[3]]} c={mixc(c, '#2a1c4c', 0.22)} /></g>; })}
        {/* badan */}
        <g transform={`translate(${CX} ${CY + 60})`}>
          <g transform={`translate(230 270) rotate(${wave(t, 1, 0.2) * 9})`}>{([[[-60, 60], [60, -30], [90, 50]], [[60, -30], [190, -60], [90, 50]], [[190, -60], [250, 10], [90, 50]], [[250, 10], [180, 76], [90, 50]], [[180, 76], [-60, 60], [90, 50]]] as Pt[][]).map((p, i) => <Poly key={i} p={p} c={['#e2b98a', '#d6a676', '#4a3454', '#33244a', '#b98457'][i]} />)}</g>
          {both([[[[0, 90], [-120, 130], [-90, 260], [0, 230]], '#fff1dc'], [[[-120, 130], [-190, 300], [-90, 260]], '#e9c496'], [[[-190, 300], [-150, 420], [-90, 260]], '#d6a676'], [[[-90, 260], [-150, 420], [-60, 420]], '#f3d6ad'], [[[0, 230], [-90, 260], [-60, 420], [0, 420]], '#fbe7c8'], [[[-60, 420], [-150, 420], [-140, 380], [-104, 366]], '#fff6e6']])}
          {/* kepala */}
          <g transform={`translate(0 ${br}) rotate(${tilt} 0 120)`}>
            <Ear a={-eL} s={-1} /><Ear a={-eR} s={1} />
            {both([[[[0, -170], [-100, -160], [-50, -70], [0, -90]], '#f3d6ad'], [[[-100, -160], [-176, -70], [-110, -40]], '#e9c496'], [[[-100, -160], [-110, -40], [-50, -70]], '#fbe7c8'], [[[-176, -70], [-222, 34], [-110, -40]], '#fff1dc'], [[[-222, 34], [-120, 80], [-110, -40]], '#fff6e6'], [[[-110, -40], [-120, 80], [-40, 60]], '#fffaf0'], [[[-110, -40], [-40, 60], [-50, -70]], '#f3d6ad'], [[[0, -90], [-50, -70], [-40, 60], [0, 40]], '#e2b98a'], [[[-120, 80], [-34, 140], [-40, 60]], '#fbe7c8'], [[[-40, 60], [-34, 140], [0, 150], [0, 40]], '#fff6e6']])}
            <Poly p={[[-26, 92], [26, 92], [0, 122]]} c="#2a1c3c" /><Poly p={[[-26, 92], [0, 98], [0, 122]]} c="#4a3454" /><path d="M0 122V136M0 136L-20 146M0 136L20 146" stroke="#4a3454" strokeWidth={5} strokeLinecap="round" />
            {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 84} 2) scale(${s} ${1 - blink * 0.94})`}><path d="M-44 6L-18 -28L20 -30L44 2L14 26L-20 24Z" fill="#2a1c3c" /><path d="M-22 4L0 -22L22 0L2 22Z" fill="#8a4a2c" /><path d="M-8 2L0 -14L12 0L2 14Z" fill="#140c20" /><path d={`M${s * -14 - 5} -14l12 -5l4 12Z`} fill="#fff" /></g>)}
            {[-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${s * 50} ${96 + k * 9}L${s * 170} ${70 + k * 24 + wave(t, 3, k * 0.1) * 4}`} stroke="#fff6e6" strokeWidth={2.6} opacity={0.8} />))}
          </g>
        </g>
        {/* batu hadapan */}
        {([[[820, 1090], [900, 990], [1080, 1010], [1130, 1090]], [[1420, 1090], [1500, 1010], [1700, 980], [1830, 1090]], [[0, 1090], [60, 980], [240, 1000], [340, 1090]]] as Pt[][]).map((p, i) => <g key={i}><Poly p={[p[0], p[1], p[2]]} c="#c58c80" /><Poly p={[p[0], p[2], p[3]]} c="#6b4672" /></g>)}
        {[[470, 1010, 1], [640, 1040, 0.8], [1880, 1010, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[-50, -30, -12, 8, 26, 46].map((a, k) => <path key={a} transform={`rotate(${a + wave(t, 2, k * 0.07 + i * 0.2) * 7})`} d={`M-7 60L0 ${-110 - (k % 3) * 24}L8 60Z`} fill={k % 2 ? '#7a9a86' : '#4f6f7a'} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
