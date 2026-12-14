// 可复用部件：终端窗口、会话标签、任务卡、文件、文件夹、药丸标签、对勾叉号。
// 结构：pos(位置) > a(入场/移动动画层) > r(受力反应层) > 内容。动画只作用在 a 或 r，互不抢属性。
function comp(p, x, y, w, h) {
  const pos = G(p, x, y), a = G(pos), r = G(a);
  return { pos, a, r, w, h, x, y };
}
const R = (p, x, y, w, h, cls, rx = 18) => mk(p, "rect", { x, y, width: w, height: h, rx, class: cls });
const P = (p, d, cls) => mk(p, "path", { d, class: cls });
const TX = (p, x, y, s, size, cls = "t", anchor = "middle") => { const e = mk(p, "text", { x, y, "font-size": size, "text-anchor": anchor, class: cls }); e.textContent = s; return e; };
const textW = (s, size) => { let w = 0; for (const ch of s) w += ch.charCodeAt(0) > 255 ? size : size * .56; return w; };

// 硬阴影：同形状偏移一份淡墨色
function shadowed(p, w, h, rx, sx = 8, sy = 11) { R(p, sx, sy, w, h, "sh", rx); }

// 终端窗口：深色，标题栏三点，body 区从 y=58 起
function win(p, x, y, w, h, title, { light = false } = {}) {
  const c = comp(p, x, y, w, h);
  shadowed(c.r, w, h, 22, 10, 14);
  R(c.r, 0, 0, w, h, light ? "winL" : "win", 22);
  mk(c.r, "path", { d: `M0 58 H${w}`, class: light ? "winLine" : "winLineD" });
  [0, 1, 2].forEach((i) => mk(c.r, "circle", { cx: 34 + i * 26, cy: 29, r: 8, class: ["dr", "dy", "dg"][i] }));
  if (title) TX(c.r, w / 2, 37, title, 24, light ? "m" : "wm");
  c.body = G(c.r, 0, 58);
  return c;
}
// 终端里的一行字：提示符 + 命令，打字揭示
function tline(c, i, str, t, dur, { cls = "wt", x = 30, size = 28, lh = 44, prompt = true } = {}) {
  const y = 58 + 54 + i * lh;
  if (prompt) TX(c.r, x, y, ">", size, "wa", "start");
  return typed(c.r, x + (prompt ? 30 : 0), y, str, size, cls, t, dur);
}
// 会话标签：圆角标签，带状态点
function tab(p, x, y, w, h, label, { tone = "blue", active = false } = {}) {
  const c = comp(p, x, y, w, h);
  R(c.r, 0, 0, w, h, "tab" + (active ? " tabA" : ""), 16);
  mk(c.r, "circle", { cx: 26, cy: h / 2, r: 8, class: tone === "accent" ? "fa" : tone === "green" ? "fg" : tone === "gray" ? "fgray" : "fb" });
  TX(c.r, 46, h / 2 + 10, label, 28, active ? "t" : "m", "start");
  return c;
}
// 纸卡：带标题条的任务卡
function paper(p, x, y, w, h, title, { tone = "ink", fold = true } = {}) {
  const c = comp(p, x, y, w, h);
  shadowed(c.r, w, h, 20, 9, 12);
  R(c.r, 0, 0, w, h, "paper", 20);
  const band = { ink: "bandInk", accent: "bandAc", blue: "bandBlue", green: "bandGreen" }[tone] || "bandInk";
  mk(c.r, "path", { d: `M0 20 Q0 0 20 0 H${w - 20} Q${w} 0 ${w} 20 V62 H0 Z`, class: band });
  if (title) TX(c.r, 26, 43, title, 30, "tw", "start");
  if (fold) mk(c.r, "path", { d: `M${w - 44} ${h} L${w} ${h - 44} L${w} ${h - 20} Q${w} ${h} ${w - 20} ${h} Z`, class: "fold" });
  c.body = G(c.r, 0, 62);
  return c;
}
// 文件页（记忆文件）：折角 + 两行
function doc(p, x, y, w, h, { tone = "ink", lines = 3 } = {}) {
  const c = comp(p, x, y, w, h);
  shadowed(c.r, w, h, 12, 6, 8);
  R(c.r, 0, 0, w, h, "paper", 12);
  mk(c.r, "path", { d: `M${w - 26} 0 L${w} 26 H${w - 26} Z`, class: "fold" });
  for (let i = 0; i < lines; i++) mk(c.r, "path", { d: `M16 ${h * .3 + i * (h * .18)} H${w - 16 - (i % 2) * 18}`, class: tone === "accent" ? "softA" : "soft" });
  return c;
}
// 文件夹（worktree 目录）
function folder(p, x, y, w, h, label, { tone = "ink" } = {}) {
  const c = comp(p, x, y, w, h);
  shadowed(c.r, w, h, 16, 8, 10);
  mk(c.r, "path", { d: `M0 16 Q0 0 16 0 H${w * .38} L${w * .48} 16 H${w - 16} Q${w} 16 ${w} 32 V${h - 16} Q${w} ${h} ${w - 16} ${h} H16 Q0 ${h} 0 ${h - 16} Z`, class: tone === "accent" ? "folderA" : "folder" });
  if (label) TX(c.r, w / 2, h / 2 + 22, label, 30, "t");
  return c;
}
// 药丸标签
function pill(p, x, y, s, { size = 30, tone = "ink", h = 54 } = {}) {
  const w = Math.round(textW(s, size) + 44);
  const c = comp(p, x, y, w, h);
  R(c.r, 0, 0, w, h, { ink: "pillInk", accent: "pillAc", blue: "pillBlue", green: "pillGreen", soft: "pillSoft" }[tone], h / 2);
  TX(c.r, w / 2, h / 2 + size * .35, s, size, tone === "soft" ? "t" : "tw");
  return c;
}
// 对勾、叉号、箭头
const checkPath = (p, x, y, cls = "okp", s = 1) => P(p, `M${x} ${y} l${14 * s} ${16 * s} l${30 * s} ${-34 * s}`, cls);
const crossPath = (p, x, y, s = 36, cls = "xp") => P(p, `M${x} ${y} l${s} ${s} M${x + s} ${y} l${-s} ${s}`, cls);
// 带箭头的线
function arrowP(p, d, cls = "lnA") { return P(p, d, cls); }
// 小人头像气泡：会话「头像」，字母
function avatar(p, x, y, r, s, tone = "blue") {
  const c = comp(p, x - r, y - r, r * 2, r * 2);
  mk(c.r, "circle", { cx: r, cy: r, r, class: tone === "accent" ? "fa" : tone === "green" ? "fg" : "fb" });
  TX(c.r, r, r + r * .36, s, r * 1.0, "tw");
  return c;
}
// 大字（章内强调字）
function big(p, x, y, s, size, cls = "t", anchor = "middle") {
  const w = textW(s, size);
  const c = comp(p, anchor === "middle" ? x - w / 2 : x, y - size, w, size * 1.3);
  TX(c.r, anchor === "middle" ? w / 2 : 0, size, s, size, cls, "start");
  return c;
}
