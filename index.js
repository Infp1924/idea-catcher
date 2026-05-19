#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { homedir } from "os";
import { createInterface } from "readline";

// ── Config ──────────────────────────────────────────────
const DATA_DIR = join(homedir(), ".idea-catcher");
const DATA_FILE = join(DATA_DIR, "ideas.json");
const EDITOR = process.env.EDITOR || process.env.VISUAL || "notepad";

// ── Auto-tag keyword map ────────────────────────────────
const TAG_RULES = [
  { tag: "rust",   keys: ["rust", "cargo", "borrow", "lifetime"] },
  { tag: "go",     keys: ["go", "golang", "goroutine", "channel"] },
  { tag: "cli",    keys: ["cli", "命令行", "terminal", "终端", "shell", "tui"] },
  { tag: "web",    keys: ["web", "网页", "前端", "frontend", "react", "vue", "css", "html"] },
  { tag: "api",    keys: ["api", "接口", "rest", "graphql", "grpc"] },
  { tag: "db",     keys: ["数据库", "db", "sql", "mysql", "postgres", "sqlite", "mongo"] },
  { tag: "ai",     keys: ["ai", "ml", "机器学习", "llm", "gpt", "claude", "模型", "agent"] },
  { tag: "devops", keys: ["docker", "k8s", "ci", "cd", "部署", "deploy", "nginx", "proxy"] },
  { tag: "game",   keys: ["游戏", "game", "godot", "unity", "unreal"] },
  { tag: "design", keys: ["设计", "design", "ui", "ux", "界面", "color", "配色"] },
  { tag: "project",keys: ["项目", "project", "side project", "开源"] },
  { tag: "bug",    keys: ["bug", "fix", "修复", "报错", "错误", "error"] },
  { tag: "learn",  keys: ["学", "learn", "教程", "tutorial", "了解", "研究"] },
  { tag: "tool",   keys: ["工具", "tool", "效率", "自动化", "script"] },
  { tag: "writing",keys: ["写", "writing", "blog", "博客", "文章", "notes"] },
];

// ── Storage ──────────────────────────────────────────────
function load() {
  if (!existsSync(DATA_FILE)) return [];
  return JSON.parse(readFileSync(DATA_FILE, "utf8"));
}
function save(ideas) {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(DATA_FILE, JSON.stringify(ideas, null, 2), "utf8");
}

// ── Auto-tag ─────────────────────────────────────────────
function autoTag(text) {
  const lower = text.toLowerCase();
  return TAG_RULES
    .filter(({ keys }) => keys.some((k) => lower.includes(k)))
    .map(({ tag }) => tag);
}

// ── Format ───────────────────────────────────────────────
function formatIdea(i, idx) {
  const time = new Date(i.created).toLocaleString("zh-CN", { hour12: false });
  const tags = i.tags.length ? ` [${i.tags.join(" ")}]` : "";
  const preview = i.text.length > 60 ? i.text.slice(0, 60) + "..." : i.text;
  return `${String(idx).padStart(3, " ")}. ${preview}${tags}\n      ${time}`;
}

// ── Commands ─────────────────────────────────────────────
function cmdCatch(args) {
  if (args.length > 0) {
    const text = args.join(" ");
    const idea = { id: Date.now(), text, tags: autoTag(text), created: new Date().toISOString() };
    const ideas = load();
    ideas.unshift(idea);
    save(ideas);
    console.log(`\n  ✨ 捕捉成功!  #${idea.id}`);
    if (idea.tags.length) console.log(`  🏷  标签: ${idea.tags.join(", ")}`);
    return;
  }
  // interactive mode
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  console.log("\n  💡 按下 Ctrl+D (或输入 .save) 保存, Ctrl+C 取消\n");
  const lines = [];
  rl.setPrompt("  > ");
  rl.prompt();
  rl.on("line", (line) => {
    if (line.trim() === ".save") { rl.close(); return; }
    lines.push(line);
    rl.prompt();
  });
  rl.on("close", () => {
    const text = lines.join("\n").trim();
    if (!text) { console.log("  已取消"); return; }
    const idea = { id: Date.now(), text, tags: autoTag(text), created: new Date().toISOString() };
    const ideas = load();
    ideas.unshift(idea);
    save(ideas);
    console.log(`\n  ✨ 捕捉成功!  #${idea.id}`);
    if (idea.tags.length) console.log(`  🏷  标签: ${idea.tags.join(", ")}`);
  });
}

