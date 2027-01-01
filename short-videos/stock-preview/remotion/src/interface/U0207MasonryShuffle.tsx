import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;

const Hh = [300, 220, 260, 340, 240, 280, 320, 230, 250, 300, 220, 330, 270, 240, 310, 290, 250, 320, 230, 280, 300, 260, 240, 330, 270], P = [['#ffd6e0', '#ff9fb6', '#fff3f6'], ['#cdeee4', '#7cc9b3', '#fff6d6'], ['#d9d6ff', '#9a92ef', '#ffe9c7'], ['#ffe6bf', '#ffb562', '#fff8ea'], ['#cfe6ff', '#77b2f2', '#ffffff']];
const lay = (off: number) => { const y = [0, 0, 0, 0, 0], r: number[][] = []; for (let j = 0; j < 25; j++) { const i = mod(j + off, 25), c = y.indexOf(Math.min(...y)); r[i] = [c * 400, y[c]]; y[c] += Hh[i] + 28; } return r; };
const Ls = [lay(0), lay(4), lay(17)];
const Art = ({i, h}: any) => { const c = P[i % 5]; return <><B x={0} y={0} w={372} h={h} r={30} f={c[0]} />{i % 6 === 0 && <><circle cx={270} cy={80} r={40} fill={c[2]} /><path d={`M0 ${h - 40}L120 ${h - 160}L210 ${h - 70}L270 ${h - 120}L372 ${h - 30}V${h - 30}Q372 ${h} 342 ${h}H30Q0 ${h} 0 ${h - 30}Z`} fill={c[1]} /></>}{i % 6 === 1 && [0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={186} cy={h / 2 - 52} rx={26} ry={46} fill={c[1]} transform={`rotate(${k * 72} 186 ${h / 2})`} />)}{i % 6 === 1 && <circle cx={186} cy={h / 2} r={24} fill={c[2]} />}{i % 6 === 2 && <><path d={`M130 ${h - 36}L146 ${h / 2}H226L242 ${h - 36}Z`} fill={c[2]} />{[-34, 0, 34].map((a) => <path key={a} d={`M186 ${h / 2}Q150 ${h / 2 - 60} 186 ${h / 2 - 116}Q222 ${h / 2 - 60} 186 ${h / 2}`} fill={c[1]} transform={`rotate(${a} 186 ${h / 2})`} />)}</>}{i % 6 === 3 && <><B x={116} y={h / 2 - 50} w={120} h={110} r={22} f={c[1]} /><path d={`M236 ${h / 2 - 24}q46 4 30 42t-36 20`} fill="none" stroke={c[1]} strokeWidth={14} /><ellipse cx={176} cy={h / 2 - 50} rx={60} ry={14} fill={c[2]} /></>}{i % 6 === 4 && [0, 1, 2].map((k) => <path key={k} d={`M0 ${h * 0.45 + k * 46}q46 -36 93 0t93 0t93 0t93 0V${h - 30}Q372 ${h} 342 ${h}H30Q0 ${h} 0 ${h - 30}Z`} fill={c[1]} opacity={0.4 + k * 0.2} />)}{i % 6 === 5 && <><path d={`M96 ${h - 44}V${h / 2}L186 ${h / 2 - 80}L276 ${h / 2}V${h - 44}Z`} fill={c[2]} /><B x={160} y={h - 110} w={52} h={66} f={c[1]} /></>}</>; };
const art = (t: number) => {
const p = mod(t) * 3, a = Math.floor(p), e = p - a, A = Ls[a], C = Ls[(a + 1) % 3];
return <><B x={0} y={0} w={W} h={H} f="#fffaf3" /><g transform="rotate(-7 960 540) translate(-46 -130)">{Hh.map((h, i) => { const k = es((e - 0.25 - (i % 5) * 0.04) / 0.5), x = lerp(A[i][0], C[i][0], k), y = lerp(A[i][1], C[i][1], k), l = Math.sin(Math.PI * k); return <g key={i} transform={`translate(${x} ${y}) rotate(${l * (i % 2 ? 5 : -5)} 186 ${h / 2})`}><Sf x={0} y={0} w={372} h={h} r={30} d={14 + 24 * l} dy={10 + 20 * l} o={0.16} c="#7b4b6b" /><Art i={i} h={h} /></g>; })}</g></>;
};

export const U0207MasonryShuffle = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
