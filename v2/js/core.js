// 核心：时间线、世界与相机、字幕关键词取时、通用动画。所有出现都有过程（描线、弹出、飞入、打字），不做纯透明度淡入。
const NS = "http://www.w3.org/2000/svg";
const tl = gsap.timeline({ paused: true });
const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search);
function mk(p, tag, a) { const e = document.createElementNS(NS, tag); for (const k in a || {}) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
const G = (p, x = 0, y = 0) => mk(p, "g", { transform: `translate(${x} ${y})` });
function T(seg, kw, off = 0) {
  const c = CUES.find((c) => c.seg === seg && c.text.includes(kw));
  if (!c) throw new Error("no cue in seg " + seg + " for: " + kw);
  return c.start + off;
}
const SEG = (n) => SEGS[n - 1];

// ---- 世界与相机：整部片是一张长地图，每个镜头占一个站点，相机在站点之间推拉摇移 ----
const world = $("world");
const st = (col, row) => ({ x: col * 2300, y: row * 1500, cx: col * 2300 + 960, cy: row * 1500 + 540 });
const C = { cx: 960, cy: 540, s: 1, sx: 0, sy: 0, d: 0 };
function applyCam() {
  const s = C.s, cx = C.cx + C.sx, cy = C.cy + C.sy;
  $("cam").setAttribute("transform", `translate(${(960 - s * cx).toFixed(2)} ${(540 - s * cy).toFixed(2)}) scale(${s.toFixed(4)})`);
  // 背景点阵视差：随相机慢速移动，并缓慢漂移
  const ps = 1 + (s - 1) * 0.35, k = 0.45;
  $("bgdots").setAttribute("transform", `translate(${(960 - ps * (960 + (cx - 960) * k) - C.d * 7).toFixed(2)} ${(540 - ps * (540 + (cy - 540) * k) - C.d * 3).toFixed(2)}) scale(${ps.toFixed(4)})`);
}
// 相机状态是时间的纯函数：按关键段列表在每帧求值（逐帧 seek 或整段跳转都得到同一结果）
const CAMKEYS = [], SHAKES = [];
let camLast = { cx: 960, cy: 540, s: 1 };
function cam(t0, t1, at, s = 1, e = ease.camera, dip = 0) {
  const from = { ...camLast }, to = { cx: at.cx, cy: at.cy, s };
  // 远距离移动至少 1.8 秒，终点不变、起点提前：避免一两帧内整屏换掉
  if (Math.hypot(to.cx - from.cx, to.cy - from.cy) > 1500 && t1 - t0 < 1.8) t0 = t1 - 1.8;
  CAMKEYS.push({ t0, t1, from, to, e, dip });
  camLast = to;
}
// 相机缓慢漂移（只在已有主动作时给微小的呼吸，不当填空）
function camDrift(t0, t1, dx, dy, ds = 0) {
  const from = { ...camLast }, to = { cx: from.cx + dx, cy: from.cy + dy, s: from.s + ds };
  CAMKEYS.push({ t0, t1, from, to, e: (p) => p, dip: 0 });
  camLast = to;
}
function camShake(t0, amp = 10) { SHAKES.push({ t0, amp }); }
// 相邻两次镜头之间空档超过 2.2 秒时，补一段缓慢推拉（交替方向），避免长时间同一构图
function autoFill() {
  CAMKEYS.sort((a, b) => a.t0 - b.t0);
  const out = []; let flip = 1;
  for (let i = 0; i < CAMKEYS.length; i++) {
    const k = CAMKEYS[i]; out.push(k);
    const nx = CAMKEYS[i + 1]; if (!nx) continue;
    const gap = nx.t0 - k.t1;
    if (gap > 1.8) {
      const a = k.t1 + .15, b = nx.t0 - .15;
      const to = { cx: k.to.cx + 150 * flip, cy: k.to.cy + 50 * flip, s: k.to.s * (flip > 0 ? 1.09 : .92) };
      out.push({ t0: a, t1: b, from: { ...k.to }, to, e: (p) => p * p * (3 - 2 * p), dip: 0 });
      nx.from = { ...to }; flip = -flip;
    }
  }
  CAMKEYS.length = 0; out.forEach((k) => CAMKEYS.push(k));
}
function camAt(t) {
  let st = { cx: 960, cy: 540, s: 1 };
  for (const k of CAMKEYS) {
    if (t >= k.t1) { st = { ...k.to }; continue; }
    if (t > k.t0) {
      const p = ease_clamp((t - k.t0) / (k.t1 - k.t0)), q = k.e(p);
      st = { cx: k.from.cx + (k.to.cx - k.from.cx) * q, cy: k.from.cy + (k.to.cy - k.from.cy) * q,
             s: (k.from.s + (k.to.s - k.from.s) * q) * (1 - k.dip * Math.sin(Math.PI * q)) };
    }
    break;
  }
  return st;
}
const ease_clamp = (p) => Math.max(0, Math.min(1, p));
function camFrame(t) {
  const st1 = camAt(t);
  C.cx = st1.cx; C.cy = st1.cy; C.s = st1.s; C.sx = 0; C.sy = 0; C.d = t;
  for (const k of SHAKES) { C.sx += shake(t - k.t0) * k.amp; C.sy += shake(t - k.t0, { hz: 11 }) * k.amp * .6; }
  applyCam();
}
// 过程：t0 起 dur 秒内按 fn(dt) 驱动属性。由主驱动每帧求值（seek 整段跳转时 tween 回调会被跳过，所以不用 tween 的 onUpdate）。
const PROCS = [];
function proc(t0, dur, fn, sticky = false) { PROCS.push({ t0, dur, fn, sticky }); }
function runProcs(t) {
  for (const p of PROCS) if ((t >= p.t0 - .05 && t <= p.t0 + p.dur + .05) || (p.sticky && t > p.t0 + p.dur)) p.fn(Math.max(0, Math.min(p.dur, t - p.t0)));
}
function camDriver(total) {
  const o = { v: 0 };
  tl.fromTo(o, { v: 0 }, { v: total, duration: total, ease: "none", immediateRender: false, onUpdate() { camFrame(o.v); runProcs(o.v); } }, 0);
}

// ---- 动画原语（作用在组件的 anim 包装层 g 上）----
// 弹出：从小到大带过冲，配一次接触后的回弹；有来源方向时从来源飞入
function pop(c, t, { dur = .55, from = .6, dx = 0, dy = 0, rot = 0 } = {}) {
  const g = c.a || c;
  gsap.set(g, { scale: from, x: dx, y: dy, rotation: rot, opacity: 0, transformOrigin: `${c.w / 2}px ${c.h / 2}px` });
  tl.to(g, { opacity: 1, duration: .12, ease: "none" }, t);
  tl.to(g, { scale: 1, x: 0, y: 0, rotation: 0, duration: dur, ease: ease.reveal }, t);
  // 到位后的受力回弹（附属晚几帧）
  tl.to(g, { scale: 1.02, duration: .09, ease: "power1.out" }, t + dur * .72);
  tl.to(g, { scale: 1, duration: .16, ease: "power2.inOut" }, t + dur * .72 + .09);
}
// 落体：从上方落下，接触压缩回弹
function dropIn(c, t, height = 260, dur = .5) {
  const g = c.a || c;
  gsap.set(g, { opacity: 0, transformOrigin: `${c.w / 2}px ${c.h}px` });
  tl.set(g, { opacity: 1 }, t);
  proc(t, dur + .5, (dt) => { const r = drop(dt, 0, dur, height); gsap.set(g, { y: r.y, scaleY: 1 - r.squash, scaleX: 1 + r.squash * .6 }); });
}
// 描线
function draw(els, at, dur = .6, e = ease.process, stag = 0) {
  [].concat(els).forEach((el, i) => {
    const L = el.getTotalLength() + 2;
    gsap.set(el, { strokeDasharray: L, strokeDashoffset: L, opacity: 0 });
    tl.set(el, { opacity: 1 }, at + i * stag);
    tl.to(el, { strokeDashoffset: 0, duration: dur, ease: e }, at + i * stag);
  });
}
// 打字：用 clipPath 逐字揭示
let clipN = 0;
function typed(p, x, y, str, size, cls, t, dur, anchor = "start") {
  const e = mk(p, "text", { x, y, "font-size": size, "text-anchor": anchor, class: cls });
  e.textContent = str;
  const w = e.getComputedTextLength() || str.length * size * .6;
  const id = "clip" + (++clipN);
  const cp = mk($("defs"), "clipPath", { id });
  const r = mk(cp, "rect", { x: anchor === "middle" ? x - w / 2 - 4 : x - 4, y: y - size * 1.1, width: 0, height: size * 1.5 });
  e.setAttribute("clip-path", `url(#${id})`);
  const n = Math.max(1, str.length);
  tl.to(r, { attr: { width: w + 10 }, duration: dur, ease: (p) => Math.min(1, Math.floor(p * n + .001) / n) }, t);
  return e;
}
// 沿路径飞：小圆点（数据包/消息）沿一条 path 走过去
function packet(parent, pathEl, t, dur, { r = 9, cls = "fa", e = ease.travel } = {}) {
  const dot = mk(parent, "circle", { r, class: cls, opacity: 0 });
  const L = pathEl.getTotalLength();
  tl.set(dot, { opacity: 1 }, t);
  proc(t, dur, (dt) => { const pt = pathEl.getPointAtLength(L * e(dt / dur)); dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y); });
  tl.set(dot, { opacity: 0 }, t + dur + .05);
  return dot;
}
// 持续循环（转圈、省略号、进度条）：t0..t1 内按 fn(已过秒数) 驱动
function loop(t0, t1, fn) { proc(t0, t1 - t0, fn); }
// 受力反应：接触后附属件晚几帧下压回弹 / 摆动 / 震动（作用在 r 层）
function reactPress(c, t, amp = 10, lag = LAG.near) { const g = c.r || c; proc(t + lag, .5, (dt) => gsap.set(g, { y: press(dt) * amp })); }
function reactShake(c, t, amp = 8, lag = LAG.near) { const g = c.r || c; proc(t + lag, .34, (dt) => gsap.set(g, { x: shake(dt) * amp })); }
function reactSway(c, t, amp = 5, lag = LAG.mid) { const g = c.r || c; proc(t + lag, 1.4, (dt) => gsap.set(g, { rotation: sway(dt) * amp })); }
// 物体移动到新位置（带预备压缩 + 余摆），用于卡片交接
function moveTo(c, t, dur, x, y, { e = ease.travel, lift = 0 } = {}) {
  const g = c.a || c;
  if (lift) tl.to(g, { y: "-=" + lift, duration: .14, ease: "power2.out" }, t - .14);
  tl.to(g, { x, y, duration: dur, ease: e }, t);
}
function out(c, t, dur = .35, { dx = 0, dy = 0, to = .6 } = {}) {
  const g = c.a || c;
  tl.to(g, { scale: to, x: "+=" + dx, y: "+=" + dy, opacity: 0, duration: dur, ease: ease.leave }, t);
}
