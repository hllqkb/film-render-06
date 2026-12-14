// 第 6 段 记忆和规矩文件：小文件 + 索引、膨胀事故、整理规矩、一个真身
(() => {
  const S0 = SEG(6).start, row_ = 5;
  const A = st(0, row_), B = st(1, row_), Cc = st(2, row_), D = st(3, row_);
  const wa = G(world, A.x, A.y), wb = G(world, B.x, B.y), wc = G(world, Cc.x, Cc.y), wd = G(world, D.x, D.y);
  // ---- A 一堆小文件 + 索引，每次开会话全量加载（6.1-6.4） ----
  enter(6, { cx: A.cx, cy: A.cy }, 1.0);
  const ai = dot(wa, 960, 480, 100, "AI", "blue"); pop(ai, S0 + .2, { from: .3 });
  const mem = [0, 1, 2].map((i) => { const d = doc(wa, 200 + i * 90, 360 + i * 20, 130, 170, { lines: 3 }); pop(d, S0 + .5 + i * .15, { from: .3, dy: 60 }); return d; });
  const rl = doc(wa, 1450, 340, 200, 240, { tone: "accent", lines: 4 }); pop(rl, S0 + 1.0, { from: .3, dy: 60 });
  const ia = arrow(wa, 520, 450, 830, 470, "lnB"), ib = arrow(wa, 1430, 460, 1090, 480, "lnA");
  draw(ia, S0 + 1.6, .5, ease.process, .1); draw(ib, S0 + 1.9, .5, ease.process, .1);
  const tcl = S0 + 4.3;
  [ai, rl, ...mem].forEach((c, i) => out(c, tcl + i * .05, .35, { dy: -40, to: .6 }));
  [...ia, ...ib].forEach((e) => tl.to(e, { opacity: 0, duration: .3 }, tcl));
  const t3 = T(6, "一堆小文件", -0.4);
  const facts = ["偏好", "习惯", "规矩", "票", "项目", "工具", "人", "坑"];
  const dcs = facts.map((s, i) => {
    const x = 480 + (i % 4) * 320, y = 170 + Math.floor(i / 4) * 250;
    const d = doc(wa, x, y, 250, 220, { lines: 3 }); TX(d.r, 125, 190, s, 38, "t"); dropIn(d, t3 + i * .18, 300, .4); return { d, x, y };
  });
  const one = pill(wa, 560, 60, "每个文件一条事实", { size: 36, tone: "blue", h: 68 }); pop(one, T(6, "一条事实", -0.5), { from: .4, dy: 30 });
  const t4 = T(6, "索引文件", -0.6);
  const idx = paper(wa, 60, 170, 360, 600, "索引", { tone: "accent" });
  pop(idx, t4, { from: .6, dx: -200 });
  dcs.forEach(({ x, y }, i) => { row(idx.body, 30, 52 + i * 62, 300, "", 30); const ln = mk(wa, "path", { d: `M420 ${300 + i * 4} C 470 ${300} 470 ${y + 120} ${x} ${y + 120}`, class: "softA" }); draw(ln, t4 + .3 + i * .08, .4); });
  const tf = T(6, "全量加载", -0.6);
  const ses = win(wa, 1000, 690, 600, 190, "新会话"); gsap.set(ses.pos, { opacity: 1 }); pop(ses, tf, { from: .6, dx: 240 });
  const pk = P(wa, "M420 700 C 600 800 800 800 1000 790", "lnA"); draw(pk, tf + .3, .6);
  [0, 1, 2, 3, 4].forEach((i) => packet(wa, pk, tf + .9 + i * .25, .7, { r: 11, cls: "fa" }));
  tline(ses, 0, "已加载", tf + 1.2, .4, { cls: "wg" });

  // ---- B 膨胀的索引：157 行 / 29KB 超过截断线（6.5-6.8） ----
  const t5 = T(6, "涨到了", -0.8);
  cam(t5 - .3, t5 + 1.4, { cx: B.cx, cy: B.cy }, 1.0, ease.camera, .4);
  const base = 820, H = 560;
  const axis = P(wb, `M160 ${base} H1700`, "ln"); draw(axis, t5, .5);
  const barBig = comp(wb, 320, base - 520, 360, 520); R(barBig.r, 0, 0, 360, 520, "paperA", 8);
  const barSm = comp(wb, 1080, base - 340, 360, 340); R(barSm.r, 0, 0, 360, 340, "paperG", 8);
  gsap.set(barBig.a, { transformOrigin: "180px 520px" }); gsap.set(barSm.a, { transformOrigin: "180px 340px" });
  pop(barBig, t5 + .3, { from: .1, dy: 0, dur: .8 }); 
  tl.fromTo(barBig.a, { scaleY: .05 }, { scaleY: 1, duration: 1.1, ease: ease.process, immediateRender: false }, t5 + .3);
  const l1 = TX(wb, 500, base + 70, "0 行 · 0KB", 44, "a"); showAt(l1, T(6, "157行", 0) + .1); countUp(l1, T(6, "157行", 0) + .2, 1.6, 157, (n) => n + " 行 · " + Math.round(n * 29 / 157) + "KB");
  const cut = mk(wb, "path", { d: `M200 ${base - 380} H1760`, class: "lnA", "stroke-dasharray": "22 14" }); draw(cut, T(6, "截断线", -0.4), .6);
  const cl = pill(wb, 1340, base - 440, "截断线", { size: 34, tone: "accent", h: 60 }); pop(cl, T(6, "截断线", 0), { from: .4, dx: 60 });
  // 超出截断线的部分变灰：没加载
  const over = comp(wb, 320, base - 520, 360, 140); R(over.r, 0, 0, 360, 140, "dimOver", 8); TX(over.r, 180, 84, "没加载进去", 36, "tw"); pop(over, T(6, "没加载进去", -0.6), { from: .8 });
  const t8 = T(6, "103行", -0.6);
  pop(barSm, t8, { from: .9 }); tl.fromTo(barSm.a, { scaleY: .05 }, { scaleY: 1, duration: .9, ease: ease.process, immediateRender: false }, t8);
  const l2 = TX(wb, 1260, base + 70, "0 行 · 0KB", 44, "a"); showAt(l2, t8 + .1); countUp(l2, t8 + .2, 1.4, 103, (n) => n + " 行 · " + Math.round(n * 10 / 103) + "KB");
  const ar = arrow(wb, 740, base - 260, 1050, base - 200, "lnA"); draw(ar, t8 - .1, .5, ease.process, .1);

  // ---- C 整理规矩（6.9-6.11） ----
  const t9 = T(6, "15KB", -0.6);
  cam(t9 - .3, t9 + 1.4, { cx: Cc.cx, cy: Cc.cy }, 1.0, ease.camera, .4);
  const meterRow = comp(wc, 200, 190, 1500, 90); TX(meterRow.r, 0, 36, "索引大小", 34, "m", "start");
  R(meterRow.r, 0, 50, 1500, 40, "meterOut", 20); const mf = R(meterRow.r, 0, 50, 900, 40, "meterFillG", 20); gsap.set(mf, { transformOrigin: "0px 70px", scaleX: 0 });
  pop(meterRow, t9, { from: .8, dy: 40 }); tl.to(mf, { scaleX: 1, duration: 1.0, ease: ease.process }, t9 + .4);
  const lim = mk(wc, "path", { d: "M1100 250 V310", class: "lnA" }); draw(lim, t9 + .8, .3);
  const lp = pill(wc, 1030, 140, "15KB 以内", { size: 34, tone: "accent", h: 60 }); pop(lp, t9 + .9, { from: .4, dy: -20 });
  // 前后对比：157 行 29KB 越过截断线，103 行 10KB 在线下
  const tc = t9 + .5, cb = 830;
  const ax = P(wc, `M200 ${cb} H700`, "ln"); draw(ax, tc, .4);
  [["157 行", "29KB", 230, 300, "paperA"], ["103 行", "10KB", 460, 197, "paperG"]].forEach(([a, b, x, h, cl], i) => {
    const bar = comp(wc, x, cb - h, 190, h); R(bar.r, 0, 0, 190, h, cl, 8);
    gsap.set(bar.a, { transformOrigin: `95px ${h}px` }); pop(bar, tc + .2 + i * .35, { from: .1, dur: .6 });
    tl.fromTo(bar.a, { scaleY: .05 }, { scaleY: 1, duration: .8, ease: ease.process, immediateRender: false }, tc + .2 + i * .35);
    const l1 = TX(wc, x + 95, cb - h - 50, a, 36, "a"), l2 = TX(wc, x + 95, cb - h - 14, b, 32, "m"); showAt(l1, tc + .8 + i * .35); showAt(l2, tc + .8 + i * .35);
  });
  const cutL = P(wc, `M200 ${cb - 262} H700`, "lnA"); draw(cutL, tc + 1.2, .4);
  const t10 = T(6, "70个字", -0.4);
  const line70 = comp(wc, 780, 380, 700, 70); R(line70.r, 0, 0, 700, 70, "paper", 14); TX(line70.r, 24, 48, "每行一句话，写到 70 个字为止", 34, "t", "start");
  pop(line70, t10, { from: .7, dx: -200 });
  const ruler = P(wc, "M780 500 H1480 M780 488 V512 M1480 488 V512", "lnA"); draw(ruler, t10 + .5, .6);
  const sub = paper(wc, 1520, 350, 380, 200, "子索引", { tone: "blue" }); pop(sub, T(6, "子索引", -0.5), { from: .6, dx: 200 });
  const low = comp(wc, 780, 520, 470, 70); R(low.r, 0, 0, 470, 70, "paper", 14); TX(low.r, 24, 48, "低频的内容", 34, "t", "start"); pop(low, T(6, "低频", -0.3), { from: .7, dx: -200 });
  moveTo(low, T(6, "收进子索引", 0), .8, 250, -130); out(low, T(6, "收进子索引", 0) + .9, .3, { to: .5 });
  const t11 = T(6, "挪走", -0.8);
  const dup = comp(wc, 780, 640, 470, 70); R(dup.r, 0, 0, 470, 70, "paper", 14); TX(dup.r, 24, 48, "已写进全局规矩文件的条目", 30, "t", "start"); pop(dup, t11, { from: .7, dx: -200 });
  const gl = comp(wc, 1520, 600, 380, 190); R(gl.r, 0, 0, 380, 190, "winL", 18); TX(gl.r, 190, 110, "全局规矩文件", 38, "t"); pop(gl, t11 + .2, { from: .6, dx: 200 });
  moveTo(dup, t11 + .9, .8, 250, -50); out(dup, t11 + 1.7, .3, { to: .5 });

  // ---- D 全局规矩文件怎么分流，一个真身（6.12-6.19） ----
  const t12 = T(6, "每个会话必守", -0.5);
  cam(t12 - .3, t12 + 1.4, { cx: D.cx, cy: D.cy }, 1.0, ease.camera, .4);
  tl.to([wa, wb, wc], { opacity: 0, duration: .5, ease: ease.leave }, t12 - .1);
  tl.to(wd, { opacity: 0, duration: .3, ease: ease.leave }, SEG(7).start + .2);
  const g = paper(wd, 760, 330, 640, 300, "全局规矩文件", { tone: "ink" });
  pop(g, t12 + .1, { from: .6, dy: 70 });
  row(g.body, 40, 90, 560, "每个会话都要守", 40, "t"); row(g.body, 40, 170, 560, "别处没有的规矩", 40, "t");
  // 每个会话都要守：三个会话指向这份文件
  const seTabs = [0, 1, 2].map((i) => { const t = tab(wd, 160, 340 + i * 100, 240, 70, "会话 " + (i + 1), { tone: i ? "blue" : "accent" }); pop(t, t12 + .3 + i * .15, { from: .4, dx: -80 });
    const ar = arrow(wd, 400, 375 + i * 100, 750, 440 + i * 30, "lnB"); draw(ar, t12 + .5 + i * .15, .4, ease.process, .1); return { t, ar }; });
  // 别处没有的规矩：三个去处
  const br = [["skill", T(6, "skill", -0.2), 190, "blue"], ["记忆", T(6, "skill", .3), 360, "green"], ["钩子", T(6, "硬性约束", -0.2), 540, "accent"]];
  br.forEach(([s, t, y, tn]) => {
    const ar = arrow(wd, 1400, 480, 1530, y + 36, tn == "accent" ? "lnA" : "lnB"); draw(ar, t, .5, ease.process, .1);
    const p = pill(wd, 1550, y, s, { size: 40, tone: tn, h: 72 }); pop(p, t + .3, { from: .4, dx: -60 });
  });
  const t16 = T(6, "一个真身", -0.6);
  cam(t16 - .3, t16 + 1.2, { cx: D.cx, cy: D.cy + 60 }, .95);
  seTabs.forEach(({ t, ar }) => { out(t, t16 - .2, .3, { dx: -80, to: .7 }); ar.forEach((e) => tl.to(e, { opacity: 0, duration: .3 }, t16 - .2)); });
  const r1 = comp(wd, 160, 700, 700, 100), r2 = comp(wd, 1000, 700, 700, 100);
  [r1, r2].forEach((r, i) => { R(r.r, 0, 0, 700, 100, "paper", 16); TX(r.r, 30, 64, "同一条规矩" + (i ? "（副本）" : ""), 38, "t", "start"); });
  pop(r1, t16, { from: .6, dx: -160 }); pop(r2, t16 + .1, { from: .6, dx: 160 });
  moveTo(r2, t16 + 1.0, .6, -840, 0); out(r2, t16 + 1.6, .3, { to: .5 }); reactPress(r1, t16 + 1.6, 8);
  const t18 = T(6, "先搜一遍", -0.5);
  const sb = comp(wd, 160, 130, 700, 90); R(sb.r, 0, 0, 580, 90, "winL", 45); mk(sb.r, "circle", { cx: 50, cy: 45, r: 18, class: "lnB", fill: "none" }); P(sb.r, "M63 58 L80 75", "lnB");
  pop(sb, t18, { from: .6, dy: -60 });
  typed(sb.r, 100, 60, "记忆目录 + 规矩文件", 36, "t", t18 + .5, .8);
  [0, 1].forEach((i) => { const hit = comp(wd, 160, 250 + i * 110, 580, 80); R(hit.r, 0, 0, 580, 80, "paper", 14); TX(hit.r, 30, 52, i ? "规矩文件 · 命中" : "记忆目录 · 命中", 34, "t", "start"); pop(hit, t18 + 1.0 + i * .2, { from: .7, dy: 30 }); });
})();
