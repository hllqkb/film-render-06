// 第 1 段 钩子：一天七个会话，两个事故
(() => {
  const S = SEG(1);
  const A = st(0, 0), B = st(1, 0), Cc = st(2, 0);
  const wa = G(world, A.x, A.y), wb = G(world, B.x, B.y), wc = G(world, Cc.x, Cc.y);

  // ===== 镜头 1：七个会话标签 =====
  const w = win(wa, 140, 150, 1640, 780, "claude · 主会话");
  pop(w, 0.1, { dur: .6, from: .9 });
  const labels = ["主会话", "子会话 1", "子会话 2", "子会话 3", "子会话 4", "子会话 5", "子会话 6"];
  const tabs = labels.map((s, i) => {
    const t = tab(w.body, 40 + i * 220, 18, 206, 56, s, { tone: i === 0 ? "accent" : "blue", active: i === 0 });
    dropIn(t, 0.5 + i * 0.32, 180, .42);
    reactPress(t, 0.5 + i * 0.32 + .42, 5);
    return t;
  });
  // 左侧：主会话终端
  const L = ["对照清单，拆给六个子会话", "子会话 1  已派出", "子会话 2  已派出", "子会话 3  已派出", "子会话 4  已派出", "子会话 5  已派出", "子会话 6  已派出"];
  L.forEach((s, i) => { tline(w, i + 1, s, 3.0 + i * .22, .35, { cls: i ? "wg" : "wt" }); });
  // 右侧：六个子会话小窗，进度条循环推进
  const mini = [];
  for (let i = 0; i < 6; i++) {
    const x = 680 + (i % 3) * 315, y = 114 + Math.floor(i / 3) * 300;
    const c = comp(w.body, x, y, 290, 270);
    R(c.r, 0, 0, 290, 270, "miniPane", 14);
    TX(c.r, 20, 40, "子会话 " + (i + 1), 24, "wm", "start");
    [0, 1, 2].forEach((k) => P(c.r, `M20 ${86 + k * 34} H${230 - k * 40}`, "miniLine"));
    R(c.r, 20, 214, 250, 14, "miniTrack", 7);
    const bar = R(c.r, 20, 214, 250, 14, "miniFill", 7);
    gsap.set(bar, { transformOrigin: "20px 221px", scaleX: 0 });
    pop(c, 3.3 + i * .38, { dur: .5, from: .5, dx: -260, dy: 0 });
    loop(4.0 + i * .38, 37, (v) => { gsap.set(bar, { scaleX: ((v * .35 + i * .17) % 1) * .96 + .04 }); });
    mini.push(c);
  }
  const p1 = pill(world, A.x + 1380, A.y + 70, "1 主 + 6 子", { size: 36, tone: "ink", h: 64 });
  pop(p1, T(1, "六个子会话", -0.2), { from: .3, dy: 30 });
  camLast = { cx: A.cx, cy: A.cy + 10, s: 1.0 };
  CAMKEYS.push({ t0: 0, t1: .01, from: { cx: A.cx, cy: A.cy + 10, s: 1 }, to: { cx: A.cx, cy: A.cy + 10, s: 1 }, e: (p) => p, dip: 0 });

  // ===== 镜头 2：额度用完，会话被打断 =====
  const tq = T(1, "额度", -0.4);
  cam(tq, tq + 1.0, { cx: B.x + 720, cy: B.y + 330 }, 1.25);
  TX(wb, 160, 170, "用量额度", 38, "m", "start");
  R(wb, 160, 196, 1100, 70, "meterOut", 35);
  const fill = R(wb, 160, 196, 1100, 70, "meterFill", 35);
  gsap.set(fill, { transformOrigin: "160px 231px", scaleX: 0 });
  tl.to(fill, { scaleX: 1, duration: 1.5, ease: "power2.in" }, tq + .9);
  tl.to(fill, { fill: "#b5432f", duration: .3 }, tq + 2.0);
  const full = pill(wb, 1290, 198, "已用完", { size: 34, tone: "accent", h: 66 });
  pop(full, tq + 2.35, { from: .3, dx: -60 });
  camShake(tq + 2.35, 10);
  // 七个小标签依次变灰
  const mt = ["主", "子1", "子2", "子3", "子4", "子5", "子6"].map((s, i) => {
    const t = tab(wb, 160 + i * 142, 330, 126, 56, s, { tone: i === 0 ? "accent" : "blue" });
    pop(t, tq + .5 + i * .06, { from: .6, dy: 24 });
    return t;
  });
  mt.forEach((t, i) => {
    const dot = t.r.querySelector("circle");
    tl.to(dot, { fill: "#d9cdb8", duration: .2 }, tq + 2.5 + i * .12);
    reactPress(t, tq + 2.5 + i * .12, 8);
  });
  const tp = T(1, "重启", -0.3);
  const ring = comp(wb, 1350, 300, 120, 120);
  P(ring.r, "M60 14 A46 46 0 1 1 20 38", "lnB"); P(ring.r, "M20 38 L18 12 M20 38 L46 34", "lnB");
  pop(ring, tp, { from: .4 });
  tl.to(ring.a, { rotation: 360, svgOrigin: `${B.x + 1410} ${B.y + 360}`, duration: 1.2, ease: ease.process }, tp + .3);
  mt.forEach((t, i) => { const dot = t.r.querySelector("circle"); tl.to(dot, { fill: i === 0 ? "#b5432f" : "#2f5d7c", duration: .2 }, tp + 1.1 + i * .08); });
  // 子会话傻等
  const tw = T(1, "傻等", -0.5);
  cam(tw, tw + .9, { cx: B.x + 790, cy: B.y + 530 }, 1.2);
  const cw = win(wb, 160, 470, 780, 330, "子会话 3");
  pop(cw, tw, { from: .7, dy: 60 });
  tline(cw, 0, "等子任务回报", tw + .6, .6);
  const dots = [0, 1, 2].map((i) => mk(cw.r, "circle", { cx: 360 + i * 30, cy: 58 + 54 + 0 * 44 - 10, r: 7, class: "fa" }));
  loop(tw + 1.2, T(1, "早些天"), (v) => dots.forEach((d, i) => d.setAttribute("cy", 58 + 44 - 10 - Math.max(0, Math.sin((v * 3 - i * .35) * Math.PI)) * 14)));
  const spin = mk(cw.r, "path", { d: "M390 250 a30 30 0 1 1 -30 -30", class: "lnA", transform: "translate(0 0)" });
  gsap.set(spin, { svgOrigin: `${B.x + 160 + 360} ${B.y + 470 + 250 - 30}` });
  loop(tw + 1.0, T(1, "早些天"), (v) => gsap.set(spin, { rotation: v * 360 }));
  const tk = comp(wb, 1060, 490, 360, 260);
  R(tk.r, 0, 0, 360, 260, "taskDash", 24); TX(tk.r, 180, 80, "子任务", 40, "m");
  pop(tk, tw + .3, { from: .7 });
  const pause = comp(wb, 1190, 620, 100, 100);
  R(pause.r, 18, 14, 22, 72, "fa", 6); R(pause.r, 60, 14, 22, 72, "fa", 6);
  const tstop = T(1, "早就停了", -0.3);
  pop(pause, tstop, { from: .2 });
  const dash = mk(wb, "path", { d: "M1050 620 H950", class: "lnS" });
  packet(wb, dash, tw + .8, 1.4, { r: 8, cls: "fb" });
  // 主会话队列积压
  const tm = T(1, "积压", -2.4);
  cam(tm, tm + 1.0, { cx: B.x + 1880, cy: B.y + 560 }, 1.12);
  const q = win(wb, 1500, 250, 760, 640, "主会话 · 队列", { light: true });
  pop(q, tm + .1, { from: .8, dx: 120 });
  const msgs = ["子会话 1 已完成", "子会话 2 已完成", "子会话 3 已完成", "子会话 4 已完成"];
  msgs.forEach((s, i) => {
    const m = comp(q.body, 36, 40 + i * 118, 688, 96);
    shadowed(m.r, 688, 96, 14, 5, 7); R(m.r, 0, 0, 688, 96, "paper", 14);
    mk(m.r, "circle", { cx: 48, cy: 48, r: 16, class: "fg" }); checkPath(m.r, 40, 48, "tickW", .5);
    TX(m.r, 86, 60, s, 34, "t", "start");
    if (i === 2) R(m.r, 0, 0, 688, 96, "hlRing", 14);
    dropIn(m, T(1, "积压") + .2 + i * .55, 330, .45);
    reactShake(q, T(1, "积压") + .2 + i * .55 + .45, 5);
  });
  const un = pill(wb, 1960, 168, "没处理", { size: 34, tone: "accent", h: 64 });
  pop(un, T(1, "没处理", -0.5), { from: .3, dy: 30 });

  // ===== 镜头 3：归档疏漏 =====
  const t3 = T(1, "早些天", -0.2);
  cam(t3, t3 + 1.1, { cx: Cc.x + 1060, cy: Cc.y + 300 }, 1.0, ease.camera, .25);
  const main = paper(wc, 240, 100, 1260, 330, "主会话 · 归档前检查", { tone: "ink" });
  pop(main, t3 + .5, { from: .8, dy: 50 });
  const rows = [["后台任务", "没有", T(1, "没有后台任务", -0.6)], ["未合并的 PR", "没有", T(1, "没合并的PR", -0.8)]];
  rows.forEach(([a, b, t], i) => {
    const y = 120 + i * 100;
    TX(main.r, 50, y, a, 42, "t", "start");
    P(main.r, `M50 ${y + 26} H1180`, "rowline");
    const bv = TX(main.r, 900, y, b, 42, "a", "start");
    checkPath(main.r, 1010, y - 12, "okp", 1.2);
    gsap.set(bv, { opacity: 0 }); tl.to(bv, { opacity: 1, duration: .1 }, t + .2);
    const ck = main.r.querySelectorAll(".okp")[i]; draw(ck, t + .35, .35);
    const tw = main.r.querySelectorAll("text")[i * 2 + 1];
  });
  const btn = comp(wc, 1560, 190, 320, 150);
  shadowed(btn.r, 320, 150, 30, 8, 12); R(btn.r, 0, 0, 320, 150, "btnA", 30); TX(btn.r, 160, 96, "归档", 64, "tw");
  const tb = T(1, "归档按钮", -0.5);
  pop(btn, tb, { from: .5, dx: 260, rot: 6 });
  loop(tb + .8, T(1, "三个子会话"), (v) => gsap.set(btn.r, { y: Math.sin(v * 5) * 5 }));
  // 三个子会话：相机拉开，露出名下的子会话
  const t4 = T(1, "三个子会话", -0.4);
  cam(t4, t4 + 1.0, { cx: Cc.x + 1000, cy: Cc.y + 480 }, .86);
  [0, 1, 2].forEach((i) => {
    const x = 120 + i * 600;
    const ln = mk(wc, "path", { d: `M870 430 V525 H${x + 260} V620`, class: "lnB" });
    draw(ln, t4 + .5 + i * .35, .6);
    const c = paper(wc, x, 620, 520, 270, "子会话 " + (i + 1) , { tone: "blue" });
    pop(c, t4 + .9 + i * .35, { from: .7, dy: 60 });
    const sp = mk(c.r, "path", { d: "M70 168 a26 26 0 1 1 -26 -26", class: "lnB" });
    gsap.set(sp, { svgOrigin: `${Cc.x + x + 70 - 0} ${Cc.y + 620 + 168 - 26}` });
    loop(t4 + 1.2 + i * .35, 37, (v) => gsap.set(sp, { rotation: v * 300 }));
    const tg = pill(c.r, 112, 142, "还没收尾", { size: 30, tone: "soft", h: 54 });
    pop(tg, t4 + 1.4 + i * .35, { from: .4 });
  });
  const tx = T(1, "纠正", -0.3);
  reactPress(btn, tx, 14);
  const xs = mk(wc, "path", { d: "M1575 200 L1865 330 M1865 200 L1575 330", class: "xp" });
  draw(xs, tx + .15, .35, ease.fall);
  camShake(tx + .5, 12);
  tl.to(btn.r, { opacity: .35, duration: .3 }, tx + .55);
})();
