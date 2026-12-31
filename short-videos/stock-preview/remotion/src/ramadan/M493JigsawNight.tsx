import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Puzzle jigsaw di atas meja: kepingan terangkat, berpusing dan masuk ke tempat membentuk kampung malam bulan sabit. */
const NX = 6, NY = 4, P = 196, X0 = 120, Y0 = 148, IW = NX * P, IH = NY * P;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * q * (q * (6 * q - 15) + 10); };
const R0 = mulberry32(61);
const HE = Array.from({length: NY + 1}, () => Array.from({length: NX}, () => ({s: R0() > 0.5 ? 1 : -1, o: (R0() - 0.5) * 0.1}))), VE = Array.from({length: NY}, () => Array.from({length: NX + 1}, () => ({s: R0() > 0.5 ? 1 : -1, o: (R0() - 0.5) * 0.1})));
/** Tepi dari (0,0) ke (1,0), tonjolan ke -y jika s=1; dipeta oleh f. */
const edge = (f: (u: number, v: number) => string, s: number, o: number) => { const m = 0.5 + o, k = -s; return `C${f(m - 0.22, 0.03 * k)} ${f(m - 0.02, 0.02 * k)} ${f(m - 0.09, 0.09 * k)}C${f(m - 0.19, 0.17 * k)} ${f(m - 0.12, 0.27 * k)} ${f(m, 0.27 * k)}C${f(m + 0.12, 0.27 * k)} ${f(m + 0.19, 0.17 * k)} ${f(m + 0.09, 0.09 * k)}C${f(m + 0.02, 0.02 * k)} ${f(m + 0.22, 0.03 * k)} ${f(1, 0)}`; };
const F = (u: number, v: number) => `${(u * P).toFixed(1)} ${(v * P).toFixed(1)}`;
const PC = Array.from({length: NX * NY}, (_, id) => {
  const i = id % NX, j = Math.floor(id / NX), T = HE[j][i], B = HE[j + 1][i], L = VE[j][i], Rr = VE[j][i + 1];
  let d = 'M0 0';
  d += j === 0 ? `L${F(1, 0)}` : edge((u, v) => F(u, v), T.s, T.o);
  d += i === NX - 1 ? `L${F(1, 1)}` : edge((u, v) => F(1 - v, u), Rr.s, Rr.o);
  d += j === NY - 1 ? `L${F(0, 1)}` : edge((u, v) => F(1 - u, 1 - v), -B.s, -B.o);
  d += i === 0 ? 'Z' : edge((u, v) => F(v, 1 - u), -L.s, -L.o) + 'Z';
  const r = mulberry32(id * 13 + 5); let sx = 1500 + r() * 300, sy = 90 + r() * 760; if (id % 3 === 1) { sx = 200 + r() * 1300; sy = r() > 0.5 ? -40 - r() * 60 : 900 + r() * 60; }
  return {id, i, j, d, sx, sy, a: (r() - 0.5) * 220, o: r()};
});
const ORD = PC.map((p) => p.id).sort((a, b) => (PC[a].i + PC[a].j * 0.7 + PC[a].o * 1.8) - (PC[b].i + PC[b].j * 0.7 + PC[b].o * 1.8)), RK = ORD.reduce<number[]>((o, id, k) => { o[id] = k; return o; }, []);
const GR = (() => { const r = mulberry32(2); return Array.from({length: 7}, (_, k) => ({c: ['#b57b4a', '#bd8553', '#ad7343', '#c28c5a'][k % 4], l: Array.from({length: 12}, () => { const y = r() * 160, a = (r() - 0.5) * 16; return `M0 ${y}C600 ${y + a} 1300 ${y - a} 1920 ${y + a * 0.5}`; }).join('')})); })();
const ST = (() => { const r = mulberry32(44); return Array.from({length: 60}, () => ({x: r() * IW, y: r() * 430, s: 1.6 + r() * 3.4})); })();

