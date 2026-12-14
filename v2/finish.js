const tagsLayer = $("tags"), capsLayer = $("caps");
SEGS.forEach((s) => {
  const t = mk(tagsLayer, "text", { x: 100, y: 110, "font-size": 34, class: "m" });
  const n = mk(t, "tspan", { class: "a" }); n.textContent = String(s.n).padStart(2, "0");
  mk(t, "tspan", {}).textContent = " / " + s.tag;
  gsap.set(t, { opacity: 0 });
  tl.to(t, { opacity: 1, duration: .3 }, s.start);
  tl.to(t, { opacity: 0, duration: .3 }, s.end - .3);
});
CUES.forEach((c) => {
  // 字幕底衬：半透明圆角条，保证压在画面上也读得清
  const e = mk(capsLayer, "text", { x: 960, y: 1004, "font-size": 56, "text-anchor": "middle", class: "t", style: "font-weight:600" });
  e.textContent = c.text;
  gsap.set(e, { opacity: 0 });
  tl.set(e, { opacity: 1 }, c.start);
  tl.set(e, { opacity: 0 }, c.end);
});
// 小鹭（白鹭线稿）：章首跳进来看一眼，几秒后退出；最后一章留到片尾
const ip = $("ip");
function egret() {
  const g = G(ip, 1790, 1000), r = G(g), body = G(r);
  mk(body, "path", { d: "M-34 -56 C-62 -50 -66 -8 -30 4 C-4 12 30 6 44 -22 C52 -38 40 -62 20 -66 C4 -70 -14 -62 -34 -56 Z", class: "egW" });
  mk(body, "path", { d: "M26 -54 C34 -92 24 -118 36 -140 C46 -158 64 -156 68 -146", class: "egL" });
  const head = G(body, 66, -148);
  mk(head, "circle", { cx: 0, cy: 0, r: 14, class: "egW" });
  mk(head, "path", { d: "M12 -2 L48 6 L12 10 Z", class: "egB" });
  mk(head, "circle", { cx: 4, cy: -3, r: 3.4, class: "egE" });
  mk(head, "path", { d: "M-10 -12 C-26 -22 -30 -34 -24 -42", class: "egL" });
  mk(body, "path", { d: "M-6 4 V50 M12 4 V50 M-18 52 H0 M2 52 H22", class: "egL" });
  return { g, r, head };
}
const eg = egret();
gsap.set(eg.r, { y: 280 });
SEGS.forEach((s, i) => {
  const last = i === SEGS.length - 1, t0 = s.start + .4, t1 = last ? s.end : s.start + 3.4;
  tl.to(eg.r, { y: 0, duration: .5, ease: ease.reveal }, t0);
  tl.to(eg.head, { rotation: -14, transformOrigin: "0px 0px", duration: .25, ease: "power2.out" }, t0 + .7);
  tl.to(eg.head, { rotation: 8, duration: .35, ease: "power2.inOut" }, t0 + 1.0);
  tl.to(eg.head, { rotation: 0, duration: .3, ease: "power2.out" }, t0 + 1.5);
  if (!last) tl.to(eg.r, { y: 280, duration: .4, ease: ease.leave }, t1);
});
camDriver(SEGS[SEGS.length - 1].end);
camFrame(0);
if (Q.get("style")) $("svg").setAttribute("data-style", Q.get("style"));
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(Q.get("t") ? parseFloat(Q.get("t")) : 0);
if (Q.get("t")) { camFrame(parseFloat(Q.get("t"))); runProcs(parseFloat(Q.get("t"))); }
