import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Low-poly: anjing penjaga robot berjaga di dataran bersalji malam, imbasan laser menyapu tapak. */
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.min(1, Math.max(0, k)))).join(',')})`;
const D = [20, 42, 84], L = [188, 226, 250], OD = [140, 56, 14], OL = [255, 178, 92];
const T: React.FC<{p: string; k: number; o?: boolean}> = ({p, k, o}) => { const c = o ? mix(OD, OL, k) : mix(D, L, k); return <path d={`M${p}Z`} fill={c} stroke={c} strokeWidth={1.4} strokeLinejoin="round" />; };
const R = mulberry32(260);
const FL = Array.from({length: 110}, () => ({x: R() * W, p: R(), k: 1 + Math.floor(R() * 2), r: 2 + R() * 5, d: 20 + R() * 60, q: R()}));
const MT = (seed: number, y: number, h: number, n: number, a: number[], b: number[]) => { const r = mulberry32(seed), pk = Array.from({length: n + 1}, (_, i) => [(i / n) * 2000 - 40, y - (i % 2 ? h * (0.6 + r() * 0.5) : h * r() * 0.25)]), o: {d: string; c: string}[] = []; for (let i = 0; i < n; i++) { const [p, q] = [pk[i], pk[i + 1]], m = [(p[0] + q[0]) / 2, y + 20]; o.push({d: `M${p}L${q}L${m}Z`, c: mix(a, b, i % 2 ? 0.25 : 0.85)}, {d: `M${p}L${m}L${p[0]} ${y + 20}Z`, c: mix(a, b, 0.45)}, {d: `M${q}L${m}L${q[0]} ${y + 20}Z`, c: mix(a, b, i % 2 ? 0.3 : 0.6)}); } return o; };
const M1 = MT(3, 720, 330, 8, [44, 74, 138], [128, 168, 222]), M2 = MT(8, 770, 170, 12, [32, 58, 112], [96, 138, 198]);
const SN = Array.from({length: 13}, (_, i) => Array.from({length: 4}, (_, j) => ({i, j, k: 0.45 + R() * 0.4, dy: R() * 22}))).flat();

export const Y260RobotDog: React.FC = () => {
  const t = useT(), hd = wave(t, 1) * 5, ear = (p: number) => 7 * Math.exp(-((((t * 3 + p) % 1 - 0.5) / 0.09) ** 2)), tail = wave(t, 6) * 11, br = wave(t, 2) * 3, sw = wave(t, 1, 0.12), X = 1290;
  const by = 26 * sw;
  return (
    <AbsoluteFill style={{background: '#14264c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0b1633" /><stop offset="0.6" stopColor="#28508c" /><stop offset="1" stopColor="#6fa3d6" /></linearGradient><linearGradient id="bm" x1="1" x2="0"><stop offset="0" stopColor="#ffb35c" stopOpacity="0.8" /><stop offset="1" stopColor="#ff8a3c" stopOpacity="0.02" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {Array.from({length: 50}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 173) % 460} r={1.4 + (i % 3)} fill="#dff0ff" opacity={0.5 + 0.4 * wave(t, 2, i * 0.17)} />)}
        <path d="M300 110l44 -26l50 6l32 36l-2 50l-34 36l-50 6l-42 -28l-12 -46z" fill="#e9f5ff" /><path d="M344 84l50 6l-40 52zM394 90l32 36l-72 16zM426 126l-2 50l-70 -34z" fill="#c3dcf2" />
        {M1.map((m, i) => <path key={i} d={m.d} fill={m.c} stroke={m.c} />)}{M2.map((m, i) => <path key={i} d={m.d} fill={m.c} stroke={m.c} />)}
        {/* salji berfaset */}
        {SN.map((s, i) => { const x = s.i * 165 - 60, y = 770 + s.j * 82, c = mix([92, 136, 190], [236, 246, 255], s.k + (x > 700 ? 0.08 : 0)); return <g key={i}><path d={`M${x} ${y + s.dy}L${x + 165} ${y - s.dy * 0.4}L${x + 80} ${y + 100}Z`} fill={c} stroke={c} /><path d={`M${x + 165} ${y - s.dy * 0.4}L${x + 245} ${y + 100}L${x + 80} ${y + 100}Z`} fill={mix([92, 136, 190], [236, 246, 255], s.k * 0.8)} stroke={mix([92, 136, 190], [236, 246, 255], s.k * 0.8)} /></g>; })}
        {/* pokok pain */}
        {[[170, 800, 1.2], [330, 780, 0.8], [1780, 800, 1.3], [1650, 772, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-8 0h16v-24h-16z" fill="#2a2140" />{[0, 1, 2].map((k) => <g key={k}><path d={`M0 ${-190 + k * 48}L${-34 - k * 14} ${-104 + k * 40}L0 ${-94 + k * 40}Z`} fill="#dcecfa" /><path d={`M0 ${-190 + k * 48}L${34 + k * 14} ${-104 + k * 40}L0 ${-94 + k * 40}Z`} fill="#6f9cc6" /></g>)}</g>)}
        {/* pancaran imbasan dari mata */}
        <path d={`M${X - 262} ${352 + hd * 1.5}L-40 ${640 + by * 5}L-40 ${900 + by * 5}Z`} fill="url(#bm)" opacity={0.42} /><path d={`M${X - 262} ${352 + hd * 1.5}L-40 ${764 + by * 5}V${778 + by * 5}Z`} fill="#ffd9a0" opacity={0.8} />
        {[0, 1, 2, 3].map((i) => { const u = (t * 3 + i / 4) % 1, x = X - 262 - u * 1050, yc = 352 + ((770 + by * 5) - 352) * u * 0.8, h = 105 * u; return <path key={i} d={`M${x} ${yc - h}L${x - 12} ${yc}L${x} ${yc + h}`} stroke="#ffb35c" strokeWidth={5} fill="none" opacity={Math.sin(Math.PI * u) * 0.7} strokeLinejoin="round" />; })}
        <path d={`M${X - 330} 968L${X - 60} 940L${X + 320} 952L${X + 260} 1000L${X - 180} 1006Z`} fill="#4f7fb4" opacity={0.7} />
        <g transform={`translate(${X} 0)`}>
          {/* ekor */}
          <g transform={`rotate(${tail} 236 560)`}><T p="222 540L300 440L262 570" k={0.55} /><T p="300 440L330 330L318 470" k={0.4} /><T p="300 440L318 470L262 570" k={0.28} /><T p="330 330L300 440L306 380" k={1} o /></g>
          {/* kaki jauh */}
          <T p="-60 640L-10 640L-24 800" k={0.12} /><T p="-60 640L-24 800L-66 790" k={0.18} /><T p="-66 790L-24 800L-40 950" k={0.1} /><T p="-66 790L-40 950L-92 950" k={0.2} /><T p="150 640L230 660L190 790" k={0.12} /><T p="230 660L236 800L190 790" k={0.08} /><T p="190 790L236 800L214 950" k={0.16} /><T p="190 790L214 950L166 950" k={0.2} />
          <g transform={`translate(0 ${br})`}>
            {/* badan */}
            <T p="-140 520L40 480L-20 600" k={0.8} /><T p="40 480L240 520L120 600" k={0.72} /><T p="40 480L120 600L-20 600" k={0.62} /><T p="240 520L262 610L120 600" k={0.42} /><T p="-140 520L-20 600L-130 660" k={0.55} /><T p="-20 600L120 600L60 690" k={0.4} /><T p="-20 600L60 690L-130 660" k={0.32} /><T p="120 600L262 610L200 690" k={0.26} /><T p="120 600L200 690L60 690" k={0.2} />
            <T p="-20 600L30 566L78 600L30 640" k={0.9} o /><circle cx={30} cy={603} r={15} fill="#fff3d9" opacity={0.65 + 0.35 * wave(t, 4)} />
            <T p="-140 520L-196 610L-130 660" k={0.75} /><T p="-196 610L-164 700L-130 660" k={0.45} />
            {/* leher */}
            <T p="-150 540L-196 400L-90 390" k={0.7} /><T p="-150 540L-90 390L-40 500" k={0.42} /><T p="-196 610L-226 440L-150 540" k={0.92} /><T p="-226 440L-196 400L-150 540" k={0.6} /><T p="-216 470L-120 432L-108 462L-206 506" k={0.95} o /><T p="-166 486L-150 478L-144 510L-162 516" k={0.5} o />
            {/* kepala */}
            <g transform={`rotate(${hd} -150 400)`}>
              <T p="-120 260L-92 150L-60 280" k={0.35} /><g transform={`rotate(${ear(0)} -170 270)`}><T p="-196 270L-176 140L-138 262" k={0.8} /><T p="-184 262L-174 176L-154 258" k={0.85} o /></g><g transform={`rotate(${-ear(0.3)} -90 270)`}><T p="-120 262L-84 146L-58 284" k={0.55} /></g>
              <T p="-206 280L-60 280L-120 360" k={0.85} /><T p="-60 280L-60 400L-120 360" k={0.35} /><T p="-60 400L-196 420L-120 360" k={0.45} /><T p="-206 280L-120 360L-236 350" k={0.96} /><T p="-120 360L-196 420L-236 350" k={0.62} />
              <T p="-236 350L-350 372L-230 396" k={0.88} /><T p="-350 372L-346 416L-230 396" k={0.6} /><T p="-346 416L-210 434L-230 396" k={0.36} /><T p="-350 372L-346 416L-366 396" k={0.1} /><T p="-346 422L-216 440L-250 456" k={0.22} />
              <path d="M-272 330L-168 316L-160 350L-250 366Z" fill="#0c1836" /><path d="M-266 335L-172 322L-168 338L-254 352Z" fill="#ff9a3c" opacity={0.75 + 0.25 * wave(t, 6)} /><rect x={-240 + 34 * wave(t, 3)} y={328} width={26} height={16} fill="#fff3d9" transform="rotate(-8 -220 336)" />
            </g>
          </g>
          {/* kaki dekat */}
          <T p="-150 610L-84 620L-110 780" k={0.72} /><T p="-150 610L-110 780L-160 770" k={0.9} /><T p="-160 770L-110 780L-126 930" k={0.6} /><T p="-160 770L-126 930L-168 930" k={0.8} /><T p="-168 930L-126 930L-118 966L-204 966" k={0.45} /><path d="M-136 774l-30 -6l6 -20l30 8z" fill="#ffae5c" />
          <T p="196 560L276 600L236 740" k={0.5} /><T p="196 560L236 740L176 720" k={0.7} /><T p="176 720L236 740L268 830" k={0.4} /><T p="268 830L236 740L286 800" k={0.25} /><T p="236 800L286 806L256 940" k={0.5} /><T p="236 800L256 940L220 940" k={0.65} /><T p="220 940L256 940L262 966L184 966" k={0.4} /><path d="M232 742l30 -4l4 22l-28 4z" fill="#ffae5c" />
        </g>
        {FL.map((f, i) => { const u = (f.p + t * f.k) % 1; return <path key={i} transform={`translate(${f.x + f.d * Math.sin(6.2832 * (u + f.q)) } ${-20 + u * 1120}) rotate(${u * 360})`} d={`M0 ${-f.r}L${f.r} 0L0 ${f.r}L${-f.r} 0Z`} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
