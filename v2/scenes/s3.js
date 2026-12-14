// 第 3 段 会话和子会话：大活另开、任务卡、覆盖表、推翻、复查、汇报、归档
(() => {
  const S0 = SEG(3).start;
  const row_ = 2, X = (i) => st(i, row_);
  const A = X(0), B = X(1), C = X(2), D = X(3), E = X(4), F = X(5);
  const wa = G(world, A.x, A.y), wb = G(world, B.x, B.y), wc = G(world, C.x, C.y), wd = G(world, D.x, D.y), we = G(world, E.x, E.y), wf = G(world, F.x, F.y);

  // ---- A 大活另开子会话（3.1-3.3） ----
  enter(3, { cx: A.cx, cy: A.cy }, 1.0);
  const big1 = paper(wa, 560, 190, 820, 480, "一件大活", { tone: "ink" });
  pop(big1, S0 + .1, { from: .7, dy: 80 });
  const tk = T(3, "能单独算任务", -0.2);
  const b1 = pill(big1.body, 40, 40, "能单独成一个任务", { size: 36, tone: "blue", h: 70 });
  pop(b1, tk, { from: .4, dy: 30 });
  const b2 = pill(big1.body, 40, 150, "能单独提 PR", { size: 36, tone: "green", h: 70 });
  pop(b2, T(3, "单独提PR", -0.5), { from: .4, dy: 30 });
  const t3 = T(3, "一律开子会话", -0.4);
  moveTo(big1, t3 - .3, .8, -440, 0);
  const sub = win(wa, 1060, 170, 700, 380, "子会话");
  pop(sub, t3 + .2, { from: .6, dx: -300, dy: 40 });
  const ar = arrow(wa, 960, 420, 1050, 360, "lnA"); draw(ar, t3, .5, ease.process, .2);
  tline(sub, 0, "开工", t3 + .8, .35);
  tline(sub, 1, "按任务卡干活", t3 + 1.2, .6, { cls: "wg" });
  // 子 agent 小气泡被划掉
  const t3b = T(3, "子agent", -0.4);
  const sa = comp(wa, 1180, 640, 460, 170); R(sa.r, 0, 0, 460, 170, "taskDash", 28); TX(sa.r, 230, 105, "子 agent", 44, "m");
  pop(sa, t3b, { from: .6, dy: 40 });
  const xs = mk(wa, "path", { d: "M1200 660 L1620 790 M1620 660 L1200 790", class: "xp" }); draw(xs, t3b + .5, .35, ease.fall); camShake(t3b + .85, 7);
  cam(t3, t3 + 1.2, { cx: A.cx + 130, cy: A.cy + 30 }, 1.05);

  // ---- B 11 个方向拆给六个子会话（3.4-3.6） ----
  const t4 = T(3, "11个方向", -0.3);
  cam(t4 - .2, t4 + 1.4, { cx: B.cx, cy: B.cy }, 1.0, ease.camera, .3);
  const grid = [];
  for (let i = 0; i < 11; i++) {
    const x = 120 + (i % 4) * 190, y = 140 + Math.floor(i / 4) * 150;
    const c = comp(wb, x, y, 160, 120); R(c.r, 0, 0, 160, 120, "paper", 16); TX(c.r, 80, 78, String(i + 1), 56, "a");
    pop(c, t4 + .1 + i * .1, { from: .3, dy: -60, dur: .4 }); grid.push(c);
  }
  const repo = comp(wb, 960, 150, 820, 520);
  shadowed(repo.r, 820, 520, 20, 9, 12); R(repo.r, 0, 0, 820, 520, "winL", 20);
  for (let k = 0; k < 6; k++) { P(repo.r, `M40 ${70 + k * 70} H${760 - (k * 71) % 300}`, "soft"); }
  TX(repo.r, 40, 470, "大代码库", 42, "m", "start");
  pop(repo, T(3, "对照大代码库", -1.2), { from: .7, dx: 200 });
  const d1 = doc(wb, 560, 620, 130, 170, { lines: 3 }), d2 = doc(wb, 710, 640, 130, 170, { lines: 3 }), d3 = doc(wb, 860, 620, 130, 170, { lines: 3 });
  [d1, d2, d3].forEach((d, i) => { pop(d, T(3, "简历", -0.4) + i * .12, { from: .4, dy: 90 }); moveTo(d, T(3, "对照大代码库", 0) + i * .1, .7, 330 + i * 40, -330 + i * 8); out(d, T(3, "对照大代码库", 0) + .9 + i * .08, .3, { to: .5 }); });
  const t6 = T(3, "六个子会话", -0.5);
  const kids = [0, 1, 2, 3, 4, 5].map((i) => {
    const x = 1000 + (i % 3) * 290, y = 700 + Math.floor(i / 3) * 110;
    const t = tab(wb, x, y, 260, 80, "子会话 " + (i + 1), { tone: "blue" });
    // 细线：第一排从总线垂到胶囊上边缘，第二排从上一排胶囊下边缘短短接下来，不穿过任何字
    const ln = P(wb, i < 3 ? `M1370 670 V686 H${x + 130} V${y}` : `M${x + 130} ${y - 30} V${y}`, "lnBt"); draw(ln, t6 + i * .1, .4);
    pop(t, t6 + .2 + i * .1, { from: .4, dy: -30 });
    return t;
  });
  const probe = pill(wb, 1180, 60, "先自己摸一块底", { size: 34, tone: "soft", h: 62 });
  pop(probe, T(3, "摸一块底", -0.4), { from: .4, dy: -30 });

  // ---- C 任务卡（3.7-3.9），再接覆盖表（3.10-3.11） ----
  const t7 = T(3, "任务卡", -0.4);
  cam(t7 - .2, t7 + 1.3, { cx: C.cx - 220, cy: C.cy + 40 }, 1.0, ease.camera, .3);
  const card = paper(wc, 100, 170, 980, 600, "任务卡", { tone: "blue" });
  pop(card, t7 + .2, { from: .6, dx: 260, dy: -40, rot: 4 });
  const fields = [["范围", T(3, "范围", -0.3)], ["worktree 目录", T(3, "worktree目录", -0.4)], ["主会话 ID", T(3, "主会话ID", -0.2)], ["做完的标准", T(3, "做完的标准", -0.2)]];
  fields.forEach(([s, t], i) => {
    const y = 50 + i * 100;
    row(card.body, 40, y + 20, 900, s, 42, "t");
    const bar = P(card.body, `M360 ${y + 14} H${700 + (i % 2) * 120}`, "soft"); draw(bar, t + .1, .5);
    const ck = checkPath(card.body, 880, y, "okp", 1.1); draw(ck, t + .4, .3);
  });
  const rd = comp(wc, 1130, 200, 540, 330);
  shadowed(rd.r, 540, 330, 20, 8, 11); R(rd.r, 0, 0, 540, 330, "paper", 20);
  ["先读哪篇旧笔记", "去哪查", "每项回答什么"].forEach((s, i) => { TX(rd.r, 36, 80 + i * 90, s, 38, "t", "start"); const dd = doc(rd.r, 450, 40 + i * 90, 70, 60, { lines: 1 }); });
  pop(rd, T(3, "先读哪篇", -0.2), { from: .6, dx: 240 });
  // 覆盖表
  const t10 = T(3, "覆盖表", -0.4);
  cam(t10 - .2, t10 + 1.2, { cx: C.x + 1230, cy: C.y + 640 }, 1.0);
  const tb = comp(wc, 1120, 560, 800, 320);
  shadowed(tb.r, 800, 320, 18, 8, 11); R(tb.r, 0, 0, 800, 320, "paper", 18);
  R(tb.r, 0, 0, 800, 64, "bandInk", 18);
  ["每节多少项", "对照了", "没找到"].forEach((s, i) => TX(tb.r, 270 + i * 210, 44, s, 32, "tw"));
  ["第 1 节", "第 2 节", "第 3 节"].forEach((s, i) => { TX(tb.r, 40, 124 + i * 80, s, 36, "t", "start"); P(tb.r, `M30 ${146 + i * 80} H770`, "rowline"); [0, 1, 2].forEach((k) => { const cell = P(tb.r, `M${230 + k * 210} ${116 + i * 80} h90`, "soft"); draw(cell, t10 + .8 + i * .15 + k * .06, .3); }); });
  pop(tb, t10 + .1, { from: .6, dy: 100 });
  const nf = TX(tb.r, 690, 124 + 2 * 80, "没找到", 36, "a", "middle"); showAt(nf, T(3, "没找到多少", -0.2));

  // ---- D 没找到被推翻（3.12-3.15） ----
  const t12 = T(3, "没找到", 0) > T(3, "推翻", 0) ? T(3, "总结写着", 0) : T(3, "总结写着", 0);
  cam(t12 - .3, t12 + 1.3, { cx: D.cx, cy: D.cy }, 1.0, ease.camera, .35);
  const sm = paper(wd, 160, 150, 840, 330, "总结", { tone: "ink" });
  pop(sm, t12 + .1, { from: .7, dy: 60 });
  TX(sm.body, 60, 130, "没找到", 80, "t", "start");
  const stamp = comp(wd, 560, 250, 340, 130); R(stamp.r, 0, 0, 340, 130, "pillAc", 24); TX(stamp.r, 170, 88, "没找到", 66, "tw"); gsap.set(stamp.pos, { rotation: -8, transformOrigin: "730px 315px" });
  dropIn(stamp, t12 + .7, 340, .35); camShake(t12 + 1.05, 8);
  const tv = T(3, "推翻", -0.5);
  const cross = mk(wd, "path", { d: "M180 170 L980 440 M980 170 L180 440", class: "xp" }); draw(cross, tv, .4, ease.fall);
  out(stamp, tv + .5, .4, { dy: 60, to: 0 });
  camShake(tv + .45, 10);
  const t13 = T(3, "一个仓库", -0.3);
  out(sm, t13 - .2, .35, { to: 0 }); tl.to(cross, { opacity: 0, duration: .3 }, t13 - .2);
  const repos = [0, 1, 2].map((i) => {
    const f = folder(wd, 1060 + i * 260, 160 + (i % 2) * 40, 230, 160, "仓库 " + (i + 1), { tone: i === 0 ? "accent" : "ink" });
    pop(f, t13 + i * .15, { from: .4, dy: 50 });
    if (i) tl.to(f.r, { opacity: .35, duration: .4 }, t13 + .6);
    return f;
  });
  const ck1 = checkPath(wd, 1130, 360, "okp", 1.4); draw(ck1, t13 + .5, .3);
  const t14 = T(3, "写没有", -0.2);
  const rule = paper(wd, 560, 520, 980, 330, "写「没有」之前", { tone: "accent" });
  pop(rule, t14, { from: .6, dy: 110 });
  row(rule.body, 40, 70, 900, "搜过哪些词", 44, "t"); row(rule.body, 40, 170, 900, "查过哪些地方", 44, "t");
  [0, 1].forEach((i) => draw(checkPath(rule.body, 800, 52 + i * 100, "okp", 1.3), T(3, "必须列清", 0) + i * .4, .3));
  cam(t14 - .2, t14 + 1.0, { cx: D.cx + 420, cy: D.cy + 140 }, 1.0);

  // ---- E 第二轮复查（3.16-3.18） ----
  const t16 = T(3, "六篇交稿", -0.2);
  cam(t16 - .3, t16 + 1.4, { cx: E.cx, cy: E.cy }, 1.0, ease.camera, .35);
  const docs = [0, 1, 2, 3, 4, 5].map((i) => {
    const d = doc(we, 120 + i * 170, 190, 140, 180, { lines: 3 }); dropIn(d, t16 + .1 + i * .15, 260, .4); return d;
  });
  const t17 = T(3, "检查单", -0.3);
  const chk = docs.map((d, i) => {
    const sh = comp(we, 120 + i * 170 + 20, 420, 100, 130); R(sh.r, 0, 0, 100, 130, "paper", 10); [0, 1, 2].forEach((k) => { P(sh.r, `M16 ${34 + k * 30} h12`, "okp"); P(sh.r, `M40 ${34 + k * 30} h44`, "soft"); });
    pop(sh, t17 + i * .18, { from: .4, dy: 90 });
    const ln = P(we, `M${190 + i * 170} 370 V420`, "lnB"); draw(ln, t17 + .2 + i * .18, .25);
    return sh;
  });
  const t18 = T(3, "五处", -0.6);
  const map = paper(we, 1180, 190, 600, 480, "总地图", { tone: "green" });
  pop(map, t18 - .4, { from: .6, dx: 240 });
  cam(t18 - .3, t18 + 1.2, { cx: E.cx + 520, cy: E.cy + 70 }, 1.1);
  [0, 1, 2, 3, 4].forEach((i) => {
    const y = 40 + i * 70;
    const old = P(map.body, `M40 ${y + 16} H340`, "soft"); const nw = P(map.body, `M40 ${y + 16} H${340 + 10 * (i % 3)}`, "okp");
    gsap.set(old, { opacity: 1 }); tl.set(old, { opacity: 0 }, t18 + .3 + i * .22);
    draw(nw, t18 + .3 + i * .22, .35);
    reactPress(map, t18 + .6 + i * .22, 4);
  });

  // ---- F 汇报与归档（3.19-3.24） ----
  const t19 = T(3, "平时", -0.3);
  cam(t19 - .3, t19 + 1.4, { cx: F.cx, cy: F.cy }, 1.0, ease.camera, .35);
  const mw = win(wf, 100, 170, 760, 400, "主会话"), cwin = win(wf, 1060, 170, 760, 400, "子会话");
  pop(mw, t19 + .1, { from: .7, dx: -200 }); pop(cwin, t19 + .25, { from: .7, dx: 200 });
  tline(cwin, 0, "直接在这里处理", t19 + .9, .8);
  const t20 = T(3, "开工", -0.3);
  const tags = ["开工", "合并上线", "做完", "卡住"];
  const tg = tags.map((s, i) => { const p = pill(wf, 880, 190 + i * 80, s, { size: 34, tone: i == 3 ? "accent" : "blue", h: 64 }); pop(p, t20 + i * .5, { from: .4, dx: 200 }); moveTo(p, t20 + i * .5 + .5, .6, -380, 0); out(p, t20 + i * .5 + 1.15, .25, { to: .6 }); return p; });
  const tl1 = tline(mw, 0, "记下了", T(3, "记下就行", -0.2), .5, { cls: "wg" });
  const t22 = T(3, "不用复述给我", -0.3);
  const me = dot(wf, 960, 700, 50, "我", "accent"); pop(me, t22 - .2, { from: .3 });
  const ln22 = arrow(wf, 520, 580, 880, 690, "lnS"); draw(ln22, t22, .4);
  const x22 = mk(wf, "path", { d: "M660 610 l60 60 m0 -60 l-60 60", class: "xp" }); draw(x22, t22 + .4, .3, ease.fall);
  // 归档树
  const t23 = T(3, "孙会话", -1.0);
  cam(t23, t23 + 1.2, { cx: F.cx, cy: F.cy + 60 }, .95);
  [me, ln22[0], ln22[1], x22].forEach((e) => { const c = e.a ? e : null; if (c) out(c, t23 - .2, .3, { to: .6 }); else tl.to(e, { opacity: 0, duration: .25 }, t23 - .2); });
  const gk = [0, 1, 2].map((i) => {
    const c = tab(wf, 300 + i * 420, 690, 380, 84, "子会话 " + (i + 1), { tone: "blue" }); pop(c, t23 + .3 + i * .15, { from: .4, dy: 40 });
    const g = tab(wf, 300 + i * 420, 810, 380, 76, "孙会话", { tone: "blue" }); pop(g, t23 + .6 + i * .15, { from: .4, dy: 40 });
    const ln = P(wf, `M${490 + i * 420} 774 V810`, "lnB"); draw(ln, t23 + .5 + i * .15, .25);
    const sp = spinner(wf, 640 + i * 420 + 60, 732, 14, "lnB", t23 + .6, t23 + 3.4); c.sp = sp.g;
    return c;
  });
  const doneT = T(3, "全收尾", 0.4);
  gk.forEach((c, i) => { const dotc = c.r.querySelector("circle"); tl.to(dotc, { fill: "#1f9d73", duration: .2 }, doneT + i * .25); tl.to(c.sp, { opacity: 0, duration: .2 }, doneT + i * .25); reactPress(c, doneT + i * .25, 6); });
  const ab = comp(wf, 1500, 590, 240, 100); shadowed(ab.r, 240, 100, 24, 6, 9); R(ab.r, 0, 0, 240, 100, "btnA", 24); TX(ab.r, 120, 66, "归档", 48, "tw");
  pop(ab, T(3, "想归档", -0.4), { from: .4, dy: 60 }); reactPress(ab, T(3, "想归档", 0.5), 8);
})();
