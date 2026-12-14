// 运动默认件。移植自 Table-VideoSOP assets/motion/production-core/motion-kit.cjs 与 timing.cjs（MIT，
// Copyright (c) 2026 table-video contributors，https://github.com/duoduoler-ops/Table-VideoSOP）。
// 数学和参数沿用原件，改写成浏览器全局变量（原文件是 CommonJS）；cubicBezier 按原件二分求解。
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const window01 = (t, a, b) => clamp01((t - a) / (b - a));
function cubicBezier(x1, y1, x2, y2) {
  const value = (u, a, b) => 3 * (1 - u) ** 2 * u * a + 3 * (1 - u) * u ** 2 * b + u ** 3;
  return (p) => {
    p = clamp01(p);
    if (p === 0 || p === 1) return p;
    let lo = 0, hi = 1;
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (value(m, x1, x2) < p) lo = m; else hi = m; }
    return value((lo + hi) / 2, y1, y2);
  };
}
const ease = {
  camera: cubicBezier(.3, 0, .25, 1),   // 镜头：起步果断，后段长收尾
  push: cubicBezier(.35, .1, .25, 1),
  reveal: cubicBezier(.16, 1, .3, 1),   // 出现、到位
  travel: cubicBezier(.22, .72, .22, 1),// 转交、归位，看落点
  process: (p) => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2), // 过程要被看清
  leave: cubicBezier(.5, 0, .75, .4),   // 离场：加速离开
  fall: (p) => p * p,                   // 重力
};
const LAG = { near: 3 / 60, mid: 5 / 60, far: 7 / 60 };
const bump = (t, s, d) => { const u = (t - s) / d; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; };
function dampedStep(dt, { zeta = .55, omega = 9.5 } = {}) {
  if (dt <= 0) return 0;
  const wd = omega * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * omega * dt) * (Math.cos(wd * dt) + zeta * omega / wd * Math.sin(wd * dt));
}
function sway(dt, { hz = 1.4, decay = 3.2, span = 1.4 } = {}) { return dt > 0 && dt < span ? Math.sin(dt * 2 * Math.PI * hz) * Math.exp(-dt * decay) : 0; }
function press(dt, { rise = .05, tau = .11, span = .5 } = {}) { return dt > 0 && dt < span ? Math.sin(Math.min(1, dt / rise) * Math.PI / 2) * Math.exp(-dt / tau) : 0; }
function shake(dt, { hz = 9, decay = 11, span = .34 } = {}) { return dt > 0 && dt < span ? Math.sin(dt * 2 * Math.PI * hz) * Math.exp(-dt * decay) : 0; }
// 动作包络：预备（压缩）-> 放出（拉伸）-> 一次小回正
function actionEnvelope(t, start, { anticipation = .14, release = .16, squash = .07, stretch = .05, settle = .02 } = {}) {
  const seg = (a, b) => ease.process(window01(t, a, b));
  const ant = seg(start - anticipation, start) * (1 - seg(start, start + .06));
  return squash * ant - stretch * bump(t, start, release) + settle * bump(t, start + release, release);
}
// 有分量的落体：t0 起落，t1 接触
function drop(t, t0, t1, height) {
  if (t < t0) return { y: -height, squash: 0, contact: false, follower: 0 };
  if (t < t1) { const u = (t - t0) / (t1 - t0); return { y: -height * (1 - u * u), squash: -.05 * u * u, contact: false, follower: 0 }; }
  const dt = t - t1;
  let squash = 0;
  if (dt < .05) squash = .09 * (dt / .05);
  else if (dt < .15) squash = .09 + (-.025 - .09) * ((dt - .05) / .10);
  else if (dt < .32) squash = -.025 * (1 - (dt - .15) / .17);
  const lag = dt - LAG.near;
  const follower = lag > 0 && lag < .34 ? Math.sin(Math.PI * lag / .17) * Math.exp(-lag / .16) : 0;
  return { y: 0, squash, contact: true, follower };
}
