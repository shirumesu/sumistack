<div align="center">

<img src="assets/icon.png" alt="Sumistack" width="160">

<h3>Sumistack ~ 墨</h3>

<p><sub>给 Codex 和 Claude Code 用的小型 Skills，加上放在项目外面的知识库</sub></p>

<p>
  <a href="https://github.com/shirumesu/sumistack/releases"><img alt="版本" src="https://img.shields.io/github/v/release/shirumesu/sumistack?label=%E7%89%88%E6%9C%AC&color=22B388"></a>
  <img alt="宿主" src="https://img.shields.io/badge/%E5%AE%BF%E4%B8%BB-Codex%20%7C%20Claude%20Code-0F5C46">
  <a href="LICENSE"><img alt="许可证" src="https://img.shields.io/github/license/shirumesu/sumistack?label=%E8%AE%B8%E5%8F%AF%E8%AF%81&color=0F5C46"></a>
</p>

<h4>
  <a href="#安装">安装</a> &nbsp;｜&nbsp;
  <a href="#组成">组成</a> &nbsp;｜&nbsp;
  <a href="https://github.com/shirumesu/sumistack/issues">反馈问题</a>
</h4>

[English](README.en.md) | 简体中文

</div>

## 安装

### 消耗地球 online 金币购买

把这句话发给你的 Agent：

```text
Fetch and follow instructions from https://raw.githubusercontent.com/shirumesu/sumistack/refs/heads/main/docs/install.md
```

### 免费安装

<details>
<summary><b>Codex</b></summary>

```shell
codex plugin marketplace add https://github.com/shirumesu/sumistack.git
```

然后在 Codex 的插件管理里启用 `sumistack`，重启后新开会话生效。

</details>

<details>
<summary><b>Claude Code</b></summary>

```shell
/plugin marketplace add shirumesu/sumistack
/plugin install sumistack@sumistack
```

</details>

<details>
<summary><b>其他支持 Skills 的工具</b></summary>

