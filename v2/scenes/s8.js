// 内容动作补丁：静止度检查指出连续不动的区间，每处补一个跟着配音走的画面变化（高亮移到正在说的那一项、数字跳变、新内容出现）。
(() => {
  // 动作时刻挂在字幕句（编号加句内位置 0 到 1）上，配音换了也跟着走
  const C = (id, f) => { const [a, b] = id.split("-"); const c = CUES.find((q) => q.id === a), d = b ? CUES.find((q) => q.id === b) : c; return c.start + f * (d.end - c.start); };
  const S = (c, r) => G(world, st(c, r).x, st(c, r).y);
  // ---- 第 1 段 ----
  const B1 = S(1, 0), C1 = S(2, 0);
  [C("1.5", 0.13), C("1.5", 0.367)].forEach((t) => hl(B1, 1050, 480, 380, 280, t, 1.1, 24));
  hl(C1, 250, 172, 1240, 66, C("1.8", 0.07), 2.0); hl(C1, 250, 272, 1240, 66, T(1, "未合并的PR", -0.3), 2.0);
  const tb = T(1, "归档按钮", 0.6); hl(C1, 1545, 175, 350, 180, tb, 1.6, 34); hl(C1, 1545, 175, 350, 180, tb + 1.9, 1.4, 34);
  // ---- 第 2 段 ----
  const A2 = S(0, 1);
  hl(A2, 1000, 150, 820, 340, C("2.7", 0.23), 1.5, 20); hl(A2, 100, 540, 820, 340, T(2, "worktree", .6), 1.4, 20); hl(A2, 1000, 540, 820, 340, T(2, "记忆和规矩", .7), 1.4, 20);
  // ---- 第 3 段 ----
  const A3 = S(0, 2), B3 = S(1, 2), C3 = S(2, 2), D3 = S(3, 2), E3 = S(4, 2), F3 = S(5, 2);
  [["读任务卡", C("3.2-3.3", 0.62)], ["开 worktree", C("3.2-3.3", 0.722)], ["提 PR", C("3.2-3.3", 0.82)]].forEach(([s, t], i) => termLine(A3, 1090, 170 + 112 + (2 + i) * 44, s, t, .4, "wt"));
  for (let i = 0; i < 11; i++) hl(B3, 120 + (i % 4) * 190 - 6, 140 + Math.floor(i / 4) * 150 - 6, 172, 132, C("3.5", 0.14) + i * .24, .5, 18);
  for (let i = 0; i < 6; i++) hl(B3, 1000 + (i % 3) * 290 - 6, 700 + Math.floor(i / 3) * 110 - 6, 272, 92, C("3.6", 0.18) + i * .42, .6, 20);
  [[C("3.7", 0.13), 0], [T(3, "worktree目录", -0.2), 1], [T(3, "主会话ID", -0.2), 2], [T(3, "做完的标准", -0.2), 3]].forEach(([t, i]) => hl(C3, 120, 248 + i * 100, 940, 62, t, 1.4, 14));
  [0, 1, 2].forEach((i) => hl(C3, 1150, 240 + i * 90, 500, 62, C("3.10", 0.09) + i * 1.0, .9, 14));
  [0, 1, 2].forEach((i) => hl(C3, 1130, 650 + i * 80, 780, 62, C("3.11", 0.24) + i * .9, .8, 14));
  hl(D3, 160, 150, 840, 330, C("3.13", 0.4), 1.6, 20);
  [0, 1].forEach((i) => hl(D3, 580, 618 + i * 100, 940, 62, T(3, "必须列清", 0) + i * 1.0, .9, 14));
  for (let i = 0; i < 6; i++) hl(E3, 120 + i * 170 + 14, 414, 112, 142, C("3.17", 0.23) + i * .35, .5, 12);
  termLine(F3, 1090, 170 + 112 + 44, "我在这里直接问你", C("3.19", 0.49), .8);
  ["开工", "合并上线", "做完", "卡住"].forEach((s, i) => termLine(F3, 130, 170 + 112 + (1 + i) * 44, s, T(3, "开工", -0.3) + i * .5 + 1.15, .3, "wg"));
  hl(F3, 100, 170, 760, 400, T(3, "记下就行", -0.2), 1.6, 22);
  // ---- 第 4 段 ----
  const B4 = S(1, 3);
  hl(B4, 780, 160, 1100, 640, C("4.9-4.10", 0.086), 1.5, 22);
  termLine(B4, 830, 238 + 330, "Agent  name: teammate 1", T(4, "带上名字", 0), .8, "wt"); termLine(B4, 830, 238 + 390, "Agent  name: teammate 2", T(4, "带上名字", 0) + 1.0, .8, "wt");
  termLine(B4, 1334, 238 + 120, "我是 teammate 1", C("4.13", 0.02), .5, "wg"); termLine(B4, 1334, 518 + 120, "我是 teammate 2", C("4.13", 0.28), .5, "wg");
  hl(B4, 1310, 238, 550, 260, C("4.13", 0.02), 1.0, 14); hl(B4, 1310, 518, 550, 260, C("4.13", 0.28), 1.0, 14);
  // 第 4 段 team 开头：话说到哪，iTerm 主窗格就多一行
  [["4.8", "在屏幕上看它们干活"], ["4.9", "agent team"], ["4.10", "在 iTerm 里测 team"]].forEach(([id, str], i) => termLine(B4, 830, 338 + i * 56, str, C(id, 0.15), .7, "wt"));
  const C4 = S(2, 3);
  hl(C4, 720, 560 + 62 + 46, 960, 60, T(4, "原地待命", 0), 1.4, 14); hl(C4, 720, 560 + 62 + 136, 960, 60, T(4, "才能关", 0), 1.4, 14);
  // ---- 第 5 段 ----
  const B5 = S(1, 4);
  hl(B5, 100, 160, 420, 230, C("5.4-5.5", 0.441), 1.1, 18); hl(B5, 100, 420, 420, 64, C("5.4-5.5", 0.734), 1.0, 30);
  packet(B5, hidden(B5, "M700 230 H1840"), C("5.6-5.7", 0.334), 1.5, { r: 13, cls: "fa" });
  for (let i = 0; i < 6; i++) hl(B5, 560 + (i % 3) * 430 - 6, 370 + Math.floor(i / 3) * 250 - 6, 392, 202, C("5.9", 0.08) + i * .42, .6, 18);
  for (let i = 0; i < 6; i++) { const x = 560 + (i % 3) * 430, y = 370 + Math.floor(i / 3) * 250; [0, 1].forEach((k) => draw(P(B5, `M${x + 30} ${y + 84 + k * 22} h${150 - k * 50}`, "lnB"), C("5.10", 0.043) + i * .15 + k * .12, .4)); }
  // ---- 第 6 段 ----
  const A6 = S(0, 5), B6 = S(1, 5), C6 = S(2, 5), D6 = S(3, 5);
  hl(A6, 60, 170, 360, 600, C("6.3", 0.07), 1.2, 18); hl(A6, 1000, 690, 600, 190, C("6.3", 0.44), 1.0, 22);
  const tp = T(6, "偏好", -0.1);
  const lost = pill(B6, 820, 190, "排在后面的偏好", { size: 38, tone: "accent", h: 70 }); pop(lost, tp, { from: .4, dx: 80 });
  draw(mk(B6, "path", { d: "M1150 205 L1196 249 M1196 205 L1150 249", class: "xp" }), tp + 1.2, .35, ease.fall);
  hl(B6, 1080, 470, 380, 360, C("6.7", 0.26), 1.4, 12);
  draw(checkPath(B6, 1230, 430, "okp", 1.8), C("6.7", 0.49), .45);
  for (let i = 0; i < 8; i++) { const x = 780 + i * 100; draw(P(C6, `M${x} 490 V514`, "lnA"), C("6.10", 0.21) + i * .24, .22); }
  hl(C6, 1510, 590, 400, 210, C("6.11", 0.557), 1.4, 20); draw(checkPath(C6, 1800, 560, "okp", 1.5), C("6.11", 0.741), .4);
  [0, 1, 2].forEach((i) => { const d = doc(D6, 1330 + i * 10, 430, 70, 90, { lines: 2 }); pop(d, T(6, "skill", .1) + i * .3, { from: .4, dy: 20 }); moveTo(d, T(6, "skill", .5) + i * .3, .7, 160 - i * 10, -250 + i * 8); out(d, T(6, "skill", 1.2) + i * .3, .25, { to: .4 }); });
  [0, 1, 2].forEach((i) => packet(D6, hidden(D6, "M1400 520 L1560 600"), T(6, "硬性约束", 0.2) + i * .4, .6, { r: 10, cls: "fa" }));
  [0, 1].forEach((i) => hl(D6, 156, 246 + i * 110, 588, 88, C("6.16", 0.11) + i * .8, .8, 16));
  // ---- 第 7 段 ----
  const A7 = S(0, 6), B7 = S(1, 6);
  for (let i = 0; i < 6; i++) hl(A7, 100 + i * 290 + 4, 474, 252, 122, C("7.1-7.2", 0.882) + i * .35, .5, 16);
  [0, 1, 2].forEach((i) => { packet(A7, hidden(A7, "M1120 195 L1310 118"), C("7.3", 0.42) + i * .8, .6, { r: 10, cls: "fb" }); packet(A7, hidden(A7, "M1120 215 L1540 118"), C("7.3", 0.51) + i * .8, .7, { r: 10, cls: "fa" }); });
  hl(A7, 360, 680, 560, 190, C("7.4", 0.41), 1.3, 20); hl(A7, 1060, 680, 560, 190, C("7.4", 0.6), 1.3, 20);
  // 7.4 整句 5 秒多：六个会话的线依次汇到两张共用的卡上
  for (let i = 0; i < 6; i++) packet(A7, hidden(A7, `M${226 + i * 290} 600 L${i < 3 ? 640 : 1340} 680`), C("7.4", 0.05) + i * .8, .7, { r: 10, cls: i % 2 ? "fa" : "fb" });
  for (let i = 0; i < 7; i++) hl(B7, 340 + i * 168 - 4, 826, 158, 72, C("7.10", 0.25) + i * .3, .5, 18);

  // ================= 第二轮：按 GPT 配音真实时间补闷区间，每个事件对应那句话的一个意思 =================
  const lineIn = (par, d, t, dur, w = 5) => { const q = mk(par, "path", { d, fill: "none", stroke: "#fbf7ee", "stroke-width": w, "stroke-linecap": "round" }); draw(q, t, dur); return q; };
  // 3.3「我全都另开子会话去干」：三个子会话依次另开
  const A3b = S(0, 2);
  [0, 1, 2].forEach((i) => { const t = tab(A3b, 1060 + i * 250, 575, 230, 56, "子会话 " + (i + 1), { tone: "blue" }); pop(t, C("3.2-3.3", 0.732 + i * .18), { from: .4, dy: -30 }); });
  // 3.5「几份简历和问题清单去对照大代码库」：再来一份「问题清单」
  const ql = doc(B3, 400, 680, 130, 170, { lines: 3 }); const qlb = pill(B3, 380, 630, "问题清单", { size: 30, tone: "soft", h: 52 });
  pop(ql, C("3.5", 0.08), { from: .4, dy: 90 }); pop(qlb, C("3.5", 0.1), { from: .4, dy: 30 });
  moveTo(ql, C("3.5", 0.62), .7, 500, -380); out(ql, C("3.5", 0.62) + .9, .3, { to: .5 }); out(qlb, C("3.5", 0.6), .3, { to: .0 });
  // 3.6「按清单拆给六个子会话」：六条线依次送出
  for (let i = 0; i < 6; i++) { const x = 1000 + (i % 3) * 290, y = 700 + Math.floor(i / 3) * 110; packet(B3, hidden(B3, `M1370 670 L${x + 130} ${y}`), C("3.6", 0.35) + i * .42, .6, { r: 10, cls: "fb" }); }
  // 4.4「能拆成几块各干各的」：三块从主会话送到三个 sub agent
  const A4 = S(0, 3);
  [0, 1, 2].forEach((i) => { const b = pill(A4, 130 + i * 200, 560, "一块", { size: 32, tone: "soft", h: 56 }); pop(b, C("4.3-4.4", 0.033 + i * .12), { from: .4, dy: 30 }); moveTo(b, C("4.3-4.4", 0.255) + i * .15, .7, 870 - i * 200, -520 + i * 190 + 40 - 40); out(b, C("4.3-4.4", 0.255) + i * .15 + .75, .25, { to: 0 }); });
  // 4.5「只要一份报告，那就用 sub agent」：sub agent 打勾
  draw(checkPath(A4, 320, 750, "okp", 1.4), C("4.3-4.4", 0.882), .4);
  // 4.6「在主会话后台跑」
  const bg = pill(A4, 1000, 90, "后台跑", { size: 32, tone: "blue", h: 56 }); pop(bg, C("4.5", 0.08), { from: .4, dy: -20 }); out(bg, C("4.5", 0.85), .3, { to: 0 });
  // 4.8「我想在屏幕上看它们怎么干活」：我看向 iTerm 窗口
  const me4 = dot(B4, 170, 700, 45, "我", "accent"); pop(me4, C("4.7", 0.1), { from: .3 });
  const ar4 = arrow(B4, 225, 690, 770, 640, "lnA"); draw(ar4, C("4.7", 0.35), .5, ease.process, .1);
  // 4.9「那就上 agent team」：三个节点圈成一个 team
  const tbox = comp(B4, 170, 140, 500, 330); R(tbox.r, 0, 0, 500, 330, "taskDash", 30); pop(tbox, C("4.8", 0.05), { from: .85 });
  const tpill = pill(B4, 380, 60, "agent team", { size: 34, tone: "accent", h: 60 }); pop(tpill, C("4.8", 0.2), { from: .4, dy: -20 });
  // 4.13「主窗格从 87 列缩到 42 列」：宽度条
  const wbar = comp(B4, 800, 845, 1000, 28); R(wbar.r, 0, 0, 1000, 28, "meterOut", 14); const wf = R(wbar.r, 0, 0, 1000, 28, "meterFillG", 14); gsap.set(wf, { transformOrigin: "0px 14px", scaleX: 1 });
  pop(wbar, C("4.12", 0.08), { from: .8, dy: 20 });
  const w87 = TX(B4, 800, 836, "87 列", 32, "m", "start"), w42 = TX(B4, 800, 836, "42 列", 32, "a", "start"); showAt(w87, C("4.12", 0.1)); hideAt(w87, C("4.12", 0.55)); showAt(w42, C("4.12", 0.55));
  tl.to(wf, { scaleX: 42 / 87, duration: .8, ease: ease.process }, C("4.12", 0.45));
  // 4.18/4.19「AI 顺手把两个 teammate 关了」「我一看就说，别关啊，打开看看」
  const sw1 = pill(C4, 1400, 215, "别关啊", { size: 36, tone: "accent", h: 62 }); pop(sw1, C("4.18", 0.08), { from: .4, dx: -40 });
  const sw2 = pill(C4, 1400, 295, "打开看看", { size: 36, tone: "blue", h: 62 }); pop(sw2, C("4.18", 0.45), { from: .4, dx: -40 });
  // 6.3「索引文件，每次开会话全量加载」：八个小文件逐个被读进新会话
  for (let i = 0; i < 8; i++) hl(A6, 480 + (i % 4) * 320 - 6, 170 + Math.floor(i / 4) * 250 - 6, 262, 232, C("6.3", 0.4) + i * .28, .5, 14);
  // 6.4「膨胀到 157 行」：柱子里一行一行长出来
  for (let k = 0; k < 12; k++) lineIn(B6, `M345 ${790 - k * 40} H655`, C("6.4", 0.08) + k * .28, .25);
  // 6.6「排在后面的偏好每次都没加载进去，等于没写」
  const nw = pill(B6, 820, 300, "等于没写", { size: 38, tone: "ink", h: 66 }); pop(nw, C("6.6", 0.62), { from: .4, dy: 30 });
  // 6.7「我花时间整理了一遍」
  const tidy = pill(B6, 1200, 90, "整理了一遍", { size: 38, tone: "green", h: 66 }); pop(tidy, C("6.7", 0.05), { from: .4, dy: -30 }); out(tidy, C("6.7", 0.6), .3, { to: 0 });
  // 6.10「已经写进全局规矩文件的就从索引里挪走」：挪过去之后卡里多出两行
  [0, 1].forEach((i) => lineIn(C6, `M1550 ${735 + i * 26} H${1840 - i * 80}`, C("6.10", 0.62) + i * .3, .35, 4));
  // 6.13「某类活才用到的放进 skill 或者记忆」：两个去处依次亮
  hl(D6, 1530, 180, 190, 92, C("6.12", 0.2), 1.0, 36); hl(D6, 1530, 350, 190, 92, C("6.12", 0.55), 1.0, 36);
  // 7.4「不超长的记忆索引和单一真身的规矩文件」
  const m74 = comp(A7, 400, 815, 480, 24); R(m74.r, 0, 0, 480, 24, "meterOut", 12); const m74f = R(m74.r, 0, 0, 300, 24, "meterFillG", 12); gsap.set(m74f, { transformOrigin: "0px 12px", scaleX: 0 });
  pop(m74, C("7.4", 0.22), { from: .8, dy: 20 }); tl.to(m74f, { scaleX: 1, duration: .8, ease: ease.process }, C("7.4", 0.26));
  const p74 = pill(A7, 400, 760, "15KB 以内", { size: 30, tone: "accent", h: 52 }); pop(p74, C("7.4", 0.24), { from: .4, dy: -20 });
  const q74 = pill(A7, 1100, 760, "只留一个真身", { size: 30, tone: "blue", h: 52 }); pop(q74, C("7.4", 0.62), { from: .4, dy: -20 });
  draw(checkPath(A7, 1450, 765, "okp", 1.2), C("7.4", 0.8), .4);
  // ---- 补闷区间（第二轮）：静止度检查指出的 3 秒以上不动处，补跟口播走的实物动作 ----
  const card = (p, x, y, label, t, tone = "blue", w = 120, h = 150, ls = 28) => {
    const d = doc(p, x, y, w, h, { lines: 3 }); pop(d, t, { from: .3, dy: 60 });
    const l = pill(p, x - 10, y + h + 14, label, { size: ls, tone, h: 44 }); pop(l, t + .12, { from: .4, dy: 20 });
    return { d, l };
  };
  // 2.4「每样东西只管一件事」：三样东西各自一张小卡
  ["任务", "窗口", "目录"].forEach((s, i) => card(A2, 1290 + i * 130, 330, s, C("2.4-2.5", 0.147 + i * .24), ["blue", "green", "accent"][i], 110, 140));
  // 3.6「按清单拆给六个子会话」：六张任务卡依次落下
  for (let i = 0; i < 6; i++) { const d = doc(B3, 140 + i * 125, 650, 100, 130, { lines: 2 }); TX(d.r, 50, 108, String(i + 1), 34, "t"); dropIn(d, C("3.6", 0.1 + i * .14), 110, .4); }
  // 3.9「先读哪篇旧笔记，去哪查，每项回答什么」：三张答案卡落在白卡下方
  ["先读", "去查", "回答"].forEach((s, i) => card(C3, 1140 + i * 180, 590, s, C("3.10", 0.1 + i * .27), ["blue", "green", "accent"][i], 120, 150, 32));
  // 4.6「后台跑，跑完由主会话转述结论」：三份结果从分支末端飞回主会话
  const A4b = S(0, 3);
  [0, 1, 2].forEach((i) => { const d = doc(A4b, 1040, 190 + i * 190, 120, 140, { tone: "accent", lines: 3 }); const t = C("4.5", 0.22 + i * .2); pop(d, t, { from: .3, dx: 40 }); moveTo(d, t + .7, .6, -330, 0); out(d, t + 1.2, .25, { to: 0 }); });
  // 6.4「索引涨到 157 行」：新的偏好一条条掉进柱子
  for (let i = 0; i < 8; i++) { const d = doc(B6, 345 + (i % 4) * 85, 160, 80, 100, { lines: 2 }); const t = C("6.4", .08 + i * .1); dropIn(d, t, 200, .35); moveTo(d, t + .4, .35, 0, 150); out(d, t + .72, .2, { to: 0 }); }
  // 6.6「后面的偏好每次没加载进去」：没读到的偏好一张张飘走
  for (let i = 0; i < 5; i++) { const d = doc(B6, 350 + i * 65, 330, 60, 80, { lines: 1 }); const t = C("6.6", .4 + i * .09); pop(d, t, { from: .5, dy: 20 }); moveTo(d, t + .3, .7, 0, -240); out(d, t + .75, .25, { to: 0 }); }
  // 6.6「排在后面的偏好每次都没加载进去」：新会话只读到前面的行
  const nsw = win(B6, 800, 470, 780, 340, "新会话"); gsap.set(nsw.pos, { opacity: 1 }); pop(nsw, C("6.6", 0.22), { from: .6, dy: 50 });
  tline(nsw, 0, "读到 前面的行", C("6.6", 0.36), .5, { cls: "wg", size: 38, lh: 62 }); tline(nsw, 1, "后面的偏好 没读到", C("6.6", 0.58), .6, { cls: "wt", size: 38, lh: 62 });
  out(nsw, C("6.6", 0.95), .25, { to: 0 });
  // 7.8「把重复写了两遍的规矩删掉一条」：多出来的一条飞出去，再确认剩一条
  const dup = doc(B7, 1230, 430, 150, 180, { tone: "accent", lines: 3 }); pop(dup, C("7.8", 0.16), { from: .3, dy: 40 }); moveTo(dup, C("7.8", 0.42), .6, 520, 160); out(dup, C("7.8", 0.66), .3, { to: 0 });
  const dl = pill(B7, 1180, 640, "重复的删掉", { size: 32, tone: "accent", h: 56 }); pop(dl, C("7.8", 0.2), { from: .4, dy: 30 }); out(dl, C("7.8", 0.66), .3, { to: 0 });
  const ok = pill(B7, 1230, 700, "只剩一条", { size: 32, tone: "green", h: 56 }); pop(ok, C("7.8", 0.78), { from: .4, dy: 30 }); out(ok, C("7.9", 0.4), .3, { to: 0 });
  // 3.2-3.3「能单独算任务、单独提PR的，一律开子会话」：三个新的子会话窗口在下方依次开出来
  [0, 1, 2].forEach((i) => { const w = win(A3, 160 + i * 340, 710, 320, 170, "会话 " + (i + 1)); gsap.set(w.pos, { opacity: 1 }); pop(w, C("3.2-3.3", .45 + i * .17), { from: .6, dy: 50 }); tline(w, 0, "开工", C("3.2-3.3", .58 + i * .17), .4, { cls: "wg", size: 32 }); });
  // 4.19「别关啊，打开看看」：两个 teammate 窗口被点开，亮起来开始干活
  [0, 1].forEach((i) => { const w = win(C4, 120 + i * 560, 180, 520, 300, "teammate " + (i + 1)); gsap.set(w.pos, { opacity: 1 }); pop(w, C("4.18", 0.62 + i * .14), { from: .8, dy: 20 }); tline(w, 0, "收到 继续干", C("4.18", 0.72 + i * .14), .5, { cls: "wg", size: 34 }); });
  // 7.3「小活按需派给 sub agent 或者 team」：两张小活卡从主会话飞向这两个去处
  const A7b = S(0, 6);
  [[420, "sub agent"], [650, "team"]].forEach(([dx], i) => { const d = doc(A7b, 1130, 215, 80, 100, { tone: "accent", lines: 2 }); const t = C("7.3", 0.22 + i * .26); pop(d, t, { from: .3, dy: 20 }); moveTo(d, t + .35, .75, dx - 90, -120); out(d, t + 1.1, .25, { to: 0 }); });
  // 7.10「你手里的会话马上就好管多了」：七个标签上方依次打勾
  const B7b = S(1, 6);
  for (let i = 0; i < 7; i++) draw(checkPath(B7b, 340 + i * 168 + 108, 840, "okp", .8), C("7.10", .25 + i * .09), .3);
  // ---- 新增落点句（每段末尾一句）：配收束小动作 ----
  const C1b = S(2, 0);
  hl(C1b, 240, 100, 1260, 330, C("1.12", .55), 1.6, 20);
  const nb = pill(C1b, 1480, 470, "主会话不能归档", { size: 44, tone: "accent", h: 76 }); pop(nb, C("1.13", .12), { from: .4, dy: 40 });
  const one2 = pill(A2, 700, 470, "一个地方 一件事", { size: 52, tone: "accent", h: 84 }); pop(one2, C("2.10", .3), { from: .4, dy: 40 });
  const F3b = S(5, 2);
  [["任务卡", 480], ["覆盖表", 860]].forEach(([s2, x], i) => { const pp = pill(F3b, x, 565, s2, { size: 36, tone: ["blue", "green"][i], h: 62 }); pop(pp, C("3.23", .15 + i * .22), { from: .4, dy: 30 }); });
  hl(F3b, 1500, 590, 240, 100, C("3.23", .78), 1.4, 28);
  const pa4 = pill(C4, 380, 900, "要报告 用 sub agent", { size: 38, tone: "blue", h: 68 }); pop(pa4, C("4.25", .1), { from: .4, dy: 30 });
  const pb4 = pill(C4, 900, 900, "要协作 用 team", { size: 38, tone: "accent", h: 68 }); pop(pb4, C("4.26", .1), { from: .4, dy: 30 });
  const pc4 = pill(C4, 1360, 900, "完活先待命", { size: 38, tone: "green", h: 68 }); pop(pc4, C("4.26", .55), { from: .4, dy: 30 });
  for (let i = 0; i < 6; i++) hl(B5, 560 + (i % 3) * 430 - 6, 370 + Math.floor(i / 3) * 250 - 6, 392, 202, C("5.12", .1) + i * .3, .6, 18);
  hl(B5, 100, 160, 420, 230, C("5.11", .25), 1.3, 18);
  [["索引 15KB 内", 150, "accent"], ["留一个真身", 520, "blue"], ["改前先搜", 860, "green"]].forEach(([s2, x, tn], i) => { const pp = pill(D6, x, 840, s2, { size: 38, tone: tn, h: 68 }); pop(pp, C("6.17", .1 + i * .3), { from: .4, dy: 30 }); });
  const lastp = pill(B7, 700, 640, "就从这一条开始", { size: 36, tone: "green", h: 62 }); pop(lastp, C("7.11", .15), { from: .4, dy: 30 });
  // ---- 补闷区间（edge 版）----
  [0, 1, 2].forEach((i) => { const d = doc(F3b, 445 + i * 420, 700, 90, 110, { lines: 2 }); const t = C("3.22", .12 + i * .24); pop(d, t, { from: .4, dy: 20 }); moveTo(d, t + .3, .8, 35 - i * 420, -330); out(d, t + 1.05, .25, { to: 0 }); });
  [0, 1].forEach((i) => { const d = doc(F3b, 500 + i * 380, 500, 100, 120, { tone: "accent", lines: 2 }); const t = C("3.23", .2 + i * .25); pop(d, t, { from: .4, dy: 20 }); moveTo(d, t + .3, .8, 1000 - i * 380, 80); out(d, t + 1.05, .25, { to: 0 }); });
  const A4c = S(0, 3);
  [0, 1, 2].forEach((i) => { const d = doc(A4c, 700, 250 + i * 150, 100, 120, { lines: 2 }); const t = C("4.3", .14 + i * .2); pop(d, t, { from: .4, dx: -30 }); moveTo(d, t + .3, .8, 380, 0); out(d, t + 1.2, .25, { to: 0 }); });
  const B4c = S(1, 3);
  const band = mk(B4c, "rect", { x: 1260, y: 160, width: 620, height: 640, rx: 22, fill: "#b8442f", opacity: 0 });
  tl.fromTo(band, { x: 620, opacity: 0 }, { x: 0, opacity: .16, duration: .9, ease: ease.process }, C("4.12", .4));
  tl.to(band, { opacity: 0, duration: .4 }, C("4.12", .95));
  for (let i = 0; i < 6; i++) { const x = 560 + (i % 3) * 430, y = 370 + Math.floor(i / 3) * 250; const pp = pill(B5, x + 230, y + 130, "会话 " + (i + 1), { size: 28, tone: "blue", h: 46 }); pop(pp, C("5.10", .05 + i * .14), { from: .4, dy: -20 }); }
  const dA = doc(D6, 1000, 690, 110, 140, { lines: 3 }), dB = doc(D6, 1180, 690, 110, 140, { tone: "accent", lines: 3 });
  pop(dA, C("6.17", .3), { from: .4, dy: 30 }); pop(dB, C("6.17", .4), { from: .4, dy: 30 }); moveTo(dB, C("6.17", .6), .6, -180, 0); out(dB, C("6.17", .8), .25, { to: 0 }); draw(checkPath(D6, 1060, 650, "okp", 1.5), C("6.17", .88), .3);
})();