function cmdList() {
  const ideas = load();
  if (ideas.length === 0) return console.log("\n  📭 还没有灵感，快去捕捉第一个吧: idea catch \"...\"");
  console.log(`\n  📋 灵感收集箱 (${ideas.length} 条)\n`);
  ideas.forEach((i, idx) => console.log(" " + formatIdea(i, idx + 1)));
  console.log("");
}

function cmdShow(args) {
  const id = Number(args[0]);
  if (!id) return console.log("  用法: idea show <id>");
  const ideas = load();
  const idea = ideas.find((i) => i.id === id);
  if (!idea) return console.log(`  未找到 #${id}`);
  console.log(`\n  💡 #${idea.id}`);
  console.log(`  🕐 ${new Date(idea.created).toLocaleString("zh-CN", { hour12: false })}`);
  if (idea.tags.length) console.log(`  🏷  ${idea.tags.join(", ")}`);
  console.log(`  ${"-".repeat(40)}`);
  idea.text.split("\n").forEach((l) => console.log(`  ${l}`));
  console.log("");
}

function cmdSearch(args) {
  const keyword = args.join(" ").toLowerCase();
  if (!keyword) return console.log("  用法: idea search <关键词>");
  const ideas = load();
  const hits = ideas.filter((i) => i.text.toLowerCase().includes(keyword));
  if (hits.length === 0) return console.log(`  未找到包含 "${keyword}" 的灵感`);
  console.log(`\n  🔍 找到 ${hits.length} 条:\n`);
  hits.forEach((i) => console.log(" " + formatIdea(i, ideas.indexOf(i) + 1)));
  console.log("");
}

function cmdTags() {
  const ideas = load();
  const counts = {};
  ideas.forEach((i) => i.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 0) return console.log("\n  还没有标签");
  console.log(`\n  🏷  标签 (${sorted.length} 种)\n`);
  sorted.forEach(([tag, n]) => console.log(`  ${tag.padEnd(12)} ${"█".repeat(n)} ${n}`));
  console.log("");
}

function cmdEdit(args) {
  const id = Number(args[0]);
  if (!id) {
    const ideas = load();
    if (ideas.length === 0) return console.log("  还没有灵感");
    return cmdEdit([String(ideas[0].id)]);
  }
  const ideas = load();
  const idx = ideas.findIndex((i) => i.id === id);
  if (idx === -1) return console.log(`  未找到 #${id}`);
  const tmpFile = join(DATA_DIR, `edit-${id}.md`);
  writeFileSync(tmpFile, ideas[idx].text, "utf8");
  console.log(`  在编辑器中修改 ${tmpFile}`);
  console.log(`  保存后用 idea edit --done ${id} 完成编辑`);
}

function cmdHelp() {
  console.log(`
  💡 idea-catcher —— 抓住一闪而过的灵感

  用法:
    idea catch "灵感的描述"     捕捉一条灵感（自动标签）
    idea catch                   交互模式，多行输入
    idea list                    列出所有灵感
    idea show <id>               查看某条灵感
    idea search <关键词>         搜索灵感
    idea tags                    查看所有标签
    idea help                    显示此帮助

  数据: ${DATA_FILE}
`);
}

// ── Main ─────────────────────────────────────────────────
const [, , cmd, ...args] = process.argv;

switch (cmd) {
  case "catch":
  case "add":
  case "c":
    cmdCatch(args);
    break;
  case "list":
  case "ls":
  case "l":
    cmdList();
    break;
  case "show":
  case "view":
  case "s":
    cmdShow(args);
    break;
  case "search":
  case "find":
  case "grep":
    cmdSearch(args);
    break;
  case "tags":
  case "t":
    cmdTags();
    break;
  case "help":
  case "h":
  case undefined:
    cmdHelp();
    break;
  default:
    // maybe they typed `idea "some thought"` directly? treat as catch
    cmdCatch([cmd, ...args]);
}
