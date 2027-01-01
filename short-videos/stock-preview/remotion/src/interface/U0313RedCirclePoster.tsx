import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const art = (t: number) => {
const S = [[240, 300], [800, 300], [800, 780], [520, 780]], p = mod(t) * 4, i = Math.floor(p), k = es((p - i - 0.35) / 0.55), A = S[i], C = S[(i + 1) % 4], cx = lerp(A[0], C[0], k), cy = lerp(A[1], C[1], k), L = [[[80, 560, 400], [80, 620, 260], [680, 560, 320], [680, 620, 200], [80, 860, 200]], [[80, 200, 400], [80, 260, 260], [80, 560, 480], [80, 620, 340], [640, 860, 340]], [[80, 200, 400], [80, 260, 300], [80, 700, 380], [80, 760, 260], [80, 820, 320]], [[80, 200, 260], [80, 260, 400], [680, 200, 320], [680, 260, 220], [820, 860, 180]]], X = L[i], Y = L[(i + 1) % 4];
return <><B x={0} y={0} w={W} h={H} f="#f7f6f2" />{Array.from({length: 7}, (_, j) => <path key={j} d={`M${80 + j * 160} 60V1020`} stroke="#111" strokeOpacity={0.16} strokeWidth={2} />)}{Array.from({length: 9}, (_, j) => <path key={j} d={`M80 ${60 + j * 120}H1040`} stroke="#111" strokeOpacity={0.16} strokeWidth={2} />)}<circle cx={cx} cy={cy} r={200} fill="#e4241c" />{X.map((b, j) => { const q = es((p - i - 0.35 - j * 0.05) / 0.45), y = Y[j]; return <B key={j} x={lerp(b[0], y[0], q)} y={lerp(b[1], y[1], q)} w={lerp(b[2], y[2], q)} h={j === 0 || j === 2 ? 40 : 22} f="#111" />; })}
<B x={80} y={980} w={960} h={12} f="#111" />{[0, 1, 2, 3].map((j) => <B key={j} x={80 + j * 160} y={1008} w={44} h={12} f={j === i ? '#e4241c' : '#111'} />)}<path d={`M${cx} 60V${cy - 214}M80 ${cy}H${cx - 214}`} stroke="#e4241c" strokeWidth={3} /><B x={1040} y={60} w={6} h={960} f="#111" /></>;
};

export const U0313RedCirclePoster = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
