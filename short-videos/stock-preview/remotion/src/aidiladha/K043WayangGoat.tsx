import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Wayang kulit: kambing berukir berengsel bergerak di kelir, bayang bergoyang mengikut api blencong. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const Fil: React.FC<{d: string}> = ({d}) => <path d={d} fill="none" stroke="#ffd58a" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />;
const DK = '#1d0b06', SK = '#4a1c0c';
export const K043WayangGoat: React.FC = () => {
  const t = useT(), fl = 0.9 + 0.05 * wave(t, 7) + 0.05 * wave(t, 11, 0.3), step = (p: number) => wave(t, 4, p), X = 580 + wave(t, 1) * 60, hop = Math.abs(wave(t, 4)) * 9;
  const leg = (x: number, y: number, p: number, back: boolean) => { const a = step(p) * 24, b = (back ? -12 : 10) + Math.max(0, wave(t, 4, p + 0.2)) * (back ? -34 : 34); return <g transform={`translate(${x} ${y}) rotate(${f1(a)})`}><path d="M-34 -30C-10 -50 24 -44 34 -20C30 40 22 90 16 138H-14C-18 90 -34 30 -34 -30Z" fill={SK} stroke={DK} strokeWidth={7} /><Fil d="M-14 -8C2 -22 18 -14 14 4C8 16 -6 10 -2 0M-4 34L10 46L-2 60L8 74L0 88M-2 104H8" /><g transform={`translate(0 134) rotate(${f1(b)})`}><path d="M-16 -10H16L13 118L26 142H-22L-13 118Z" fill={SK} stroke={DK} strokeWidth={7} /><Fil d="M0 14V34M-6 48H6M0 60V84M-5 98H6" /><circle r={7} fill="#ffd58a" /></g><circle cy={-4} r={9} fill="#ffd58a" /><circle cy={-4} r={4} fill={DK} /></g>; };
  const goat = (
    <g>
      <path d="M-20 -60V330M470 -250L410 330" stroke={DK} strokeWidth={9} strokeLinecap="round" />
      {leg(-150, 60, 0.5, true)}{leg(190, 50, 0.25, false)}
      <g transform={`rotate(${wave(t, 4) * 14} -236 -60)`}><path d="M-230 -40C-300 -70 -330 -150 -300 -210C-280 -180 -262 -190 -262 -226C-226 -190 -210 -120 -204 -70Z" fill={SK} stroke={DK} strokeWidth={7} /><Fil d="M-240 -70C-276 -100 -290 -140 -288 -170M-226 -86C-244 -120 -250 -150 -248 -186" /></g>
      <path d="M-250 -60C-220 -130 -120 -130 0 -124C80 -122 150 -150 220 -190C280 -170 290 -60 262 20C230 90 100 96 -20 92C-120 92 -220 90 -250 20Z" fill={SK} stroke={DK} strokeWidth={8} />
      {/* ukiran badan */}
      <Fil d="M-190 -40C-150 -90 -90 -80 -84 -36C-84 0 -130 8 -140 -20C-142 -38 -118 -44 -112 -28" /><Fil d="M-40 -90C0 -100 40 -76 34 -34C26 4 -26 2 -28 -30C-26 -52 4 -54 6 -34" /><Fil d="M90 -94C140 -116 190 -96 190 -50C188 -4 128 0 122 -34C122 -58 154 -62 158 -40" />
      {Array.from({length: 13}, (_, i) => <g key={i}><path d={`M${-210 + i * 36} 40L${-194 + i * 36} 56L${-210 + i * 36} 72L${-226 + i * 36} 56Z`} fill="#ffd58a" />{i < 12 && <circle cx={-192 + i * 36} cy={26} r={5} fill="#ffd58a" />}</g>)}{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-196 + i * 34} ${-104 + (i > 7 ? -(i - 7) * 12 : 0)}q8 12 18 0`} stroke="#ffd58a" strokeWidth={4} fill="none" />)}
      {leg(-190, 70, 0, true)}{leg(160, 66, 0.75, false)}
      <g transform={`rotate(${f1(wave(t, 2, 0.1) * 9)} 240 -110)`}>
        <path d="M170 -90C200 -190 250 -270 300 -330L390 -260C360 -190 330 -90 280 -10Z" fill={SK} stroke={DK} strokeWidth={8} /><Fil d="M216 -110C246 -100 266 -80 270 -52M232 -156C266 -144 288 -122 296 -92M254 -200C288 -188 312 -168 322 -138M280 -244C310 -234 332 -218 344 -190" />
        <path d="M300 -330C280 -420 210 -470 140 -470C190 -440 224 -400 240 -330Z" fill={SK} stroke={DK} strokeWidth={7} /><path d="M330 -340C330 -440 270 -510 190 -530C244 -486 270 -430 276 -340Z" fill={SK} stroke={DK} strokeWidth={7} />{[0, 1, 2, 3, 4].map((i) => <Fil key={i} d={`M${306 - i * 14} ${-372 - i * 28}L${280 - i * 12} ${-366 - i * 26}`} />)}
        <path d="M286 -350C340 -372 400 -340 450 -290C480 -262 492 -236 476 -216C440 -200 370 -200 330 -230C296 -254 270 -310 286 -350Z" fill={SK} stroke={DK} strokeWidth={8} /><path d="M330 -300C350 -330 392 -318 398 -292C376 -280 350 -280 330 -300Z" fill="#ffd58a" stroke={DK} strokeWidth={5} /><circle cx={366} cy={-300} r={10} fill={DK} /><Fil d="M320 -330C350 -352 390 -342 412 -318M440 -262q12 -8 18 4M404 -224C430 -222 450 -224 470 -232" />
        <path d="M286 -326C230 -320 190 -290 160 -240C220 -236 270 -250 304 -290Z" fill={SK} stroke={DK} strokeWidth={7} /><Fil d="M270 -300C236 -294 212 -278 192 -256M282 -284C256 -266 236 -258 212 -252" />
        <g transform={`rotate(${wave(t, 4, 0.2) * 9} 410 -214)`}><path d="M384 -216C390 -160 400 -120 424 -86C434 -126 440 -170 440 -212Z" fill={SK} stroke={DK} strokeWidth={7} /><Fil d="M402 -200L416 -120M420 -204L424 -130" /></g>
        <path d="M206 -60C244 -50 268 -30 284 0" stroke="#e0912c" strokeWidth={17} fill="none" /><Fil d="M206 -60C244 -50 268 -30 284 0" /><g transform={`translate(262 -14) rotate(${wave(t, 4, 0.1) * 20})`}><path d="M-20 44C-18 12 -14 4 0 4C14 4 18 12 20 44Z" fill="#e0912c" stroke={DK} strokeWidth={6} /><circle cy={50} r={8} fill={DK} /></g>
      </g>
    </g>
  );
  const Tree: React.FC<{x: number; s: number; ph: number}> = ({x, s, ph}) => <g transform={`translate(${x} 850) scale(${s}) rotate(${wave(t, 2, ph) * 1.8})`}><path d="M0 20V-60" stroke={DK} strokeWidth={26} /><path d="M0 -560C70 -470 190 -330 170 -190C160 -90 70 -40 0 -40S-160 -90 -170 -190C-190 -330 -70 -470 0 -560Z" fill={SK} stroke={DK} strokeWidth={9} />{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><Fil d="M0 -500V-70M0 -120C50 -130 110 -110 120 -160C122 -200 76 -200 78 -170M0 -210C60 -220 130 -220 128 -270C120 -308 76 -296 84 -266M0 -300C40 -306 96 -320 92 -360C84 -390 50 -380 58 -354M0 -390C24 -394 54 -410 48 -438" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={30 + (i % 2) * 14} cy={-160 - i * 88} r={7} fill="#ffd58a" />)}</g>)}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="kl" gradientUnits="userSpaceOnUse" cx={1200} cy={360} r={1250}><stop offset="0" stopColor="#fff0bd" /><stop offset=".28" stopColor="#ffc864" /><stop offset=".62" stopColor="#e07a24" /><stop offset="1" stopColor="#6b2408" /></radialGradient><radialGradient id="hl"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".3" stopColor="#fff0bd" stopOpacity=".55" /><stop offset="1" stopColor="#ffc864" stopOpacity="0" /></radialGradient><pattern id="wv" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 2H8M2 0V8" stroke="#8a3a10" strokeWidth={1} opacity={0.2} /></pattern><linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a2110" /><stop offset="1" stopColor="#210a05" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#kl)" /><rect width={W} height={H} fill="#2a0d04" opacity={(1 - fl) * 0.9} />
        <circle cx={1200} cy={300} r={430 * fl} fill="url(#hl)" />
        <rect width={W} height={H} fill="url(#wv)" />
        {/* bayang lembut di belakang */}
        <g transform={`translate(${X + 34 + wave(t, 7) * 5} ${538 - hop + 14}) scale(1.05)`} opacity={0.2}>{goat}</g>
        <Tree x={1530} s={1.02} ph={0.2} /><g opacity={0.55}><Tree x={1770} s={0.7} ph={0.6} /></g>
        <g transform={`translate(${X} ${538 - hop})`}>{goat}</g>
        {/* daun gugur kulit */}
        {Array.from({length: 9}, (_, i) => { const u = (t + i / 9) % 1; return <g key={i} transform={`translate(${1700 - u * 900 + (i % 4) * 90} ${200 + u * 640 + Math.sin(u * 12 + i) * 30}) rotate(${u * 540 + i * 40}) scale(${Math.sin(Math.PI * u)})`}><path d="M0 -22C16 -8 16 10 0 24C-16 10 -16 -8 0 -22Z" fill={SK} stroke={DK} strokeWidth={4} /></g>; })}
        {/* pentas batang pisang & bingkai */}
        <rect y={880} width={W} height={200} fill="url(#st)" /><rect y={872} width={W} height={16} fill="#e0912c" />{Array.from({length: 33}, (_, i) => <g key={i} transform={`translate(${i * 60} 950)`}><path d="M0 -34C24 -18 24 18 0 34C-24 18 -24 -18 0 -34Z" fill={i % 2 ? '#e0912c' : '#a83a1c'} /><circle r={7} fill="#ffd58a" /></g>)}<path d="M0 1004H1920" stroke="#e0912c" strokeWidth={5} />
        {[0, 1].map((k) => <g key={k} transform={k ? `translate(${W} 0) scale(-1 1)` : undefined}><path d={`M0 0H150C130 ${200 + wave(t, 1, k * 0.4) * 20} 110 400 60 600C40 700 40 780 70 880H0Z`} fill="#7a1a12" /><path d={`M150 0C130 ${200 + wave(t, 1, k * 0.4) * 20} 110 400 60 600C40 700 40 780 70 880`} stroke="#e0912c" strokeWidth={12} fill="none" />{[30, 66, 102].map((x) => <path key={x} d={`M${x} 0C${x - 6} 240 ${x - 20} 430 ${x * 0.4} 640`} stroke="#4a0d0a" strokeWidth={9} fill="none" opacity={0.6} />)}</g>)}
        {/* pelita blencong */}
        <g transform="translate(1200 40)"><path d="M0 -40V96" stroke={DK} strokeWidth={8} /><path d="M-76 96H76C70 140 40 160 0 160S-70 140 -76 96Z" fill="#a8701c" stroke={DK} strokeWidth={6} /><path d="M-60 108H40" stroke="#ffd58a" strokeWidth={6} strokeLinecap="round" /><g transform={`translate(0 96) scale(${fl} ${fl})`}><path d={`M-26 0C-40 -40 -10 -56 ${wave(t, 5) * 10} -100C22 -60 40 -40 26 0Z`} fill="#ff9a2c" /><path d={`M-14 0C-22 -24 -4 -34 ${wave(t, 5) * 6} -62C12 -36 22 -24 14 0Z`} fill="#fff0bd" /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
