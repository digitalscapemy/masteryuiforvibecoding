import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kafilah unta (muatan sahaja) berjalan di rabung pasir; lapisan bukit bergerak parallax, senja merah jambu. */
// rabung utama: berkala setiap P px, loop = tepat 1 P
const P = 1200;
const ridge = (x: number) => 712 + 46 * Math.sin((TAU * x) / P) + 20 * Math.sin((TAU * 2 * x) / P + 1.2);
const layer = (t: number, per: number, y: number, a: number, ph: number, n = 1, k = 2) => {
  let d = `M0 ${H}`; for (let x = 0; x <= W + 20; x += 20) { const u = (x + t * per * n) / per; d += `L${x} ${(y + a * Math.sin(TAU * u + ph) + a * 0.42 * Math.sin(TAU * k * u + ph * 2.3)).toFixed(1)}`; } return d + `L${W + 20} ${H}Z`;
};
const RIP = (() => { const r = mulberry32(3); return Array.from({length: 60}, () => ({x: r() * P, d: 36 + r() * 330, l: 60 + r() * 190, w: 1.5 + r() * 3, k: r()})); })();
const STAR = (() => { const r = mulberry32(5); return Array.from({length: 70}, () => ({x: r() * W, y: r() * 380, s: 0.8 + r() * 1.6, p: r()})); })();
const SANDP = (() => { const r = mulberry32(12); return Array.from({length: 60}, () => ({x: r() * (W + 200), y: r() * 260, k: 2 + Math.floor(r() * 3), s: 1 + r() * 2, p: r()})); })();

const leg = (hx: number, hy: number, ph: number, back: boolean, g: number) => {
  // ph 0..1: 0-0.6 pijak (bergerak ke belakang), 0.6-1 ayun
  const st = ph < 0.6, u = st ? ph / 0.6 : (ph - 0.6) / 0.4, fx = hx + (st ? 34 - 68 * u : -34 + 68 * (0.5 - 0.5 * Math.cos(Math.PI * u))), fy = g - (st ? 0 : 20 * Math.sin(Math.PI * u));
  const dx = fx - hx, dy = fy - hy, d = Math.hypot(dx, dy), L1 = 62, L2 = 62, q = Math.min(1, d / (L1 + L2 - 0.5)), b = Math.sqrt(Math.max(0, L1 * L1 - (d / 2) ** 2)) * (q < 1 ? 1 : 0) * (back ? 1 : -1);
  const kx = hx + dx / 2 + (dy / d) * b * -1, ky = hy + dy / 2 + (dx / d) * b;
  return `M${hx - 12} ${hy}Q${kx - 9} ${ky - 20} ${kx - 6} ${ky}L${fx - 5} ${fy - 6}L${fx - 9} ${fy}H${fx + 12}L${fx + 5} ${fy - 8}L${kx + 6} ${ky}Q${kx + 9} ${ky - 20} ${hx + 13} ${hy}Z`;
};
const Camel: React.FC<{x: number; t: number; ph: number; s: number; col: string; load: string[]; scroll: number}> = ({x, t, ph, s, col, load, scroll}) => {
  const y = ridge(x + scroll), sl = Math.atan2(ridge(x + scroll + 60) - ridge(x + scroll - 60), 120) * 0.6, w = (t * 9 + ph) % 1, bob = 3 * Math.sin(TAU * (2 * w)), nk = 4 * Math.sin(TAU * (2 * w + 0.2));
  return (
    <g transform={`translate(${x} ${y + 3}) rotate(${(sl * 180) / Math.PI}) scale(${s})`} fill={col}>
      <path d={leg(-64, -112, (w + 0.5) % 1, true, 0)} opacity={0.82} /><path d={leg(48, -112, (w + 0.25) % 1, false, 0)} opacity={0.82} />
      <g transform={`translate(0 ${bob})`}>
        <path d="M-98 -150C-104 -172 -80 -186 -58 -186C-44 -190 -34 -228 -10 -234C14 -230 26 -196 44 -184C66 -182 84 -174 94 -160C112 -150 120 -166 126 -190L146 -184C146 -150 132 -118 102 -108C78 -98 60 -100 40 -104C10 -92 -30 -92 -52 -104C-74 -100 -94 -116 -98 -150Z" />
        <path d="M-96 -164C-110 -152 -112 -126 -108 -100L-113 -84L-102 -88C-104 -112 -100 -132 -90 -142Z" />
        <g transform={`translate(${nk * 0.4} 0) rotate(${nk * 0.5} 130 -170)`}><path d="M122 -176C126 -214 132 -236 146 -252C142 -262 148 -268 152 -262C164 -266 176 -262 190 -252C202 -248 204 -238 196 -234C184 -230 172 -232 162 -232C154 -220 148 -196 148 -170Z" /><path d="M150 -252L194 -240M164 -262L160 -234" stroke={load[1]} strokeWidth={4} /><path d="M160 -232q3 12 0 22" stroke={load[2]} strokeWidth={4} fill="none" /></g>
        {/* muatan */}
        <path d="M-66 -196C-30 -246 16 -246 48 -192L56 -134C20 -122 -40 -122 -74 -134Z" fill={load[0]} /><path d="M-72 -158C-30 -146 16 -146 54 -156L55 -144C16 -134 -34 -134 -74 -146Z" fill={load[1]} /><path d="M-70 -134q6 16 12 0q6 16 12 0q6 16 12 0q6 16 12 0q6 16 12 0q6 16 12 0q6 16 12 0q6 16 12 0q6 14 12 -2q6 14 12 -4" fill={load[2]} />
        <path d="M-60 -226C-40 -244 30 -246 40 -224C44 -206 20 -200 -10 -200C-40 -200 -62 -206 -60 -226Z" fill={load[2]} /><path d="M-34 -238V-202M8 -240V-201" stroke={col} strokeWidth={4} />
        <path d={`M92 -106q6 18 ${2 + nk} 34`} stroke={load[1]} strokeWidth={4} fill="none" /><circle cx={94 + nk} cy={-70} r={6} fill={load[1]} />
      </g>
      <path d={leg(-52, -112, w, true, 0)} /><path d={leg(62, -112, (w + 0.75) % 1, false, 0)} />
    </g>
  );
};

