import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lampu masjid kaca enamel gaya Mamluk berayun pada tiga rantai di dewan muzium. */
const PX = 1310, R = mulberry32(1350);
// profil: [jejari, y] (y dari tapak 0 ke atas negatif)
const PR: [number, number][] = [[92, 0], [96, -14], [60, -40], [54, -58], [120, -90], [188, -150], [204, -210], [176, -272], [112, -318], [84, -344], [96, -392], [128, -450], [168, -516], [178, -526]];
const rAt = (y: number) => { for (let i = 0; i < PR.length - 1; i++) { const [a, ya] = PR[i], [b, yb] = PR[i + 1]; if (y <= ya && y >= yb) { const u = (ya - y) / (ya - yb), s = u * u * (3 - 2 * u); return a + (b - a) * s; } } return PR[PR.length - 1][0]; };
const outline = (k = 1) => { const ys = Array.from({length: 90}, (_, i) => (-526 * i) / 89); return 'M' + ys.map((y) => `${(-rAt(y) * k).toFixed(1)} ${y.toFixed(1)}`).join('L') + 'L' + [...ys].reverse().map((y) => `${(rAt(y) * k).toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z'; };
const OUT = outline(), TL = 0.13;
const DUST = Array.from({length: 60}, () => ({x: 900 + R() * 860, y: R() * H, r: 1 + R() * 3, p: R(), k: 1 + Math.floor(R() * 2)}));
/** objek motif pada permukaan */
const At: React.FC<{y: number; a: number; s?: number; children: React.ReactNode}> = ({y, a, s = 1, children}) => { const z = Math.cos(a), r = rAt(y); if (z < 0.06) return null; return <g transform={`translate(${Math.sin(a) * r} ${y + z * r * TL}) scale(${z * s} ${s})`} opacity={Math.min(1, z * 3)}>{children}</g>; };
const band = (y: number, w: number, c: string, k: number) => { const r = rAt(y); return <path key={k} d={`M${-r} ${y}A${r} ${r * TL} 0 0 0 ${r} ${y}`} stroke={c} strokeWidth={w} fill="none" />; };
export const M427MamlukLamp: React.FC = () => {
  const t = useT(), sw = wave(t, 2) * 3.4, rot = (TAU / 6) * (t + 0.12 * wave(t, 1)), fl = 1 + 0.06 * wave(t, 5) + 0.04 * wave(t, 9, 0.3);
  const ring = (n: number, f: (i: number, a: number) => React.ReactNode) => Array.from({length: n}, (_, i) => { const a = ((i * TAU) / n + rot) % TAU; return f(i, a); });
  const hook = (i: number) => { const a = (i * TAU) / 3 + rot * 0 + 0.5, r = rAt(-250) + 6; return [Math.sin(a) * r, -250 + Math.cos(a) * r * TL, Math.cos(a)]; };
  const chain = (i: number) => { const [x, y] = hook(i), n = 15; return Array.from({length: n}, (_, k) => { const u = (k + 0.5) / n, X = x * (1 - u), Yy = y + (-840 - y) * u, ang = (Math.atan2(-840 - y, -x) * 180) / Math.PI + 90; return <ellipse key={k} cx={X} cy={Yy} rx={k % 2 ? 4 : 9} ry={22} fill="none" stroke="url(#gd)" strokeWidth={5} transform={`rotate(${ang} ${X} ${Yy})`} />; }); };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#101a33" /><stop offset="0.6" stopColor="#1c2c52" /><stop offset="1" stopColor="#0b1224" /></linearGradient>
          <radialGradient id="sp" gradientUnits="userSpaceOnUse" cx={PX} cy={560} r={760}><stop offset="0" stopColor="#ffd592" stopOpacity={0.62} /><stop offset="0.45" stopColor="#c98f5a" stopOpacity={0.2} /><stop offset="1" stopColor="#c98f5a" stopOpacity={0} /></radialGradient>
          <linearGradient id="gd"><stop offset="0" stopColor="#8a5a1c" /><stop offset="0.4" stopColor="#ffe6a0" /><stop offset="1" stopColor="#9a6a24" /></linearGradient>
          <linearGradient id="gl"><stop offset="0" stopColor="#e8c98f" stopOpacity={0.75} /><stop offset="0.3" stopColor="#fff3d2" stopOpacity={0.9} /><stop offset="0.7" stopColor="#f0cf93" stopOpacity={0.85} /><stop offset="1" stopColor="#a8783c" stopOpacity={0.85} /></linearGradient>
          <radialGradient id="fi" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fffbe0" stopOpacity={0.95} /><stop offset="0.4" stopColor="#ffd98a" stopOpacity={0.6} /><stop offset="1" stopColor="#ffb14d" stopOpacity={0} /></radialGradient>
          <linearGradient id="ed"><stop offset="0" stopColor="#2a1408" stopOpacity={0.62} /><stop offset="0.24" stopColor="#2a1408" stopOpacity={0} /><stop offset="0.74" stopColor="#2a1408" stopOpacity={0} /><stop offset="1" stopColor="#2a1408" stopOpacity={0.7} /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0cc" stopOpacity={0.2} /><stop offset="1" stopColor="#fff0cc" stopOpacity={0} /></linearGradient>
          <clipPath id="cl"><path d={OUT} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {/* gerbang muqarnas ringkas di dinding */}
        <g fill="none" stroke="#6f8ac4" opacity={0.2} strokeWidth={5}><path d="M880 1080V420C880 250 1080 190 1310 40C1540 190 1740 250 1740 420V1080" /><path d="M916 1080V432C916 280 1100 222 1310 88C1520 222 1704 280 1704 432V1080" strokeWidth={2.5} /></g>
        <rect width={W} height={H} fill="url(#sp)" opacity={fl} /><path d={`M${PX - 90} -20H${PX + 90}L${PX + 520} ${H}H${PX - 520}Z`} fill="url(#bm)" />
        {/* pelantar + bayang/corak cahaya */}
        <path d={`M0 985H${W}V${H}H0Z`} fill="#0a1020" /><path d={`M0 986H${W}`} stroke="#5670aa" strokeWidth={3} opacity={0.5} />
        <ellipse cx={PX + sw * 8} cy={1030} rx={360} ry={34} fill="#ffcf86" opacity={0.3 * fl} /><ellipse cx={PX + sw * 8} cy={1030} rx={150} ry={14} fill="#0a1020" opacity={0.6} />
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, d.k, d.p) * 26} cy={d.y + wave(t, 1, d.p + 0.2) * 34} r={d.r} fill="#ffe6b0" opacity={0.18 + 0.2 * wave(t, 2, d.p)} />)}
        <g transform={`translate(${PX} -60) rotate(${sw}) translate(0 960)`}>
          <g>{[1, 2, 0].map((i) => hook(i)[2] < 0 && <g key={i}>{chain(i)}</g>)}</g>
          <path d={OUT} fill="#1a120c" opacity={0.4} transform="translate(12 10)" /><ellipse cy={-526} rx={178} ry={24} fill="#7d5a2e" /><ellipse cy={-524} rx={166} ry={19} fill="#2b1a10" />
          <path d={OUT} fill="url(#gl)" />
          <g clipPath="url(#cl)">
            <ellipse cy={-190} rx={215 * fl} ry={190 * fl} fill="url(#fi)" />
            {/* jalur enamel */}
            {band(-196, 116, '#1c3f9c', 1)}{band(-196, 104, '#2654bd', 2)}{band(-258, 6, '#d39a34', 3)}{band(-134, 6, '#d39a34', 4)}{band(-448, 74, '#1c3f9c', 5)}{band(-448, 64, '#2654bd', 6)}{band(-492, 6, '#d39a34', 7)}{band(-404, 6, '#d39a34', 8)}{band(-344, 14, '#b3342c', 9)}{band(-16, 18, '#1c3f9c', 10)}{band(-68, 10, '#b3342c', 11)}
            {ring(12, (i, a) => <At key={i} y={-196} a={a}><path d={i % 2 ? 'M0 -42C-34 -18 -34 18 0 42C34 18 34 -18 0 -42Z' : 'M0 -46L18 -18L46 0L18 18L0 46L-18 18L-46 0L-18 -18Z'} fill="#f4d58c" /><path d={i % 2 ? 'M0 -26C-18 -10 -18 10 0 26C18 10 18 -10 0 -26Z' : 'M0 -24L10 -10L24 0L10 10L0 24L-10 10L-24 0L-10 -10Z'} fill="#b3342c" /><circle r={6} fill="#fff6da" /></At>)}
            {ring(12, (i, a) => <At key={i} y={-448} a={a}><path d="M-34 0C-20 -26 20 -26 34 0C20 26 -20 26 -34 0Z" fill="none" stroke="#f4d58c" strokeWidth={6} /><circle r={10} fill={i % 2 ? '#3fa58a' : '#e05a45'} /></At>)}
            {ring(18, (i, a) => <At key={i} y={-298} a={a}><path d="M0 -20C-13 -4 -9 12 0 18C9 12 13 -4 0 -20Z" fill={i % 2 ? '#1c3f9c' : '#3fa58a'} /></At>)}
            {ring(18, (i, a) => <At key={i} y={-104} a={a}><path d="M0 18C-13 2 -9 -14 0 -20C9 -14 13 2 0 18Z" fill={i % 2 ? '#3fa58a' : '#b3342c'} /></At>)}
            {ring(24, (i, a) => <At key={i} y={-344} a={a}><circle r={4.5} fill="#ffe9ac" /></At>)}
            {ring(18, (i, a) => <At key={i} y={-16} a={a}><path d="M0 -7L8 0L0 7L-8 0Z" fill="#f4d58c" /></At>)}
            <path d={OUT} fill="url(#ed)" />
          </g>
          <path d="M-150 -238C-172 -206 -168 -170 -138 -138M-104 -470C-88 -434 -72 -404 -66 -372" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.6} />
          <path d={`M-178 -526A178 24 0 0 0 178 -526`} stroke="#ffe6a0" strokeWidth={8} fill="none" /><path d="M-178 -526A178 24 0 0 1 178 -526" stroke="#c98f3a" strokeWidth={5} fill="none" /><path d="M-92 0A92 12 0 0 0 92 0" stroke="#ffe6a0" strokeWidth={7} fill="none" />
          {[0, 1, 2].map((i) => { const [x, y, z] = hook(i); return z >= 0 && <g key={i}>{chain(i)}<path d={`M${x - 16} ${y + 22}C${x - 30} ${y - 8} ${x + 30} ${y - 8} ${x + 16} ${y + 22}`} stroke="#2654bd" strokeWidth={12} fill="none" /><circle cx={x} cy={y + 4} r={9} fill="url(#gd)" /></g>; })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
