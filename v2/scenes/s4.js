// 第 4 段 sub agent 和 agent team：怎么选，关 teammate 的事故
(() => {
  const S0 = SEG(4).start, row_ = 3;
  const A = st(0, row_), B = st(1, row_), Cc = st(2, row_);
  const wa = G(world, A.x, A.y), wb = G(world, B.x, B.y), wc = G(world, Cc.x, Cc.y);

  // ---- A sub agent：拆块各干各的，只回一份报告（4.1-4.6） ----
  enter(4, { cx: A.cx, cy: A.cy }, 1.0, 1.0);
  const mw = win(wa, 100, 190, 700, 520, "主会话");
  pop(mw, S0 + .45, { from: .7, dx: -200 });
  tline(mw, 0, "这个活能拆成几块", S0 + .9, .9);
  const pa = pill(wa, 140, 780, "sub agent", { size: 38, tone: "blue", h: 72 }); pop(pa, T(4, "sub agent", -0.3), { from: .4, dy: 40 });
  const pb = pill(wa, 450, 780, "agent team", { size: 38, tone: "accent", h: 72 }); pop(pb, T(4, "agent team", -0.3), { from: .4, dy: 40 });
  hl(wa, 120, 770, 280, 92, T(4, "很干脆", -0.2), 1.6, 36);
  tline(mw, 1, "最后只要一份报告", T(4, "一份报告", -1.6), .9);
  const t4 = T(4, "各干各的", -0.8);
  const subs = [0, 1, 2].map((i) => {
    const c = comp(wa, 1000, 170 + i * 190, 560, 150); R(c.r, 0, 0, 560, 150, "taskDash", 24); TX(c.r, 40, 66, "sub agent " + (i + 1), 38, "m", "start");
    R(c.r, 40, 100, 400, 14, "miniTrack", 7); const bar = R(c.r, 40, 100, 400, 14, "miniFill", 7); gsap.set(bar, { transformOrigin: "40px 107px", scaleX: 0 });
    pop(c, t4 + i * .35, { from: .5, dx: -200, dy: (1 - i) * 60 });
    const ln = P(wa, `M800 450 C 900 450 900 ${245 + i * 190} 1000 ${245 + i * 190}`, "lnB"); draw(ln, t4 + i * .35, .5);
    loop(t4 + .8 + i * .35, T(4, "一份报告") + .6, (v) => gsap.set(bar, { scaleX: Math.min(1, v * (.35 + i * .06)) }));
    return c;
  });
  const t5 = T(4, "一份报告", -0.1);
  const rep = comp(wa, 860, 450, 200, 250); R(rep.r, 0, 0, 200, 250, "paper", 16); [0, 1, 2, 3].forEach((k) => P(rep.r, `M30 ${60 + k * 40} H${170 - (k % 2) * 40}`, "soft")); TX(rep.r, 100, 36, "报告", 32, "a");
  pop(rep, t5 + .4, { from: .3, dx: 80 }); 
  moveTo(rep, T(4, "转述结论", -0.5), .8, -430, 20);
  subs.forEach((c, i) => out(c, T(4, "转述结论", -0.6) + i * .1, .3, { dx: 60, to: .6 }));
  tline(mw, 2, "转述结论", T(4, "转述结论", 0.2), .5, { cls: "wg" });

  // ---- B agent team：来回商量 + iTerm 分窗格（4.7-4.15） ----
  const t7 = T(4, "来回商量", -0.5);
  cam(t7 - .3, t7 + 1.4, { cx: B.cx, cy: B.cy }, 1.0, ease.camera, .4);
  const pts = [[260, 300, "A", "accent"], [560, 210, "B", "blue"], [560, 420, "C", "blue"]];
  const ls = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => P(wb, `M${pts[a][0]} ${pts[a][1]} L${pts[b][0]} ${pts[b][1]}`, "lnB"));
  draw(ls, t7 + .2, .5, ease.process, .1);
  pts.forEach(([x, y, l, tn], i) => { const a = dot(wb, x, y, 54, l, tn); pop(a, t7 + .3 + i * .12, { from: .3 }); });
  [0, 1, 2, 0, 1].forEach((k, i) => packet(wb, ls[k % 3], t7 + 1.0 + i * .5, .6, { r: 10, cls: i % 2 ? "fa" : "fb" }));
  const standby = pill(wb, 400, 520, "长时间待命", { size: 36, tone: "soft", h: 66 });
  draw(P(wb, "M560 474 V520", "lnB"), T(4, "长时间待命", -0.7), .3);
  pop(standby, T(4, "长时间待命", -0.6), { from: .4, dy: 30 });
  spinner(wb, 770, 553, 22, "lnB", T(4, "长时间待命", -0.4), T(4, "屏幕上看"));
  // iTerm 窗口
  const t8 = T(4, "屏幕上看", -0.5);
  const it = comp(wb, 780, 160, 1100, 640);
  shadowed(it.r, 1100, 640, 22, 10, 14); R(it.r, 0, 0, 1100, 640, "win", 22); mk(it.r, "path", { d: "M0 58 H1100", class: "winLineD" });
  [0, 1, 2].forEach((i) => mk(it.r, "circle", { cx: 34 + i * 26, cy: 29, r: 8, class: ["dr", "dy", "dg"][i] }));
  TX(it.r, 550, 37, "iTerm", 24, "wm");
  pop(it, t8, { from: .75, dx: 220 });
  const pane0 = comp(it.r, 20, 78, 1060, 540); R(pane0.r, 0, 0, 1060, 540, "miniPane", 12);
  TX(pane0.r, 30, 60, "主窗格", 34, "wm", "start");
  [0, 1, 2, 3].forEach((k) => P(pane0.r, `M30 ${110 + k * 56} H${900 - k * 120}`, "miniLine"));
  pop(pane0, t8 + .2, { from: .9 });
  const rulerT = T(4, "87列", -0.2);
  const c87 = pill(it.r, 170, 20, "87 列", { size: 36, tone: "accent", h: 62 }); 
  pop(c87, rulerT - 1.0, { from: .4, dy: -20 });
  // 分窗格：主窗格缩窄，teammate 窗格滑入
  const t12 = T(4, "分窗格", -0.5);
  tl.to(pane0.a, { scaleX: .46, transformOrigin: "0px 270px", duration: .8, ease: ease.camera }, t12);
  tl.to(c87.a, { x: -240, duration: .8, ease: ease.camera }, t12);
  const tm = ["teammate 1", "teammate 2"].map((n, i) => {
    const c = comp(it.r, 530, 78 + i * 280, 550, 260); R(c.r, 0, 0, 550, 260, "miniPane", 12); TX(c.r, 24, 54, "teammate · " + n, 32, "wm", "start");
    [0, 1].forEach((k) => P(c.r, `M24 ${100 + k * 50} H${400 - k * 120}`, "miniLine"));
    pop(c, t12 + .4 + i * .25, { from: .8, dx: 260 });
    return c;
  });
  const t13 = T(4, "87列", 0);
  const n42 = pill(it.r, 170, 20, "42 列", { size: 36, tone: "accent", h: 62 }); pop(n42, T(4, "42列", -0.3), { from: .4, dy: -20 });
  tl.to(c87.a, { opacity: 0, duration: .2 }, T(4, "42列", -0.3));
  // 独立会话、互发消息、费 token
  const t14 = T(4, "独立会话", -0.2);
  const pl = P(it.r, "M810 220 V350", "lnA"); draw(pl, t14 + .3, .4);
  packet(it.r, pl, t14 + .8, .6, { r: 11, cls: "fa" });
  packet(it.r, pl, t14 + 1.5, .6, { r: 11, cls: "fb" });
  const tok = pill(wb, 1380, 840, "更费 token", { size: 38, tone: "accent", h: 70 });
  pop(tok, T(4, "更费token", -0.6), { from: .3, dy: 40 }); camShake(T(4, "更费token", -0.6) + .4, 5);

  // ---- C 事故：teammate 被关 + 规矩（4.16-4.24） ----
  const t16 = T(4, "踩过坑", -0.3);
  cam(t16 - .3, t16 + 1.4, { cx: Cc.cx, cy: Cc.cy }, 1.0, ease.camera, .4);
  const tms = [0, 1].map((i) => { const c = win(wc, 120 + i * 560, 180, 520, 300, ["teammate 1", "teammate 2"][i]); pop(c, t16 + .1 + i * .2, { from: .6, dy: 60 }); tline(c, 0, "待命中", t16 + .6, .4, { cls: "wg" }); return c; });
  const t18 = T(4, "顺手把两个", -0.2);
  tms.forEach((c, i) => { const x = mk(wc, "path", { d: `M${140 + i * 560} 200 l480 260 m0 -260 l-480 260`, class: "xp" }); draw(x, t18 + i * .3, .35, ease.fall); tl.to(c.a, { opacity: .3, duration: .5, ease: ease.leave }, t18 + .5 + i * .3); tl.to(x, { opacity: 0, duration: .3 }, t18 + .9 + i * .3); camShake(t18 + .35 + i * .3, 8); });
  const t19 = T(4, "别关啊", -0.2);
  const me = dot(wc, 1330, 280, 54, "我", "accent"); pop(me, t19, { from: .3 });
  const t20 = T(4, "叫不到", -0.8);
  const err = win(wc, 1250, 530, 600, 250, "按名字叫"); pop(err, t20, { from: .6, dy: 80 });
  tline(err, 0, "@teammate 1", t20 + .5, .4); tline(err, 1, "叫不到", t20 + 1.1, .4, { cls: "wa", prompt: false });
  const t21 = T(4, "上下文", -0.8);
  [0, 1, 2].forEach((i) => { const d = doc(wc, 140 + i * 160, 600, 120, 160, { lines: 3 }); dropIn(d, t21 + i * .12, 200, .35); out(d, t21 + 1.0 + i * .15, .4, { dy: 120, to: .3 }); });
  const t22 = T(4, "定死了", -0.3);
  out(err, t22 - .4, .3, { to: 0 });
  cam(t22, t22 + 1.2, { cx: Cc.cx, cy: Cc.cy }, 1.0);
  const rl = paper(wc, 700, 560, 1000, 300, "规矩", { tone: "accent" });
  pop(rl, t22 + .2, { from: .6, dy: 100 });
  row(rl.body, 40, 80, 920, "干完活：原地待命", 46, "t"); row(rl.body, 40, 170, 920, "我说关：才能关", 46, "t");
  [0, 1].forEach((i) => draw(checkPath(rl.body, 850, 60 + i * 90, "okp", 1.4), T(4, i ? "才能关" : "原地待命", 0) + .1, .3));

  // ---- 选择：多开 agent（4.25-4.26） ----
  const t25 = T(4, "多开agent", -0.4);
  const q = win(wc, 360, 660, 620, 190, "对 AI 说"); pop(q, t25, { from: .6, dy: 60 });
  tline(q, 0, "多开 agent", t25 + .5, .6);
  out(rl, t25 - .1, .35, { dy: 60, to: .7 });
  const t26 = T(4, "这套标准", -0.5);
  [["sub agent", 0, 1100], ["agent team", 1, 1440]].forEach(([n, i, x]) => {
    const p = pill(wc, x, 740, n, { size: 40, tone: i ? "blue" : "ink", h: 80 }); pop(p, t26 + i * .25, { from: .4, dy: 50 });
    const ar = arrow(wc, 990, 760, x - 10, 780, "lnA"); draw(ar, t26 + i * .25 - .1, .4, ease.process, .15);
  });
})();
