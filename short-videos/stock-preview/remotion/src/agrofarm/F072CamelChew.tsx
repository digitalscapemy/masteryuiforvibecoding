import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Potret unta mengunyah: rahang berpusing ke sisi, kelip bulu mata panjang, telinga bergerak. Poster rata bold. */
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const r = mulberry32(72);
const TUFT = Array.from({length: 34}, (_, i) => ({q: i / 33, l: 34 + r() * 40, j: r()}));
const GR = Array.from({length: 700}, () => ({x: r() * W, y: r() * H, s: 0.9 + r() * 2, k: r() > 0.5}));
const DUNE = [[640, '#f0a45c'], [760, '#e0823f'], [880, '#c9622f']] as const;

export const F072CamelChew: React.FC = () => {
  const t = useT(), c = t * 9, jx = Math.sin(TAU * c) * 24, jy = 12 + Math.cos(TAU * c) * 12, bob = wave(t, 2, 0.1) * 5 + Math.sin(TAU * c) * 1.5, sway = wave(t, 1) * 2, ear = wave(t, 4) * 9 * Math.max(0, wave(t, 1, 0.3)) + wave(t, 2) * 3;
  const lid = Math.min(1, Math.max(0, wave(t, 2, 0.1) * 9 - 7.7)) * 0.62 + 0.3;
  const nose = 1 + 0.12 * wave(t, 3);
  return (
    <AbsoluteFill style={{background: '#1f8a8c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="ey"><path d="M1296 330C1316 288 1376 282 1404 324C1386 362 1322 368 1296 330Z" /></clipPath><clipPath id="hc"><path d={sp([[1120, 300], [1190, 220], [1290, 196], [1390, 226], [1470, 300], [1560, 372], [1636, 420], [1668, 480], [1652, 540], [1590, 574], [1480, 566], [1380, 540], [1290, 540], [1190, 500], [1126, 410]])} /></clipPath></defs>
        <rect width={W} height={H} fill="#1f8a8c" />
        {/* jalur langit rata, setiap satu bernafas */}
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={sp([[-60, 170 + i * 112], [380, 150 + i * 112 + wave(t, 1, i * 0.17) * 16], [900, 186 + i * 108], [1400, 150 + i * 112 + wave(t, 1, i * 0.17 + 0.5) * 16], [1990, 176 + i * 110], [1990, 1140], [-60, 1140]])} fill={['#2c9a97', '#49aca0', '#74bfa6', '#aed2ac', '#efdfae'][i]} />)}
        {DUNE.map(([y, f], i) => <g key={i}><path d={sp([[-80, y + 40], [300 + i * 120, y - 60 + i * 20], [760 + i * 60, y + 34], [1240, y - 34 + i * 26], [1990, y + 24], [1990, 1160], [-80, 1160]])} fill={f} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${80 + k * 430 + i * 90} ${y + 60 + k * 10}q90 ${-16 + wave(t, 1, k * 0.2 + i * 0.1) * 7} 200 ${4}`} stroke="#fff" strokeOpacity={0.22} strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>)}
        {/* kaktus kecil + pagar kejauhan */}
        {[150, 330, 510, 690, 870].map((x, i) => <g key={x}><rect x={x} y={706 + (i % 2) * 6} width={13} height={92} fill="#7a3b22" /></g>)}<path d="M120 736L900 726M120 768L900 760" stroke="#7a3b22" strokeWidth={9} />
        <g transform={`translate(0 ${bob}) rotate(${sway} 1100 1080)`}>
          {/* bonggol + leher */}
          <path d={sp([[250, 1200], [380, 990], [500, 820], [620, 742], [730, 780], [830, 900], [960, 1200]])} fill="#b87434" /><path d={sp([[470, 860], [560, 766], [640, 742], [720, 772], [790, 850], [700, 820], [580, 830]])} fill="#8f5226" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${500 + i * 24} ${812 - Math.sin((i / 10) * Math.PI) * 62}q${-6 + wave(t, 2, i * 0.08) * 8} -26 ${8 + wave(t, 2, i * 0.08) * 12} -44q14 22 16 44Z`} fill="#8f5226" />)}
          <path d={sp([[1130, 330], [1080, 480], [1040, 640], [960, 820], [800, 1000], [700, 1180], [1420, 1180], [1420, 1000], [1370, 820], [1330, 660], [1330, 520]])} fill="#d99a4e" /><path d={sp([[1330, 520], [1300, 660], [1310, 820], [1330, 1000], [1300, 1180], [1420, 1180], [1420, 1000], [1370, 820], [1340, 660]])} fill="#b87434" />
          {TUFT.map((f, i) => { const x = 1128 - Math.pow(f.q, 1.5) * 400, y = 330 + f.q * 730, a = 2.9 - f.q * 0.5 + wave(t, 2, -f.q + f.j * 0.2) * 0.2; return <path key={i} d={`M${x + 26} ${y - 26}Q${x + Math.cos(a) * f.l * 0.5} ${y - 6} ${x + Math.cos(a) * f.l} ${y + Math.sin(a) * f.l + 20}Q${x} ${y + 22} ${x + 30} ${y + 28}Z`} fill="#8f5226" />; })}
          {/* telinga belakang */}
          <g transform={`rotate(${-ear} 1290 220)`}><path d="M1262 226C1240 170 1254 128 1286 108C1318 130 1330 180 1318 220Z" fill="#a9682f" /></g>
          {/* rahang bawah mengunyah */}
          <g transform={`translate(${jx} ${jy}) rotate(${jx * 0.12} 1300 500)`}><path d={sp([[1240, 470], [1330, 540], [1430, 580], [1530, 606], [1604, 596], [1618, 556], [1560, 530], [1430, 500]])} fill="#b87434" /><path d={sp([[1500, 576], [1560, 590], [1610, 580], [1612, 556], [1560, 548]])} fill="#8f5226" /></g>
          {/* jerami */}
          {[[18, 0], [44, 14], [66, -8]].map(([q, k], i) => <path key={i} d={`M1590 ${558 + i * 5}Q${1660 + q} ${570 + k + jy} ${1716 + q} ${620 + k * 2 + jy * 1.6 + jx * 0.7}`} stroke={['#f7e08a', '#dcc052', '#9fb84d'][i]} strokeWidth={9} fill="none" strokeLinecap="round" />)}
          {/* kepala */}
          <path d={sp([[1120, 300], [1190, 220], [1290, 196], [1390, 226], [1470, 300], [1560, 372], [1636, 420], [1668, 480], [1652, 540], [1590, 574], [1480, 566], [1380, 540], [1290, 540], [1190, 500], [1126, 410]])} fill="#e6ab5d" />
          <g clipPath="url(#hc)"><path d={sp([[1100, 420], [1250, 440], [1400, 470], [1540, 520], [1700, 500], [1700, 640], [1100, 640]])} fill="#cf8c42" /><path d={sp([[1560, 380], [1660, 400], [1700, 500], [1660, 590], [1580, 580], [1590, 500], [1550, 440]])} fill="#f3c987" /><path d="M1110 330C1170 230 1260 190 1330 200" stroke="#f6cf8f" strokeWidth={26} fill="none" /></g>
          <path d={sp([[1170, 236], [1200, 176], [1262, 146], [1330, 160], [1380, 210], [1330, 214], [1280, 206], [1220, 240]])} fill="#8f5226" />
          <g transform={`rotate(${ear} 1190 260)`}><path d="M1156 280C1112 232 1104 178 1126 146C1172 156 1212 200 1222 250Z" fill="#d99a4e" /><path d="M1164 262C1134 228 1126 190 1138 166C1168 178 1194 210 1202 246Z" fill="#f0b9a0" /></g>
          <path d={`M1604 ${440}q${26 * nose} -16 ${38} 14q-22 14 -38 -14Z`} fill="#5a2c17" /><path d="M1656 520C1620 556 1560 560 1470 540" stroke="#5a2c17" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M1652 470C1640 500 1646 512 1656 522" stroke="#5a2c17" strokeWidth={6} fill="none" />
          {/* mata + bulu mata */}
          <g><path d="M1296 330C1316 288 1376 282 1404 324C1386 362 1322 368 1296 330Z" fill="#2b140c" /><circle cx={1352} cy={318} r={9} fill="#fff" /><g clipPath="url(#ey)"><rect x={1280} y={270} width={140} height={90 * lid} fill="#b87434" /></g>
            {[0, 1, 2, 3, 4, 5].map((i) => { const x = 1318 + i * 17, y = 286 + 84 * lid - 6 + Math.abs(i - 2) * 3; return <path key={i} d={`M${x} ${y}q${8 + i * 4} ${lid * 14} ${20 + i * 6} ${-6 + lid * 26}`} stroke="#2b140c" strokeWidth={7} fill="none" strokeLinecap="round" />; })}
            <path d="M1286 292C1316 254 1380 250 1416 290" stroke="#8f5226" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
          {/* tali kekang berjumbai */}
          <path d="M1470 306C1450 390 1450 470 1476 566M1200 236C1190 330 1200 420 1230 506M1210 420C1300 420 1380 430 1454 440" stroke="#d2374a" strokeWidth={17} fill="none" />
          {[[1210, 420], [1230, 506], [1454, 440], [1476, 566]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 3, i * 0.2) * 14})`}><path d="M-9 0L-17 70H17L9 0Z" fill={['#f7c948', '#1f8a8c', '#f7c948', '#fff3d6'][i]} /><path d="M-10 26L-12 68M0 26V70M10 26L12 68" stroke="#00000033" strokeWidth={4} /><circle r={17} fill={['#fff3d6', '#f7c948', '#1f8a8c', '#d2374a'][i]} /></g>)}
        </g>
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.k ? '#fff' : '#3a1a0c'} opacity={0.16} />)}
      </svg>
    </AbsoluteFill>
  );
};
