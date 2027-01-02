# Changelog

## v0.29.0 - 2027-01-02

### 记忆

- 还没运行 setup 的电脑上，在项目里新开会话时，Claude 会在第一次回复的末尾告诉你记忆没有启用，并给出可以直接运行的命令。以前只发一条宿主提示，很容易看不到，Claude 也不知道。
- 本机的 `CLAUDE.md` 或 Codex 的 `AGENTS.md` 和记忆库里的内容不同时，setup 列出差异让你选用哪份，不再报错停下。选记忆库的，原文件会备份在旁边；选本机的，它会替换记忆库里的那份。`--yes` 不替你选，遇到这种情况仍会停下。
- 修复 Windows 上的两个 setup 问题：装了 Codex、但还没有任何说明文件时中途崩溃；两份内容相同、只是换行符不同时也被当成冲突。
- 只有 Codex 有说明文件时，setup 会把它移进记忆库，不再报错。Windows 上 `AGENTS.md` 改了以后，直接再跑一次 setup 就能更新 Codex 的副本，不用先删掉它。

## v0.28.0 - 2026-12-31

### 记忆

- 记任何东西之前先过一道门槛：多少会话要带着它，多少会话用得上？一半以上的会话都要带、只有十分之一用得上的，不记；只是让过程多绕一下、最后仍能做成的，也不记。踩坑因此一律不记。复核的子代理也按这条删。
- 没有选项目的会话不再有记忆：不送入项目记忆，不存档。包括直接在主目录里打开的，以及 Claude 桌面版、Codex、Antigravity 为没有文件夹的对话新建的目录。以前 Claude 桌面版的这类对话共用一个叫 `scratch` 的项目，现在没有了；记忆库里留下的 `projects/scratch` 可以直接删。
- 只在等某件事发生的内容（等补丁、等上服务器改一处）写进 `TODO.md`，发生后删掉，不再写成记忆。

## v0.27.0 - 2026-12-31

### Skills

- explain 的示例页换成可以直接拿来填的素材 `assets/lesson.html`。一份文件分两半：前半是现成的零件（一步步前进后退和播放、点开能看算式的数字格、会移动的结构图、谁找了谁的时序、曲线、标出正在运行哪几行的代码、先猜再看），亮暗色和手机都已处理；后半是要写的课，示范填的是“缓存满了该扔掉谁”。`page.md` 按“哪里不清楚”列出该用哪个零件，写页面时不必读前半。

### 记忆

- 记忆文件怎么写都能读：`description` 用哪种 YAML 写法都行，`instruction.md` 一字不改地送入，不是列表的 `TODO.md`、和文件夹同名的笔记、`.MD` 后缀、链接里单独的 `%`、文件名里的空格和引号，都不会再丢内容或报错。过长的 `description` 在清单里截到 160 字符。
- `memo check` 会列出放错位置、任何会话都看不到的文件，不再把行内代码里的示例链接当成失效引用。
- 会话归档不再记录 token 用量。只有 v0.22.0 删掉的记忆网页用过它。旧归档不动。

## v0.26.0 - 2026-12-31

这一版按一件事重新整理了整套：上下文里多一段用不上的内容，模型做事就差一点。每个会话都要带上的部分尽量短，其余用到才读，需要独立判断的事交给没看过对话的子代理。Skill 从 8 个变成 7 个，所有 Skill 的 `description` 加起来从约 4,300 字符减到约 2,500。

**不兼容**：记忆的文件布局变了，旧布局不会自动转换，见“记忆”。用过 diagnose、why、teach、deslop 的地方改用下面的新名字。

### Skills

- consider 重写：从“先给结论、六项评估、事前验尸”改成和资深架构师那样的自然讨论。先弄清真正要决定的是什么；容易撤回的顺口定下，难撤回的和口味问题留给你；新项目里那些没人提、按习惯就定掉的选择（语言、架构、怎么安装）要说出来。不规定回复格式，不预测将来会怎么失败，不为反对而反对。外部案例要有出处，不编经历。
- inspect 合并了 diagnose。
  - 查 bug：从症状沿调用路径往回找到第一处出错的状态，一句话说清根因再改，改在根因处。
  - 审查：一个没看过对话的只读子代理，一轮，专找作者看不到的问题（漏做的需求、没设计过的边界、并发），主 Agent 逐条核实。只在你要求时，或者改动本身足够大时才用。
  - 新增两条共同标准：什么算问题（受支持的用户真能碰到；一连串小概率事件凑在一起的，只有基础设施和公共库才算），以及是代码还是环境的问题（只在这台机器上坏的，提醒你修环境，不往代码里加兼容）。
- explain 合并了 teach 和 why。用日常的话从问题讲起，同一个例子一层层深入，最深到论文级别；回复本身不打开任何文件也要能看懂，网页是补充。查历史原因时不再套固定格式。
- write 新增：写给别人看的文字。先定读者和目的，再逐条问该不该说；缩短靠删内容，不靠压缩句子；最后对照原文，再查对话里的信息有没有漏进去。
- flowit 新增：一件事该不该写成 Skill、放在哪一层、写什么，按它要占多少上下文来判断。脚手架和打包交给 skill-creator。
- design 并入 deslop：整体审核时逐条列出、由你逐条选；AI 感的迹象合并进 `generated.md`。新的数值、变体或组件要先说明现有的哪个最接近、为什么不行。在 artifact 或样稿里可以先把设计做出来，进产品前先把数值归入体系。lint 只在现成工具已有规则、几乎不误报、同类错误又出现时才提议。
- memo 重写：先问该不该记。依次考虑不记、改代码、写注释、现成的 lint 规则、流程文档、`instruction.md`、`memory/`、项目 Skill，取第一个合适的。踩坑不进记忆。

### 记忆

- 只按项目存放，通用层只剩 `AGENTS.md`；`context/` 不再读取。
- 每个项目是 `instruction.md`（整份送入）、`TODO.md`（只报条数）、`ARCHITECTURE.md`、`memory/`、`skills/`（你同意才建）和 `design/`。`MEMORY.md`、`notes/`、`docs/` 的布局作废。
- 除了 `description` 不再规定格式：去掉了一行一条、来源标签、句长和文件夹数量的限制。
- `memo check` 改查过长的文件、缺少的说明、失效的引用和疑似密钥。去掉了 setup 里清理 0.21 旧版 MCP 服务的步骤。

### Hooks

- 会话开始只送当前项目的 `instruction.md` 和其余文件各一行。恢复的会话只在内容变了时再送。宿主没有全局指令文件时，一并送入 `AGENTS.md`，不改你的配置；Windows 上也不再每次覆盖 Codex 的那份副本，`AGENTS.md` 改了以后，删掉副本再跑一次 setup。
- 新增：读写记忆文件时，文件过长或引用失效，提醒一行，同一问题每个会话一次（仅 Claude Code）。
- 新增：这一轮改过记忆，就在任务结束时让一个没看过对话的子代理复核，只删、并、移，不改写（仅 Claude Code）。原来的格式校验和打回去掉了。
- 新增：子代理启动时用一行告诉它项目规则在哪个文件（仅 Claude Code）。
- 只有 Claude Code 支持的事件放在 `hooks/hooks.json`，两个宿主共用的放在 `hooks/shared.json`。Codex 更新后需要重新信任 Hook。

### 依据

