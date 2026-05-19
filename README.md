<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,7,18&height=200&section=header&text=idea-catcher&fontSize=52&fontColor=0ff&animation=fadeIn&fontAlignY=30&desc=CAPTURE%20THE%20SPARK%20BEFORE%20IT%20FADES&descSize=12&descColor=0ff&descAlignY=50" />

<br>

<pre>
╔══════════════════════════════════════════════════════════════╗
║  ██╗██████╗ ███████╗ █████╗      ██████╗ █████╗ ████████╗  ║
║  ██║██╔══██╗██╔════╝██╔══██╗    ██╔════╝██╔══██╗╚══██╔══╝  ║
║  ██║██║  ██║█████╗  ███████║    ██║     ███████║   ██║     ║
║  ██║██║  ██║██╔══╝  ██╔══██║    ██║     ██╔══██║   ██║     ║
║  ██║██████╔╝███████╗██║  ██║    ╚██████╗██║  ██║   ██║     ║
║  ╚═╝╚═════╝ ╚══════╝╚═╝  ╚═╝     ╚═════╝╚═╝  ╚═╝   ╚═╝     ║
╠══════════════════════════════════════════════════════════════╣
║  ▓▓▓  TERMINAL-BASED IDEA CAPTURE SYSTEM v1.0.0  ▓▓▓▓▓▓▓  ║
╚══════════════════════════════════════════════════════════════╝
</pre>

<p>
  <img src="https://img.shields.io/badge/NODE-24.x-39FF14?style=flat-square&logo=nodedotjs&logoColor=39FF14&labelColor=0D1117" />
  <img src="https://img.shields.io/badge/LICENSE-MIT-FFD700?style=flat-square&labelColor=0D1117" />
  <img src="https://img.shields.io/badge/STATUS-ALIVE-00E5FF?style=flat-square&labelColor=0D1117" />
  <img src="https://img.shields.io/badge/STORAGE-JSON-D400FF?style=flat-square&labelColor=0D1117" />
</p>

</div>

---

### ⚡ 这是什么

> *「灵感像一颗流星——你只有几秒钟的时间在它消失前把它记下来。」*

**idea-catcher** 是一个极简的终端灵感捕捉器。
灵感来了 → 敲一行命令 → 自动打标签 → 存本地 → 完事。
不打岔、不加载、不弹广告——比打开记事本还快。

<br>

<div align="center">
  <table>
    <tr>
      <td align="center" width="33%">🖐️ <b>零摩擦</b><br><sub>一行命令，秒存</sub></td>
      <td align="center" width="33%">🏷️ <b>自动标签</b><br><sub>15 个类别智能匹配</sub></td>
      <td align="center" width="33%">💾 <b>纯 JSON</b><br><sub>数据永远是你自己的</sub></td>
    </tr>
  </table>
</div>

---

### ▶️ 安装

```bash
git clone git@github.com:Infp1924/idea-catcher.git
cd idea-catcher
npm link
```

搞定。之后在任意目录直接敲 `idea` 就能用。

---

### ⌨️ 命令

```bash
# ── 捕捉 ──────────────────────────
idea catch "Rust 的 ownership 机制其实很像 C++ 的 RAII"
idea catch                          # 交互模式，多行输入

# ── 浏览 ──────────────────────────
idea list                           # 列出全部
idea show 1779172268576             # 查看某条全文
idea search "ownership"             # 全文搜索

# ── 整理 ──────────────────────────
idea tags                           # 标签统计一览
```

<br>

<div align="center">
  <table>
    <tr>
      <td width="18px" align="center">🔧</td>
      <td><code>catch</code></td>
      <td>抓住一闪而过的念头</td>
    </tr>
    <tr>
      <td align="center">📋</td>
      <td><code>list</code></td>
      <td>翻看所有灵感</td>
    </tr>
    <tr>
      <td align="center">🔍</td>
      <td><code>search</code></td>
      <td>海量想法中精准定位</td>
    </tr>
    <tr>
      <td align="center">👁️</td>
      <td><code>show</code></td>
      <td>展开查看完整内容</td>
    </tr>
    <tr>
      <td align="center">🏷️</td>
      <td><code>tags</code></td>
      <td>标签分布统计</td>
    </tr>
  </table>
</div>

---

### 🧠 自动标签

输入的文字会自动匹配 15 个标签类别：

<div align="center">

| 标签 | 触发词 |
|:---:|:---|
| `rust` | rust, cargo, borrow, lifetime |
| `go` | go, golang, goroutine, channel |
| `cli` | cli, 命令行, terminal, shell, tui |
| `web` | web, react, vue, 前端, css |
| `api` | api, rest, graphql, grpc |
| `db` | 数据库, sql, mysql, postgres, mongo |
| `ai` | ai, ml, llm, gpt, claude, agent |
| `devops` | docker, k8s, ci, 部署, nginx |
| `game` | 游戏, game, godot, unity |
| `design` | 设计, ui, ux, 界面, color |
| `project` | 项目, project, side project |
| `bug` | bug, fix, 修复, 报错, error |
| `learn` | 学, learn, 教程, tutorial |
| `tool` | 工具, tool, 效率, 自动化 |
| `writing` | 写, writing, blog, 文章, notes |

</div>

> 在 `index.js` 的 `TAG_RULES` 里随便改、随便加。

---

### 📡 数据

```
~/.idea-catcher/
└── ideas.json      ← 所有灵感都在这里，纯文本，随时备份
```

一条灵感长这样：

```json
{
  "id": 1779172268576,
  "text": "用 Rust 写一个终端 Markdown 渲染器，支持代码高亮",
  "tags": ["rust", "cli", "writing"],
  "created": "2026-05-19T06:31:08.635Z"
}
```

---

### 🔮 路线图

<div align="center">
  <table>
    <tr>
      <td align="center">✅</td>
      <td>基本 CRUD（catch / list / show / search）</td>
    </tr>
    <tr>
      <td align="center">✅</td>
      <td>自动标签 + 标签统计</td>
    </tr>
    <tr>
      <td align="center">✅</td>
      <td>交互模式多行输入</td>
    </tr>
    <tr>
      <td align="center">⏳</td>
      <td><code>idea edit &lt;id&gt;</code> —— 调用编辑器修改</td>
    </tr>
    <tr>
      <td align="center">⏳</td>
      <td>Markdown / HTML 导出</td>
    </tr>
    <tr>
      <td align="center">⏳</td>
      <td>Git 自动备份</td>
    </tr>
    <tr>
      <td align="center">💭</td>
      <td>Web UI 浏览器端</td>
    </tr>
  </table>
</div>

---

<br>

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,7,18&height=80&section=footer" />

<br>

<samp>「灵感是宇宙发给你的信号。别让它丢失在噪声里。」</samp>

</div>
