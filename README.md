# Time Manager / 时间管理器

## Latest updates / 最近更新

The following features have been added or improved in the latest updates.  
以下功能已在最近几次更新中新增或优化：

- **Unified Daily path: `01 Daily/`**  
  **统一 Daily 路径：`01 Daily/`**  
  All newly generated Daily Notes and time logs use `01 Daily/` as the only Daily path. Existing notes in the old `Daily/` folder are not deleted or migrated.  
  新生成的 Daily 笔记和时间记录统一使用 `01 Daily/`，不会删除或迁移旧 `Daily/` 文件夹中的笔记。

- **Task names are required**  
  **强制填写任务名**  
  A timer cannot be started when the task name is empty or contains only whitespace.  
  任务名为空或仅包含空格时，无法启动计时。

- **Pause and resume**  
  **暂停与继续**  
  Both countdown Pomodoro sessions and stopwatch sessions support pause and resume. Paused time is excluded from the recorded focus duration.  
  倒计时番茄钟和正计时均支持暂停与继续，暂停时间不会计入实际专注时长。

- **Visible stop-and-record control**  
  **可见的“停止并记录”按钮**  
  When a timer is running, the dashboard provides a visible stop-and-record button. The command palette and timer controls remain available as additional entry points.  
  计时运行期间，时间管理面板会显示“停止并记录”按钮；命令面板和计时器控件仍可作为其他操作入口（Ctrl+P调出命令面板）。

- **Manual time records**  
  **手动增加时间段记录**  
  Missed sessions can be added manually by entering the task name, date, start time, end time, category, and optional linked note.  
  漏记的工作时段可以手动补录，包括任务名、日期、开始时间、结束时间、分类和可选的关联笔记。

- **Stopwatch mode**  
  **正计时模式**  
  In addition to the Pomodoro countdown, users can select a stopwatch that starts at `00:00` and counts upward without an automatic end. Stopping the stopwatch records the actual accumulated focus time. Stopwatch sessions count toward total focus time and statistics, but not toward the Pomodoro count.  
  除番茄钟倒计时外，用户还可以选择从 `00:00` 开始递增的正计时。正计时不会自动结束，停止后按实际累计专注时间记录。正计时会计入总专注时间和统计，但不计入番茄数。

- **Dataview with Markdown fallback**  
  **Dataview 与普通 Markdown fallback**  
  Daily time logs provide a DataviewJS-enhanced view when Dataview is available, together with a readable ordinary Markdown fallback when it is unavailable.  
  Daily 时间记录在安装并启用 Dataview 时提供 DataviewJS 增强视图；Dataview 不可用时仍会显示可读的普通 Markdown 内容。

- **Session status distinction**  
  **区分记录完成状态**  
  Records distinguish between naturally completed Pomodoros, actively stopped timer sessions, and manually added records.  
  时间记录区分自然完成的番茄钟、主动停止的计时记录，以及手动补录记录。

- **Day, week, and month statistics**  
  **日、周、月统计**  
  The dashboard supports daily, Monday-to-Sunday weekly, and calendar-month views, including total focus time, Pomodoro count, status counts, category distribution, timelines, and record details.  
  面板支持按日、周一至周日的自然周，以及自然月查看统计，包括总专注时间、番茄数、状态数量、分类分布、时间轴和记录明细。

- **Improved Daily visual style**  
  **优化 Daily 页面视觉样式**  
  Daily summaries use a more compact layout with smaller summary values and improved Chinese typography, prioritizing modern sans-serif fonts for readability.  
  Daily 汇总采用更紧凑的布局，缩小总专注时间和番茄数等摘要数字，并优化中文字体显示，使页面更清晰美观。

Time Manager is an Obsidian plugin for Pomodoro-based focus tracking, daily time logging, and visual time review.  
Time Manager 是一个 Obsidian 时间管理插件，用于番茄钟专注记录、日记时间记录写入，以及可视化回顾每天的时间分布。


## Contents / 目录

