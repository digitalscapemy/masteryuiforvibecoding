import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mi tarik Lanzhou: helai berganda 1-2-4-8-16-32, berayun, kemudian berpintal semula. */
const N = 32;
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * c * (c * (6 * c - 15) + 10); };
const DUST = (() => { const r = mulberry32(3); return Array.from({length: 130}, () => ({x: r() * W, y: r() * 900, s: 1.4 + r() * 4, ph: r(), k: 1 + Math.floor(r() * 2), d: 30 + r() * 80})); })();
const CLD = (() => { const r = mulberry32(13); return Array.from({length: 9}, (_, i) => ({x: 120 + i * 215 + r() * 60, y: 930 + r() * 90, rx: 210 + r() * 160, ry: 40 + r() * 50, ph: r()})); })();
const ORD = Array.from({length: N}, (_, i) => i).sort((a, b) => ((a * 13) % 32) - ((b * 13) % 32));

export const M088LanzhouNoodles: React.FC = () => {
  const t = (useT() + 0.52) % 1, tt = t, close = 1 - sm((tt - 0.8) / 0.18);
  const sep = [0, 1, 2, 3, 4].map((b) => sm((tt - 0.04 - b * 0.115) / 0.12) * close * [150, 82, 44, 23, 12][b]);
  const open = sep.reduce((a, b) => a + b, 0) / 311, tw = (1 - open) * 1;
  const paths = ORD.map((i) => {
    let off = 0, zoff = 0; for (let b = 0; b < 5; b++) { const s = (i >> b) & 1 ? 1 : -1; off += s * sep[b]; zoff += s * (0.5 ** (b + 1)); }
    const amp = 120 + 60 * open; let d = ''; const n = 60;
    for (let k = 0; k <= n; k++) { const u = k / n, x = -60 + u * (W + 120), env = Math.sin(u * Math.PI);
      const braid = Math.sin(u * 26 + (i / N) * TAU - TAU * 2 * tt) * 30 * tw;
      const y = 410 + env * (off * 0.98 + wave(tt, 2, zoff * 0.05) * amp * 0.75 + wave(tt, 2, u * 0.8 + zoff * 0.06) * 26) + (1 - env) * off * 0.14 + braid * (0.4 + env * 0.6) - 60 + env * 90;
      d += `${k ? 'L' : 'M'}${x.toFixed(0)} ${y.toFixed(1)}`; }
    return {d, i, z: Math.sin((i / N) * TAU + 0.5)}; });
  return (
    <AbsoluteFill style={{background: '#14171c'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.4" r="0.75"><stop offset="0" stopColor="#3b444f" /><stop offset="0.55" stopColor="#20262d" /><stop offset="1" stopColor="#0c0e12" /></radialGradient>
          <radialGradient id="mist"><stop offset="0" stopColor="#c9d6da" stopOpacity="0.17" /><stop offset="1" stopColor="#c9d6da" stopOpacity="0" /></radialGradient>
          <linearGradient id="nd" x1="0" x2="1"><stop offset="0" stopColor="#c9ab74" /><stop offset="0.2" stopColor="#f2dcae" /><stop offset="0.5" stopColor="#fff3d2" /><stop offset="0.8" stopColor="#f2dcae" /><stop offset="1" stopColor="#c9ab74" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* gunung dakwat */}
        <path d="M0 860C160 760 260 800 380 700C470 640 540 760 660 780C820 700 900 560 1010 610C1120 660 1180 760 1300 760C1430 690 1520 620 1620 680C1740 750 1830 740 1920 800V1080H0Z" fill="#0f1318" opacity={0.85} /><path d="M0 940C240 860 420 920 640 880C900 830 1100 930 1360 890C1600 850 1760 910 1920 900V1080H0Z" fill="#090b0e" />
        {CLD.map((c, i) => <ellipse key={i} cx={c.x + wave(tt, 1, c.ph) * 60} cy={c.y} rx={c.rx} ry={c.ry} fill="url(#mist)" />)}
        {/* bayang lembut */}
        <g opacity={0.35}>{paths.filter((p) => p.i % 4 === 0).map((p) => <path key={p.i} d={p.d} transform="translate(0 46)" stroke="#050608" strokeWidth={22} fill="none" />)}</g>
        {paths.map((p) => { const w = 29 - 10 * open; return <g key={p.i} fill="none"><path d={p.d} stroke="#b08a4c" strokeWidth={w + 4} /><path d={p.d} stroke="url(#nd)" strokeWidth={w} /><path d={p.d} transform={`translate(0 ${-w * 0.24})`} stroke="#fffbea" strokeWidth={w * 0.2} opacity={0.75} /></g>; })}
        {/* mangkuk sup + penyepit */}
        <g transform="translate(1530 906)"><path d="M150 -60L420 -330M190 -40L470 -300" stroke="#5a2a1c" strokeWidth={17} strokeLinecap="round" /><path d="M150 -64L420 -334M190 -44L470 -304" stroke="#c9683e" strokeWidth={6} strokeLinecap="round" />
          <path d="M-300 -20C-280 120 -160 220 0 220C160 220 280 120 300 -20Z" fill="#e9eef0" /><path d="M120 200C230 160 290 80 300 -20H190C190 80 170 150 120 200Z" fill="#8fa3b0" opacity={0.6} /><path d="M-284 40Q0 128 284 40M-262 92Q0 176 262 92" stroke="#2f5f9a" strokeWidth={9} fill="none" />{Array.from({length: 9}, (_, i) => { const f = (i - 4) / 4.4; return <path key={i} transform={`translate(${f * 262} ${92 - f * f * 44}) rotate(${-f * 22})`} d="M-20 0C-14 -20 14 -20 20 0C14 14 -14 14 -20 0M-9 0C-6 -8 6 -8 9 0" stroke="#2f5f9a" strokeWidth={5} fill="none" />; })}
          <ellipse cy={-20} rx={300} ry={78} fill="#f7fafa" /><ellipse cy={-14} rx={272} ry={65} fill="#c98a3c" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${-190 + k * 26} ${-20 + k * 10}C${-90 + k * 20} ${-60 + k * 12 + wave(tt, 1, k * 0.2) * 5} ${40 + k * 10} ${26 + k * 4} ${190 - k * 22} ${-26 + k * 11}`} stroke="#fff0cb" strokeWidth={13} fill="none" strokeLinecap="round" />)}
          {[[-120, -30, 0], [60, -44, 1], [130, 6, 0], [-40, 14, 1], [-180, 0, 1], [10, -14, 0]].map((q, k) => q[2] ? <ellipse key={k} cx={q[0]} cy={q[1]} rx={15} ry={7} fill="none" stroke="#5ea04a" strokeWidth={6} /> : <circle key={k} cx={q[0]} cy={q[1]} r={13} fill="#c8321e" opacity={0.85} />)}
          {[0, 1, 2].map((k) => { let d = ''; for (let i = 0; i <= 20; i++) { const f = i / 20; d += `${i ? 'L' : 'M'}${(-80 + k * 80 + Math.sin(f * 7 - TAU * 2 * tt + k * 2) * (5 + 22 * f)).toFixed(1)} ${(-70 - f * 150).toFixed(1)}`; } return <path key={k} d={d} stroke="#fff" strokeWidth={9} opacity={0.2} fill="none" strokeLinecap="round" />; })}</g>
        {DUST.map((s, i) => { const p = (tt * s.k + s.ph) % 1; return <circle key={i} cx={s.x + Math.sin(p * TAU + i) * 20} cy={s.y + (p - 0.5) * s.d * 2} r={s.s * Math.sin(p * Math.PI)} fill="#fff3d6" opacity={0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
