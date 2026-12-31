import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Poster retro: bebola falafel melompat masuk ke poket pita. */
const N = 3, O = 0.42;
const CR = (() => { const r = mulberry32(15); return Array.from({length: 34}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 62; return {x: Math.cos(a) * d, y: Math.sin(a) * d, r: 3 + r() * 9, k: Math.floor(r() * 3)}; }); })();
const GR = (() => { const r = mulberry32(25); return Array.from({length: 240}, () => ({x: r() * W, y: r() * H, r: 1 + r() * 2.4, o: 0.05 + r() * 0.12})); })();
const G = 960;
// laluan: lantun di lantai pada x=130 & 470 & 810, kemudian masuk poket (1330, 560)
const path = (u: number) => {
  if (u < 1) return {x: -210 + 340 * u, y: G - 78 - 300 * 4 * u * (1 - u) * 0.8, b: u};
  if (u < 2) { const f = u - 1; return {x: 130 + 380 * f, y: G - 78 - 330 * 4 * f * (1 - f), b: f}; }
  const f = Math.min(1, u - 2), y0 = G - 78, y1 = 800;
  return {x: 510 + 840 * f, y: y0 + (y1 - y0) * f - 620 * 4 * f * (1 - f), b: f};
};
const Ball: React.FC = () => (<g><circle r={76} fill="#7a4315" /><circle r={70} fill="#a5631f" /><path d="M-62 -30A70 70 0 0 1 40 -57A86 86 0 0 0 -62 -30Z" fill="#dc9a45" />
  {CR.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={c.r} fill={['#7a4315', '#d08d3b', '#5f7d28'][c.k]} opacity={0.85} />)}</g>);

export const M055FalafelPita: React.FC = () => {
  const t = useT();
  const land = Array.from({length: N}, (_, i) => pulse(t, (i - O) / N, 0.035)).reduce((a, b) => a + b, 0);
  const balls = Array.from({length: N * 3}, (_, i) => ({u: ((t * N + i + O) % (N * 3))})).filter((b) => b.u < 3);
  return (
    <AbsoluteFill style={{background: '#f2c14b'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <g transform={`translate(1390 700) rotate(${(360 / 18) * t})`}>{Array.from({length: 18}, (_, i) => <path key={i} transform={`rotate(${i * 20})`} d="M0 0L1900 -166V166Z" fill="#f7d67e" />)}</g>
        <circle cx={1390} cy={700} r={500} fill="#e8752c" /><circle cx={1390} cy={700} r={460} fill="#ee8a3c" />
        <rect y={G} width={W} height={H - G} fill="#1f5b4c" /><rect y={G} width={W} height={12} fill="#2f7d66" />
        {Array.from({length: 25}, (_, i) => <rect key={i} x={i * 80 + 8} y={G + 44} width={40} height={40} transform={`rotate(45 ${i * 80 + 28} ${G + 64})`} fill={i % 2 ? '#f2c14b' : '#e8752c'} />)}
        {/* belakang pita */}
        <ellipse cx={1400} cy={G + 4} rx={440} ry={26} fill="#0f3a30" />
        <g transform={`translate(1400 ${G}) scale(${1 + land * 0.03} ${1 - land * 0.045})`}>
          <path d="M-400 -330C-380 -520 380 -520 400 -330L380 -240H-380Z" fill="#c98a3e" />
          <path d="M-370 -330C-340 -470 340 -470 370 -330Z" fill="#8a5220" />
          {Array.from({length: 9}, (_, i) => <path key={i} transform={`translate(${-330 + i * 82} -330) rotate(${-18 + i * 4.5 + wave(t, 2, i * 0.13) * 5})`} d="M-60 60C-90 10 -70 -40 -50 -60C-44 -92 -12 -100 0 -118C20 -98 46 -90 50 -56C76 -34 84 14 60 60Z" fill={i % 2 ? '#7fb23c' : '#5d962c'} />)}
          {[-250, -80, 170].map((x, i) => <g key={i} transform={`translate(${x} -340)`}><circle r={74} fill="#c7301f" /><circle r={60} fill="#ec5a3c" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-34} rx={11} ry={18} fill="#ffd0a0" />)}</g>)}
          {[-190, 40, 280].map((x, i) => <g key={i} transform={`translate(${x} ${-372 + i * 4})`}><Ball /></g>)}
        </g>
        {balls.map((b, i) => { const p = path(b.u), near = Math.min(p.b % 1, 1 - (p.b % 1)), sq = b.u < 2.2 ? Math.max(0, 1 - near * 9) * 0.22 : 0;
          return <g key={i}>{b.u < 2.4 && <ellipse cx={p.x} cy={G + 8} rx={84 - (G - p.y) * 0.08} ry={12} fill="#0f3a30" opacity={0.75} />}
            <g transform={`translate(${p.x} ${p.y + sq * 70}) scale(${1 + sq} ${1 - sq})`}><g transform={`rotate(${b.u * 240})`}><Ball /></g></g></g>; })}
        {/* depan pita */}
        <g transform={`translate(1400 ${G}) scale(${1 + land * 0.03} ${1 - land * 0.045})`}>
          <path d="M-410 -330C-300 -262 300 -262 410 -330C440 -150 300 0 0 0C-300 0 -440 -150 -410 -330Z" fill="#e9b566" />
          <path d="M-410 -330C-300 -262 300 -262 410 -330C414 -306 412 -292 410 -280C300 -216 -300 -216 -410 -280C-412 -292 -414 -306 -410 -330Z" fill="#f8d99a" />
          <path d="M120 -6C300 -30 410 -140 412 -280C340 -130 250 -50 120 -6Z" fill="#c98a3e" />
          {[[-220, -150, 40, 22], [-80, -90, 56, 26], [110, -160, 48, 24], [-300, -200, 20, 12], [220, -120, 26, 16], [20, -190, 22, 12]].map((s, i) => <ellipse key={i} cx={s[0]} cy={s[1]} rx={s[2]} ry={s[3]} fill="#c07a30" opacity={0.7} />)}
          {/* saus tahini */}
          <path d={`M-330 -300C-200 -262 -60 -262 60 -272C60 ${-200 + wave(t, 1) * 22} 20 ${-196 + wave(t, 1) * 22} 16 -250C-10 -250 -40 -250 -60 -250C-64 ${-120 + wave(t, 1, 0.3) * 30} -112 ${-120 + wave(t, 1, 0.3) * 30} -116 -252C-150 -254 -180 -256 -200 -262C-204 ${-190 + wave(t, 1, 0.6) * 20} -244 ${-190 + wave(t, 1, 0.6) * 20} -246 -270C-280 -276 -310 -284 -330 -300Z`} fill="#fff6e2" />
        </g>
        {Array.from({length: N}, (_, i) => Array.from({length: 7}, (_, k) => { const f = (((t - (i - O) / N) % 1) + 1) % 1, p = f * 5; if (p > 1) return null; const a = -Math.PI * (0.12 + k * 0.127); return <path key={`${i}${k}`} transform={`translate(${1370 + Math.cos(a) * (190 + p * 170)} ${560 + Math.sin(a) * (120 + p * 190)}) rotate(${k * 50 + p * 120}) scale(${Math.max(0.001, Math.sin(p * Math.PI)).toFixed(3)})`} d="M0 -16C12 -10 12 10 0 16C-12 10 -12 -10 0 -16Z" fill={k % 2 ? '#5d962c' : '#fff6e2'} />; }))}
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill="#6b3208" opacity={g.o} />)}
      </svg>
    </AbsoluteFill>
  );
};
