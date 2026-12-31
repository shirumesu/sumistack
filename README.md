<div align="center">

<img src="assets/icon.png" alt="Sumistack" width="160">

<h3>Sumistack ~ 墨</h3>

<p><sub>给 Codex 和 Claude Code 用的工程 Skills，加上放在项目外面的项目记忆</sub></p>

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

模型能把一件事做到多好，很大程度上看它的上下文里有什么：一份发版清单跟着进了改按钮的会话，占了注意力，一点忙也帮不上。Sumistack 的 Skills、记忆和 Hooks 都按这一点取舍：每个会话都要带上的部分尽量短，其余的用到才读，需要独立判断的事交给没看过对话的子代理。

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

这种方式只有 Skills，不包含 Hooks 和 `memo` 命令：会话开始时不会送入记忆，也没有提醒、复核、存档和同步。

</details>

<br>

## 组成

### Skills

| Skill | 做什么 |
| --- | --- |
| consider | 像和资深架构师聊天一样，把一个想法、一次选型谈清楚：先弄明白真正要决定的是什么，决定留给你 |
| design | 把界面当成一个体系来做：从用途、流程，到数值、组件和每个元素的完整状态，做完渲染出来、实际用过再交付。也管搭设计体系、定新外观、整体审核和去掉 AI 味 |
| inspect | 改 bug 时从症状沿调用路径找到根因，在那里修；审查时让没看过对话的子代理对照需求找作者看不到的问题，再逐条核实。先分清是代码的问题还是环境的问题 |
| explain | 把概念、算法、论文、代码或系统讲到听懂为止，也能查清代码为什么写成这样。用日常的话从问题讲起，想深入可以一层层讲到论文级别，需要时做成能动手的网页 |
| write | 写给别人看的文字：邮件、README、文档、更新说明、PR 描述、界面文案。先想清读者是谁、哪些不必说，再动笔 |
| flowit | 判断一件事该不该写成 Skill、放在哪里、写什么，依据是它要占多少上下文。脚手架和打包交给 skill-creator |
| memo | 维护项目记忆：判断什么值得记，放在哪里，什么该删 |

### 记忆

记忆是纯 Markdown 文件，在一个你自己的私有 git 仓库里，克隆到 `~/.agents/sumistack-memory`，按项目分开。项目里不需要加任何文件：

```text
~/.agents/sumistack-memory/
  AGENTS.md                你对所有项目的指令
  sessions.json            哪些项目的会话存档包含对话正文
  projects/<project>/
    instruction.md         这个项目里多数任务都要守的规则
    TODO.md                还没做的事
    ARCHITECTURE.md        整体结构，以及代码里看不出的理由
    memory/<主题>.md       只有部分任务用得上的线索
    skills/<名字>.md       这个项目自己的 Skill，你同意才会有
    design/                设计文档，由 design 维护
    sessions/              每个会话一份存档，由 Hook 写入
```

文件用到才建。会话开始时，Agent 拿到整份 `instruction.md`，其余文件每个只有一行：路径，加上什么时候该读它。`memo map` 打印的就是这段内容。

代码、注释、git log 或文档能告诉 Agent 的，不记。踩过的坑也不记：每个会话都要带着它，用上的却没几个，而且碰上的那个多半自己能走过去。完整的取舍在 [memo](skills/memo/SKILL.md) 里。

### Hooks

| 时机 | 做什么 | 宿主 |
| --- | --- | --- |
| 会话开始 | 同步记忆库，送入上面那段内容。宿主没有全局指令文件时，一并送入 `AGENTS.md` | 两者 |
| 子代理启动 | 一行：项目规则在哪个文件 | Claude Code |
| 读写记忆文件 | 文件过长或提到的文件已经不在时，提醒一行；同一问题每个会话只提醒一次 | Claude Code |
| 每轮结束 | 存档会话并同步。这一轮改过记忆时，让一个没看过对话的子代理复核，只删、并、移，不改写 | 两者；复核仅 Claude Code |

### memo 命令

| 命令 | 做什么 |
| --- | --- |
| `memo map` | 打印会话开始时送给 Agent 的内容 |
| `memo search <词> [--sessions]` | 在本项目的记忆里按词找行；加 `--sessions` 同时找过去的会话 |
| `memo sessions`、`memo session <id>` | 列出过去的会话；读其中一段 |
| `memo check [--all]` | 找出过长、没有说明、引用失效的记忆文件 |
| `memo sync` | 立即同步 |

每台机器装好插件后，在终端运行一次（需要 Node.js 22.13 以上；会逐项显示要改什么，确认后才改）：

```shell
node <sumistack>/bin/sumistack.mjs memo setup <你的私有仓库地址>
```

安装时改了什么、怎样同步、怎样看和改记忆，见[使用说明](docs/spec.md)。

<br>

## 致谢与许可

- [superpowers](https://github.com/obra/superpowers)、[gstack](https://github.com/garrytan/gstack)、[Waza](https://github.com/tw93/waza)、[mattpocock/skills](https://github.com/mattpocock/skills)、[pstack](https://github.com/cursor/plugins/tree/main/pstack)
- design 参考了 [impeccable](https://github.com/pbakaus/impeccable)、[emilkowalski/skills](https://github.com/emilkowalski/skills)、[interface-design](https://github.com/Dammyjay93/interface-design)、[make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better)、[shadcn/ui 的 skill](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn)、[design.md](https://github.com/google-labs-code/design.md) 和 [vibedesign.tips](https://vibedesign.tips/zh/) 的做法
- `skills/design/references/generated.md` 里的部分迹象和逐条挑选的做法改编自 Damir Sokolovsky 的 [unslop](https://github.com/heydamir/unslop)，这部分沿用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

以 [MIT](LICENSE) 开源。更新记录见 [CHANGELOG.md](CHANGELOG.md)。