- [Installation / 安装](#installation--安装)
  - [Install with BRAT / 使用 BRAT 安装](#install-with-brat--使用-brat-安装)
  - [Manual installation / 手动安装](#manual-installation--手动安装)
- [Features / 功能](#features--功能)
  - [Pomodoro timer / 番茄钟](#pomodoro-timer--番茄钟)
  - [Dashboard / 时间管理面板](#dashboard--时间管理面板)
  - [Daily Time Log / 日记时间记录](#daily-time-log--日记时间记录)
  - [Todo Suggestions / 任务建议](#todo-suggestions--任务建议)
  - [Languages / 语言](#languages--语言)
- [Settings overview / 设置概览](#settings-overview--设置概览)

## Installation / 安装

### Install with BRAT / 使用 BRAT 安装

BRAT is the recommended installation method before Time Manager is available in the official Obsidian community plugin marketplace.  
在 Time Manager 上架 Obsidian 官方第三方插件市场之前，推荐使用 BRAT 安装。

1. Install the Obsidian plugin **BRAT**.  
   先安装 Obsidian 插件 **BRAT**。
2. Open BRAT settings.  
   打开 BRAT 设置。
3. Click **Add Beta plugin**.  
   点击 **Add Beta plugin**。
4. Paste this repository URL:  
   粘贴这个 GitHub 仓库地址：

```text
https://github.com/xxone111/Time-Manager-for-Obsidian
```

5. Confirm and enable **Time Manager** in Obsidian Community plugins.  
   确认后，在 Obsidian 第三方插件中启用 **Time Manager**。

### Manual installation / 手动安装

1. Download `main.js`, `styles.css`, and `manifest.json` from the latest release.  
   从最新 release 下载 `main.js`、`styles.css` 和 `manifest.json`。
2. Create this folder in your vault:  
   在你的 vault 中创建文件夹：

```text
.obsidian/plugins/time-manager/
```

3. Put the three files into that folder:  
   将三个文件放入该文件夹：

```text
.obsidian/plugins/time-manager/main.js
.obsidian/plugins/time-manager/styles.css
.obsidian/plugins/time-manager/manifest.json
```

4. Open Obsidian Settings → Community plugins.  
   打开 Obsidian 设置 → 第三方插件。
5. Turn off Restricted mode if needed.  
   如有需要，关闭安全模式 / Restricted mode。
6. Enable **Time Manager**.  
   启用 **Time Manager**。
   
## Features / 功能

### Pomodoro timer / 番茄钟

- Configurable Pomodoro duration  
  可自定义番茄钟时长
- Start from the ribbon, command palette, dashboard, title timer, or status bar timer  
  可从功能区图标、命令面板、时间管理面板、标题倒计时或状态栏倒计时启动
- Stop and log, or cancel without logging  
  可停止并记录，也可取消且不记录
- Optional completion sound and native system notification  
  可选结束声音提醒和系统通知提醒

![Start Pomodoro / 开始番茄钟](screenshots/start-modal.png)

![Status / 状态栏](screenshots/status.png)

### Dashboard / 时间管理面板

The dashboard lets you review focus records by date.  
时间管理面板支持按日期回顾专注记录。

It includes:  
面板包含：

- Date picker with previous day / next day / yesterday / today shortcuts 
  日期选择器，支持前一天 / 后一天 / 昨天 / 今天
- Total focus time and Pomodoro count  
  专注总时长和番茄数
- Current timer status  
  当前计时状态
- Time distribution by category  
  按分类统计的时间分布
- Compact day grid  
  一天时间格子
- Scrollable timeline  
  可滚动时间轴
- Editable session details  
  可编辑记录明细

![Dashboard / 时间管理面板](screenshots/dashboard.png)

### Daily Time Log / 日记时间记录

Time Manager can write the selected day’s sessions into a Daily Note.  
Time Manager 可以把所选日期的专注记录写入对应日记。

Configurable options:  
可配置：

- Enable or disable Daily Time Log  
  是否启用日记时间记录
- Daily note folder, default: `01 Daily`  
  日记文件夹，默认 `01 Daily`
- Daily filename format, default: `YYYY-MM-DD`  
  日记文件名格式，默认 `YYYY-MM-DD`
- Auto-create Daily Note if missing  
  日记不存在时是否自动创建
- Daily log heading, default: `Time Log`  
  写入标题，默认 `Time Log`
- Automatically write when a Pomodoro is logged  
  番茄钟记录后是否自动写入日记

The written block is idempotent: writing again updates the same block instead of duplicating content.  
写入区块是幂等的：重复写入会更新同一个区块，不会不断追加重复内容。

![Daily Time Log Settings / 日记时间记录设置](screenshots/settings-daily.png)

### Todo Suggestions / 任务建议

Todo Suggestions are optional. When enabled, the start-timer modal can show clickable task suggestions from notes in your vault.  
任务建议是可选功能。开启后，开始番茄钟弹窗可以从 vault 中指定文件夹读取任务笔记，并显示为可点击建议。

Configurable options:  
可配置：

- Folders to scan  
  扫描哪些文件夹
- Todo/status property name, for example `todo` or `status`  
  Todo/status 属性名，例如 `todo` 或 `status`
- Project property name, for example `project`  
  Project 属性名，例如 `project`
- Completed statuses to exclude, for example `done`, `completed`, `archived`  
  要排除的完成状态，例如 `done`、`completed`、`archived`

#### Example task note / 任务笔记示例

```yaml
---
status: doing
project: Writing
---
```

If your Todo/status property is set to `status`, this note appears as a suggestion unless `doing` is listed as a completed status.  
如果 Todo/status 属性设置为 `status`，并且 `doing` 不在完成状态列表中，这个笔记就会出现在任务建议里。

### Languages / 语言

- 中文
- English

The default language is Chinese. You can switch language in settings.  
默认语言是中文，可在设置中切换。

## Settings overview / 设置概览

### General / 通用

- Display name: optionally personalize the dashboard title, e.g. `Maya Time Manager`  
  显示名称：可自定义面板标题，例如 `Maya Time Manager`
- Language: Chinese or English  
  语言：中文或英文
- Open dashboard on startup  
  启动时自动打开面板

### Timer / 计时器

- Pomodoro duration  
  番茄钟时长
- Default category  
  默认分类
- Category list  
  分类列表

### Daily Time Log / 日记时间记录

- Enable Daily Time Log  
  启用日记时间记录
- Daily note folder  
  日记文件夹
- Daily filename format  
  日记文件名格式
- Auto-create Daily Note  
  自动创建日记
- Log heading  
  写入标题
- Auto-write Daily when a Pomodoro completes  
  番茄结束后自动写入日记

### Todo Suggestions / 任务建议

- Enable Todo suggestions  
  启用任务建议
- Folders to scan  
  扫描文件夹
- Todo/status property  
  Todo/status 属性
- Project property  
  Project 属性
- Completed statuses to exclude  
  排除的完成状态

### Reminders & Display / 提醒与显示

- Completion sound  
  结束声音提醒
- System notification  
  系统通知
- Show countdown beside document title  
  在文档标题旁显示倒计时
- Show countdown in status bar  
  在底部状态栏显示倒计时

