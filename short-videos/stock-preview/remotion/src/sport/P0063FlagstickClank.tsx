import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kertas berlapis: bola melengkung, menghentam tiang yang bergetar, jatuh terus ke cawan; tanda hentaman mengembang. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** Garis bukit berkala dalam lebar W. */
const ridge = (s: number, y: number, am: number, sh = 0, rough = 5) => { const r = mulberry32(s), q = A(rough, (i) => [1 + i, r() * TAU, 1 / (1 + i * 0.8)]); let d = `M0 ${H}`; for (let x = 0; x <= W; x += 24) { let v = 0; for (const [k, p, a] of q) v += a * Math.sin((TAU * k * (x + sh)) / W + p); d += `L${x} ${(y - v * am).toFixed(1)}`; } return `${d}L${W} ${H}Z`; };

export const P0063FlagstickClank: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.3), k = cl(u / 0.34), bx = lp(-80, 1172, k), y1 = lp(560, 400, k) - 4 * 230 * k * (1 - k), d = ss(0.34, 0.56, u), x = u < 0.34 ? bx : 1172 - 46 * Math.sin(Math.PI * cl((u - 0.34) / 0.2)) + 26 * cl((u - 0.5) / 0.06), y = u < 0.34 ? y1 : 400 + 440 * cl((u - 0.34) / 0.22) ** 2, hit = Math.exp(-Math.max(0, u - 0.34) * 16) * (u > 0.34 ? 1 : 0), vb = 26 * hit * Math.sin((u - 0.34) * 220), sh = 'translate(12 14)', gone = ss(0.56, 0.6, u), o = u < 0.34 ? 1 : 1;
  const pole = `M1188 850Q1188 600 ${1192 + vb} 210`;
  return (
    <AbsoluteFill style={{background: '#8fe0dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#7fd9d6" />{[640, 500, 370, 250].map((r, i) => <g key={r}><circle cx={1200} cy={470} r={r} fill="#1d5f66" opacity={0.12} transform={sh} /><circle cx={1200} cy={470} r={r} fill={['#93e2dc', '#abebe2', '#c5f2e8', '#e2f9ef'][i]} /></g>)}
        {[[0.1, 210, 1], [0.6, 330, 0.72]].map(([p, yy, s], i) => <g key={i} transform={`translate(${fr(p + t) * 2500 - 290} ${yy}) scale(${s})`}>{[1, 0].map((z) => <path key={z} transform={z ? 'translate(9 12)' : undefined} d="M-170 40A54 54 0 0 1 -130 -50A80 80 0 0 1 16 -78A66 66 0 0 1 124 -28A36 36 0 0 1 150 40Z" fill={z ? '#1d5f66' : '#fff'} opacity={z ? 0.2 : 1} />)}</g>)}
        {[[9, 700, 50, '#3fb0a0'], [15, 780, 36, '#2b948a'], [22, 850, 22, '#57bf74']].map(([s, yy, a, c], i) => <g key={i}><path d={ridge(+s, +yy, +a)} fill="#0f4a4c" opacity={0.2} transform="translate(0 -12)" /><path d={ridge(+s, +yy, +a)} fill={String(c)} /></g>)}{[120, 290, 420, 1560, 1690, 1840].map((xx, i) => <g key={xx}>{[1, 0].map((z) => <path key={z} transform={z ? 'translate(9 10)' : undefined} d={`M${xx} ${560 - (i % 3) * 46}L${xx + 74} ${840 + (i % 2) * 20}H${xx - 74}Z`} fill={z ? '#0f4a4c' : i % 2 ? '#1f7f78' : '#277066'} opacity={z ? 0.25 : 1} />)}<path d={`M${xx} ${560 - (i % 3) * 46}V850`} stroke="#8fe0c8" strokeWidth={4} /></g>)}
        <path d="M0 880Q960 800 1920 880V1080H0Z" fill="#0f4a4c" opacity={0.2} transform="translate(0 -12)" /><path d="M0 880Q960 800 1920 880V1080H0Z" fill="#8fd972" /><ellipse cx={1188} cy={880} rx={470} ry={72} fill="#0f4a4c" opacity={0.2} transform="translate(8 10)" /><ellipse cx={1188} cy={874} rx={470} ry={70} fill="#b9ef92" /><ellipse cx={1190} cy={852} rx={42} ry={14} fill="#123f38" />
        <path d={pole} stroke="#0f4a4c" strokeWidth={16} opacity={0.25} fill="none" transform={sh} /><path d={pole} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" /><path d={pole} stroke="#ff5a4a" strokeWidth={16} fill="none" strokeDasharray="70 70" /><g transform={`translate(${1200 + vb} 214)`}><path d={flagD(250, 150, t, 2, 20, true)} fill="#0f4a4c" opacity={0.25} transform={sh} /><path d={flagD(250, 150, t, 2, 20, true)} fill="#ff5a4a" /><circle cx={56} cy={72} r={24} fill="#fff" /></g>
        {hit > 0.03 && <g transform="translate(1180 400)">{A(12, (i) => <path key={i} d="M-9 -56L0 -150L9 -56Z" fill={i % 2 ? '#ffd23f' : '#fff'} transform={`rotate(${i * 30}) scale(${0.5 + (1 - hit) * 1.1})`} opacity={Math.min(1, hit * 2.4)} />)}</g>}
        {u < 0.34 && A(9, (i) => { const q = k - 0.05 - i * 0.05; return q > 0 && <circle key={i} cx={lp(-80, 1172, q)} cy={lp(560, 400, q) - 920 * q * (1 - q)} r={13 - i} fill="#fff" opacity={0.85} />; })}
        {u < 0.6 && <g opacity={o * (1 - gone)}><circle cx={x + 10} cy={y + 12} r={34} fill="#0f4a4c" opacity={0.28} /><circle cx={x} cy={y} r={34} fill="#fff" />{A(12, (i) => { const g = i * 2.4 + u * 20, q = 7 + Math.sqrt(i) * 6.6; return <circle key={i} cx={x + Math.cos(g) * q} cy={y + Math.sin(g) * q} r={3.8} fill="#cfe0dc" />; })}</g>}
        {A(10, (i) => { const q = (u - 0.57) / 0.3, a = -Math.PI * (0.1 + 0.8 * (i / 9)); return q > 0 && q < 1 && <rect key={i} x={-10} y={-10} width={20} height={20} transform={`translate(${1190 + Math.cos(a) * 300 * q} ${850 + Math.sin(a) * 420 * q + 330 * q * q}) rotate(${q * 500 + i * 40})`} fill={['#ffd23f', '#ff5a4a', '#fff', '#2b948a'][i % 4]} opacity={1 - q * q} />; })}<path d="M1148 852A42 14 0 0 0 1232 852L1240 868Q1190 888 1140 868Z" fill="#b9ef92" />
      </svg>
    </AbsoluteFill>
  );
};
