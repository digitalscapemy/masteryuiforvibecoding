import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pointilisme: butir couscous turun membentuk bukit dalam mangkuk gsaa. Semua dilukis dengan titik. */
const CX = 960, RIM = 742, top = (x: number) => { const q = Math.abs(x - CX) / 470; return q > 1 ? 9999 : RIM - 268 * Math.pow(Math.cos((q * Math.PI) / 2), 1.25); };
const bowl = (y: number) => 560 * Math.sqrt(Math.max(0, 1 - Math.pow((y - RIM) / 226, 2) * 0.86));
const pick = (r: () => number, a: string[]) => a[Math.floor(r() * a.length)];
const VEG = [[770, 640, 44, 0], [905, 560, 38, 1], [1040, 575, 42, 2], [1165, 655, 46, 0], [960, 665, 40, 2], [850, 700, 34, 1], [1080, 706, 36, 1], [1235, 708, 28, 2], [690, 712, 28, 2]];
const PAL = [['#e8641f', '#ff8f3a', '#c94812'], ['#5b8c2a', '#8bbb3f', '#36631a'], ['#d93a4a', '#ff7a6b', '#a01f3c']];
const DOTS = (() => {
  const r = mulberry32(88), o: React.ReactElement[] = [], S = 17;
  for (let j = -1; j < H / S + 1; j++) for (let i = -1; i < W / S + 1; i++) {
    const x = (i + (j % 2) * 0.5 + (r() - 0.5) * 0.7) * S, y = (j + (r() - 0.5) * 0.7) * S; let c: string, z = 7.6 + r() * 3.4;
    const v = VEG.find((q) => Math.hypot(x - q[0], (y - q[1]) * 1.15) < q[2]);
    if (y > RIM - 8 && y < RIM + 210 && Math.abs(x - CX) < bowl(y)) {
      const lit = (CX - x) / 560, zig = Math.abs((((x - CX) / 74 + 100) % 1) - 0.5) * 2 * 52 + 770;
      c = y < RIM + 22 ? pick(r, ['#ffe9b8', '#ffd98a', '#f7b85a']) : Math.abs(y - zig) < 15 ? pick(r, ['#ffe3a0', '#ffd070']) : y > 852 && y < 876 ? pick(r, ['#2fa6a0', '#5cc7b8']) : lit > 0.2 ? pick(r, ['#d9562c', '#f0774a', '#e2683b']) : lit > -0.3 ? pick(r, ['#b83c24', '#d14e2c', '#8f2b3a']) : pick(r, ['#7a2242', '#96304a', '#5c1c4c']);
    } else if (v && y < RIM) c = pick(r, PAL[v[3]]);
    else if (y > top(x) && y < RIM + 4) { const sh = (x - CX) / 470 + (y - 560) / 900; c = sh < -0.25 ? pick(r, ['#fff3b8', '#ffe27a', '#ffd04a']) : sh < 0.25 ? pick(r, ['#ffd44f', '#f7b92e', '#ffe58a', '#eaa12a']) : pick(r, ['#d98a2a', '#f0a93a', '#b5653a', '#9a4a6a']); }
    else if (y > 880) { const e = Math.hypot((x - CX - 40) / 660, (y - 965) / 74); c = e < 1 ? pick(r, ['#2c1a56', '#3b2470', '#51307f']) : pick(r, ['#5a3a94', '#7a4fb0', '#9a6ac4', '#46307f', '#c98ab8']); }
    else { const d = Math.hypot(x - CX, (y - 430) * 1.25), f = d / 1050 + (r() - 0.5) * 0.24; c = f < 0.3 ? pick(r, ['#ffb0a0', '#ffc9a8', '#f58fa8', '#ffd9b0']) : f < 0.52 ? pick(r, ['#d873b0', '#f093b0', '#b765c0']) : f < 0.76 ? pick(r, ['#8b57c4', '#a96bcc', '#6b4bb5']) : pick(r, ['#4b3a9e', '#5e49b4', '#36297f', '#7a5ac8']); }
    o.push(<circle key={o.length} cx={+x.toFixed(1)} cy={+y.toFixed(1)} r={+z.toFixed(1)} fill={c} />);
  }
  return o;
})();
const RAIN = (() => { const r = mulberry32(41); return Array.from({length: 170}, () => { const g = (r() + r() + r()) / 1.5 - 1; const x = CX + g * 380; return {x0: CX + g * 150, x, y1: top(x) + 10 + r() * 24, k: 2 + Math.floor(r() * 3), ph: r(), s: 6 + r() * 5, c: pick(r, ['#fff3b8', '#ffe27a', '#ffcf40', '#ffffff'])}; }); })();
const TW = (() => { const r = mulberry32(52); return Array.from({length: 150}, () => ({x: r() * W, y: r() * 860, s: 6 + r() * 6, ph: r(), k: 1 + Math.floor(r() * 3), c: pick(r, ['#ffd9b0', '#ffb0d0', '#c9a0ff', '#8fd0ff'])})); })();
const ST = (() => { const r = mulberry32(63); return Array.from({length: 90}, () => ({x: CX + (r() - 0.5) * 620, ph: r(), s: 5 + r() * 8, d: (r() - 0.5) * 120})); })();

export const M062CouscousRain: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#43337f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', willChange: 'transform'}}>{DOTS}</svg>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        {TW.map((d, i) => { const a = 0.5 + 0.5 * wave(t, d.k, d.ph); return <circle key={i} cx={d.x} cy={d.y} r={d.s * a} fill={d.c} opacity={d.y > top(d.x) || d.y > RIM ? 0 : 0.75 * a} />; })}
        {ST.map((s, i) => { const p = (t * 1 + s.ph) % 1; return <circle key={i} cx={s.x + s.d * p + Math.sin(p * TAU * 2 + s.ph * 9) * 18} cy={620 - p * 480} r={s.s * Math.sin(p * Math.PI)} fill="#fff0e0" opacity={0.55} />; })}
        {RAIN.map((g, i) => { const p = (t * g.k + g.ph) % 1, f = Math.min(1, p / 0.62), y = -30 + (g.y1 + 30) * f * f, fade = p > 0.8 ? 1 - (p - 0.8) / 0.2 : 1; return <circle key={i} cx={g.x0 + (g.x - g.x0) * f} cy={y} r={g.s * (0.3 + 0.7 * fade)} fill={g.c} opacity={fade} />; })}
      </svg>
    </AbsoluteFill>
  );
};