export const M493JigsawNight: React.FC = () => {
  const t = (useT() + 0.56) % 1;
  const pal = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0f2f3f"><path d="M-9 0C-2 -110 4 -190 22 -268L34 -265C20 -180 12 -100 11 0Z" />{[-185, -155, -122, -90, -58, -28, 4].map((a) => <path key={a} transform={`translate(28 -266) rotate(${a})`} d="M0 -4C44 -36 96 -24 134 28C88 4 44 0 0 8Z" />)}</g>;
  const hs = (x: number, y: number, s: number, c: string) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-80 0V-70H80V0Z" fill={c} /><path d="M-108 -66L-58 -140H58L108 -66Z" fill="#7a2f3a" /><path d="M-108 -66L-58 -140H-40L-84 -66Z" fill="#a84a50" /><path d="M-56 -14V-52H-24V-14ZM24 -14V-52H56V-14Z" fill="#ffd36e" /><path d="M-14 0V-52H14V0Z" fill="#5b2420" /><path d="M-70 0V26M0 0V26M70 0V26" stroke="#5b2420" strokeWidth={9} /></g>;
  return (
    <AbsoluteFill style={{background: '#b57b4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14205a" /><stop offset=".55" stopColor="#3b4a9a" /><stop offset=".85" stopColor="#c77f9e" /><stop offset="1" stopColor="#ffc08a" /></linearGradient>
          <radialGradient id="mn"><stop offset="0" stopColor="#fff2c0" stopOpacity=".6" /><stop offset="1" stopColor="#fff2c0" stopOpacity="0" /></radialGradient>
          <radialGradient id="li" cx=".25" cy=".1" r="1.1"><stop offset="0" stopColor="#fff0cc" stopOpacity=".42" /><stop offset=".5" stopColor="#fff0cc" stopOpacity="0" /><stop offset="1" stopColor="#2b1206" stopOpacity=".5" /></radialGradient>
          <g id="pic"><rect x={-60} y={-60} width={IW + 120} height={IH + 120} fill="url(#sk)" />{ST.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s})`} d="M0 -2.500L.7 -.7L2.500 0L.7 .7L0 2.500L-.7 .7L-2.500 0L-.7 -.7Z" fill="#fff6d8" />)}
            <circle cx={840} cy={190} r={260} fill="url(#mn)" /><path transform="translate(840 190)" d="M28 -122A126 126 0 1 0 120 68A102 102 0 1 1 28 -122Z" fill="#fff0b8" />
            <path d="M-60 560Q160 420 420 520T900 470T1260 520V860H-60Z" fill="#54549a" /><path d="M-60 640Q300 540 640 610T1260 590V860H-60Z" fill="#2f5a7a" />
            <g transform="translate(560 612)"><path d="M-120 0V-90H120V0Z" fill="#f1e4d6" /><path d="M-134 -88H134V-102H-134Z" fill="#e9b04a" /><path d="M-76 -102C-92 -180 -28 -206 0 -262C28 -206 92 -180 76 -102Z" fill="#2fa098" /><path d="M0 -262V-284" stroke="#e9b04a" strokeWidth={6} /><circle cy={-292} r={8} fill="#e9b04a" /><path d="M-172 0V-210H-146V0ZM146 0V-210H172V0Z" fill="#f1e4d6" /><path d="M-178 -210L-159 -262L-140 -210ZM140 -210L159 -262L178 -210Z" fill="#2fa098" /><path d="M-24 0V-42Q-24 -62 0 -76Q24 -62 24 -42V0Z" fill="#ffd36e" />{[-78, 78].map((x) => <path key={x} d={`M${x - 14} -20V-48Q${x} -70 ${x + 14} -48V-20Z`} fill="#ffd36e" />)}</g>
            <path d="M-60 690Q260 610 600 680T1260 650V860H-60Z" fill="#1f4a52" />{hs(250, 700, 1.1, '#c98a5a')}{hs(960, 690, 1.2, '#d99a62')}<path d="M520 860Q590 760 560 680H600Q640 770 760 860Z" fill="#e2b878" opacity={0.85} />{pal(80, 740, 1.15)}{pal(1110, 740, 1.25)}{pal(430, 730, 0.75)}
            <path d="M-60 760Q400 710 760 770T1260 740V860H-60Z" fill="#12353f" />{[150, 340, 720, 860, 1060].map((x, i) => <g key={i}><path d={`M${x} 784V730`} stroke="#0b1f2a" strokeWidth={6} /><circle cx={x} cy={724} r={34} fill="url(#mn)" /><circle cx={x} cy={724} r={9} fill="#ffe08a" /></g>)}</g>
          {PC.map((p) => <clipPath key={p.id} id={'j' + p.id}><path d={p.d} /></clipPath>)}
        </defs>
        {GR.map((g, k) => <g key={k} transform={`translate(0 ${k * 160})`}><rect width={W} height={160} fill={g.c} /><path d={g.l} stroke="#6b3f1e" strokeWidth={2} fill="none" opacity={0.26} /><path d="M0 1H1920" stroke="#4a280f" strokeWidth={4} opacity={0.6} /></g>)}
        <rect width={W} height={H} fill="url(#li)" />
        <rect x={X0 - 26} y={Y0 - 26} width={IW + 52} height={IH + 52} rx={10} fill="#2b1206" opacity={0.3} transform="translate(8 12)" /><rect x={X0 - 26} y={Y0 - 26} width={IW + 52} height={IH + 52} rx={10} fill="#7a4524" /><rect x={X0 - 5} y={Y0 - 5} width={IW + 10} height={IH + 10} fill="#dcc3a0" /><g stroke="#b99870" strokeWidth={2.5} fill="none" opacity={0.7}>{PC.map((p) => <path key={p.id} d={p.d} transform={`translate(${X0 + p.i * P} ${Y0 + p.j * P})`} />)}</g>
        {PC.map((p) => { const k = RK[p.id], t0 = 0.05 + k * 0.0165, t1 = 0.7 + ((k * 7) % 24) * 0.0068, a = sm((t - t0) / 0.1), b = sm((t - t1) / 0.13), q = a * (1 - b), li = Math.sin(Math.PI * a) + Math.sin(Math.PI * b), sn = Math.exp(-(((t - t0 - 0.1) / 0.012) ** 2)); return {...p, q, li, sn}; }).sort((a, b) => a.li - b.li || a.q - b.q).map((p) => {
          const hx = X0 + p.i * P + P / 2, hy = Y0 + p.j * P + P / 2, x = p.sx + (hx - p.sx) * p.q, y = p.sy + (hy - p.sy) * p.q - p.li * 34, r = p.a * (1 - p.q), s = 1 + p.li * 0.17, sh = 5 * (1 - p.q) + p.li * 34;
          return <g key={p.id}><g transform={`translate(${x + sh * 0.8} ${y + sh * 1.2 + p.li * 34}) rotate(${r}) scale(${s}) translate(${-P / 2} ${-P / 2})`}><path d={p.d} fill="#1c0b04" opacity={p.q > 0.999 ? 0 : 0.34 - p.li * 0.12} /></g><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(${-P / 2} ${-P / 2})`}><g clipPath={`url(#j${p.id})`}><use href="#pic" x={-p.i * P} y={-p.j * P} /></g><path d={p.d} fill="#fff" opacity={0.28 * p.sn} /><path d={p.d} fill="none" stroke="#0b1430" strokeWidth={2.6} opacity={0.5} /><path d={p.d} fill="none" stroke="#fff" strokeWidth={2} opacity={0.35} transform="translate(-1.5 -1.5)" /></g></g>;
        })}
        <rect width={W} height={H} fill="#ffdca8" opacity={0.02 + 0.015 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
