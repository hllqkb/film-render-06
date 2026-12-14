// 第 2 段 总判断：窗口乱成一团，然后一样东西只管一件事
(() => {
  const A = st(0, 1), w = G(world, A.x, A.y);
  enter(2, { cx: A.cx, cy: A.cy }, 1.0);
  // 2.1-2.2 一堆窗口堆叠
  const L = [[120, 140, 760, 420, "Claude Code", -3], [760, 120, 760, 400, "Codex", 4], [1100, 330, 700, 400, "Claude Code", -5],
    [340, 360, 700, 420, "Codex", 3], [620, 250, 740, 430, "Claude Code", -2], [80, 460, 640, 340, "Codex", 5], [1180, 80, 600, 340, "Claude Code", 2]];
  const wins = L.map(([x, y, ww, hh, ti, rot], i) => {
    const c = win(w, x, y, ww, hh, ti, { light: i % 3 === 1 });
    for (let k = 0; k < 4; k++) P(c.body, `M30 ${52 + k * 48} H${ww - 60 - ((k * 97 + i * 53) % 220)}`, "miniLine");
    gsap.set(c.pos, { rotation: rot, transformOrigin: `${x + ww / 2}px ${y + hh / 2}px` });
    const tt = SEG(2).start + .15 + i * (0.42 - i * .03);
    pop(c, tt, { from: .5, dy: 120, rot: rot * 2, dur: .45 });
    reactShake(c, tt + .45, 4);
    return c;
  });
  // 2.3 想明白：全部被扫出画面
  const tc = T(2, "想明白", -0.2);
  wins.forEach((c, i) => out(c, tc + i * .06, .4, { dx: (i % 2 ? 1 : -1) * 1400, dy: (i % 3 - 1) * 260, to: .8 }));
  // 2.4 一个容器装一件事
  const t4 = Math.min(T(2, "每样东西", -0.6), tc + 0.5);
  cam(t4 - .2, t4 + 1.0, { cx: A.cx, cy: A.cy - 20 }, 1.3);
  const box = paper(w, 660, 250, 600, 400, "一个地方", { tone: "ink" });
  pop(box, t4, { from: .7, dy: 70 });
  const d1 = doc(box.body, 230, 60, 140, 190, { lines: 3 });
  pop(d1, t4 + .5, { from: .3, dy: -80 });
  const one = pill(w, 800, 690, "一件事", { size: 40, tone: "accent", h: 70 });
  pop(one, t4 + 1.0, { from: .4, dy: 40 });
  // 2.5 什么都装：撑爆
  const t5 = T(2, "什么都装", -0.8);
  const junk = [[40, -50, "tab"], [420, -30, "folder"], [30, 190, "doc"], [440, 200, "win"], [250, 250, "tab"], [200, -60, "folder"]];
  junk.forEach(([x, y, k], i) => {
    const o = comp(box.r, x + 20, y + 40, 150, 120);
    if (k === "tab") { R(o.r, 0, 0, 150, 56, "tab", 14); mk(o.r, "circle", { cx: 26, cy: 28, r: 8, class: "fb" }); }
    if (k === "folder") R(o.r, 0, 0, 150, 110, "folder", 14);
    if (k === "doc") R(o.r, 0, 0, 110, 140, "paper", 12);
    if (k === "win") { R(o.r, 0, 0, 160, 110, "win", 14); }
    dropIn(o, t5 + i * .22, 300, .4);
    reactShake(box, t5 + i * .22 + .4, 7);
  });
  tl.to(box.a, { scaleX: 1.22, scaleY: 1.18, transformOrigin: "300px 200px", duration: 1.1, ease: ease.process }, t5 + .3);
  const bad = mk(w, "path", { d: "M1080 230 L1180 330 M1180 230 L1080 330", class: "xp" });
  draw(bad, t5 + 1.1, .35, ease.fall); camShake(t5 + 1.45, 9);
  // 清场
  const t6 = T(2, "拆成了几块", -0.3);
  cam(t6 - .4, t6 + .8, { cx: A.cx, cy: A.cy }, 1.0);
  [box, one, bad].forEach((c) => out(c.a ? c : { a: c, w: 1, h: 1 }, t6, .4, { dy: 60, to: .7 }));
  // 2.6-2.8 四块
  const cards = [
    [100, 150, "会话和子会话", T(2, "会话和子会话", -0.1), "blue"],
    [1000, 150, "sub agent 和 agent team", T(2, "agent team", -0.3), "ink"],
    [100, 540, "worktree", T(2, "worktree", -0.2), "green"],
    [1000, 540, "记忆和规矩文件", T(2, "记忆和规矩", -0.3), "accent"],
  ].map(([x, y, ti, t, tone], i) => {
    const c = paper(w, x, y, 820, 340, ti, { tone });
    pop(c, t, { from: .6, dy: 80, dx: (i % 2 ? 160 : -160) });
    return { c, t, i };
  });
  const [c1, c2, c3, c4] = cards.map((o) => o.c);
  const T1 = cards[0].t, T2 = cards[1].t, T3 = cards[2].t, T4 = cards[3].t;
  // c1 主 + 子
  { const m = tab(c1.body, 60, 90, 200, 62, "主会话", { tone: "accent", active: true }); pop(m, T1 + .4, { from: .5, dx: -40 });
    [0, 1, 2].forEach((k) => { const ln = P(c1.body, `M260 121 H330 V${80 + k * 78} H400`, "lnB"); draw(ln, T1 + .6 + k * .15, .4);
      const t = tab(c1.body, 400, 50 + k * 78, 210, 56, "子会话 " + (k + 1), { tone: "blue" }); pop(t, T1 + .8 + k * .15, { from: .5, dx: -50 }); }); }
  // c2 圆点网
  { const pts = [[140, 170], [330, 90], [330, 230], [520, 160]];
    const lines = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 2]].map(([a, b]) => P(c2.body, `M${pts[a][0]} ${pts[a][1]} L${pts[b][0]} ${pts[b][1]}`, "lnB"));
    draw(lines, T2 + .3, .5, ease.process, .08);
    pts.forEach(([x, y], k) => { const a = dot(c2.body, x, y, 34, ["A", "B", "C", "D"][k], k ? "blue" : "accent"); pop(a, T2 + .4 + k * .1, { from: .3 }); });
    const pk = lines[0]; packet(c2.body, pk, T2 + 1.0, .8, { r: 9, cls: "fa" }); packet(c2.body, lines[4], T2 + 1.5, .8, { r: 9, cls: "fa" }); }
  // c3 目录和分支
  { const f = folder(c3.body, 40, 80, 220, 150, "主干"); pop(f, T3 + .4, { from: .5, dx: -40 });
    [0, 1, 2].forEach((k) => { const ln = P(c3.body, `M260 155 H330 V${60 + k * 70} H400`, "lnB"); draw(ln, T3 + .6 + k * .15, .4);
      const g = folder(c3.body, 400, 25 + k * 70, 200, 56, "", { tone: "ink" }); pop(g, T3 + .8 + k * .15, { from: .5, dx: -50 }); }); }
  // c4 记忆文件堆 + 索引
  { const idx = doc(c4.body, 40, 40, 160, 200, { tone: "accent", lines: 4 }); pop(idx, T4 + .4, { from: .5, dx: -40 });
    [0, 1, 2, 3].forEach((k) => { const d = doc(c4.body, 280 + k * 120, 70 + (k % 2) * 60, 100, 130, { lines: 2 }); pop(d, T4 + .6 + k * .12, { from: .4, dy: -40 });
      const ln = P(c4.body, `M200 140 Q250 ${130 + k * 10} ${280 + k * 120} ${135 + (k % 2) * 60}`, "softA"); draw(ln, T4 + .6 + k * .12, .35); }); }
  // 2.9 边界：缩小一点，画十字分隔线，再推近
  const t9 = T(2, "分开", -0.8);
  cam(t9, t9 + 1.0, { cx: A.cx, cy: A.cy - 10 }, .97);
  const v = mk(w, "path", { d: "M960 130 V880", class: "lnA" }), h = mk(w, "path", { d: "M80 510 H1840", class: "lnA" });
  draw([v, h], t9 + .5, .7, ease.process, .15);
  camShake(t9 + 1.2, 6);
})();