- [98 个公开的工程 Skill 里 92 个没有明显作用](https://arxiv.org/abs/2603.15401)，有用的是补上模型本来会漏的步骤。所以这次以删和并为主。
- [两个职责相同的 Skill 同时加载时，规则遵守率明显下降，合成一份则不会](https://arxiv.org/abs/2610.25064)。
- [指令文件和代码不一致时，加一句“以代码为准”，照代码做的比例从 4.2% 升到 91.4%](https://arxiv.org/abs/2610.30571)。会话开始的那段内容里有这一句。
- [让模型反复改写记忆会丢东西](https://arxiv.org/abs/2605.12978)，也[常常丢掉是谁说的](https://arxiv.org/abs/2608.01679)。所以复核只准删、并、移。
- 本机两个月的使用记录：why 和 deslop 一次没被调用过，旧的格式校验一次没打回过。

## v0.25.0 - 2026-12-28

### Skills

- 新增 teach：把一个算法、论文、代码或系统讲到听懂为止。说“不懂”“讲解一下”“什么原理”时使用，讲解中的每一次追问也用。AI 默认会从成品讲起、一次讲完，没听懂就换个说法再讲一遍，这个 skill 改的就是这三件事。
  - **从问题讲起**：放进去的是什么、想得到什么、最笨的办法、它在哪里不行，再引出想法和计算。一条消息只讲一站，全程用一个小到能手算的例子。
  - **“当我 12 岁”只管语言，不管深度**：用词日常，机制一样不少。讲到屏幕上每个数都能手算、每一步都知道为什么为止。水平按概念判断，不按人判断。
  - **新东西出现时先答四个问题**：哪来的、干什么用、有几个、和已有的什么关系。
  - **从回复判断懂没懂**：“也就是……？”是最好的证据，只改错的那一处；“没问题”只代表这一步，不代表整条链。同一处第二次没懂就换表达形式，不写第三种说法。
  - **鼓励用 HTML 画出来**：有东西可看就做成能动手的网页，而且每页按内容设计，不套版式。先想清学习者想象不出什么、白板上会画什么、让他动哪里。
  - 附 `assets/example.html`：一次真实讲解里留下的网页，讲 154 字节的程序怎么认手写数字，用来说明好的效果是什么样。
- 依据：
  - 一次 68 分钟、18 条追问的真实讲解，逐轮对照哪种讲法没懂、哪种立刻懂了。
  - 辅导与学习的研究（[支架与已有知识](https://doi.org/10.1016/j.learninstruc.2025.102142)、[导师很难猜对学生错在哪](https://www.tandfonline.com/doi/abs/10.1207/s1532690xci2203_4)）、[多媒体学习原则](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf)、[算法可视化的效果](https://faculty.cc.gatech.edu/~stasko/papers/jvlc02.pdf)、[AI 按年级解释的准确度](https://aclanthology.org/2025.findings-acl.1306.pdf)。“没懂就换表达形式”没有找到对照实验，依据是那次讲解。

## v0.24.0 - 2026-12-24

### Skills

- design 换了主线：先写清一个元素的一生，再写代码。AI 做界面时容易只画出静止、有数据、一切顺利的那一刻，按下没反应、等待时能连点、失败没有样子、消失时直接不见，都是没人决定过的阶段。
  - **一生分十个阶段**：出现、静止、注意到（悬停和焦点）、按下、进行中、成功、失败、停留（选中、不可用）、内容变化、离开。每个阶段回答用户的一个问题，正文用一个保存按钮从头写到尾。空着的一格就是没决定，不适用要写理由；阶段之间怎么过渡、中途反转怎么办也要定。
  - 新增 `lifecycle.md`：十个阶段各自要做到什么，加上按钮、输入框、开关、标签页、列表行、菜单、提示、弹窗、toast、数据区、图片、拖拽这十二类元素现成的写法，包括东西消失以后焦点、选中和滚动位置去哪；还有一张“该用菜单、浮层、弹窗、抽屉、页面、toast 还是横幅”的对照表。
  - 新增 `build.md`：从零搭设计体系的九步（盘点 → 方向 → 基础数值 → 第一个组件做到底 → 其他控件 → 浮层和反馈 → 组合模式 → 页面迁移 → 守住和交接），每步有交付物和过关条件。先做深再做宽：十二个只有外观的组件不如三个做完整的。进度记在覆盖表里（组件 × 阶段），打勾要有渲染图或实际操作为证，换个会话也能接着做。
  - 新增 `parameters.md` 和 `assets/starter.html`：开箱即用的起步参数。4px 网格的间距、控件高度、字号行高、圆角和内层圆角、颜色的明度阶梯（附十六进制值，给 Flutter、Swift 这类不用 OKLCH 的平台）、成功 / 警告 / 失败色、阴影、各状态的强度、动效时长和曲线、各种等待和停留的时间。样板是一页能直接打开的 HTML，亮暗两套，摆出按钮、输入框、开关、分段控件、列表行、菜单、toast、弹窗和数据区能画出来的阶段，两个保存按钮可以真的跑一遍成功和失败。先由你或产品定七个选择（主色、灰的冷暖、字体、圆角、密度、节奏、层次靠什么分），其余照用；项目已有的数值永远优先。各家规范不一致的地方列出了范围，写明是选择而不是标准。
  - 新增 `generated.md`：AI 感和跑偏的迹象，各写怎么找到、换成什么。原因都是没人做决定时模型拿了最常见的那个，所以只列禁止清单撑不久，每一处都要说得出告诉了用户什么。
  - `done.md` 改成过关清单：每一条都配“怎么抓到它没做”，不靠重读自己的代码。规格块以一生为中段；整体审核从四个角度改成五个，“完成度”拆成“一生”和“观感”。
- 新增 `scripts/gaps.mjs`：在源码里找可能没做完的地方（有悬停没按下、去掉了焦点框、键盘到不了的点击区、空的处理函数、吞掉的错误、没有名字的图标、`transition: all`、从零放大、假内容、没考虑减弱动效）和 AI 感（渐变文字、紫色渐变、侧边色条、emoji、闪光图标、全大写小标题、脉冲点、毛玻璃、宣传腔）。支持 Web、Dart、Swift、Kotlin。每一行都是线索，要打开确认；查不出来不代表没有。
- `census.mjs`：传入以 `..` 开头的路径时不再当成隐藏目录而得到 0 个文件；删了文件还没暂存时不再崩溃；找不到界面源码时报错退出。
- 依据：
  - 十五个左右公开的设计 skill 和指南，主要是 [impeccable](https://github.com/pbakaus/impeccable)、[emilkowalski/skills](https://github.com/emilkowalski/skills)、[make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better)、[shadcn/ui](https://github.com/shadcn-ui/ui)。没有一家要求写代码前先列出组件的每个阶段，阶段之间的过渡、消失之后的去向也很少提到，这次补的主要是这些。
  - AI 做界面常犯的错：[vibedesign.tips](https://vibedesign.tips/zh/)、[对 2,830 个首页的统计](https://host0.ai/blog/do-vibe-coded-sites-look-the-same)（雷同主要来自没改过的组件库默认值，紫色渐变不到 3%）等。
  - 参数：Material 3、Fluent 2、Carbon、Radix、shadcn/ui、Tailwind、Primer、Atlassian、Polaris、Spectrum 公开的数值，Apple 的指南和 WCAG 2.2。样板的文字和边界在 72 种色相、亮暗两套、每种底色上算过对比度，文字都不低于 4.5:1，边界不低于 3:1。

## v0.23.0 - 2026-12-23

### Skills

- design 重写，从“怎样做得统一”扩成“怎样算成熟的设计”。一次完整的应用整改里，最影响使用的问题都不在外观上：点了转圈的按钮会触发整行、一处在忙整个面板变灰、保存时再点的修改被悄悄丢掉，而旧版几乎只管数值和组件。
  - **决定的顺序**：用途 → 流程 → 状态和内容 → 结构 → 外观 → 动效，后面的补不了前面的缺。“改好看一点”往往其实是流程或结构的问题。每次改动都要说得出服务于哪一项，“看着更好”不算理由。
  - 新增 `flow.md`（交互流程）：动手前给每个操作写一行表（点下去、进行中、被什么替换或停止、成功、失败、撤销），再过六问：很慢、失败、再点一次、点另一个、离开、回来。附 20 条默认规则（忙碌只锁自己，新操作替换旧的，先打开再在里面读取，等待都能停，错误写在出错的地方并只重试那一步，状态从源头读而不是由页面记着……），以及这类问题在代码里通常藏在哪。
  - 新增 `layout.md`（布局与嵌套）：先把嵌套关系和现有数值列成表；内边距跟着容器的种类走，外面不比里面紧；同一容器里的内容左右各对齐一条线，文字按钮按字对齐；内层圆角由外层算出；放不下时谁让位；提示和它所说的内容怎么挨着。连续圆角作为整个产品的决定，写明大圆角才看得出来。
  - 新增 `explore.md`（外观还没定的时候）：先弄清要什么、看同类成熟产品的做法、在产品外用真实的 token 和内容做原型，由你逐项决定，再按产品标准重做。主题和皮肤分三档深度，由应用提供插槽、主题去填，页面里不判断当前是哪个主题；特效要说得出告诉用户什么，关掉和看不见时不耗性能。
  - 整体审核改成四个角度各派一个子代理：流程、体系、布局、完成度。`audit-brief.md` 是共用的简报，加上收到报告后的处理：逐条核对、合并同因、采纳或说明理由不采纳、自下而上改。
  - 验证加了整页的前后对比：动了 token 或共用组件，就把整页改前改后并排看。单个组件的状态图都正常，放进页面仍可能出错（按钮没贴到右边、提示条碰到面板）。
  - lint 规则写明怎么落地：报错里写替代品，迁移到全部通过，故意放一处违规看它真的报错。
- design 的写法按公开的 skill 编写指南和实测调整：
  - 正文是短的步骤，加一个从头到尾的真实例子；每份参考都写明什么改动才需要读，小改动一份都不用读。旧版一次普通改动要读六份。
  - 描述写明很小的改动、只说“看着不对”“卡住了”的请求也要用它。
  - “你”（负责人）和“用户”（用产品的人）分开称呼。
- `census.mjs`：`--compare` 发现扫描范围和基线不同时报错退出，不再把多扫的目录算成新增；结果里写出总数前后。
- 依据：Anthropic 的 [Skill 编写指南](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)和 [Claude Code 文档](https://code.claude.com/docs/en/skills)、[agentskills.io](https://agentskills.io/skill-creation/best-practices)、[SkillsBench](https://arxiv.org/abs/2602.12670)（短到中等长度、按步骤写的 skill 提升明显，写成大全的几乎没有提升甚至变差）、[Arize 的综述](https://arize.com/blog/how-to-write-effective-ai-agent-skills/)。

## v0.22.0 - 2026-12-15

### Skills

- 新增 design：改界面时走的设计工程流程，解决“一次改一处，整个应用越改越不统一”。它不带视觉风格，外观和观感以产品自己的设计文档和你的决定为准。写或改任何界面前加载；你要求统一、审查界面或组件库，或者要建立设计文档时也用它。
  - 四层：token、组件、模式、页面。数值只出现在 token 里，页面里不写字面量，也不自己处理状态和动效。改动落在拥有这个决定的最低一层：“这个弹窗打开太慢”先当作 token 或组件的问题，而不是在这一处改个数。
  - 复用阶梯：先说清元素的角色，再按“直接用 → 加一个有意义的变体 → 第二处要用时抽成组件并把第一处迁过去 → 新建”的顺序走。平台原生控件先包一层再用，原生 API 和替代它的组件记在一张表里，页面不得绕过。
  - 完成度台账：每个组件在设计文档里有一段不超过 15 行的规格，标 raw / built / finished 三级和未达标项。一类组件的水平按最差的那个算；这次给某个组件加了同类没有的东西（按下反馈、加载态、焦点框），就把同类一起补上，补不了的逐个记成缺口，不留没记录的差异。
  - 完成度清单（`done.md`）：交互状态、数据状态、内容的极端情况、鼠标 / 键盘 / 触摸 / 触控板、无障碍、主题与减弱动效、组件所在的每种背景、动效、反馈。每一项要么做了，要么写明为什么不适用。
  - 观感（`feel.md`）：把“轻盈、顺畅、跟手”对应到能设置、能检查的参数：按角色的时长和缓动、位移和缩放的幅度、加载指示什么时候出现、每条边只用一种分隔手段。各家规范有分歧的地方（退出用什么缓动、加载指示延迟多久）写明要自己选一个并记下来。
  - 验证（`verify.md`）：静态检查 → 离屏渲染出状态图并看图 → 无界面交互（键盘走查、连点、慢响应和失败）→ 动效（逐帧采样、读实际数值、中途打断）→ 交给人试的 3 到 6 件事。前四级都不需要占用屏幕；附 Web、Flutter、SwiftUI、Compose 各自的做法。
  - 设计文档（`system.md`）：`design.md`（观感、原则、带日期的采纳与否决记录）加 foundations、components、patterns、screens，各有行数上限。代码管数值，文档管角色、规则、决定和缺口。没有设计文档的项目，先从代码里量出已有的体系再写，不凭空发明。
  - `scripts/census.mjs`：统计界面代码里写死的时长、缓动、颜色、圆角、间距、字号、字重、阴影、透明度、缩放和 z-index，列出每个值用了几次、只出现一两次的离群值及其位置、字面量最多的文件。`--json` 存基线，`--compare` 在任何一类增多时以 1 退出。支持 Dart、CSS / SCSS / Less、JS / TS（含 JSX、Vue、Svelte、Astro 和 Tailwind 任意值）、Swift、Kotlin。它按正则读源码，会漏也会多算，结论要打开对应行确认。
  - 全局整理：先量（census、组件分级），把同类组件并排渲染出来比，再自下而上改。把代码改回文档写明的体系不需要确认；会改变产品外观的由你决定，先给前后对比。
- 依据：
  - 公开 skill 的做法调研：impeccable、emilkowalski/skills、interface-design、gstack、Waza、shadcn 的 skill、google-labs-code/design.md、userinterface-wiki、ui-skills。它们大多有“持久设计文件、状态清单、时长表”，但没有一家维护拉平旧组件的完成度台账，对代码里硬编码的机械检查也很少，例子几乎只有 Web。
  - 数值出处：Material 3、Carbon、Fluent 2、Apple HIG、WCAG 2.2、Nielsen Norman Group。
  - 一次真实的界面整改里踩到的问题：控件的底色和页面背景相同时只剩一道内阴影、浮层细边在遮罩上显成一圈白框、只在输入框有焦点时出现的按钮造成 Tab 陷阱、弹窗背后的页面缩放被否决。

### memo

记忆从“SQLite 里的短条目，经 MCP 工具查和写”改回纯 Markdown 文件。原因是实际用下来条目的形态只适合一小类内容：规格、流程、设计决策这些放不进 300 字符，只能另存成文档再用一条条目指过去；而真正每次都该生效的项目规则，却要靠 Agent 想起来去查。MelonBanG 的 80 条里有 63 条从未被引用，被用到 3 次以上的 4 条全是常驻规则。

- **存储**：记忆就是 `~/.agents/sumistack-memory` 里的 Markdown 文件，Agent 用自己的读写工具直接读写，你在对话里看得到每次读和改，也可以在 GitHub 或编辑器里直接看和改。每个范围（`context/` 和 `projects/<项目>/`）里：
  - `MEMORY.md`：大多数任务都适用的规则；
  - `notes/<主题>.md`：按主题放的一行条目；
  - `docs/<名字>.md`：放不进一行的流程、方案、参考；
  - 其他文件夹：某个 skill 或某类内容自己的一组文件，与文件夹同名的文件是索引。design skill 的设计文档放在 `design/`，`design/design.md` 是入口。
- **会话开始**：Hook 送入固定的一段内容——共用范围和当前项目的两份 `MEMORY.md`，加上其余每个记忆文件的一行 `description`（什么时候读它）。送什么只取决于文件，不按提问匹配；`memo map` 打印这段内容。地图超过上限时，文件多的文件夹折叠成一行。
- **机械门槛**：每轮结束时 Hook 检查这一轮改过的记忆文件，不合格就把问题交回给 Agent 当场改；同样的问题第二次出现时改为提示你，不会卡住这一轮。
  - 一份 `MEMORY.md` 最多 3,000 字符。两份加地图不超过 Claude Code 允许 Hook 送入的 10,000 字符，也接近 Vercel 评测里保持满分召回的 8KB 常驻索引。
  - 一条条目一行，最多 300 字符，结尾标 `[user 日期]` 或 `[agent 日期]`；Agent 自己得出的条目必须带 `Why:`，写明看到了什么。
  - 条目里一句话最多 25 个词，一个中日韩字符算半个词；一句只说一件事，先写条件再写做法，同一个东西只用一个叫法。这几条取自 ASD-STE100（简化技术英语：指令句 20 词、描述句 25 词）。
  - `notes/` 下的文件最多 8,000 字符，只放标题和条目；其他文件最多 16,000 字符（Anthropic 记忆工具截断文件视图的大小），开头必须有一行 `description`，最多 160 字符。
  - 一个文件夹最多 12 个记忆文件，再多就分子文件夹并加索引。
  - 文件里出现密钥形状的内容会被拒绝。
- **检索**：`memo search <词>` 在本项目和共用范围的记忆里按词找行，结果有上限；加 `--sessions` 同时找出包含这些词的历史对话，`memo session <id> --turn <n>` 读其中一段，`memo sessions` 列出最近的会话。过去的会话只代表当时的情况，输出里会提醒先核对代码。调研过 claude-mem、episodic-memory、Codex memories 和 Letta 的做法后选了“先给紧凑命中、再按需展开”的两层，不建索引：文件少而小，直接扫。
- **同步**：改回普通的 git（提交、变基、推送）。两台机器改了同一行时中止并写明是哪些文件。
- **会话存档**：格式升到 v3，仍然记录 token 用量和（`sessions.json` 允许的项目的）对话，不再有“查了什么、引用了什么”这些记忆事件。
- **去掉的东西**：
  - memo MCP 服务和它的 7 个工具、Codex 的 MCP 启动器；
  - SQLite 数据库、条目的强弱和影子、逐条合并的同步、`entries.jsonl` / `signals.tsv` 快照；
  - `memo` 的 `brief`、`find`、`keys`、`put`、`del`、`restore`、`pin`、`unpin`、`wrong`、`mv`、`show`、`review`、`log`、`replay`；
  - PostToolUse 和 SubagentStop 两个 Hook；
  - 记忆网页（`ui/`）。它读的条目快照和记忆事件都没有了。已部署的 Worker 需要你自己删除。
- **升级**：每台机器更新插件后再运行一次 `sumistack memo setup`。它会去掉旧版在 Codex 里注册的 MCP 服务，并把 Claude Code 的权限规则改成允许读写记忆库的文件。旧条目不会自动转换；还在用旧版的机器下次同步时会把快照文件写回记忆库，所以要先更新插件再开会话。
- memo skill 按新形态重写：什么值得记、记到哪、条目怎么写、动笔前先读要改的文件。why 和 design 两个 skill 改为指向新的记忆位置。
- 依据：Claude Code、Codex、Letta、Gemini CLI 的记忆文档（都已是“Markdown 文件加一小段常驻索引”）；Vercel 的 AGENTS.md 评测（按需加载的 skill 有 56% 的情况没被调用，8KB 常驻索引通过率 100%）；ETH 关于上下文文件的研究（概述类内容没有帮助，具体而不显然的规则有用）；ASD-STE100。

## v0.21.0 - 2026-12-08

### memo

- Claude 桌面版里没开文件夹的对话，都跑在一次性的 scratch 工作区（`<应用数据>/Claude/scratch-workspaces/…/scratch-<日期>-<编号>`）。以前每个这样的对话各算一个项目，记忆库里留下一串以后再也打不开的 `scratch-*`；现在它们共用一个项目 `scratch`。识别按路径，不按文件夹是不是空的：新项目也是从空文件夹开始的，而 scratch 文件夹干着活就有了文件。
- 会话存档新增 token 用量，只存数字，没开对话同步的项目也有：
  - 请求次数，新输入、缓存写、缓存读、输出，峰值上下文；
  - 活跃时长：相邻请求间隔超过 5 分钟就不算；
  - 按模型拆分，子代理另算；
  - 每条用户消息这一轮的用量；
  - Claude Code 会话另记 memo 往上下文里放了多少字，并给出估算的 token 数。
- 续接或分叉出来的 Claude Code 会话，存档只含本会话自己的对话和用量。它的 transcript 开头复制了上一段会话的记录，以前会重复显示、重复计数。
- transcript 的用量字段不是数字时，存档直接报错，不当作 0。

### 记忆网页

- 对话按 Markdown 显示：标题、列表、表格、代码块、引用、链接都能渲染，正文里的 `[m:id]` 可以点开，长回复默认折叠。渲染器自己生成 DOM 节点，不解析 HTML，也没有引入依赖。
- 概览：
  - 顶部卡片：会话、请求、输入 / 输出 token、缓存命中、每个会话平均的记忆注入（估算）、find 用上率；
  - 每天的 token 柱状图；
  - 每周表加了请求和 token 两列。
- 会话：
  - 列表加了模型、活跃时长、请求、token、缓存命中，可以搜索已加载会话的对话、find 用的词和会话 id；
  - 会话页顶部列出用量，每条用户消息旁边写着这一轮的请求数、上下文和输出。
- 记忆：
  - 列表显示每条的送达、引用、落选次数，可按“find 查到却没引用”“落选最多”等排序；
  - 条目页按时间列出它每次出现在哪个会话、哪次查询、排第几。
- 新增“检索”页，列出三样：查不到的 find，查到了却从没用上的 find（词相同的合并计数），常被 find 查到却从没被引用的条目。
- 项目筛选只列有有效条目或有会话存档的项目，不再出现点进去是空的项目。
- 没有数据的地方显示“—”，估算值标“约”，每张表都写明按多少个会话计算。
- 依据：claude-mem、Mem0 / OpenMemory、Letta、Cognee、supermemory、ccusage 和 Claude Code `/usage` 的可观测性功能调研。

## v0.20.0 - 2026-12-08

### Skills

- 新增 why：从提交、blame、PR、issue、CHANGELOG 和记忆里查清代码为什么是现在这样。blame 落在改名、搬移或格式化提交上时，继续往前追到引入这段行为的提交。回答注明出处、分开记录和推断，并检查当初的理由今天是否还成立。只读，不改代码。
- inspect 不再只能手动调用。需求有三条以上明确要求，或来自成文的 spec / issue / 计划 / 清单时，Agent 开工时就加载它，做完后、交付前跑一次，并按核实过的结果补上漏做的、删掉没人要的；单一需求的小改、提问和探索不触发。你手动调用时仍然只报告、不改。
  - 审查子代理先只看 diff，猜它在解决什么问题，再打开写在临时文件里的原始需求逐条对照。
  - 涉及运行行为的发现要附上实际跑过的命令和输出，跑不出来的标为未验证。
  - Codex 不再禁止它被自动调用。
- diagnose：
  - 复现命令必须能区分对错：只掩盖症状的补丁仍会让它失败。还要先在未改动的代码上确认它因用户报告的原因失败。
  - 根因写成“触发条件 → 最先偏离的位置 → 症状”的因果链，只给位置不算根因；有能通过的相近输入时，对比两次执行找分叉点。
  - 性能问题先用剖析或计时找出瓶颈，前后至少各五次交替运行，并核对两边做的活一样；报告数字和波动，区间重叠就算没有结论。
- memo：`memo review` 新增“用了 3 次以上”的列表。`/sumistack:memo tidy` 对其中机器能检查的条目，提议改成类型、lint、hook 或脚本，先证明它能拦住旧错误，再删掉条目。
- 依据：arXiv 上对独立审查（2610.34577、2608.08950）、复现测试（2607.19843）、故障定位（2610.25826、2611.30574）的实测，以及 pstack 的 interrogate、correct、benchmark-checklist。

## v0.19.0 - 2026-12-08

> [!IMPORTANT]
> Gei 改名为 Sumistack（墨）。插件、市场、命令前缀、MCP 工具名和数据目录都换成了新名字，旧安装不会自动迁移，每台机器要按下面的步骤手动迁移一次。

### 改名

- 仓库改为 `shirumesu/sumistack`，旧地址由 GitHub 自动跳转。
- 插件和市场都叫 `sumistack`：命令是 `/sumistack:memo` 这样的形式；memo 工具在 Claude Code 里是 `mcp__plugin_sumistack_memo__*`，在 Codex 里是 `mcp__sumistack_memo__*`。
- 终端命令 `gei memo` 改为 `sumistack memo`（`bin/sumistack.mjs`），`memo` 不变。
- 数据目录：`~/.agents/geispec` 改为 `~/.agents/sumistack-memory`，`~/.agents/gei-state` 改为 `~/.agents/sumistack-state`。
- 发布包改为 `sumistack-skills.zip` 和 `sumistack-codex-plugin.zip`，记忆网页的 Worker 改名为 `sumistack-memo`。
- `memo setup` 不再清理 v0.16 留下的整库读写权限：那些规则写的是旧路径，换名后不会再出现。

### 迁移

每台机器做一次，先关掉所有 Claude Code 和 Codex 会话：

1. 换插件。
   - Claude Code：`claude plugin uninstall gei@gei`、`claude plugin marketplace remove gei`、`claude plugin marketplace add shirumesu/sumistack`、`claude plugin install sumistack@sumistack`。
   - Codex：在插件管理里移除 `gei` 和它的市场，再运行 `codex plugin marketplace add https://github.com/shirumesu/sumistack.git`，启用 `sumistack`，并重新信任它的 Hooks。
2. 移动数据目录：`mv ~/.agents/geispec ~/.agents/sumistack-memory`，`mv ~/.agents/gei-state ~/.agents/sumistack-state`。
3. 清掉旧名字：
   - 删除 `~/.claude/CLAUDE.md`，它只有一行指向旧路径的导入。
   - 删除 `~/.claude/settings.json` 里含 `geispec` 和 `gei_memo` 的权限规则和附加目录。
   - 删除 `~/.codex/config.toml` 里的 `[mcp_servers.gei_memo]` 表。
4. 在终端运行一次 `node <插件目录>/bin/sumistack.mjs memo setup`。Claude Code 的插件目录在 `~/.claude/plugins/cache/sumistack/sumistack/<版本>/`。它会重新写导入行、`~/.codex/AGENTS.md` 链接、Codex 的 MCP 注册和权限规则。
5. memo 按项目文件夹名区分记忆。本仓库自己的项目记忆已经从 `gei` 改到 `sumistack` 名下，会随记忆库同步过来，所以本地仓库的文件夹也要改名为 `sumistack`，否则对不上。
6. 记忆网页：在 `ui/` 目录运行 `npx wrangler deploy`，会新建一个名为 `sumistack-memo` 的 Worker，网址也随之改变。按 v0.18.1 迁移的第 3、4 步给它开启 Access、写入四项设置，然后在 Cloudflare 控制台删掉旧的 `gei-memo`。

## v0.18.1 - 2026-12-08

> [!IMPORTANT]
> 记忆网页改为部署成一个 Cloudflare Worker：用 wrangler 部署，Access 在 Worker 的设置里直接开启。v0.18.0 里按 Pages 写的网页设置步骤作废，改按下面的迁移步骤。

### 网页

- `ui/` 改为一个 Worker：`public/` 是静态资源，只有 `/api/*` 运行 `worker.js`。原来的 Pages Function 移到 `worker.js`，校验 Access 凭证、只读访问记忆库的逻辑不变；API 只接受 GET。
- 新增 `ui/wrangler.jsonc`：Worker 名为 `gei-memo`，关闭预览网址。四项设置都用 `wrangler secret put` 写入，重新部署不会覆盖它们。
- 改的原因：Cloudflare 现在默认给新项目建 Worker；Pages 自带的 Access 只保护预览部署，保护主域名要手动改 Access 应用，Worker 则可以在设置里直接保护全部流量。
- Worker 仍自己校验 Access 凭证：带静态资源的 Worker 拿不到 `ctx.access`；而且万一 Access 被关掉，API 会拒绝请求，不会公开记忆库。

### 迁移

1. GitHub：新建一个 fine-grained token，只选记忆库仓库，权限设为 Contents: Read-only。
2. 在 Gei 仓库的 `ui/` 目录运行 `npx wrangler login`（已登录可跳过）和 `npx wrangler deploy`。
3. Cloudflare 控制台：Workers & Pages → `gei-memo` → Access → Protect this Worker behind Access，范围选 All traffic，登录规则选 Cloudflare account（只有你账号的成员）。还没开通 Zero Trust 的，会先让你起团队名、选 Free 计划。
4. 在 `ui/` 目录用 `npx wrangler secret put <名字>` 写入：
   - `STORE_REPO`：记忆库的 owner/name
   - `GITHUB_TOKEN`：第 1 步的 token
   - `ACCESS_TEAM_DOMAIN`：`https://<团队名>.cloudflareaccess.com`
   - `ACCESS_AUD`：Access 应用的 AUD 标签。未登录时打开网页会跳到 Access 登录页，那个地址里 `kid=` 后面的一串就是它；也可以在 Zero Trust → Access controls → Applications → 这个应用 → Additional settings 里复制。
5. 按 v0.18.0 建过 Pages 项目的，可以删掉它。

## v0.18.0 - 2026-12-04

> [!IMPORTANT]
> 每个会话用了哪些记忆、写了什么，现在会存进记忆库，并能在一个常驻网页上查看。会话的对话正文默认不推送，只有记忆库 `sessions.json` 里列出的项目才推。网页需要你在 GitHub 和 Cloudflare 上做一次设置，见下面的迁移步骤。

### Memo

- 会话存档：每轮结束时，Stop hook 把当前会话写成记忆库里的一个文件，路径是 `projects/<项目>/sessions/<年-月>/<日期>-<会话>.json`。
  - 一定包含记忆事件：每次 `brief`、`find` 的查询词、送了哪些条目、哪些被引用、哪些落选，以及本会话的写入。
  - `sessions.json` 允许的项目还会包含对话：你和代理的文字、每次工具调用一行，疑似密钥打码。写法是 `{"dialogue": ["项目", ...]}`，或 `{"dialogue": "*", "except": ["项目", ...]}`；没有这个文件，就所有项目都不包含对话。
  - 工具返回的结果和思考过程从不存。子代理结束时不存档。
  - 存档变化像强弱变化一样处理：距上次同步超过 30 分钟才推送，不会每轮都推。
- PostToolUse hook 也记录 `put`、`wrong`、`del`：哪个会话对哪一条做了什么。在 shell 里用 `memo` 命令写入时，只要有会话 id 也照样记录，新条目的来源会话由此准确记下。
- 新增 `memo replay`：用本机记录的查询和引用回放现在的排序，报告第一次查询就把后来用上的条目排进前 3 的比例（目前约 75%）。它同时测量"从换了说法的查询里学到的词"作为兜底能带来多少提升；目前还没有任何一个词在两个以上会话里出现过，所以没有提升。这一版只测量，`find` 不变。
- 去密钥规则移到 `secrets.mjs`。存档除了条目已用的规则，还会遮住 Authorization 头、URL 里的用户名和密码、`-p密码`、名字带 TOKEN/SECRET/PASSWORD/KEY 的环境变量赋值，以及高熵长串。
- 数据库升级到第 2 版（新增 `writes` 表），第一次打开时自动完成。

### 网页

- 新增 `ui/`：一个只读网页，托管在 Cloudflare Pages，从 Gei 仓库自动部署。页面里的函数用只读 GitHub token 实时读取私有记忆库，只提供条目快照和会话存档，不提供 `AGENTS.md` 和 `docs/`。每个请求都必须带有效的 Cloudflare Access 凭证：函数自己校验签名、团队和应用，缺任何一项设置都拒绝请求。
- 页面内容：
  - 概览：每周的会话数、find 次数、查不到的比例、结果被用上的比例、写入次数；最近的会话；记忆的最近变化。
  - 会话页：对话和记忆事件按时间穿插显示。
  - 记忆页：可以筛选的条目列表；单条的字段、强弱，以及它出现过的会话。
- 这一版没有操作按钮。能写记忆库的 token 也能改 `AGENTS.md`，所以写操作留到以后，届时走单独的仓库。

### 迁移

1. 升级插件。数据库会在第一次打开时自动升级。
2. 想让哪些项目的对话进存档，就在记忆库根目录写 `sessions.json`。公司代码、内网部署这类工作项目不要包含进去。
3. 网页的一次性设置：
   1. GitHub：新建一个 fine-grained token，只选记忆库仓库，权限设为 Contents: Read-only。
   2. Cloudflare：Workers & Pages → 创建 Pages 项目 → 连接 Git 仓库 `shirumesu/Gei`。生产分支填 `main`，根目录填 `ui`，构建命令留空，输出目录填 `public`。
   3. 在项目的 Settings → Variables and Secrets 里设置：
      - `STORE_REPO`：记忆库的 owner/name
      - `GITHUB_TOKEN`：上面的 token，选 Encrypt
      - `ACCESS_TEAM_DOMAIN`：`https://<团队>.cloudflareaccess.com`
      - `ACCESS_AUD`：下一步得到的 AUD 标签
   4. Access：
      1. 打开 Settings → General → Enable access policy，再点 Manage 进入对应的 Access 应用。
      2. 在 Public hostname 里删掉子域名的 `*` 并保存，让它保护 `<项目>.pages.dev`。
      3. 确认规则只放行你自己的邮箱。
      4. 回到 Settings 再打开一次 Enable access policy，用来保护预览部署。
      5. 从应用的 Additional settings 复制 AUD 标签，填进 `ACCESS_AUD`。
   5. 重新部署一次，让函数拿到这些变量。
4. Claude Code 默认 30 天后删除会话记录。想保留原始记录，在 `~/.claude/settings.json` 里设置 `cleanupPeriodDays`。

## v0.17.1 - 2026-11-17

> [!IMPORTANT]
> Agent 改用 memo 工具（本地 MCP 服务）读写记忆，调用和返回的内容都显示在对话里。Hooks 不再往上下文里放任何条目。Claude Code 和 Codex 改用同一份插件清单和市场文件，市场名统一为 `gei`，需要卸载后重新安装，再重跑一次 `gei memo setup`。

### Memo

- 新增本地 MCP 服务，提供 `brief`、`find`、`keys`、`show`、`put`、`wrong`、`del` 七个工具。Agent 在会话的第一个任务前调用 `brief`，拿到置顶条目、哪些情况该查和常用键；每个任务前用 `find` 查。怎么用写在各工具的描述里。写入被拒绝时（内容相近、疑似密钥、id 不对），原因作为工具的错误结果返回。
- 会话开始只注入两行基础用法，不再送入置顶条目和“什么时候查”。
- 去掉会话第一句提问的自动匹配，以及子代理开局注入。子代理和主会话一样，自己调用 `brief`。
- 去掉拦截快照文件编辑的 Hook。快照仍由同步生成并覆盖，开局说明要求 Agent 不碰记忆库文件。
- 新增 PostToolUse Hook，在 `brief`、`find` 返回后记下给 Agent 看了哪些条目，引用照旧在每轮结束时统计。这件事放在 Hook 里做，是因为 MCP 服务在 `/clear` 之后仍是同一个进程，不知道新的会话 id。
- Claude Code 从插件加载 memo 工具。Codex 的插件配置没法指向插件里的文件，所以改由 `gei memo setup` 在 `~/.codex/config.toml` 注册 `gei_memo`：它运行 `~/.agents/gei-state/codex-mcp.mjs`，再按每次会话开始时更新的指针加载插件里的服务。插件更新后的第一个会话可能还在用旧服务，下一个会话就会换成新的。
- 终端里的 `memo` 命令新增 `memo brief`，其余命令不变。
- `gei memo setup` 额外允许 `mcp__plugin_gei_memo__*`。
- README 和 `docs/` 按新方式更新。

### 插件

- Claude Code 和 Codex 共用 `.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json` 和 `hooks/hooks.json`。删除 `.codex-plugin/`、`.agents/plugins/marketplace.json` 和 `hooks/codex-hooks.json`。
- Claude Code 的市场名从 `gei-claude` 改为 `gei`，安装命令变成 `/plugin install gei@gei`。

### 迁移

1. Claude Code：卸载 `gei@gei-claude`，移除 `gei-claude` 市场，重新添加市场并安装 `gei@gei`。
2. Codex：卸载 Gei 后重新添加市场并安装，在 Hook 审核里重新信任 Gei 的 Hook。
3. 每台机器重新运行 `node <gei>/bin/gei.mjs memo setup`：允许 memo 工具免确认运行，并为 Codex 注册 memo 工具。

## v0.17.0 - 2026-11-13

> [!IMPORTANT]
> 记忆改成一张短条目表，存在本机 SQLite 里，所有读写都经过 `memo` 命令。这是破坏性变更：旧的 Markdown 记忆（`MEMORY.md`、主题文件、`MAP.md`）不再注入，也不会自动迁移，留在记忆库里原样不动。需要 Node 22.13 或更高版本。

### Memo

- 每条记忆是一个条目：1 到 6 个键、什么情况下想起（`when`）、要做什么（`do`）、来源（`why`）。`memo put` 写入，`memo find <词>` 查询，`memo keys` 列出键，`memo show`、`del`、`restore`、`pin`、`unpin`、`wrong`、`mv --shared` 管理单条。Claude Code 里直接敲 `memo`；`gei memo <子命令>` 照样可用。
- 写入时检查长度、键数和疑似密钥；同一范围里有共用键、内容相近的条目时拒绝并完整列出，要你选 `--replace <id>`（修订，保留等级和使用次数，旧内容进历史）或 `--new`。
- 会话开始只注入使用说明、置顶条目、用过或你亲口说过的条目的“什么时候查”和常用键，总共不超过 3,500 字符，不随条目数增长。会话的第一句提问（以及压缩后的第一句）会和条目的键、`when` 匹配一次，命中两个以上词时直接送上最多 3 条。子代理开局拿到同样的内容。
- Agent 用到某条时在回复里写 `[m:<id>]`。被引用的条目升到最高级并记一次使用；同一次查询里排在它前面却没被用上的条目记一次落选，攒够次数降一级。用得越多的降得越慢。不看日历，项目搁置多久都不会忘。
- 每个范围里 Agent 自己判断的条目超过 300 条时，最弱的一条变成“影子”：不再出现在开局，但 `memo find` 仍能查到，被用上就恢复。你说过的条目和置顶的条目从不自动淘汰。
- `memo review` 列出从未用过的、等级为 0 的、被标错删除的、疑似重复的条目和反复查不到的词；`/gei:memo tidy` 按这个清单逐条整理。`memo log` 显示一次会话送达了哪些、引用了哪些。
- 跨机器同步不再交给 git 合并条目：库导出成每个范围的 `entries.jsonl` 和 `signals.tsv`，由 `memo` 按“修改时间新的胜出”逐条合并，输掉的版本留在本机历史里；删除不会被另一台机器复活。推送因远端有新提交被拒时自动重来，最多三次。`docs/` 和 `AGENTS.md` 这类手写文件仍走 git，冲突时照旧提示你手动解决。
- 每轮结束时，有条目或手写文件改动就同步；只有强弱变化时，距上次同步超过 30 分钟才同步。会话中直接编辑快照文件会被拦下。
- 长文档放在记忆库的 `<范围>/docs/` 下，再写一条指向它的条目。
- `gei memo setup` 改为允许 `memo` 命令免确认运行、允许读记忆库的 `docs/`，并移除 v0.16 授予的整个记忆库的读写权限。Codex 的 `workspace-write` 模式需要把 `~/.agents/gei-state` 也加进 `writable_roots`。
- 移除 `gei memo lint`、`gei memo trace`、索引预算检查和 `MAP.md` 复用指针。
- 移除 `evals/`：原有用例都是按旧的文件布局写的，对新版无效。README 和 `docs/` 已按新版重写。

### 迁移

1. 每台机器升级插件后重新运行 `node <gei>/bin/gei.mjs memo setup`。它会改 Claude Code 的权限：允许 `memo` 命令免确认运行、允许读记忆库的 `docs/`，并收回 v0.16 授予的整个记忆库的读写权限。需要 Node.js 22.13 以上。
2. 旧的 Markdown 记忆不再被读取。让 Agent 按 memo skill 把仍然有用的内容逐条用 `memo put` 写入，长文档放到记忆库的 `<范围>/docs/` 下并各存一条指向它的条目；所有机器都升级后再删除旧文件。
3. Codex 用户在 Hook 审核里重新信任 Gei 的 Hook，并把 `~/.agents/gei-state` 加进 `~/.codex/config.toml` 的 `writable_roots`。

## v0.16.0 - 2026-11-11

> [!IMPORTANT]
> 记忆库改成 `~/.agents/geispec` 下的一个普通 git 克隆，去掉了 MCP 服务和 `spec_*` 工具。这是破坏性变更，没有兼容层。每台机器升级后按下面的迁移步骤做一次。

### Memo

- Agent 直接用自带的 Read、Edit、Grep 读写记忆文件，不再经过 MCP。跨机器同步全部交给 git：会话开始时提交本地改动、拉取、推送；每轮回复结束时，记忆库有改动就提交、拉取、推送。同步或推送失败会显示出来；两台机器改了同一处时不自动合并，提示你手动解决。Codex 同样有这两个 Hook。
- 三个注入 Hook 合成一个。会话开始注入几行“记忆是做什么用的”和安全规则（包括“记忆与当前代码或你当下的话冲突时，以后者为准并当场改掉那条记忆”），再注入跨项目索引、项目索引和复用指针。
- `AGENTS.md` 不再由 Hook 注入：`~/.claude/CLAUDE.md` 只留一行 `@~/.agents/geispec/AGENTS.md`，`~/.codex/AGENTS.md` 链接到同一个文件（Windows 上复制），没有 10,000 字符上限，压缩后也会重新加载。
- 记忆只收三类：偏好与纠正、做法与坑、复用指针。偏好先记在项目里，你说“所有项目都这样”或在第二个不相关的项目里再次出现时才进 `context/`。禁令必须写明在什么情况下、因为什么；每条写明来源。
- 新增 `projects/<project>/MAP.md` 复用指针：每行 `- 需要 X 时 → 路径#符号: 一句话约定`，只存位置不存描述，只在真实事件之后写（你指出“这个已经有了”、重复实现或找了很久、刚做完要复用的接口）。会话开始时在当前检出里检查每条指针，失效的不注入并列出来。
- 注入有硬预算：用途说明 10 行、共享索引 20 行、项目索引 30 行、`MAP.md` 40 行，合计不超过 100 行、8,000 字符，单行不超过 150 字符。超出时 lint 报告，要先合并或删掉最久没读过的再新增。
- 新增 `gei memo` 命令：`setup`（克隆或创建记忆库，设置 CLAUDE.md、Codex 链接和 Claude Code 权限，逐项确认）、`sync`、`lint`、`trace`（某次会话注入了什么、读了哪些记忆文件；`--usage` 统计每个文件最近被读的情况）。
- 新增 `/gei:memo tidy`：手动、逐条地整理记忆，不整体重写，每次一个 git 提交。
- 仓库里新增 `evals/`，用 `claude plugin eval` 跑写入、读取、复用、无害、膨胀五类场景，`evals/scores.md` 每个版本一行；“有记忆不得比没记忆差”是发布门槛。

### 迁移

1. 把旧的 `~/.agents/geispec` 移到别处备份（例如 `~/.agents/geispec-backups/`）。v0.15 的 GitHub 模式下它不再被读取，只是旧布局的残留。
2. 运行 `node <gei>/bin/gei.mjs memo setup <你的记忆仓库地址>`，按提示确认每一项。原来绑定的 GitHub 仓库可以直接用，内容格式没变。
3. 原来的 `AGENTS.md` 和 `~/.claude/CLAUDE.md` 内容不同时，setup 会停下，先把两份合成库里的 `AGENTS.md` 再重跑。
4. 用过 Claude Code 自带记忆的，把 `~/.claude/projects/*/memory/` 里还有用的笔记搬进对应项目目录；setup 会设 `autoMemoryEnabled: false`。
5. `~/.agents/gei-state` 里只需保留 `roots.json`，放到 `~/.agents/gei-state/roots.json`；其余是旧版本的缓存和锁，可以删掉。
6. Codex 用户在 Hook 审核里重新信任 Gei 的 Hook。

### Deslop

- 新增 deslop：给已经有设计语言的产品去掉“AI 味”。逐页审查小字加粗、没有含义的彩色、闪光图标、重复的状态和不齐的间距，每条带位置和具体改法，你逐条选采用或不改，只改选中的，并同步更新设计文档。
- 和你自己写下的设计规则冲突的地方只标成“你来定”，默认保留；觉得某个状态太抢眼时，先把原样式调淡，不换成别的样式。
- 改编自 [unslop](https://github.com/heydamir/unslop)（Damir Sokolovsky，CC BY 4.0）。

## v0.15.1 - 2026-10-31

### Memo

- `MEMORY.md` 只放索引，一行对应一个记忆文件，写明什么时候读。会话开头注入的内容更少，Agent 用到时再读对应文件。
- 同一主题的记忆合在一个文件里，每条写清做法、原因和用法，换个会话也能看懂。
- 不再记录已完成工作的存档（保留、放弃或推迟的决定）和不会再遇到的一次性问题。

## v0.15.0 - 2026-10-30

> [!IMPORTANT]
> 记忆改回普通 Markdown。旧的条目类型、`docs/`、`tasks/` 和自动生成的 `INDEX.md` 不再注入；升级后请把仍然有用的内容整理进 `AGENTS.md` 和各自的 `MEMORY.md`。每台装了 Gei 的机器都要升级，旧版本读不了新格式。

### Memo

- 记忆就是普通 Markdown，想怎么写就怎么写：一条一行，一行写不下的单独成文件再从 `MEMORY.md` 链接过去。没有类型、字段和元数据。
- 新增 `AGENTS.md` 放你的长期指令，每次会话自动注入；Agent 只在你明确要求时才改它。
- 会话开始时分别注入 `AGENTS.md`、跨项目记忆和当前项目记忆，没有内容的不注入。
- 单个文件太长时会按行截断并提醒 Agent 精简，不会再被宿主悄悄换成文件预览。
- 去掉后台整理，改由当前会话的 Agent 自己记；会话开始也不再显示上次整理的结果。
- 只记有依据、长期不变的东西，不再记任务和进度。

## v0.14.1 - 2026-10-29

### 修复

- 多条触发条件相同的约定（例如都写「always」）现在可以同时保存，不会再被当成重复条目拒绝。

## v0.14.0 - 2026-10-29

> [!IMPORTANT]
> 记忆改成了新格式。旧的 topics、notes 和 INDEX 手写头部不再注入，只能删除或移进 `docs/`。升级后请让 Agent 把仍然有用的内容整理成 `MEMORY.md` 条目。

### Memo

- 记忆改为一条一条的短条目，只有四种：约定、踩过的坑、仓库外的环境事实、代码里看不出的取舍理由。架构、用了什么技术、功能怎么实现、进度、讨论过程都不再记录。
- 每条都标明来源：用户说的、实际观察到的，还是推断的，推断不会再被当成你的决定。
- 条目可以写退役条件，条件满足后会被删掉，不再一直留着。
- 记忆有上限，写满后必须先删或合并旧条目，不会再越记越长；后台整理不会自动删掉你亲口定下的条目。
- 每次会话开始都能完整看到全部记忆，不会再被宿主截断。
- `MEMORY.md` 在 GitHub 上一眼就能看完，也可以直接改；改坏的地方会在下次会话开头提示。

### Spec

- 工具只保留读、搜索、编辑三个，去掉了检查和状态工具，以及定期维护提示和本地删除备份。
- 新增 `spec show projects/<项目>/`，直接打印会话实际收到的记忆。

## v0.13.1 - 2026-10-28

### Spec

- 项目名解析增加父目录归属：自身名字还没有 `INDEX.md` 时，向上查找（不含用户主目录及以上）第一个已有 `INDEX.md` 的父目录名作为项目。在综合工作区里 cd 进代码仓库或 `docs/`、`runbooks/` 等子目录启动，不再新建碎片项目。自身已有 `INDEX.md` 的嵌套仓库仍独立。判断只用已缓存的知识文件列表，不额外请求。
- 启动 Hook 把有知识的项目根目录记到 Gei state 的 `roots.json`（只在本机，不进项目或知识库）。同名项目已记录在另一个仍存在的目录时，跳过这次父目录匹配；不存在的路径读取时剔除，移动目录无需手动更新。启动注入的 `Project:` 行注明父目录匹配来源。
- 后台 Memo 和启动报告使用同一套解析（`resolveWorkspace`）。

## v0.13.0 - 2026-10-26

### Memo

- 只记录会改变以后行为、并且代码、git、文档里找不到的内容。规则在 `skills/memo/SKILL.md`，细则在 `skills/memo/references/admission.md`。facts 记环境、账号归属、外部限制和踩过的坑。decisions 记情境、原因、如何应用和不做什么；否决项只留一行 `rejected X because Y`。runbooks 只记会重复且步骤不明显的操作。tasks 只留进行中和待办，带验收标准和状态；做完后先把结论收进 decisions 或 facts，再删除，不留 `status: done`，也不挪进 log。log 是草稿，每周整理后删除。不记录密钥、闲聊、PR 或提交里已经写清的内容、一次性验证结果、复述的常识。`description` 用一句话写文档覆盖什么、何时该读。后台 Memo 提示使用同一套跳过规则。`spec_edit` 的 delete 说明改为允许删掉已完成的 task。
- 模板按 type 各一份：`facts.md`、`decisions.md`、`runbooks.md`、`log.md`、`tasks.md`，另加无 frontmatter 的 `index.md`。删除 `note.md`、`task.md`、`topic.md`。笔记可以是 `decisions`、`facts`、`runbooks` 或 `log`。模板一级标题是占位符 `<标题>`；create 或 replace 留下它时返回 `PLACEHOLDER_TITLE`，不写入。

### 仓库

- 删除 `tests/`（含 `spec-check.test.mjs`）和 `package.json` 的 `test` 脚本。仓库不再包含测试。

### Spec

- `spec_edit` 同一次保存重写 `INDEX.md` 和 `tasks/INDEX.md`。项目 INDEX 只列主题 README，再用 `## tasks` 列出按状态排序的前 5 条任务（doing、blocked、todo、done，同状态按路径）。更多任务写 `更多任务 N 个，见 [tasks/INDEX.md](tasks/INDEX.md)`。`tasks/INDEX.md` 列出全部任务且不注入。子笔记不进 INDEX；主题 README 没链接到的笔记报 `orphan_note`。`context/` 有主题 README 时只列主题，否则列 `context/notes/`。`status: done` 的任务保留。标题取围栏和 HTML 注释外的第一处 ATX H1，没有则用文件名。标记之间由工具覆盖。注入超预算时先从末尾裁 task（至少留 3 条），仍超再裁 topic，并加上省略 topic 的警告。
- frontmatter 标量去掉行尾 `#` 注释：只去掉前面有空白、且不在引号内的 `#`。`description_missing` 改看 frontmatter 的 `description`，不再看正文第一段。
- GitHub 模式下 `spec_check` 仍报告 `broken_reference`、`duplicate_content` 和 `source_unavailable`。知识文档没有本地工作区，所以没有 `source_changed`。
- `spec_edit` 校验 frontmatter。除 `INDEX.md` 外，文档必须有 `type`（`facts`、`decisions`、`runbooks`、`log`、`tasks`）和一行 `description`；`type` 为 `tasks` 时必须有 `status`（`todo`、`doing`、`blocked`、`done`）。`sources` 仍可选。这些字段用普通 create、replace、replace_lines 写入，不再有托管行。create 在同一项目里按标题、description 和路径拒绝相似文档，并返回已有路径。不合规则整批不写入。
- 移除机械清理和复查元数据。检查只保留坏链接、重复内容和 sources 漂移：frontmatter 里的可选 `sources` 列表按 git 提交时间比较，源路径不存在则报告 source_unavailable，源提交晚于文档则报告 source_changed。不再保存内容哈希，也不再提供复查参数。
- 读取、搜索和编辑把 YAML frontmatter 当作普通正文。默认从第 1 行读起，不再跳过或保护旧的单行生命周期字段。
- 一次性调研、竞品对照和已经落地的暂缓项直接删除，不再给文档单独的销毁日期。

## v0.12.2 - 2026-10-23

### Memo

- 收紧写入门槛：明确不要把 git 推送/同步状态、ahead origin、把 Unreleased 当作源码状态字段、本机有远端无、安装副本是否已升级等记进知识；过不了「改变未来决策」就别写。保留发布工具对 Unreleased 的提取陷阱等机制说明。
- 交接完成后必须同批删除 task/handoff；禁止改成「已完成」占坑，或把 task 当第二套产品规格书/进度表长期保留。
- 暂缓项、竞品对照、一次性调研默认 transient，或产品决定落地后删除。
- 维护 Delete 举例点名上述噪音；Verify 不再鼓励「整篇仍有效就改措辞留下」——无残留决策价值就删。

## v0.12.1 - 2026-10-22

### 会话后的后台 Memo

- 新增默认开启的后台维护：UserPromptSubmit/Stop/SessionEnd Hook 只记录用户输入与每轮最终回复，并把任务交给脱离会话的 worker；Hook 不输出内容，不会让会话多续一轮。worker 在会话结束、空闲 15 分钟或内容足够长时，用宿主无头模式和本次会话的模型审阅整段会话，写入经得起检验的知识、用户纠正与工作偏好，并承接到期的维护检查。参考 mem0、OpenViking 的做法：不解析宿主 transcript，排队文件加后台 worker，下次 SessionStart 补跑中断或失败的任务，并显示一次后台写入摘要。
- 后台开启时，启动注入不再出现维护提示，会话内的 Agent 只在用户明确要求时写知识；`spec background off` 恢复会话内维护。
- Codex 路径已按文档实现，但尚未在真实 Codex 上验证；更新插件后需在 `/hooks` 中重新审核新增 Hook。

### Skills

- Consider 对单向门决策、"深挖"请求或低把握结论启动一个全新上下文的子代理做第二意见，只采纳有证据且改变结论、边界或探针的发现。公共接口、数据模型或存储格式可改为"设计两次"：并行让 2–3 个子代理各给出截然不同的设计再比较。端到端 spike 明确为只回答一个问题的一次性原型，只把结论带回主线。
- 新增 diagnose：修 bug 前先拿到一条已运行、能复现用户症状的命令，写出可验证的一句根因后才改代码；修复后同一命令须由失败变通过，并搜索同类写法逐一说明。连续三个假设被否定即停下交接。复现脚本放在测试套件之外，不新增或改写测试。参考 mattpocock/skills diagnosing-bugs 与 tw93/Waza hunt。
- 新增 inspect（只由用户调用）：把用户原话和 diff 交给全新上下文的子代理，报告漏做或做错的需求、没要求却加的内容（含无人会改的新配置项）以及可删除的设计，主 Agent 逐条核对后再报告。找 bug 仍交给宿主的 `/code-review`、`/review`。参考 mattpocock/skills code-review 与 tw93/Waza check。

## v0.12.0 - 2026-10-06

升级须知：生命周期 metadata 改为格式 5。升级后先对知识库执行一次旧记录转换的预览，再用其 revision 加 `--apply` 转换；写入端与定时清理需同时升级。0.11.0 开发版的独立 `metadata/*.json` 记录不再读取，需先用 0.11.x 合回文档。

### 精简

- 移除 using-gei、work、code-review、see、create-skill 及启动 router Hook：这些通用流程已是模型常识或由宿主内置能力覆盖；Gei 只保留 Memo 与 Consider。
- 移除全部测试与 CI 检查工作流（tests/、Hook/版本/打包/格式检查脚本及验证说明文档）；发布工作流不受影响。

### Spec 上下文占用与编辑安全

- `gei` frontmatter 改为单行紧凑 JSON（格式 5）：哈希缩短为 16 位，`sources` 改为路径到哈希的映射且最多 8 个，新复核 `basis` 上限 300 字符。现有知识库实测 frontmatter 由 849 行降至 78 行。
- `spec_read` 默认跳过 Gei 管理的 frontmatter，改为返回一行 `lifecycle` 摘要（类型、核验与复核日期、来源数量）；行号始终是文件物理行号，无换算。`start_line: 1` 可读取原始字段。`spec_search` 默认同样跳过维护行。
- 编辑不再能改动维护字段：`replace_lines` 范围触及该字段时报 RANGE 错误并给出正文起始行；`replace` 不再匹配字段内文本，避免因证据中重复出现的路径造成 AMBIGUOUS_MATCH；`create` 内容不能带 `gei` 字段；批次最终校验字段未变。此前误编辑第 1 行会静默写坏 frontmatter。
- 旧记录转换改为把版本 1–4 记录一次性转换为格式 5：仍匹配的核验基线保留，已失效的仍报告内容变化；延期指纹无法转换，相关文档会在下次检查中重新出现。旧格式文档在检查中报告旧记录格式，转换前不能复核。移除独立 metadata 文件及多版本哈希兼容代码。

### 启动与 Workspace

- SessionStart 不再创建项目 `INDEX.md`：Hook 只读，项目尚无知识时仅提示在首次 `spec_edit` 写入实际内容时一并创建，临时目录不再留下空项目；无 INDEX 时也不再提示维护检查。旧五件套缺少 INDEX 时改为列出旧文件路径，由迁移创建索引。

### Spec 读取与维护

- Spec 读取和文档枚举优先展示原文标题与摘要片段，明确缺少可提取说明、内容截断及物理行号；概览不补猜语义，也不替代正文。
- 文档枚举按索引、主题入口和笔记组织，支持固定快照分页与可直接调用的续读参数；批量读取复用短文档未用完的额度。
- 维护检查报告来源核对与未覆盖范围，区分未检查、缺失、不可访问和已变化的证据；零候选不代表知识有效或审核完成。
- 每次维护检查轮换提供最多三篇无机械异常的文档，供 agent 复核保留价值；检测同范围内的长重复段落并标明位置与省略情况，重复提示不自动触发删除。
- 复核支持独立的平台适用范围及显式清空范围。
- 明确 MCP 结构化结果与文本兼容表示是同一份信息，避免重复消费。

### Skills

- 重写 Consider：首轮评估先给出结论，并覆盖必要性、工作量、破坏面、替代方案、锁定与技术债、具体风险；技术栈和架构选择须核对关键能力与同类成熟产品的做法，附事前验尸与翻转条件，支持"快速／深挖／扩展／缩减"深度控制。
- Memo 先判断知识是否值得保留，再核验事实；减少例行日志、廉价代码复述和失去作用的旧推理，保护有效的低频约束与已接受但尚未实现的要求，避免将缺少依据推断为否决。
- Memo 新增写作指南 `references/writing.md`：借鉴 ASD-STE100 简化技术英语的写作规则（一句一事、主动语态、结论先行、一词一义、步骤用祈使句列表），中英文通用，不强制 STE 受控词典；附改写前后示例。
- 插件版本同步保留高于最新发布版本的 alpha 等先行版本；未发布变更记录在 Unreleased。

## v0.11.1 - 2026-09-21

- 生命周期 metadata 合回 Markdown 的多行 `gei` frontmatter，由程序通过现有 `reviews` 维护；普通编辑保持已有状态不变，读取、搜索和编辑直接使用完整文件的真实内容与行号。
- 无复核状态的文档保持纯 Markdown，不再仅因缺少 metadata 进入维护候选；明确复核、延期和临时记录销毁继续由统一维护核心处理。
- 独立 metadata 在写入时或通过旧记录转换预览后合回文档，保留核验、延期和销毁基准；冲突或损坏记录阻止批量迁移，避免丢失旧状态。
- 新复核状态不再重复保存创建时间和可计算的复核期限；正文及其他 frontmatter 不重新格式化，保留局部 Git diff、换行符与 BOM。
- 优化 Spec 工具与参数说明，明确单文件数组、批量读取与逐文件续读、搜索片段、编辑与复核的联合上限，以及 GC 预览结果到执行参数的对应关系；保持工具形式、参数契约和返回结构不变。
- 参数报错区分缺字段、类型错误和数量／范围错误，为误传 `path` 提供 `paths` 数组示例；补充实际 MCP 发现、错误恢复和批量续读验证。
- 明确 code-review 的只读边界针对审查对象，已获授权的外部知识维护遵循 Memo；用户明确要求不写入时同样暂停知识维护。
- 修复本地 marketplace 的插件来源路径，使其正确指向 marketplace checkout 根目录。
- 补充原始内容分页、实际 Git diff、各旧格式迁移、包内 CLI/MCP、GC 与恢复验证；定时清理模板更新至 v0.11.1。

## v0.11.0 - 2026-09-14

- 普通读取与搜索隐藏 Gei 内部维护字段；保留其他 frontmatter，并让读取、搜索、行段编辑、错误定位和 GC 引用共用实际可见内容的行号，兼容没有 metadata 的旧文档。
- 普通创建和修改自动建立未复核状态，无需附加 review，也不会续期整篇知识。完整复核统一使用可选的 `reviews: [{path, outcome: "verify", basis}]`；`basis` 合并原有 reason/evidence，支持引用正文中的证据。原 keep/update 复核参数由 verify 替代。
- MCP 维护检查与 GC 返回可读条目；CLI check/gc 默认使用相同格式，脚本可加 `--json` 获取结构化结果。维护清单不输出内部内容指纹。
- 新复核基线覆盖正文及有意义的 frontmatter；旧生命周期状态保持可读，历史删除声明不自动续期。本地删除恢复原样还原正文及维护状态。
- 精简 Memo 维护指引，区分局部修正、完整复核和证据不足时延期；补充混合文件格式、分页、恢复及 CLI/MCP 回归验证。

## v0.10.4 - 2026-09-14

- 修复定时清理模板在 job env 中使用不受支持的 runner 上下文导致 GitHub 拒绝启动的问题，改为在运行步骤中配置临时状态目录。
- 修复连接 GitHub 时将工作流令牌的权限信息误判为不可写的问题；连接及后续操作的权限由实际 GitHub API 响应确认。
- 定时清理模板固定使用 v0.10.4，包含工作流运行和令牌兼容修复。

## v0.10.3 - 2026-09-14

- 修复维护检查将不同项目的同名 README/INDEX 误判为入站依赖的问题；文本引用按文档相对路径或知识根路径匹配，保留真实跨项目引用的删除保护。
- 更新安装验证中的 MCP 工具清单，并补充官方 SDK 对结构化维护、GC 预览和计划校验的互通检查。
- 随包提供的定时清理模板固定使用 v0.10.3，包含本次引用检查修复。

## v0.10.2 - 2026-09-14

### 知识维护
- 新增统一 CLI/MCP 的 `spec_check` 和机械清理：维护清单包含原因、证据入口和引用，复核日期只触发检查；低频项目、普通知识和交接不会按年龄自动删除。
- `spec_edit` 支持保留、更新、删除和延期复核，程序维护验证时间、内容版本、条件证据与环境范围；旧 Markdown 保持可读，缺少元数据不会被当作过期。
- 临时记录只有明确声明销毁日期、内容未变化且没有实质依赖才可自动清理。执行校验预览版本和计划，批量修复导航；本地删除提供有限期恢复，GitHub 保存仍是原子提交。
- Memo 增加按条件加载的维护指引，覆盖到期后的实际处理、交接知识提取、证据不足时延期及只预览边界；启动只给有节制的范围提示，不增加归档层或强制 Stop 审核。
- 分发包包含默认预览的定时 GC runner 和可选 GitHub Actions 模板，不自动安装或启用用户知识库的清理任务。

### 验证
- 增加维护、引用依赖、恢复、并发、离线和实际 CLI/MCP 回归；两个解压后的发行包均检查维护入口。
- 验证范围和真实知识检查边界见 `docs/verification.md`；运行测试不代表 AI 能自动证明所有知识的语义有效性。

## v0.10.1

- 简化已注入 INDEX 的复用指引，普通读取直接跟随相关路由，避免为获取相同背景重复读取 INDEX。

## v0.10.0 - 2026-09-12

### Spec 存储与工具
- 默认使用本地 Markdown，可选连接用户自己的 GitHub 私有知识仓库。Codex 与 Claude Code 插件捆绑本地 stdio MCP，无需部署服务；Skills 压缩包也包含独立 Spec CLI。
- 新增 `spec_read`、`spec_search`、`spec_edit`、`spec_status` 及等价 CLI，支持固定版本读取、精确文本替换和多文件批量更新。写入校验基础版本并协调本机多进程；GitHub 保存直接生成远端提交，无需另行 push。
- 支持连接/导入预览、Spec 开关、完整缓存刷新和带备份切回本地。Hook 复用存储核心，按需缓存 INDEX 并标记离线状态；停用 Spec 保留数据及其他任务 Skills。

### 编辑体验
- 将版本引用缩短为可跨进程和重启复用的短引用，兼容已有完整引用。
- 新增可选行号读取和基于原始版本的行段替换，大段修改无需重复旧文；匹配失败返回有限上下文和可直接使用的重读参数。

### 修复与验证
- 修复 Windows Git checkout 的 CRLF/LF 转换导致连接 GitHub 误报冲突；迁移保留已有远端字节，日常编辑仍要求精确匹配。
- 修复并发启动时 GitHub 索引刷新持锁超过 400 毫秒导致另一知识 Hook 丢失正文；等待锁上限调整为 4 秒，双宿主知识 Hook 超时同步调整为 10 秒。
- 修复重叠文本匹配的歧义漏检，补充行段范围、换行保留、旧引用兼容、跨进程并发和无本地知识目录的 GitHub 运行回归。
- 发布检查覆盖两个实际压缩包的解压后 CLI 与插件 Hook；扩展存储、MCP 协议及可选真实 GitHub 验证，涵盖失败批次、丢失回包、离线读取和后端切换。

### 升级说明
- 运行 Hook、MCP 或 CLI 需要 Node.js 22 或更新版本；无需 npm install。Markdown 目录结构及项目命名保持不变，安装不会自动连接或上传到 GitHub。
- 日常知识维护改用 Spec 工具；GitHub 模式不再另行执行本地 Git 同步，离线时只读已缓存内容。连接、认证和切回本地的操作见 [Spec 使用说明](https://github.com/shirumesu/Gei/blob/v0.10.0/docs/spec.md)。

## v0.9.1 - 2026-09-11

### 跨设备知识
- 外部知识改用规范化项目目录名，移除路径哈希身份和新建 `project.json`；同名 checkout 跨设备共享知识，普通 linked worktree 继续使用主仓库名，无需本机绑定。
- 更新存储、迁移及中英文安装说明。知识库可独立同步；Hook 负责读取，不代替用户执行 Git 同步。

### Memo 维护
- 明确要求主动将 INDEX 中的主题细节拆至 topic/note，保留简短检索入口，并在收尾检查，不等到字节超限。
- 增加按条件加载的知识融合参考：区分记录来源、运行环境、版本演进与真实矛盾，保留适用范围，核对两端内容去向及实际读取入口。

### 修复与验证
- 发布包纳入 v0.9.0 发布后的 Windows 短路径身份修复，以及避免分支与标签重复触发 Check 的调整。
- 补充同名 checkout、复制知识库、跨系统旧清单等 Hook 回归，CI 验证范围扩展至 Windows、Linux 和 macOS。

### 升级说明
- 从旧路径哈希目录升级时，先通过 Memo 合并旧知识到 `projects/<project-name>`；Hook 会报告待迁移目录并保留原文档，不自动选择或覆盖冲突内容。
- 两端项目目录名需一致；规范化后同名的项目会共享知识。代码与私人知识仓库分别 push/pull，目标项目无需提交 `.agents` 或 Spec。

## v0.9.0 - 2026-09-07

### 外部 Workspace
- GeiSpec 统一为项目外部的 INDEX、按领域展开的 Topics、带适用条件的决策/踩坑 Notes 和必要交接，取消固定五件套、Group 注册与默认内部 Changelog。
- SessionStart 自动分配缺少的 project.json 和最小 INDEX；重复启动不覆盖已有资料，并发会话发布完整文件。
- Git 子目录、linked worktree 和独立 Git 元数据目录复用项目身份；非 Git 目录各自独立，bare 仓库和 Git 元数据目录也可分配。保留当前 checkout 用于核对代码证据。
- 路由、workspace、共享经验通过三个独立 Hook 注入，完整输出上限为 2/4/1.5 KiB；领域正文按需读取，删除重复维护指令。
- Agent 自主维护可靠背景、有条件的取舍、已验证经验和失效路线。迁移先核对独有内容，再清除活跃区旧文件与占位目录；需要的快照独立保存。

### 任务 Skills
- Code Review 优先检查功能、交互、呈现、性能与一致性，区分缺陷和有依据的改善建议，按具体证据触发精简安全参考。
- Consider 主动提出竞争设计，用反例挑战自身推荐；按决策依赖追问，避免将设计工作转交给用户或重复审批。
- Work 保持为薄的交付约定，聚焦入口到消费者的完整路径、因果排查和实际结果验证；测试与发布参考按需加载。

### 结构与验证
- Codex marketplace 移至标准发现路径并使用仓库根 Git 来源，删除失效的本地路径；同步宿主入口、中英文说明及安装依赖。
- 用当前 Hook 合约检查替换旧只读启动测试，覆盖分配、身份、并发、独立输出预算、失败诊断和复制后的插件；CI 在 Windows/Linux 验证 Hook 与全部 Skill 格式。
- 合并重复上下文参考和验证说明，移除一次性评估报告、无发布流程调用的可选 Work 扫描器和空目录；原生 Changelog 保留公开历史。
- 格式验证器保留对模板注释示例的过滤，避免将示例链接误报为失效链接。

### 发布后维护
- 修复 Windows 8.3 短路径与长路径比较不一致导致迁移别名丢失项目身份的问题；统一真实路径比较，补充链接别名与子目录隔离回归检查，并修正 checkout 路径断言。
- Check 仅由分支 push 和 PR 触发，避免推送 main 与 tag 时重复运行；tag 继续触发发布流程。
- 以上两项修复已合入 main（提交 `1380613`），Windows/Linux CI 均通过；现有 v0.9.0 标签和下载包仍对应首次发布内容，尚未包含这些修复。

## v0.8.2 - 2026-08-12

### 新增
- 恢复 GeiSpec 的稳定架构地图、ADR、近期变更、版本/检查点整理与按需结构化 Change Spec 能力，同时保留 `IMPACTS.md`、Memory 和任务引用的独立职责。
- 新增独立 Project CHANGELOG SessionStart Hook，仅注入有实际内容的 `Unreleased`，空模板与已发布历史保持静默。

### 优化
- 所有 Project SessionStart Hook 统一通过幂等初始化器补齐最新 Project 骨架；并行创建只补缺、不覆盖已有 Overview、Architecture、Changelog、Memory 或扩展内容。
- 保持 Project OVERVIEW 为启动时的结构入口；Architecture、领域视图与 ADR 继续按需读取，避免扩大固定上下文。

### 移除
- 删除仓库内已跟踪的测试目录与测试脚本；Hook 和发布面改用直接运行探针、语法与配置解析检查验证。

## v0.8.0 - 2026-08-11

### 重大调整
- GeiSpec 改为 `~/.agents/geispec` 下的外部唯一存储；SessionStart 按精确工作目录自动创建固定 Project 模板，不再依赖项目内 Spec、目录绑定、模式或命令行生命周期。
- 新增 Group 共享层，让相关但独立目录的 Project 共享背景、影响关系与记忆，同时保留各自的 Project 上下文。
- 以聚焦跨组件后果的 `IMPACTS.md` 取代技术百科式 Architecture，并停止维护重复 Git / release notes 的内部 Changelog。

### 优化
- 将 SessionStart 拆为路由、共享记忆、Group Overview、Group Memory、Project Overview、Project Memory 六个独立 Hook；每个 Hook 独立初始化且空内容静默，兼容并行执行和宿主输出上限。
- 重构 Memo 为小型渐进披露路由，并把 Project、Group、Shared Context、Memory 和任务引用模板集中为 Hook 可复用的运行时资源。

### 移除
- 删除已放弃的 GeiSpec CLI、npm 包装、格式验证、迁移、旧目录回退和初始化脚本，以及相应发布配置与文档。

## v0.7.0 - 2026-07-26

### 重大调整
- 由于模型能力的提高，部分skill的流程和判断已经属于被内化的模型能力。因此依据 [Fable-5 context engineering 实践](https://x.com/trq212/status/2080710971228918066) 重构全部根 Skill：删除模型已内化的通用规则、固定状态机和重复生命周期，将 7 个入口 Skill 从约 1005 行压缩至约 293 行。
- 将 `/work` 改为证据驱动执行循环；TDD、持久计划、任务 Spec、commit checkpoint 和完整测试套件改为按风险与恢复价值选择。
- 保留轻量 Spec 生命周期：每个验证完成且值得归档的 `feat`、`fix`、`perf`、重要 `refactor/docs/workflow` 由 Work 追加到内部 `Unreleased`；重大结构变化当次更新 Spec，发布时再统一复核。
- 将 `/memo` 收缩为 Spec 合同和非平凡维护的所有者；Memory 与持久任务引用保持条件触发。

### 优化
- 将 `/create-skill` 改为删除优先的 context 设计流程，要求每条指令证明其上下文价值，并让行为验证与实际主张匹配。
- 精简 `/consider`、`/see` 与 `/code-review`，移除强制完整设计审批、固定研究等级、数字置信度和通用检查百科。
- 删除未再使用的通用写作指南和 Jina 专用说明；工具操作回归工具接口。
- 删除仓库中的个人 `AGENTS.md` 示例及 README 引用，避免把个人偏好作为 Gei 的公开工作流分发。
- 重构 `memo/scripts/init-spec.py`：默认保留现有文件，新增 `--dry-run`，仅在显式传入 `--add-gitignore` 时修改忽略规则，并停止自动 `git init` 或全局覆盖。

### 修复
- 降低 Ship Scanner 对单段前端路由、`@/` 模块别名和 JavaScript 正则字面量的误报，同时保留对 `/etc`、`/usr`、`/var` 等单段系统路径的检测，并新增针对性回归测试。
- 将 Ship Scanner 明确为可选的窄范围诊断，不再作为完整发布、安全或 secret gate。
- 修复 Codex 插件发布包遗漏 `hooks/` 与 `assets/icon.png` 的问题，确保清单声明的 SessionStart Hook 和图标随插件一同发布。
- 修复 `init-spec.py` 未在 dry-run 和结果摘要中报告 `spec/docs`、`spec/memory` 目录创建的问题。

## v0.6.5 - 2026-07-09

### 调整
- Claude-fable-5 验证
- 基于 Claude-skill 进行一轮自检和强化
- 优化 `/memo` 记忆相关的描述
- 补全License
- 强化 `/consider` 在提问上的描述决策

## v0.6.3 - 2026-06-19

### 移除
- 移除 `spec/current-work.md` 任务锚点，`spec/CHANGELOG.md` 的 `## Unreleased` 现在是唯一任务追踪面；一并移除 `work-anchor` 契约、`anchor-reconciliation` 事件和 active/paused/closed 锚点状态，需要跨会话续做的重活改用 `spec/docs/#NNN` task spec。
- 移除独立 `learn` Skill，项目记忆的读取、写入、维护和结束检查重新归入 `memo`。
- 移除 `stop_record_memory` Stop hook，避免会话结束时为了记忆检查额外追加一轮回复。

### 新增
- 新增 `inject_using_gei.mjs` SessionStart hook，每次会话开始注入完整 `using-gei` 路由（在 `hooks/hooks.json` 与 `hooks/codex-hooks.json` 中均最先注册），以 `skills/using-gei/SKILL.md` 为唯一来源。

### 优化
- 将记忆结束检查规则迁回 `memo`、`using-gei` 和 `work` 的技能契约，保留记忆写入门禁，但要求在同一条最终回复中完成。
- 将原 `learn` 的 recall、write gate、maintenance 和安全规则迁入 Memo memory 子流程。
- 降低 lifecycle 输出噪音：普通 memory 无操作状态默认不再进入最终回复，仅在影响决策、发生写入/冲突或用户询问时说明。
- 优化 `work`：按行为风险选择验证强度，允许低风险任务走 fast path，避免为短期、临时或命令行即可验证的改动新增低价值测试和 section checkpoint。
- 优化 `consider`：保留完整设计审批门槛，但在用户提出新问题时回到对应讨论阶段，等局部问题解决后再重新给完整方案请求审批。
- 压轻 `code-review` 输出契约，移除强制 Lake Score，并补齐 operations/release/recovery 审查 pass。

### 修复
- 修复 README 主流程漏列 `/create-skill`，并将 `/see` 的触发边界从“任何外部网络访问”收窄为外部研究/事实核查/来源综合作为最终交付物。
- 修复 `see` 的 `tool.md` progressive disclosure 定位，将其明确为受限平台/Jina 场景下叠加读取的 overlay。
- 修复 `create-skill` 的验证路线不一致，将 `testing.md` 作为创建/改进后的 validation overlay。
- 修复 `quick_validate.py` 与文档不一致的问题，现在会检查所有 Skill Markdown 文件中的本地链接。
- 将 Codex plugin `defaultPrompt` 从 4 条收敛到 3 条，避免超过当前宿主支持上限。

## v0.6.1 - 2026-06-07

### 修复
- 修复 `stop_record_memory` Stop hook 的记忆检查触发条件：现在只要项目包含 `spec/MEMORY.md`，每次会话停止前都会注入 Learn 记忆检查，不再因为 `current-work` 已归档或最终回复已有记忆标记而跳过。

## v0.6.0 - 2026-06-06

### 新增
- 新增独立 `learn` Skill，负责项目记忆的读取、应用、写入、更新、删除、压缩和安全检查。
- 新增 `stop_record_memory` Stop hook，在有 `current-work` 锚点的任务结束前要求完成 Learn 记忆检查。
- 新增独立 `code-review` Skill，用于只读审查 PR、diff、commit、working tree 和实现结果，并包含安全审查参考流程。

### 优化
- 将 `MEMORY.md` 模板压缩为纯索引，把记忆写入规则从 Memo 拆到 Learn。
- 保持 `inject_overview` 与 `inject_memory` 两个 SessionStart hook 拆分，避免单个 hook 输出过长。
- 从 `work` 中移除 code review 和子 Agent 指引，让 Work 只负责代码执行、验证和发布生命周期。
- 更新 README 与安装文档中的 Skill 列表，补齐 `learn`、`code-review` 和 `create-skill`。

## v0.4.5 - 2026-06-02

### 移除
- 移除已废弃的 spec archive-directory 存储模型，以及不再维护的 Design skill

### 修复
- SessionStart 注入拆分为 `inject_using_gei.mjs` 和 `inject_overview.mjs` 两个 hook；Claude Code 和 Codex 都注册双 hook，避免单个 hook 输出同时承载 using-gei 与 OVERVIEW 后触发 Claude Code 的大输出预览。
- 拆分后取消 Claude Code/Codex 的 OVERVIEW 注入差异；两个宿主现在都会通过 `inject_overview.mjs` 注入完整 `spec/OVERVIEW.md`。
- SessionStart hook 现在始终先注入 `using-gei` 全文，再注入 `project_has_spec: true|false`；`project_has_spec` 仅以 `spec/OVERVIEW.md` 是否存在为准，避免临时遗留的 `spec/current-work.md` 被误判为完整 spec。
- Claude Code hook 配置收敛到官方默认的 `hooks/hooks.json`，移除 `hooks/claude-hooks.json`，避免 Claude Code 同时发现两份 hook 配置后静默忽略其中一份；Codex 改用 `hooks/codex-hooks.json` 保留自身占位符。
- Claude Code plugin manifest 补齐发布元数据，并保持 `0.4.5` 版本号与 Codex plugin metadata 对齐。

### 优化
- Work 的验证规则从绝对 failing-test-first 调整为按行为风险选择命令行验证；同时明确禁止把低价值存在性、源码形状、mock-only 或 “does not throw” 测试作为主要证明。
- Memo changelog 指南移除 standalone changed-file 和 commit-list 段落，让发布记录保持更短、更聚焦。
- 压缩 `using-gei` router 文本，保留首跳路由、文件变更生命周期和 progressive disclosure 约束，同时降低每次 SessionStart 注入的上下文成本。

## v0.4.4 - 2026-06-01

### 新增
- SessionStart hook 现在会自动检测项目 `spec/OVERVIEW.md` 并注入会话上下文；Codex 注入 OVERVIEW 全文，Claude Code 因 Hook 文本限制仅注入 `using-gei` 全文以及 Flag 指针（引导读取 OVERVIEW.md）

### 优化
- Memo Skill 新增置信度分层：代码/配置/测试 > current-work（近期任务记忆）> 持久文档（OVERVIEW/ARCHITECTURE/CHANGELOG）
- Architecture 契约支持 `spec/architecture/*.md` 碎片化模型，可通过按领域拆分避免单文件过长
- Architecture 模板移除验证命令表（命令事实保留在包/配置文件中）
- Overview 模板精简，移除默认的 backend/frontend/build command 字段
- Consider 读取入口从 `ARCHITECTURE.md` 改为 `OVERVIEW.md`，调整阅读顺序与置信度层级
- Memo current-work 锚点契约：废弃 `Durable record needed`，新增 `Resume` 字段，精炼 Progress/Evidence 指引含义，添加正反示例

### 文档
- `skills/memo/SKILL.md`：新增置信度分层说明和文档长度指南优化
- `skills/consider/references/read-spec.md`：全面重构，入口改为 OVERVIEW.md
- `skills/memo/references/contracts/architecture.md` / `overview.md` / `spec-system.md`：同步碎片化模型和阅读顺序
- `skills/memo/references/contracts/work-anchor.md`：契约重构（Resume、Progress、Evidence）
- `hooks/session-start.mjs`：添加项目 spec 探测和运行时感知注入逻辑

## v0.4.3 - 2026-05-29

### 新增
- `work` 新增 `testcraft.md` 测试编写参考文档，位于 `skills/work/references/`

### 优化
- 精简 `work` skill，将 `light.md` 和 `work.md` 内联合并到 `skills/work/SKILL.md`，减少文件碎片

### 修复
- 修复 `hooks/session-start.mjs` 中重复读取 skill 文件导致的冗余 I/O
- 清理多个文件中过期的 `current-work` 引用

### 文档
- 重定义 `spec/current-work.md` 为追加式工作缓冲区，同步更新首跳路由和协调契约

## v0.4.2 - 2026-05-26

### 新增
- 新增Skill `create-skill`，用于创建和审核各种新的skill。

### 优化
- 依据 `create-skill` 审核各大skill，优化部分措辞

## v0.4.1 - 2026-05-19

### 新增
- 新增 `.claude-plugin/plugin.json`，支持以 Claude Code plugin 形式识别和安装
- 新增 `hooks/claude-hooks.json`，Claude Code 会话开始时自动注入 Gei 路由上下文（`SessionStart` hook，与 Codex 的 `hooks.json` 等价）
- 新增 `install-claude.mjs`，一键为 Claude Code 配置 skill junction 和 hook，无需手动复制文件，`git pull` 后自动同步

## v0.4.0 - 2026-5-17

### 新增
- 添加 marketplace 安装方式，完全支持 Codex plugin 形式
- 新增 GitHub workflow，在 `CHANGELOG.md` 发布版本后自动同步 `.codex-plugin/plugin.json` 的 `version`

### 优化
- `using-gei`修改为 Hook，自动在会话开始时进入上下文
- `using-gei`的 current-work 任务拆分为 `references/current-work.md`
- `memo`部分文件存在旧版本残留，已清除
- `see` 和 `work` 压缩部分内容；更新 description 为更适合 Agent 阅读的形式

## v0.3.2 - 2026-5-14

### 新增
- `AGENTS.md`：给出示例 `AGENTS.md`

### 优化
- `consider`：增强思考强度，新增输出前的自我审查。而不只是提供即刻想出的方案
- `memo`: 重新安排 spec-plan 结构，提供明确的实现细节，具体代码，验证行为，不再以冗长的section/phase/task三部分区分，合并为 section

## v0.3.1 - 2026-5-9

### 新功能
- `memo` 移除默认待办 / 记忆文档体系，改为围绕 `current-work`、`CHANGELOG`、`ARCHITECTURE` 和显式 task spec 工作。
- `CHANGELOG` 支持 `Unreleased`、版本发布和无固定版本项目的 checkpoint 整理。

### 优化
- `work` 关闭有文件更改的任务时，会通过 `memo` 将更改写入 `CHANGELOG.md#Unreleased`。
- `consider` 读取 spec 时不再默认读取待办 / 记忆文档，只按需读取 `current-work` 和 `CHANGELOG`。
- `using-gei`、`work`、`memo` 的路由说明同步为新的精简 spec 模型。

### 清理
- 删除 Memo 中待办 / 记忆文档的事件、契约、模板和初始化输出。
- 同步 Gei 自身 `spec/`，移除旧待办 / 记忆文档。

## v0.3.0 - 2026-5-9

### 新功能
- `memo`、`work`、`consider`任务体系现在由`using-gei`统一管理
- 新增轻量无文档任务记录`spec/current-work.md`
- 增强`consider`描述，现在对模糊点提问了
- `memo`新增 `OVERVIEW.md`，强化文档对系统上下文的记录能力。

## v0.2.5 - 2026-5-9

### 优化
- 减轻 `memo` 体量，压缩和下沉重复内容

## v0.2.4 - 2026-4-30

### 新功能

- 打包为 codex plugin 样式

### 修复

- 优化安装说明

## v0.2.3 - 2026-4-27

### Features

- 修改CI
- consider增加提问与拆分

### Fixes

- memo更好的自行调用 & git排除

## v0.2.2 - 2026-04-25

### Changed

- Refactored `Work\script\ship_scan` into a more maintainable structure, improved performance, reduced false positives, fixed display issues, and added `skills/work/scripts/README.md`.

### Fixed

- Updated `using-gei` so its description makes it clearer that it must be loaded before other Gei skills.

## v0.2.1 - 2026-04-23

### Changed

- Refined `consider` so it stops more clearly at the design stage before implementation.
- Split `memo` into event references and document contracts so the entry file only routes the current event.

### Fixed

- Improved `using-gei` routing so it distinguishes the user's final goal from supporting actions.
- Restored `see` in the full installation example.
- Updated `work` so spec document ownership stays with `memo`.

### Docs

- Added `consider/references/read-spec.md`.
- Completed the `v0.2.1` release notes.

## v0.2.0 - 2026-04-23

### Added

- Added `using-gei` as the top-level router for `design`, `consider`, `memo`, and `work`.
- Added `see` for comparison, fact-checking, topic exploration, how-to research, public-opinion sampling, and multi-source summaries.
- Added `see` tool guidance and a local health check script.

### Changed

- Renamed `kickoff` to `consider`.
- Changed `work` into a router with separate lightweight and spec-driven execution flows.

### Fixed

- Fixed `memo` writing behavior for work files.
- Reduced false positives in the `work` ship check.

### Docs

- Updated installation guidance for `using-gei` and selective skill installation.

## v0.1.0 - 2026-04-21

### Added

- Published the first public release with `consider`, `memo`, `work`, and `design`.
- Added fetchable installation documentation at `docs/install.md`.
- Added tag-triggered GitHub Release packaging for `Gei.zip`.

### Docs

- Fixed the install entry to use the real remote `main` branch.

## v0.0.3 - 2026-04-21

### Added

- Added the tag-triggered GitHub Release workflow.
- Added `docs/install.md`.

### Docs

- Completed README installation guidance for installing multiple skills.

## v0.0.2 - 2026-04-21

### Added

- Added the `work` skill with execution, review, and ship gates.

## v0.0.1 - 2026-04-21

### Added

- Initialized the `spec/` system.
- Added the initial `consider` and `memo` project context.
