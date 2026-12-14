// 第二批部件：箭头、转圈、行
function arrow(p, x1, y1, x2, y2, cls = "lnA") {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 24;
  return [
    P(p, `M${x1} ${y1} L${x2} ${y2}`, cls),
    P(p, `M${x2 - h * Math.cos(a - .5)} ${y2 - h * Math.sin(a - .5)} L${x2} ${y2} L${x2 - h * Math.cos(a + .5)} ${y2 - h * Math.sin(a + .5)}`, cls),
  ];
}
function spinner(p, x, y, r, cls, t0, t1, speed = 320) {
  const g = G(p, x, y), i = G(g);
  mk(i, "path", { d: `M${r} 0 A${r} ${r} 0 1 1 0 ${-r}`, class: cls });
  loop(t0, t1, (v) => gsap.set(i, { rotation: v * speed, transformOrigin: "0px 0px" }));
  return { g, i };
}
function row(p, x, y, w, s, size = 38, cls = "t") { P(p, `M${x} ${y + 24} H${x + w}`, "rowline"); return TX(p, x, y, s, size, cls, "start"); }
function showAt(el, t) { gsap.set(el, { opacity: 0 }); tl.set(el, { opacity: 1 }, t); }
function hideAt(el, t) { tl.set(el, { opacity: 0 }, t); }
// 进入新一章：地图式转场，拉远再推近
function enter(seg, at, s = 1, dur = 1.5) { const t = SEG(seg).start; cam(t - .35, t + dur, at, s, ease.camera, .5); }
const dot = (p, x, y, r, label, tone = "blue") => avatar(p, x, y, r, label, tone);
// 高亮框：把注意力移到正在说的那一项（画出，停留，淡出）
function hl(p, x, y, w, h, t, dur = 1.2, rx = 16) {
  const r = mk(p, "rect", { x, y, width: w, height: h, rx, class: "hlRing" });
  const per = 2 * (w + h);
  gsap.set(r, { strokeDasharray: per, strokeDashoffset: per, opacity: 0 });
  tl.set(r, { opacity: 1 }, t);
  tl.to(r, { strokeDashoffset: 0, duration: .35, ease: ease.process }, t);
  tl.to(r, { opacity: 0, duration: .25, ease: ease.leave }, t + dur);
  return r;
}
// 站点里的终端文字行（不依赖 win 对象）
function termLine(p, x, y, str, t, dur = .5, cls = "wt", size = 28) {
  const pr = TX(p, x, y, ">", size, "wa", "start"); showAt(pr, t);
  return typed(p, x + 30, y, str, size, cls, t, dur);
}
// 数字从 0 数到目标（文字内容逐帧求值）
function countUp(el, t0, dur, to, fmt) {
  proc(t0, dur, (dt) => { el.textContent = fmt(Math.round(to * ease.process(Math.min(1, dt / dur)))); }, true);
}
const hidden = (p, d) => mk(p, "path", { d, fill: "none", stroke: "none" });
