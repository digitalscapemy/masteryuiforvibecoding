import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Krayon: kura-kura dengan tempurung peti data; tebuan merah menyerang, kepala dan kaki masuk, tebuan melantun, keluar semula. */
const R = mulberry32(2641), ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
// arsiran krayon: satu laluan panjang goresan condong
const hatch = (x0: number, y0: number, w: number, h: number, n: number, l: number, a = -0.7) => Array.from({length: n}, () => { const x = x0 + R() * w, y = y0 + R() * h, q = l * (0.5 + R()), b = a + (R() - 0.5) * 0.25; return `M${x.toFixed(0)} ${y.toFixed(0)}q${(Math.cos(b) * q * 0.5 + R() * 5).toFixed(0)} ${(Math.sin(b) * q * 0.5).toFixed(0)} ${(Math.cos(b) * q).toFixed(0)} ${(Math.sin(b) * q).toFixed(0)}`; }).join('');
const SKY = hatch(-40, 0, 2000, 760, 520, 150, -0.35), SKY2 = hatch(-40, 0, 2000, 760, 260, 120, -0.5), GR = hatch(-40, 760, 2000, 330, 520, 90, -1.2), GR2 = hatch(-40, 790, 2000, 300, 300, 70, -1.3), SH = hatch(-430, -420, 880, 460, 330, 90), SH2 = hatch(-430, -420, 880, 460, 200, 70, -0.9), SK = hatch(-600, -200, 1200, 420, 340, 50), HL = hatch(-40, 560, 2000, 300, 260, 90, -0.9);
const DOME = 'M-392 0C-404 -210 -230 -396 0 -398C232 -396 408 -208 394 0C260 40 -258 40 -392 0Z';
// kepingan tempurung: baris atas, tengah, bawah
const PL: {d: string; x: number; y: number}[] = [
  {d: 'M-92 -372L92 -372L128 -262L0 -204L-128 -262Z', x: 0, y: -298}, {d: 'M-112 -366L-146 -256L-270 -226L-262 -290Q-196 -350 -112 -366Z', x: -196, y: -282}, {d: 'M112 -366L146 -256L270 -226L264 -290Q196 -350 112 -366Z', x: 196, y: -282},
  {d: 'M-138 -244L-12 -188V-84L-128 -40L-226 -106L-220 -212Z', x: -124, y: -140}, {d: 'M138 -244L12 -188V-84L128 -40L226 -106L220 -212Z', x: 124, y: -140}, {d: 'M-240 -210L-246 -98L-346 -58L-376 -100Q-362 -160 -290 -250Z', x: -306, y: -146}, {d: 'M240 -210L246 -98L346 -58L378 -100Q362 -160 290 -250Z', x: 308, y: -146},
];
const FLW = Array.from({length: 26}, (_, i) => ({x: 30 + ((i * 397) % 1860), y: 900 + ((i * 71) % 160), s: 0.7 + R() * 0.7, c: ['#f7a6c1', '#fff3d0', '#ffd45c', '#b9a5f0'][i % 4], p: R()}));
const WSP = [{a: -2.5, h: 0.3}, {a: -1.95, h: 0.36}, {a: -1.35, h: 0.43}, {a: -0.75, h: 0.5}];

