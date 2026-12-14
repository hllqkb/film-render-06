// 第 5 段 worktree：同目录冲突，主检出不动，一个 worktree 一个会话
(() => {
  const S0 = SEG(5).start, row_ = 4;
  const A = st(0, row_), B = st(1, row_);
  const wa = G(world, A.x, A.y), wb = G(world, B.x, B.y);
  enter(5, { cx: A.cx, cy: A.cy }, 1.0);
  // ---- A 同一个目录，三个会话互相踩（5.1-5.3） ----
  const dirA = folder(wa, 640, 330, 640, 380, "代码目录", { tone: "ink" });
  pop(dirA, S0 + .1, { from: .6, dy: 70 });
  const t2 = T(5, "几个会话", 0.05);
  const ses = [[160, 220, "会话 1"], [160, 560, "会话 2"], [1450, 390, "会话 3"]].map(([x, y, l], i) => {
    const t = tab(wa, x, y, 300, 84, l, { tone: i ? "blue" : "accent" }); pop(t, t2 + i * .35, { from: .4, dx: i < 2 ? -160 : 160 });
    const ar = arrow(wa, x + (i < 2 ? 300 : 0), y + 42, i < 2 ? 650 : 1270, 520, "lnB"); draw(ar, t2 + .3 + i * .35, .45, ease.process, .1);
    return t;
  });
  [0, 1, 2].forEach((i) => { const br = pill(wa, [200, 200, 1490][i], [140, 480, 310][i] - 0, ["main", "feature-a", "feature-b"][i] === "main" ? "切到 a" : ["", "切到 b", "切到 c"][i], { size: 30, tone: "soft", h: 52 }); pop(br, t2 + .6 + i * .35, { from: .4, dy: 20 }); });
  const t3 = T(5, "冲突", -0.5);
  [0, 1, 2].forEach((i) => { const d = doc(wa, 740 + i * 150, 240 + (i % 2) * 40, 120, 150, { tone: "accent", lines: 3 }); dropIn(d, t3 + i * .2, 280, .4); reactShake(dirA, t3 + i * .2 + .4, 8); });
  const bad = mk(wa, "path", { d: "M900 400 l180 180 m0 -180 l-180 180", class: "xp" }); draw(bad, t3 + .9, .35, ease.fall); camShake(t3 + 1.25, 10);

  // ---- B 主检出目录不动，主干长出六个 worktree（5.4-5.11） ----
  const t4 = T(5, "我现在的规矩", -0.2);
  cam(t4 - .3, t4 + 1.4, { cx: B.x + 330, cy: B.y + 450 }, 1.45, ease.camera, .4);
  const tt = T(5, "最新的主干", -1.0); cam(tt, tt + 1.2, { cx: B.cx, cy: B.cy }, 1.0);
  const main = folder(wb, 100, 160, 420, 230, "主检出目录", { tone: "ink" });
  pop(main, t4 + .1, { from: .6, dy: 60 });
  const lock = pill(wb, 100, 420, "不切分支 不写代码", { size: 34, tone: "accent", h: 64 });
  pop(lock, T(5, "既不切分支", -0.3), { from: .4, dy: 30 });
  [[130, 610, "branch"], [330, 610, "edit"]].forEach(([x, y, k], i) => {
    const c = comp(wb, x, y, 180, 120); if (k === "branch") { P(c.r, "M40 100 V30 M40 70 Q40 50 80 40 H130", "ln"); mk(c.r, "circle", { cx: 40, cy: 100, r: 12, class: "fgray" }); mk(c.r, "circle", { cx: 140, cy: 40, r: 12, class: "fgray" }); }
    else { P(c.r, "M30 100 L40 60 L120 20 L140 40 L60 90 Z", "ln"); }
    pop(c, T(5, "既不切分支", -0.1) + i * .15, { from: .4, dy: 30 });
    const x2 = mk(wb, "path", { d: `M${x + 10} ${y + 10} l160 100 m0 -100 l-160 100`, class: "xp" }); draw(x2, T(5, "既不切分支", .4) + i * .2, .3, ease.fall);
  });
  // 主干与提交点
  const trunk = mk(wb, "path", { d: "M620 230 H1860", class: "lnA" }); draw(trunk, T(5, "最新的主干", -0.8), .7);
  [0, 1, 2, 3, 4].forEach((i) => { const d = mk(wb, "circle", { cx: 700 + i * 280, cy: 230, r: 16, class: i == 4 ? "fa" : "fgray" }); pop({ a: d, w: 32, h: 32 }, T(5, "最新的主干", -0.8) + .3 + i * .1, { from: .3 }); });
  const tw = T(5, "git worktree", -0.2);
  const pos6 = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 560 + (i % 3) * 430, y: 370 + Math.floor(i / 3) * 250 }));
  pos6.forEach(({ x, y }, i) => { const ln = P(wb, `M1840 230 C 1840 300 ${x + 190} 300 ${x + 190} ${y}`, "lnB"); draw(ln, tw + i * .22, .55); });
  const trees = pos6.map(({ x, y }, i) => {
    const f = folder(wb, x, y, 380, 190, "", { tone: "ink" });
    TX(f.r, 190, 120, "worktree " + (i + 1), 34, "t"); pop(f, tw + .3 + i * .22, { from: .4, dy: -50 });
    return { f, x, y };
  });
  trees.forEach(({ f, x, y }, i) => {
    const br = pill(wb, x + 20, y + 130, "新分支", { size: 28, tone: "green", h: 46 }); pop(br, T(5, "新分支", 0) + i * .06, { from: .4, dy: 20 });
    const a = dot(wb, x + 320, y + 70, 36, String(i + 1), "blue"); pop(a, T(5, "只归一个会话", -0.2) + i * .1, { from: .3 });
  });
  const t10 = T(5, "同时改代码", -0.4);
  trees.forEach(({ f }, i) => { const cur = P(f.r, `M40 ${60} h80`, "lnB"); draw(cur, t10 + i * .1, .5); loop(t10 + .6 + i * .1, SEG(5).end, (v) => gsap.set(cur, { opacity: Math.sin(v * 9) > 0 ? 1 : .3 })); });
  const t11 = T(5, "互不干扰", -0.4);
  cam(t11, t11 + 1.2, { cx: B.cx + 40, cy: B.cy + 60 }, .94);
  trees.forEach(({ f }, i) => reactSway(f, t11 + .3 + i * .05, 0));
})();