下载 [sumistack-skills.zip](https://github.com/shirumesu/sumistack/releases/latest/download/sumistack-skills.zip)，解压到工具读取 Skills 的目录；或者直接 clone，之后用 `git pull` 更新：

```shell
git clone https://github.com/shirumesu/sumistack.git <skills-dir>/sumistack
```

这种方式只有 Skills，不包含 Hooks 和 `memo` 命令：会话开始时不会送入记忆，也没有校验、存档和同步。

</details>

<br>

## 组成

### Skills

| Skill | 做什么 |
| --- | --- |
| consider | 动手前判断值不值得做、怎么做、会锁定什么 |
| memo | 把代码里找不到的东西记成项目之外的 Markdown 文件：你的偏好和纠正、会再遇到的坑、放不进一行的流程和规格。经一个 git 仓库跨机器、跨 Agent 同步；Agent 用自己的读写工具直接读写，每轮结束有一道机械校验 |
| diagnose | 先拿到能复现的命令，找到根因再修 |
| inspect | 用新上下文的子代理对照原始需求审查改动。你要求时运行；需求有多条明确要求或来自成文的需求文档时，Agent 也会在交付前自己跑一次 |
| why | 从提交、PR、issue 和记忆里查清代码为什么是现在这样，注明出处，分开记录和推断，并检查当初的理由是否还成立 |
| teach | 把算法、论文、代码或系统讲到听懂为止：从问题讲起，一次只讲一步，用一个小到能手算的例子；从你的回复判断哪里没懂，同一处第二次没懂就换表达形式；有东西可看时，按内容做一页能动手的 HTML |
| design | 把界面从用途做到收尾的设计工程流程：每个元素先写清一生的十个阶段（出现、静止、悬停、按下、进行中、成功、失败、选中或不可用、内容变化、离开）再写代码，不只画静止时的样子；从零搭设计体系分九步，每步有交付和验收；没有体系的产品可以直接用一套起步参数（间距、圆角、字号、颜色、动效）和一页能打开看的样板；也管整体审核和从零定外观，附两个脚本：统计写死的数值，查没做完的地方和 AI 感 |
| deslop | 给已有设计语言的产品去掉“AI 味”：逐页审查粗体小字、无意义的彩色、闪光图标、重复的状态和不齐的间距，你逐条选，只改选中的并同步设计文档 |

### 记忆

记忆是放在项目之外的纯 Markdown 文件，在一个你自己的私有 git 仓库里，克隆到 `~/.agents/sumistack-memory`，不需要在项目里加任何文件：

```text
~/.agents/sumistack-memory/
  AGENTS.md                     你的长期指令，由 Claude Code 和 Codex 自己加载
  sessions.json                 哪些项目的会话存档包含对话正文
  context/                      所有项目共用的范围，结构同下
  projects/<project>/
    MEMORY.md                   这个项目里大多数任务都适用的规则，每个会话开始时整份送入
    notes/<主题>.md             按主题放的一行条目：坑、事实、指向
    docs/<名字>.md              放不进一行的东西：流程、方案、参考
    design/ 等                  某个 skill 或某类内容自己的文件夹，与文件夹同名的文件是它的索引
    sessions/                   每个会话一份存档，由 Hook 写入
```

要加一类新的记忆，就加一个文件夹。Agent 用自己的读写工具直接读写这些文件，你在对话里看得到每一次读和改，也可以在 GitHub 或任何编辑器里直接看、直接改。

**每个会话开始时**，Hook 送给 Agent 一段固定的内容：共用范围和当前项目的两份 `MEMORY.md`，加上其余每个记忆文件的一行说明（什么时候该读它）。送什么只取决于文件本身，不按提问匹配；`memo map` 打印的就是这段内容。

**写入有机械门槛**，每轮结束时 Hook 检查这一轮改过的记忆文件，不合格就让 Agent 当场改好：

| 门槛 | 数值 |
| --- | --- |
| 一份 `MEMORY.md` | 最多 3,000 字符 |
| 一条条目 | 一行，最多 300 字符，结尾标 `[user 日期]`（你说的）或 `[agent 日期]`（Agent 自己得出的，必须带 `Why:` 写明看到了什么） |
| 条目里的一句话 | 最多 25 个词，一个中日韩字符算半个词；一句只说一件事，先写条件再写做法（取自 ASD-STE100 简化技术英语） |
| `notes/` 下的文件 | 最多 8,000 字符，只放标题和条目 |
| 其他记忆文件 | 最多 16,000 字符，开头必须有一行 `description` 说明什么时候读它（最多 160 字符） |
| 一个文件夹 | 最多 12 个记忆文件，再多就分子文件夹并加索引 |

什么值得记、记到哪、怎么措辞，写在 [memo skill](skills/memo/SKILL.md) 里；每个数值的出处见[使用说明](docs/spec.md)。

**过去的会话**按项目存档（`sessions.json` 决定哪些项目保留对话正文）。`memo search <词> --sessions` 找出包含这些词的历史对话，`memo session <id> --turn <n>` 读其中一段。

### Hooks

| 时机 | 做什么 |
| --- | --- |
| 会话开始 | 同步记忆库，送入两份 `MEMORY.md` 和文件地图 |
| 每轮回复结束 | 检查这一轮改过的记忆文件，存档会话，有改动时同步；失败会显示出来 |

### memo 命令

| 命令 | 做什么 |
| --- | --- |
| `memo map` | 打印会话开始时送给 Agent 的内容 |
| `memo search <词> [--sessions]` | 在本项目和共用范围的记忆里按词找行；加 `--sessions` 同时找过去的会话 |
| `memo sessions`、`memo session <id>` | 列出过去的会话；读其中一段 |
| `memo check [--all]` | 按上面的门槛检查记忆文件 |
| `memo sync` | 立即同步 |

同步就是普通的 git：提交本机改动、变基到远端、推送。两台机器改了同一行时会中止并写明是哪些文件，在记忆库里 `git pull --rebase` 解决。

`AGENTS.md` 只有一份：`~/.claude/CLAUDE.md` 只留一行 `@~/.agents/sumistack-memory/AGENTS.md`，`~/.codex/AGENTS.md` 链接到同一个文件。

每台机器装好插件后在终端运行一次（需要 Node.js 22.13 以上；会逐项显示要改什么，确认后才改）：

```shell
node <sumistack>/bin/sumistack.mjs memo setup <你的私有仓库地址>
```

从 0.21 及更早版本升级的机器也要再运行一次：它会去掉旧版注册的 memo MCP 服务，并把 Claude Code 的权限规则改成允许读写记忆库的文件。手动整理用 `/sumistack:memo tidy`。详见[使用说明](docs/spec.md)。

<br>

## 致谢与许可

- [superpowers](https://github.com/obra/superpowers)、[gstack](https://github.com/garrytan/gstack)、[Waza](https://github.com/tw93/waza)
- design 参考了 [impeccable](https://github.com/pbakaus/impeccable)、[emilkowalski/skills](https://github.com/emilkowalski/skills)、[interface-design](https://github.com/Dammyjay93/interface-design)、[make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better)、[shadcn/ui 的 skill](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn)、[design.md](https://github.com/google-labs-code/design.md) 和 [vibedesign.tips](https://vibedesign.tips/zh/) 的做法
- deslop 改编自 Damir Sokolovsky 的 [unslop](https://github.com/heydamir/unslop)，`skills/deslop/` 沿用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

以 [MIT](LICENSE) 开源。更新记录见 [CHANGELOG.md](CHANGELOG.md)。