export const Y264TortoiseVault: React.FC = () => {
  const t = (useT() + 0.9) % 1, hide = ss((t - 0.2) / 0.07) * (1 - ss((t - 0.68) / 0.16)), X = 1170, Y = 800, o = 1 - hide, br = 4 * wave(t, 2) * o;
  const leg = (x: number, k: number, c: string) => <path d={`M${x - 58} -20Q${x - 66} ${70 - 66 * hide} ${x - 58 + 4 * wave(t, 1, k) * o} ${128 - 108 * hide}H${x + 62}Q${x + 74} ${60 - 60 * hide} ${x + 62} -20Z`} fill={c} />;
  return (
    <AbsoluteFill style={{background: '#cfe9e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="d"><path d={DOME} /></clipPath><clipPath id="g"><path d="M0 780Q480 730 960 772T1920 756V1080H0Z" /></clipPath><clipPath id="hl"><path d="M0 700Q260 560 560 690Q900 590 1240 680Q1560 560 1920 660V860H0Z" /></clipPath><radialGradient id="gl"><stop offset="0" stopColor="#7dffc4" stopOpacity="0.9" /><stop offset="1" stopColor="#7dffc4" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="#bfe3ea" /><path d={SKY} stroke="#e6f6f2" strokeWidth={13} strokeLinecap="round" opacity={0.6} /><path d={SKY2} stroke="#8fcbdc" strokeWidth={9} strokeLinecap="round" opacity={0.4} />
        <path d="M0 700Q260 560 560 690Q900 590 1240 680Q1560 560 1920 660V860H0Z" fill="#9ccbb0" /><g clipPath="url(#hl)"><path d={HL} stroke="#7fb59a" strokeWidth={9} strokeLinecap="round" opacity={0.7} /></g>
        <path d="M0 780Q480 730 960 772T1920 756V1080H0Z" fill="#79b65f" /><g clipPath="url(#g)"><path d={GR} stroke="#5f9d4c" strokeWidth={8} strokeLinecap="round" opacity={0.75} /><path d={GR2} stroke="#a3d47c" strokeWidth={6} strokeLinecap="round" opacity={0.8} /></g>
        {/* cendawan */}
        {[[330, 868, 1], [420, 890, 0.65], [1790, 872, 0.85]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 1, i * 0.3)})`}><path d="M-20 0Q-14 -50 -18 -84H20Q14 -50 24 0Z" fill="#fff3dc" /><path d="M-78 -76Q-66 -158 0 -160Q70 -156 80 -76Q0 -56 -78 -76Z" fill="#e58a5a" />{[[-38, -100, 11], [4, -128, 14], [40, -96, 10]].map(([a, b, r], j) => <circle key={j} cx={a} cy={b} r={r} fill="#fff3dc" />)}</g>)}
        <ellipse cx={X} cy={Y + 134} rx={470} ry={34} fill="#3f7a3a" opacity={0.55} />
        <g transform={`translate(${X} ${Y + 42 * hide})`}>
          {/* ekor, kaki belakang, kepala (menghadap kiri) */}
          <path d={`M372 -10Q${450 - 90 * hide} 6 ${470 - 100 * hide} ${46 - 40 * hide}Q420 40 366 26Z`} fill="#b58b52" />
          {leg(-190, 0.2, '#a37a44')}{leg(200, 0.6, '#a37a44')}
          <g transform={`translate(${300 * hide} ${-8 * hide + br})`}><path d="M-330 -70Q-420 -130 -452 -176Q-500 -236 -574 -214Q-650 -190 -642 -124Q-632 -66 -560 -66Q-508 -64 -476 -24Q-430 34 -330 24Z" fill="#c79c60" /><path d="M-640 -116Q-600 -92 -548 -106" stroke="#7a5628" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M-588 -168m-15 0a15 ${wave(t, 3, 0.1) > 0.97 ? 3 : 16} 0 1 0 30 0a15 ${wave(t, 3, 0.1) > 0.97 ? 3 : 16} 0 1 0 -30 0`} fill="#33241a" /><circle cx={-594} cy={-174} r={5} fill="#fff" /><path d="M-452 -120q18 12 14 34M-420 -84q18 12 12 36M-490 -196q20 8 26 26" stroke="#9a7038" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-540} cy={-128} r={17} fill="#eba06e" opacity={0.75} /></g>
          {leg(-280, 0, '#c79c60')}{leg(290, 0.45, '#c79c60')}{[-316, -286, -256, 254, 284, 314].map((x) => <path key={x} d={`M${x} ${122 - 108 * hide}v-14`} stroke="#fff3dc" strokeWidth={14} strokeLinecap="round" opacity={o} />)}
          <g opacity={0}><path d={SK} /></g>
          <g transform={`translate(0 ${br * 0.6})`}>
            <path d={DOME} fill="#2f6f73" /><g clipPath="url(#d)"><path d={SH} stroke="#24595e" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
              {PL.map((p, i) => { const k = Math.max(0, Math.sin(TAU * (t * 2 - i / 7))) ** 4, gl = Math.min(1, k * 0.7 + hide * 0.75); return <g key={i}><path d={p.d} fill="#4fa39b" stroke="#1f4c52" strokeWidth={9} strokeLinejoin="round" /><path d={p.d} fill="#8df0bd" opacity={0.75 * gl} /></g>; })}
              <path d={SH2} stroke="#d2fff0" strokeWidth={5} strokeLinecap="round" opacity={0.25} /></g>
            {/* ikon pada kepingan: roda peti dan server */}
            <g transform="translate(0 -292)"><circle r={62} fill="url(#gl)" opacity={0.3 + 0.6 * hide} /><circle r={42} fill="#f3d27a" stroke="#1f4c52" strokeWidth={8} /><g transform={`rotate(${180 * hide})`}>{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -30V30" stroke="#1f4c52" strokeWidth={8} strokeLinecap="round" />)}</g><circle r={12} fill="#1f4c52" /></g>
            {[[-124, -142], [124, -142]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[-1, 0, 1].map((j) => <g key={j}><rect x={-52} y={j * 34 - 13} width={104} height={27} rx={6} fill="#1f4c52" /><path d={`M-40 ${j * 34}H4`} stroke="#8fd3c6" strokeWidth={6} strokeLinecap="round" /><circle cx={34} cy={j * 34} r={7} fill="#ffd45c" opacity={0.6 + 0.4 * wave(t, 3, i * 0.4 + j * 0.3)} /></g>)}</g>)}
            <path d="M-412 -8C-260 40 260 40 414 -8L402 40C260 84 -260 84 -400 40Z" fill="#d7a955" stroke="#7a5628" strokeWidth={8} strokeLinejoin="round" />{Array.from({length: 11}, (_, i) => { const x = -330 + i * 66; return <path key={i} d={`M${x} ${40 - (x / 380) ** 2 * 26 - 12}v30`} stroke="#7a5628" strokeWidth={7} strokeLinecap="round" />; })}
          </g>
        </g>
        {/* tebuan */}
        {WSP.map((w, i) => { const d = t - w.h, e = d < 0 ? ss(-d / 0.26) : ss(d / 0.3), L = 440 + 1050 * e, bx = X + Math.cos(w.a) * L * 0.98, by = Y - 60 + Math.sin(w.a) * (380 + 900 * e) + 16 * wave(t, 8, i * 0.3), dir = Math.cos(w.a) > 0 ? -1 : 1, sp = d > 0 && d < 0.3 ? d * 2600 : 0, hit = Math.exp(-((d / 0.014) ** 2)); if (d < -0.26 || d > 0.3) return null; return <g key={i}>{hit > 0.05 ? <g transform={`translate(${X + Math.cos(w.a) * 405} ${Y - 30 + Math.sin(w.a) * 352})`} opacity={hit}>{Array.from({length: 9}, (_, j) => <path key={j} transform={`rotate(${j * 40})`} d="M0 -34V-72" stroke="#fff6cf" strokeWidth={12} strokeLinecap="round" />)}</g> : null}<g transform={`translate(${bx} ${by}) scale(${dir} 1) rotate(${d > 0 ? sp : 14})`}><ellipse cx={-6} cy={-34} rx={16} ry={36 + 10 * wave(t, 60, i * 0.2)} fill="#fff" opacity={0.75} transform="rotate(-24)" /><ellipse cx={-26} cy={-30} rx={13} ry={28} fill="#fff" opacity={0.6} transform="rotate(-44)" /><path d="M-56 4Q-34 -26 8 -20Q26 0 8 18Q-30 26 -56 4Z" fill="#d8393f" /><path d="M-32 -16L-28 20M-12 -21L-9 21" stroke="#4a1420" strokeWidth={9} strokeLinecap="round" /><path d="M-56 4L-78 8L-55 11Z" fill="#4a1420" /><circle cx={24} cy={-3} r={19} fill="#4a1420" /><circle cx={30} cy={-7} r={6} fill="#fff" /></g></g>; })}
        {FLW.map((f, i) => <g key={i} transform={`translate(${f.x} ${f.y}) scale(${f.s}) rotate(${5 * wave(t, 1, f.p)})`}><path d="M0 0Q4 -26 0 -44" stroke="#3f7a3a" strokeWidth={7} fill="none" strokeLinecap="round" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`translate(0 -52) rotate(${a})`} cy={-12} rx={8} ry={12} fill={f.c} />)}<circle cy={-52} r={7} fill="#e58a5a" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
