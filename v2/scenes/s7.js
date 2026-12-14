// 第 7 段 收尾：把整套串起来，再给一个最小动作
(() => {
  const S0 = SEG(7).start, row_ = 6;
  const A = st(0, row_), B = st(1, row_);
  const wa = G(world, A.x, A.y), wb = G(world, B.x, B.y);
  enter(7, { cx: A.cx, cy: A.cy - 70 }, 1.0, .8);
  // ---- A 整套图（7.1-7.4）：主会话 + 六子会话各带 worktree，小活派给 sub agent / team，底下共用记忆索引和规矩文件 ----
  const t1 = T(7, "大活拆成子会话", -0.3) ;
  const main = tab(wa, 800, 150, 320, 90, "主会话", { tone: "accent", active: true });
  pop(main, S0 + .05, { from: .5, dy: -40 });
  const kids = [0, 1, 2, 3, 4, 5].map((i) => {
    const x = 100 + i * 290;
    const ln = P(wa, `M960 240 V300 H${x + 130} V360`, "lnB"); draw(ln, t1 + i * .18, .45);
    const k = tab(wa, x, 360, 260, 76, "子会话 " + (i + 1), { tone: "blue" }); pop(k, t1 + .25 + i * .18, { from: .4, dy: -30 });
    return { x, k };
  });
  const t2 = T(7, "各领独立worktree", -0.5);
  kids.forEach(({ x }, i) => {
    const f = folder(wa, x + 10, 480, 240, 110, "", { tone: "ink" }); TX(f.r, 120, 74, "worktree", 30, "t");
    const ln = P(wa, `M${x + 130} 436 V480`, "lnB"); draw(ln, t2 + i * .12, .25);
    pop(f, t2 + .15 + i * .12, { from: .4, dy: -30 });
  });
  const t3 = T(7, "sub agent", -0.3);
  const sa = pill(wa, 1250, 56, "sub agent", { size: 34, tone: "soft", h: 62 }), tm = pill(wa, 1480, 56, "team", { size: 34, tone: "soft", h: 62 });
  pop(sa, t3, { from: .4, dx: 80 }); pop(tm, t3 + .2, { from: .4, dx: 80 });
  [sa, tm].forEach((p, i) => { const ln = P(wa, `M1120 195 L${1250 + i * 230 + 60} 118`, "lnS"); draw(ln, t3 + .1 + i * .2, .4); });
  const t4 = T(7, "共用不超长", -0.6);
  cam(t4, t4 + 1.0, { cx: A.cx, cy: A.cy + 60 }, .98);
  const mi = paper(wa, 360, 680, 560, 190, "记忆索引", { tone: "accent" }), rf = paper(wa, 1060, 680, 560, 190, "规矩文件", { tone: "ink" });
  pop(mi, t4, { from: .6, dy: 100 }); pop(rf, t4 + .2, { from: .6, dy: 100 });
  let lastLn;
  kids.forEach(({ x }, i) => { const ln = lastLn = P(wa, `M${x + 130} 590 V640 H${i < 3 ? 640 : 1340} V680`, "softA"); draw(ln, t4 + .5 + i * .1, .5); });
  [0, 1, 2, 3, 4, 5].forEach((i) => packet(wa, lastLn, t4 + 1.4 + i * .3, .8, { r: 9, cls: "fa" }));

  // ---- B 最小的一件事（7.5-7.10） ----
  const t5 = T(7, "最小的事", -0.2) ;
  cam(t5 - .3, t5 + 1.4, { cx: B.cx, cy: B.cy }, 1.0, ease.camera, .4);
  const file = win(wb, 360, 180, 1200, 600, "全局规矩文件 / 记忆文件", { light: true });
  pop(file, t5 + .1, { from: .7, dy: 80 });
  const t8 = T(7, "写重了两遍", -0.6);
  const hl = [0, 4].map((i) => { const h = comp(file.body, 30, 52 + i * 74, 1140, 70); R(h.r, 0, 0, 1140, 70, "hiA", 12); pop(h, t8 + i * .15, { from: .95 }); return h; });
  const rows = ["规矩 · 先搜再改", "规矩 · 每次改规矩前先搜", "规矩 · 一个真身", "规矩 · 硬约束交钩子", "规矩 · 先搜再改"];
  rows.forEach((s, i) => { typed(file.body, 50, 90 + i * 74, s, 38, "t", t5 + .6 + i * .75, .6); P(file.body, `M40 ${114 + i * 74} H1160`, "rowline"); });
  cam(t5 + 1.6, t5 + 6.5, { cx: B.cx, cy: B.cy + 20 }, 1.07);
  const t7 = T(7, "有多大", -0.4);
  const sz = comp(wb, 760, 100, 460, 40); R(sz.r, 0, 0, 460, 40, "meterOut", 20); const sf = R(sz.r, 0, 0, 300, 40, "meterFillG", 20); gsap.set(sf, { transformOrigin: "0px 20px", scaleX: 0 });
  pop(sz, t7, { from: .6, dy: 30 }); tl.to(sf, { scaleX: 1, duration: .9, ease: ease.process }, t7 + .4);
  tl.to(sf, { scaleX: .62, duration: .6, ease: ease.process }, T(7, "删掉一条", 0.3));
  const del = mk(file.body, "path", { d: "M50 " + (90 + 4 * 74 - 14) + " H520", class: "xp" }); draw(del, T(7, "删掉一条", -0.4), .4, ease.fall);
  tl.to(hl[1].a, { opacity: 0, x: 200, duration: .4, ease: ease.leave }, T(7, "删掉一条", 0.2));
  const t9 = T(7, "理干净", -0.4);
  const ck = checkPath(wb, 1330, 600, "okp", 2.4); draw(ck, t9, .5);
  // 收尾：七个标签整齐地亮起
  const t10 = T(7, "好管多了", -0.9);
  cam(t10, t10 + 1.2, { cx: B.cx, cy: B.cy + 40 }, 1.0);
  ["主", "子1", "子2", "子3", "子4", "子5", "子6"].forEach((s, i) => {
    const t = tab(wb, 340 + i * 168, 830, 150, 64, s, { tone: "green" }); pop(t, t10 + .3 + i * .1, { from: .5, dy: 40 });
  });
})();