export const M012CamelCaravan: React.FC = () => {
  const t = useT(), sc = t * P;
  let main = `M0 ${H}`; for (let x = 0; x <= W + 10; x += 10) main += `L${x} ${ridge(x + sc).toFixed(1)}`; main += `L${W + 10} ${H}Z`;
  let rim = ''; for (let x = 0; x <= W + 10; x += 10) rim += `${x ? 'L' : 'M'}${x} ${(ridge(x + sc) + 2).toFixed(1)}`;
  const XS = [1660, 1300, 940, 585, 270], SS = [1.02, 0.98, 1, 0.94, 0.72], LD = [['#a93a4a', '#ffcf8a', '#5a2348'], ['#e08a4c', '#ffe3b0', '#8a2d4a'], ['#6a3a78', '#ffb48a', '#d9634e'], ['#c04f52', '#ffd79a', '#4a2350'], ['#e08a4c', '#ffe3b0', '#8a2d4a']];
  return (
    <AbsoluteFill style={{background: '#f3a08a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b2f6e" /><stop offset="0.3" stopColor="#a34a80" /><stop offset="0.52" stopColor="#ee7f7c" /><stop offset="0.72" stopColor="#ffd0a0" /></linearGradient>
          <linearGradient id="l1" x1="0" y1="0" x2="0" y2="1" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#d77a86" /></linearGradient>
          <linearGradient id="mn" gradientUnits="userSpaceOnUse" x1="0" y1="650" x2="0" y2="1080"><stop offset="0" stopColor="#a9476a" /><stop offset="0.25" stopColor="#6e2b58" /><stop offset="1" stopColor="#2a1138" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffe9c0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffd0a0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#ffe9e2" opacity={(0.5 + 0.4 * wave(t, 2, s.p)) * (1 - s.y / 400)} />)}
        <ellipse cx={520} cy={640} rx={900} ry={260} fill="url(#gl)" />
        {[[260, 250, 1], [1150, 170, 1.3], [1640, 330, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + 26 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} d="M-240 0C-140 -16 -60 -18 0 -10C80 -24 170 -14 250 0C160 10 -140 12 -240 0Z" fill="#ffc6b4" opacity={0.4} />)}
        <path d={layer(t, 2400, 622, 34, 0.4, 0) } fill="#e48a88" opacity={0.75} transform={`translate(${wave(t, 1) * 6} 0)`} />
        <path d={layer(t, W, 668, 40, 2.1)} fill="#cf6a7c" transform="translate(0 0)" opacity={0.9} />
        {/* piramid batu jauh: bergerak bersama lapisan kedua */}
        {[0, 1].map((k) => { const x = 700 - t * W + k * W; return <path key={k} d={`M${x} 690l40 -120l22 -14l18 26l26 -60l20 18l34 150Z`} fill="#b95574" />; })}
        <path d={layer(t, 960, 742, 38, 4.4)} fill="#a9476a" opacity={0.75} />
        {/* kafilah */}
        {XS.slice(0, -1).map((x, i) => {
          const pt = (cx: number, k: number, px: number, py: number) => { const g = cx + sc, an = Math.atan2(ridge(g + 60) - ridge(g - 60), 120) * 0.6; return [cx + k * (px * Math.cos(an) - py * Math.sin(an)), ridge(g) + 3 + k * (px * Math.sin(an) + py * Math.cos(an))]; };
          const [x1, y1] = pt(x, SS[i], -98, -140), [x2, y2] = pt(XS[i + 1], SS[i + 1], 196, -238);
          return <path key={i} d={`M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 34 + wave(t, 9, i * 0.2) * 4} ${x2} ${y2}`} stroke="#2a1138" strokeWidth={3.5} fill="none" />;
        })}
        {XS.map((x, i) => <Camel key={i} x={x} t={t} ph={[0, 0.37, 0.71, 0.18, 0.55][i]} s={SS[i]} col="#2a1138" load={LD[i]} scroll={sc} />)}
        <path d={main} fill="url(#mn)" /><path d={rim} stroke="#ffb48e" strokeWidth={5} fill="none" opacity={0.85} />
        {RIP.map((r, i) => [0, 1, 2].map((k) => { const x = r.x + k * P - sc - 200; if (x < -300 || x > W + 60) return null; const y = 712 + r.d; return <path key={i + '-' + k} d={`M${x} ${y}q${r.l / 2} ${-14 - r.k * 12} ${r.l} 0`} stroke={r.k > 0.5 ? '#c65f78' : '#1f0c2c'} strokeWidth={r.w} fill="none" opacity={0.5} strokeLinecap="round" />; }))}
        {SANDP.map((s, i) => { const x = W + 100 - ((s.x + t * s.k * (W + 200)) % (W + 200)); return <circle key={i} cx={x} cy={690 + s.y + 10 * wave(t, 2, s.p)} r={s.s} fill="#ffc9a4" opacity={0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
