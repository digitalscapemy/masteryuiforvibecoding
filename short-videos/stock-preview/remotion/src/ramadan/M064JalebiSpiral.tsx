import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Risograph dua dakwat: corong melukis pilin jalebi dalam minyak. */
const CX = 700, CY = 540, N = 5;
const POS = Array.from({length: N}, (_, i) => { const a = (i / N) * TAU - Math.PI / 2; return [Math.cos(a) * 268, Math.sin(a) * 268, i * 1.1]; });
const sp = (f: number, a0: number) => { const e = Math.sqrt(f), a = a0 + e * 3.1 * TAU, r = 12 + e * 112; return [Math.cos(a) * r, Math.sin(a) * r]; };
const D = POS.map((p) => { let d = ''; for (let i = 0; i <= 130; i++) { const q = sp((i / 130) ** 2, p[2]); d += `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`; } const q = sp(1, p[2]); return d + `L${(-q[0] * 0.92).toFixed(1)} ${(-q[1] * 0.92).toFixed(1)}`; });
const LEN = POS.map((p) => { let l = 0, a = sp(0, p[2]); for (let i = 1; i <= 130; i++) { const b = sp((i / 130) ** 2, p[2]); l += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; } const main = l, q = sp(1, p[2]); return {main, all: main + Math.hypot(q[0], q[1]) * 1.92}; });
const at = (i: number, l: number) => { const L = LEN[i], p = POS[i]; if (l > L.main) { const f = (l - L.main) / (L.all - L.main), q = sp(1, p[2]); return [q[0] * (1 - 1.92 * f), q[1] * (1 - 1.92 * f)]; } let s = 0, a = sp(0, p[2]); for (let k = 1; k <= 130; k++) { const b = sp((k / 130) ** 2, p[2]), d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s + d >= l) { const f = (l - s) / d; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; } s += d; a = b; } return a; };
const sm = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const HT = (() => { const o: [number, number, number][] = []; for (let y = -480; y <= 480; y += 20) for (let x = -480; x <= 480; x += 20) { const X = x * 0.966 - y * 0.259, Y = x * 0.259 + y * 0.966, d = Math.hypot(X, Y); if (d < 462) o.push([X, Y, 1.5 + 8 * Math.pow(Math.max(0, (X + Y) / 900 + 0.36), 1.2)]); } return o; })();
const BUB = (() => { const r = mulberry32(70); return Array.from({length: 70}, () => { const a = r() * TAU, d = 60 + Math.sqrt(r()) * 390; return {x: Math.cos(a) * d, y: Math.sin(a) * d, s: 5 + r() * 13, k: 2 + Math.floor(r() * 3), ph: r()}; }); })();
const GR = (() => { const r = mulberry32(81); return Array.from({length: 500}, () => ({x: r() * W, y: r() * H, r: 0.8 + r() * 2.2, k: r() > 0.5})); })();
const HTS = HT.map((h, i) => <circle key={i} cx={h[0].toFixed(1)} cy={h[1].toFixed(1)} r={h[2].toFixed(1)} fill="#f0457e" />);
const GRS = GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.k ? '#fbf1de' : '#f0457e'} opacity={g.k ? 0.6 : 0.22} />);

export const M064JalebiSpiral: React.FC = () => {
  const t = useT(), u = (t * N + 0.55) % N, cur = Math.floor(u), f = u - cur, dr = Math.min(1, f / 0.78);
  const tip = at(cur, dr * LEN[cur].all), nx = (cur + 1) % N, st = at(nx, 0), mv = sm((f - 0.78) / 0.22);
  const nxp = [POS[cur][0] + tip[0] + (POS[nx][0] + st[0] - POS[cur][0] - tip[0]) * mv, POS[cur][1] + tip[1] + (POS[nx][1] + st[1] - POS[cur][1] - tip[1]) * mv];
  const lift = Math.sin(mv * Math.PI) * 34;
  return (
    <AbsoluteFill style={{background: '#fbf1de'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <g style={{mixBlendMode: 'multiply'}}>
          <path d="M0 0H1920V90C1500 150 1300 40 900 96C500 150 300 60 0 120Z" fill="#ffd23f" opacity={0.55} />
          <g transform={`translate(${CX} ${CY})`}><circle r={520} fill="none" stroke="#f0457e" strokeWidth={34} /><circle r={466} fill="#ffd23f" /><g>{HTS}</g>
            <path d="M488 -60H760Q790 -60 790 0Q790 60 760 60H488Z" fill="#f0457e" /><circle cx={742} cy={0} r={17} fill="#fbf1de" /></g>
        </g>
        <g transform={`translate(${CX} ${CY})`}>
          {BUB.map((b, i) => { const p = (t * b.k + b.ph) % 1; return <circle key={i} cx={b.x} cy={b.y} r={b.s * p} fill="none" stroke="#fbf1de" strokeWidth={4 * (1 - p)} />; })}
          {POS.map((p, i) => { const age = (((u - i) % N) + N) % N; let a = 0, b = 0; const L = LEN[i].all; if (age < 0.78) b = (age / 0.78) * L; else b = L; if (age > 4.05) a = sm((age - 4.05) / 0.85) * L; if (b - a < 1) return null; const dash = `0 ${a} ${b - a} ${L * 2}`;
            return <g key={i} transform={`translate(${p[0]} ${p[1]})`}>
              <path d={D[i]} transform="translate(12 13)" stroke="#f0457e" strokeWidth={33} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} style={{mixBlendMode: 'multiply'}} />
              <path d={D[i]} stroke="#ff7a1a" strokeWidth={31} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />
              <path d={D[i]} transform="translate(-4 -5)" stroke="#ffe08a" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} /></g>; })}
          {/* corong kain */}
          <g transform={`translate(${nxp[0]} ${nxp[1] - lift})`}>
            <path d="M14 16L150 -160Q300 -250 330 -110Q340 0 190 -6Z" fill="#f0457e" opacity={0.35} transform={`translate(${20 + lift} ${30 + lift})`} style={{mixBlendMode: 'multiply'}} />
            <path d="M-6 -4L88 -190Q180 -330 292 -246Q370 -150 214 -84L10 10Z" fill="#fbf1de" stroke="#d92f68" strokeWidth={7} strokeLinejoin="round" />
            <path d="M20 -20L128 -208M30 -10L236 -190M60 -40Q150 -110 262 -224" stroke="#d92f68" strokeWidth={5} fill="none" /><path d="M176 -282Q250 -190 246 -110" stroke="#ff7a1a" strokeWidth={22} fill="none" />
            <path d="M286 -248Q330 -330 380 -300Q360 -260 400 -236Q350 -210 300 -222Z" fill="#ff7a1a" stroke="#d92f68" strokeWidth={6} strokeLinejoin="round" />
            <path d="M-10 0L18 -46L40 -30L8 12Z" fill="#ff7a1a" stroke="#d92f68" strokeWidth={5} strokeLinejoin="round" /></g>
        </g>
        {GRS}
      </svg>
    </AbsoluteFill>
  );
};
