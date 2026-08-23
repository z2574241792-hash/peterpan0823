const { Plugin, ItemView, WorkspaceLeaf, Notice, Modal, Setting, PluginSettingTab, AbstractInputSuggest } = require('obsidian');

const VIEW_TYPE = 'time-manager-view';

const DEFAULT_SETTINGS = {
  userName: '',
  language: 'zh',
  timerMode: 'countdown',
  pomodoroMinutes: 25,
  dailyFolder: '01 Daily',
  dailyFilenameFormat: 'YYYY-MM-DD',
  dailyLogHeading: 'Time Log',
  enableDailyTimeLog: true,
  autoCreateDailyNote: true,
  logToDailyOnComplete: false,
  enableTodoSuggestions: false,
  todoFolders: [],
  todoFrontmatterField: 'todo',
  todoProjectField: 'project',
  todoDoneStatuses: ['done', 'completed', 'complete', 'finished', 'true', 'yes', 'archived', 'cancelled', 'canceled'],
  autoOpenDashboardOnLoad: true,
  showStatusBarTimer: true,
  showTitleTimer: true,
  completionSound: true,
  completionNotification: true,
  defaultCategory: 'Work',
  categories: ['Work', 'Study', 'Writing', 'Reading', 'Admin', 'Life', 'Break'],
};

const I18N = {
  zh: {
    timerMode: '计时模式', countdown: '倒计时番茄钟', stopwatch: '正计时', defaultTimerMode: '默认计时模式',
    manualCount: '手动记录', manual: '手动记录',
    pluginName: 'Time Manager', settingsTitle: 'Time Manager 设置', startPomodoro: '开始番茄钟', startPomodoroCta: '🍅 开始 25m', startStopwatchCta: '⏱ 开始正计时', stopAndLog: '停止并记录当前计时', cancelTimer: '取消当前计时（不记录）', openDashboard: '打开时间管理面板', writeDaily: '写入 日记时间记录',
    startModalTitle: '开始计时', taskPrompt: '你现在要做什么？', taskDesc: '请输入具体、可回顾的行动，例如：读论文 / 写作 / 整理课程。', taskRequired: '请输入任务名称后再开始。', category: '分类', categoryDesc: '用于每天时间分布可视化。', duration: '时长', durationDesc: '分钟，可在设置中修改。', stopwatchDurationDesc: '正计时无预设时长，停止后按实际专注时间记录。', start: '开始', pause: '暂停', resume: '继续', unnamedTask: '未命名任务',
    todoSuggestions: '可参考的 Todo / Project（点击填入）', unfinishedCount: '个未完成', noTodos: '未扫描到未完成任务，或 Todo 建议未配置。', editSession: '编辑时间记录', addRecord: '添加手动记录', manualRecord: '手动记录', missingSession: '找不到这条记录，可能已被删除。', taskName: '任务名', date: '日期', startTime: '开始时间', endTime: '结束时间', invalidRange: '请填写任务名，并确保结束时间晚于开始时间。', notePath: '关联笔记路径', notePathDesc: '相对 vault 路径，例如 Inbox/xxx.md；可留空。', durationMin: '时长（分钟）', save: '保存', deleteRecord: '删除记录',
    yesterday: '昨天', today: '今天', prevDay: '前一天', nextDay: '后一天', daily: '↗ Daily', refresh: '↻ 刷新', day: '日', week: '周', month: '月', dailyTrend: '每日趋势', totalFocus: '总专注时间', completedCount: '已完成', stoppedCount: '主动停止', status: '状态', completed: '已完成', stopped: '主动停止', daily: '↗ Daily', refresh: '↻ 刷新', focusToday: '今日专注', focusDay: '当天专注', recordedTime: '所选日期的已记录时间', pomodoros: '番茄数', pomodoroDesc: '仅统计番茄钟', current: '当前', viewingDate: '查看日期', notRunning: '未运行', runningDesc: '计时进行中', stopwatchRunningDesc: '正计时进行中', pausedDesc: '暂停中', readyDesc: '可以开始新计时', historyDesc: '历史时间记录', distribution: '时间分布', timeline: '时间轴', details: '记录明细', noRecords: '这一天还没有记录。', noTimeline: '暂无时间轴。', time: '时间', task: '任务', note: '关联笔记', actions: '操作', edit: '编辑', delete: '删除',
    noDailyRecords: '没有时间记录。', dailyDisabled: '日记时间记录未启用。', dailyMissing: '日记不存在，且未开启自动创建。', writtenTo: '已写入', recordUpdated: '时间记录已更新', recordDeleted: '时间记录已删除', deleteConfirm: '删除这条时间记录？', alreadyRunning: '已有番茄钟在运行，请先停止或取消。', timerStarted: '开始番茄钟', noRunningTimer: '当前没有运行中的番茄钟。', recorded: '已记录', cancelled: '已取消番茄钟，未记录。', timerComplete: '番茄钟完成', takeBreak: '该休息一下啦～',
    general: 'General / 通用', displayName: '显示名称', displayNameDesc: '留空时显示 Time Manager；填写后显示“你的名字 Time Manager”。', language: '界面语言', autoOpen: '启动时自动打开面板', timer: 'Timer / 计时器', pomodoroMinutes: '番茄钟时长（分钟）', defaultCategory: '默认分类', categories: '分类列表', commaSeparated: '逗号分隔。', dailyLog: '日记时间记录', enableDaily: '启用日记时间记录', enableDailyDesc: '开启后，Time Manager 可以把所选日期的专注记录写入对应日记。写入内容是一个可重复更新的固定区块，不会每次追加重复内容。', dailyFolder: '日记文件夹', dailyFolderDesc: '唯一 Daily 路径为 01 Daily，例如会写入 01 Daily/2026-07-13.md。', filenameFormat: '日记文件名格式', filenameFormatDesc: '用于生成日记文件名，支持 YYYY、MM、DD，例如 YYYY-MM-DD。', autoCreateDaily: '自动创建日记', autoCreateDailyDesc: '如果目标日记不存在，是否自动创建。关闭后，只会写入已有日记。', dailyHeading: '写入标题', dailyHeadingDesc: '写入到日记中的标题，例如 Time Log。', autoWriteDaily: '番茄结束后自动写入日记', autoWriteDailyDesc: '开启后每次番茄完成/停止记录时自动更新当天日记；关闭时仍可用面板里的日记按钮或命令手动写入。', todo: 'Todo Suggestions / 任务建议', enableTodo: '启用 Todo 建议', enableTodoDesc: '开启后，开始番茄钟弹窗会从指定文件夹中读取带有指定属性的笔记，并把未完成项显示为可点击任务建议。', todoFolders: '扫描文件夹', todoFoldersDesc: '只从这些文件夹中寻找任务笔记，多个文件夹用逗号分隔；留空则扫描整个 vault。', todoField: 'Todo/status 属性', todoFieldDesc: '用于判断任务状态的属性字段名，例如 todo 或 status。留空时，扫描文件夹中的所有笔记都会作为任务建议；填写时，只有存在这个字段且状态不在“完成状态”列表中的笔记会显示。', projectField: 'Project 属性', projectFieldDesc: '可选。用于在任务建议中显示所属项目，例如 project。', doneStatuses: '排除的完成状态', doneStatusesDesc: '这些状态会被视为已完成并从建议列表中排除，多个值用逗号分隔。', reminders: 'Reminders / 提醒与显示', completionSound: '番茄结束声音提醒', completionSoundDesc: '番茄钟自然结束时播放一段提示音。', completionNotification: '番茄结束系统通知', completionNotificationDesc: '番茄钟结束时发送系统通知；首次使用可能需要授权。', titleTimer: '在文档标题旁显示倒计时', statusTimer: '在底部状态栏显示倒计时'
  },
  en: {
    timerMode: 'Timer mode', countdown: 'Pomodoro countdown', stopwatch: 'Stopwatch', defaultTimerMode: 'Default timer mode',
    manualCount: 'Manual', manual: 'Manual',
    pluginName: 'Time Manager', settingsTitle: 'Time Manager Settings', startPomodoro: 'Start Pomodoro', startPomodoroCta: '🍅 Start 25m', startStopwatchCta: '⏱ Start stopwatch', stopAndLog: 'Stop and log current timer', cancelTimer: 'Cancel current timer (do not log)', openDashboard: 'Open dashboard', writeDaily: 'Write Daily Time Log',
    startModalTitle: 'Start a Timer', taskPrompt: 'What are you working on?', taskDesc: 'Enter a concrete, reviewable action, e.g. read a paper / write a draft / organize notes.', taskRequired: 'Enter a task name before starting.', category: 'Category', categoryDesc: 'Used for daily time distribution.', duration: 'Duration', durationDesc: 'minutes; configurable in settings.', stopwatchDurationDesc: 'Stopwatch has no preset duration; stopping logs the actual focus time.', start: 'Start', pause: 'Pause', resume: 'Resume', unnamedTask: 'Untitled task',
    todoSuggestions: 'Todo / Project suggestions (click to fill)', unfinishedCount: 'unfinished', noTodos: 'No unfinished tasks found, or Todo suggestions are not configured.', editSession: 'Edit time record', addRecord: 'Add manual record', manualRecord: 'Manual record', missingSession: 'This record could not be found.', taskName: 'Task name', date: 'Date', startTime: 'Start time', endTime: 'End time', invalidRange: 'Enter a task name and make sure the end time is after the start time.', notePath: 'Linked note path', notePathDesc: 'Vault-relative path, e.g. Inbox/example.md; optional.', durationMin: 'Duration (minutes)', save: 'Save', deleteRecord: 'Delete record',
    yesterday: 'Yesterday', today: 'Today', prevDay: 'Previous day', nextDay: 'Next day', daily: '↗ Daily', refresh: '↻ Refresh', day: 'Day', week: 'Week', month: 'Month', dailyTrend: 'Daily trend', totalFocus: 'Total focus', completedCount: 'Completed', stoppedCount: 'Stopped', status: 'Status', completed: 'Completed', stopped: 'Stopped', daily: '↗ Daily', refresh: '↻ Refresh', focusToday: 'Today focus', focusDay: 'Day focus', recordedTime: 'Recorded focus time for selected date', pomodoros: 'Pomodoros', pomodoroDesc: 'Pomodoro sessions only', current: 'Current', viewingDate: 'Viewing date', notRunning: 'Not running', runningDesc: 'Timer running', stopwatchRunningDesc: 'Stopwatch running', pausedDesc: 'Paused', readyDesc: 'Ready to start a timer', historyDesc: 'Historical records', distribution: 'Time Distribution', timeline: 'Timeline', details: 'Session Details', noRecords: 'No records for this day.', noTimeline: 'No timeline yet.', time: 'Time', task: 'Task', note: 'Note', actions: 'Actions', edit: 'Edit', delete: 'Delete',
    noDailyRecords: 'No time records.', dailyDisabled: 'Daily Time Log is disabled.', dailyMissing: 'Daily note does not exist and auto-create is disabled.', writtenTo: 'Written to', recordUpdated: 'Time record updated', recordDeleted: 'Time record deleted', deleteConfirm: 'Delete this time record?', alreadyRunning: 'A pomodoro is already running. Stop or cancel it first.', timerStarted: 'Pomodoro started', noRunningTimer: 'No pomodoro is currently running.', recorded: 'Logged', cancelled: 'Pomodoro cancelled and not logged.', timerComplete: 'Pomodoro complete', takeBreak: 'Time for a break~',
    general: 'General', displayName: 'Display name', displayNameDesc: 'Leave blank to show Time Manager; fill this to show “YourName Time Manager”.', language: 'Language', autoOpen: 'Open dashboard on startup', timer: 'Timer', pomodoroMinutes: 'Pomodoro duration (minutes)', defaultCategory: 'Default category', categories: 'Categories', commaSeparated: 'Comma-separated.', dailyLog: 'Daily Time Log', enableDaily: 'Enable Daily Time Log', enableDailyDesc: 'When enabled, Time Manager can write the selected day’s focus sessions into its Daily Note. The log is stored in one idempotent block, so writing again updates the same block instead of duplicating content.', dailyFolder: 'Daily note folder', dailyFolderDesc: 'The unique Daily path is 01 Daily, e.g. 01 Daily/2026-07-13.md.', filenameFormat: 'Daily filename format', filenameFormatDesc: 'Used to generate the Daily Note filename. Supports YYYY, MM, DD, e.g. YYYY-MM-DD.', autoCreateDaily: 'Auto-create Daily Note', autoCreateDailyDesc: 'Create the target Daily Note if it does not exist. If disabled, Time Manager only writes to existing notes.', dailyHeading: 'Log heading', dailyHeadingDesc: 'Heading inserted in the Daily Note, e.g. Time Log.', autoWriteDaily: 'Auto-write Daily when a pomodoro completes', autoWriteDailyDesc: 'When enabled, completing/stopping a pomodoro updates today’s Daily Note automatically. You can still write manually with the Daily button or command.', todo: 'Todo Suggestions', enableTodo: 'Enable Todo suggestions', enableTodoDesc: 'When enabled, the start-timer modal scans notes with a configured frontmatter field and shows unfinished items as clickable task suggestions.', todoFolders: 'Folders to scan', todoFoldersDesc: 'Only scan these folders for task notes. Use commas for multiple folders; leave blank to scan the whole vault.', todoField: 'Todo/status frontmatter field', todoFieldDesc: 'Frontmatter field used as the task status, e.g. todo or status. Leave blank to treat all notes in the scanned folders as task suggestions; when set, notes appear only if this field exists and its value is not in the completed-status list.', projectField: 'Project frontmatter field', projectFieldDesc: 'Optional. Used to show project context in suggestions, e.g. project.', doneStatuses: 'Completed statuses to exclude', doneStatusesDesc: 'Statuses treated as completed and excluded from suggestions. Comma-separated.', reminders: 'Reminders & Display', completionSound: 'Completion sound', completionSoundDesc: 'Play a short sound when a pomodoro naturally completes.', completionNotification: 'System notification', completionNotificationDesc: 'Send a native notification; may require permission.', titleTimer: 'Show countdown beside document title', statusTimer: 'Show countdown in status bar'
  }
};

function pad(n) { return String(n).padStart(2, '0'); }
function dayKey(ts = Date.now()) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function timeStr(ts) {
  const d = new Date(ts);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function durationLabel(mins) {
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  if (h <= 0) return `${m}m`;
  return `${h}h ${m}m`;
}
function escapeMd(s) { return String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' '); }
function escapeMermaidLabel(s) { return String(s || 'Uncategorized').replace(/"/g, '\\"').replace(/\n/g, ' '); }
function progressBar(pct) { const filled = Math.round(Math.max(0, Math.min(100, pct)) / 10); return '█'.repeat(filled) + '░'.repeat(10 - filled); }
function uid() { return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }
function addDaysKey(dateKey, delta) {
  const d = new Date(`${dateKey}T00:00:00`);
  d.setDate(d.getDate() + delta);
  return dayKey(d.getTime());
}
function shiftDateKey(dateKey, mode, delta) {
  if (mode === 'day') return addDaysKey(dateKey, delta);
  if (mode === 'week') return addDaysKey(dateKey, delta * 7);
  const d = new Date(`${dateKey}T00:00:00`);
  d.setMonth(d.getMonth() + delta, 1);
  return dayKey(d.getTime());
}
function parseList(value) {
  if (Array.isArray(value)) return value.map(x => String(x).trim()).filter(Boolean);
  return String(value || '').split(',').map(x => x.trim()).filter(Boolean);
}
function sessionStatus(session) {
  return session && session.status ? session.status : (session && (session.timerFinished || session.completed) ? 'completed' : 'stopped');
}
function isPomodoroSession(session) {
  return session && session.type !== 'manual' && session.type !== 'stopwatch';
}
function elapsedSeconds(timer) {
  if (!timer) return 0;
  const active = timer.elapsedMs || 0;
  const live = timer.running && !timer.paused ? Date.now() - (timer.lastResumeAt || timer.start) : 0;
  return Math.max(0, Math.floor((active + live) / 1000));
}
function clockLabel(seconds) {
  const total = Math.max(0, Math.floor(seconds || 0));
  const hh = Math.floor(total / 3600);
  const mm = Math.floor((total % 3600) / 60);
  const ss = total % 60;
  return hh > 0 ? `${pad(hh)}:${pad(mm)}:${pad(ss)}` : `${pad(mm)}:${pad(ss)}`;
}
function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function formatDateKey(dateKey, format = 'YYYY-MM-DD') {
  const [yyyy, mm, dd] = String(dateKey).split('-');
  return String(format || 'YYYY-MM-DD').replace(/YYYY/g, yyyy).replace(/MM/g, mm).replace(/DD/g, dd);
}
function normalizePath(path) { return String(path || '').replace(/^\/+|\/+$/g, ''); }


class FolderSuggest extends AbstractInputSuggest {
  constructor(app, inputEl, multi = false) {
    super(app, inputEl);
    this.inputEl = inputEl;
    this.multi = multi;
  }
  folderPaths() {
    return this.app.vault.getAllLoadedFiles()
      .filter(f => f && f.children && f.path)
      .map(f => f.path)
      .sort((a, b) => a.localeCompare(b));
  }
  currentQuery(inputStr) {
    if (!this.multi) return String(inputStr || '').trim().toLowerCase();
    const parts = String(inputStr || '').split(',');
    return parts[parts.length - 1].trim().toLowerCase();
  }
  getSuggestions(inputStr) {
    const q = this.currentQuery(inputStr);
    return this.folderPaths()
      .filter(path => !q || path.toLowerCase().includes(q))
      .slice(0, 50);
  }
  renderSuggestion(path, el) {
    el.setText(path);
  }
  selectSuggestion(path, evt) {
    if (evt) {
      evt.preventDefault();
      evt.stopPropagation();
    }
    const input = this.inputEl;
    if (this.multi) {
      const parts = String(input.value || '').split(',');
      parts[parts.length - 1] = path;
      input.value = parts.map(x => x.trim()).filter(Boolean).join(', ');
    } else {
      input.value = path;
    }
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.focus();
    this.close();
  }
}

class StartTimerModal extends Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.task = '';
    this.mode = plugin.settings.timerMode === 'stopwatch' ? 'stopwatch' : 'countdown';
    this.category = plugin.settings.defaultCategory;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl('h2', { text: this.plugin.t('startModalTitle') });
    let durationSetting;
    new Setting(contentEl)
      .setName(this.plugin.t('timerMode'))
      .addDropdown(d => d
        .addOption('countdown', this.plugin.t('countdown'))
        .addOption('stopwatch', this.plugin.t('stopwatch'))
        .setValue(this.mode)
        .onChange(v => {
          this.mode = v;
          if (durationSetting) {
            durationSetting.setDesc(this.mode === 'stopwatch'
              ? this.plugin.t('stopwatchDurationDesc')
              : `${this.plugin.settings.pomodoroMinutes} ${this.plugin.t('durationDesc')}`);
          }
        }));
    new Setting(contentEl)
      .setName(this.plugin.t('taskPrompt'))
      .setDesc(this.plugin.t('taskDesc'))
      .addText(t => t.setValue(this.task).onChange(v => this.task = v.trim()));
    new Setting(contentEl)
      .setName(this.plugin.t('category'))
      .setDesc(this.plugin.t('categoryDesc'))
      .addDropdown(d => {
        this.plugin.settings.categories.forEach(c => d.addOption(c, c));
        d.setValue(this.category).onChange(v => this.category = v);
      });
    durationSetting = new Setting(contentEl)
      .setName(this.plugin.t('duration'))
      .setDesc(this.mode === 'stopwatch'
        ? this.plugin.t('stopwatchDurationDesc')
        : `${this.plugin.settings.pomodoroMinutes} ${this.plugin.t('durationDesc')}`)
      .addButton(b => b.setButtonText(this.plugin.t('start')).setCta().onClick(() => {
        if (!this.task.trim()) {
          new Notice(this.plugin.t('taskRequired'));
          return;
        }
        this.close();
        this.plugin.startPomodoro(this.task, this.category, this.mode);
      }));
    if (!this.plugin.settings.enableTodoSuggestions) return;
    const todoBox = contentEl.createDiv({ cls: 'atm-todo-suggestions' });
    const titleRow = todoBox.createDiv({ cls: 'atm-suggest-title-row' });
    titleRow.createEl('div', { text: this.plugin.t('todoSuggestions'), cls: 'atm-small-title' });
    const todos = this.plugin.getTodoSuggestions();
    titleRow.createEl('div', { text: `${todos.length} ${this.plugin.t('unfinishedCount')}`, cls: 'atm-muted' });
    if (!todos.length) todoBox.createEl('p', { text: this.plugin.t('noTodos'), cls: 'atm-muted' });
    const list = todoBox.createDiv({ cls: 'atm-suggestion-list' });
    todos.forEach(item => {
      const chip = list.createEl('button', { cls: 'atm-chip' });
      chip.createSpan({ text: item.name, cls: 'atm-chip-name' });
      chip.createSpan({ text: item.meta, cls: 'atm-chip-meta' });
      chip.setAttribute('title', item.path);
      chip.onclick = () => {
        this.task = item.label;
        const input = contentEl.querySelector('input');
        if (input) input.value = item.label;
      };
    });
  }
  onClose() { this.contentEl.empty(); }
}

class AddManualSessionModal extends Modal {
  constructor(app, plugin, date) {
    super(app);
    this.plugin = plugin;
    this.date = date || dayKey();
    this.task = '';
    this.startTime = '09:00';
    this.endTime = '10:00';
    this.category = plugin.settings.defaultCategory;
    const active = app.workspace.getActiveFile();
    this.notePath = active ? active.path : '';
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl('h2', { text: this.plugin.t('addRecord') });
    new Setting(contentEl)
      .setName(this.plugin.t('date'))
      .addText(t => {
        t.setValue(this.date);
        t.inputEl.type = 'date';
        t.onChange(v => this.date = v);
      });
    new Setting(contentEl)
      .setName(this.plugin.t('taskName'))
      .addText(t => t.setValue(this.task).onChange(v => this.task = v.trim()));
    new Setting(contentEl)
      .setName(this.plugin.t('startTime'))
      .addText(t => {
        t.setValue(this.startTime);
        t.inputEl.type = 'time';
        t.onChange(v => this.startTime = v);
      });
    new Setting(contentEl)
      .setName(this.plugin.t('endTime'))
      .addText(t => {
        t.setValue(this.endTime);
        t.inputEl.type = 'time';
        t.onChange(v => this.endTime = v);
      });
    new Setting(contentEl)
      .setName(this.plugin.t('category'))
      .addDropdown(d => {
        this.plugin.settings.categories.forEach(c => d.addOption(c, c));
        d.setValue(this.category).onChange(v => this.category = v);
      });
    new Setting(contentEl)
      .setName(this.plugin.t('notePath'))
      .setDesc(this.plugin.t('notePathDesc'))
      .addText(t => t.setValue(this.notePath).onChange(v => this.notePath = v.trim()));
    new Setting(contentEl)
      .addButton(b => b.setButtonText(this.plugin.t('save')).setCta().onClick(async () => {
        const start = new Date(`${this.date}T${this.startTime}:00`);
        const end = new Date(`${this.date}T${this.endTime}:00`);
        if (!this.task.trim() || !this.date || Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
          new Notice(this.plugin.t('invalidRange'));
          return;
        }
        await this.plugin.addManualSession({
          date: this.date,
          start: start.getTime(),
          end: end.getTime(),
          task: this.task,
          category: this.category,
          notePath: this.notePath,
        });
        this.close();
      }));
  }
  onClose() { this.contentEl.empty(); }
}


class EditSessionModal extends Modal {
  constructor(app, plugin, sessionId) {
    super(app);
    this.plugin = plugin;
    this.sessionId = sessionId;
    const session = plugin.sessions.find(s => s.id === sessionId) || {};
    this.task = session.task || '';
    this.category = session.category || plugin.settings.defaultCategory;
    this.notePath = session.notePath || '';
    this.durationMin = session.durationMin || plugin.settings.pomodoroMinutes;
  }
  onOpen() {
    const { contentEl } = this;
    const session = this.plugin.sessions.find(s => s.id === this.sessionId);
    contentEl.empty();
    contentEl.createEl('h2', { text: this.plugin.t('editSession') });
    if (!session) {
      contentEl.createEl('p', { text: this.plugin.t('missingSession') });
      return;
    }
    contentEl.createEl('p', { text: `${session.date} · ${timeStr(session.start)}-${timeStr(session.end)}`, cls: 'atm-muted' });
    new Setting(contentEl)
      .setName(this.plugin.t('taskName'))
      .addText(t => t.setValue(this.task).onChange(v => this.task = v.trim()));
    new Setting(contentEl)
      .setName(this.plugin.t('category'))
      .addDropdown(d => {
        const cats = [...new Set([...this.plugin.settings.categories, this.category].filter(Boolean))];
        cats.forEach(c => d.addOption(c, c));
        d.setValue(this.category).onChange(v => this.category = v);
      });
    new Setting(contentEl)
      .setName(this.plugin.t('notePath'))
      .setDesc(this.plugin.t('notePathDesc'))
      .addText(t => t.setValue(this.notePath).onChange(v => this.notePath = v.trim()));
    new Setting(contentEl)
      .setName(this.plugin.t('durationMin'))
      .addText(t => t.setValue(String(this.durationMin)).onChange(v => this.durationMin = Math.max(1, Number(v) || this.durationMin)));
    new Setting(contentEl)
      .addButton(b => b.setButtonText(this.plugin.t('save')).setCta().onClick(async () => {
        await this.plugin.updateSession(this.sessionId, {
          task: this.task || this.plugin.t('unnamedTask'),
          category: this.category || this.plugin.settings.defaultCategory,
          notePath: this.notePath,
          durationMin: Math.max(1, Number(this.durationMin) || 1),
        });
        this.close();
      }))
      .addButton(b => b.setButtonText(this.plugin.t('deleteRecord')).setWarning().onClick(async () => {
        await this.plugin.deleteSession(this.sessionId);
        this.close();
      }));
  }
  onClose() { this.contentEl.empty(); }
}

class TimeManagerView extends ItemView {
  constructor(leaf, plugin) { super(leaf); this.plugin = plugin; this.selectedDate = dayKey(); this.viewMode = 'day'; }
  getViewType() { return VIEW_TYPE; }
  getDisplayText() { return this.plugin.displayName(); }
  getIcon() { return 'timer'; }
  async onOpen() { this.render(); }
  async onClose() {}
  render() {
    const root = this.containerEl.children[1];
    root.empty();
    root.addClass('tm-time-view');
    const today = this.selectedDate || dayKey();
    const currentDay = dayKey();
    const range = this.plugin.getDateRange(today, this.viewMode);
    const sessions = this.viewMode === 'day'
      ? this.plugin.getSessionsForDay(today)
      : this.plugin.getSessionsForRange(range.start, range.end);
    const total = Math.round(sessions.reduce((s, x) => s + x.durationMin, 0));
    const completed = sessions.filter(s => sessionStatus(s) === 'completed').length;
    const stopped = sessions.filter(s => sessionStatus(s) === 'stopped').length;
    const pomodoros = sessions.filter(isPomodoroSession).length;

    const header = root.createDiv({ cls: 'atm-view-header' });
    const titleBox = header.createDiv({ cls: 'atm-title-box' });
    const brand = titleBox.createDiv({ cls: 'atm-brand-row' });
    brand.createDiv({ text: '⏱', cls: 'atm-brand-icon' });
    const brandText = brand.createDiv({ cls: 'atm-brand-text' });
    brandText.createDiv({ text: this.plugin.displayName(), cls: 'atm-view-title' });
    const dateCtl = brandText.createDiv({ cls: 'atm-date-control' });
    const prevBtn = dateCtl.createEl('button', { text: '‹', cls: 'atm-date-step' });
    prevBtn.setAttribute('aria-label', this.plugin.t('prevDay'));
    prevBtn.onclick = () => { this.selectedDate = shiftDateKey(today, this.viewMode, -1); this.render(); };
    const dateInput = dateCtl.createEl('input', { cls: 'atm-date-input' });
    dateInput.type = 'date';
    dateInput.value = today;
    dateInput.onchange = () => { if (dateInput.value) { this.selectedDate = dateInput.value; this.render(); } };
    const nextBtn = dateCtl.createEl('button', { text: '›', cls: 'atm-date-step' });
    nextBtn.setAttribute('aria-label', this.plugin.t('nextDay'));
    nextBtn.onclick = () => { this.selectedDate = shiftDateKey(today, this.viewMode, 1); this.render(); };
    const yBtn = dateCtl.createEl('button', { text: this.plugin.t('yesterday'), cls: 'atm-date-quick' });
    yBtn.onclick = () => { this.selectedDate = addDaysKey(currentDay, -1); this.render(); };
    const tBtn = dateCtl.createEl('button', { text: this.plugin.t('today'), cls: 'atm-date-quick' });
    tBtn.onclick = () => { this.selectedDate = currentDay; this.render(); };
    const viewSwitch = brandText.createDiv({ cls: 'atm-view-switch' });
    [['day', this.plugin.t('day')], ['week', this.plugin.t('week')], ['month', this.plugin.t('month')]].forEach(([mode, label]) => {
      const button = viewSwitch.createEl('button', { text: label, cls: mode === this.viewMode ? 'is-active' : '' });
      button.onclick = () => { this.viewMode = mode; this.render(); };
    });
    const actions = header.createDiv({ cls: 'atm-actions' });
    const defaultStopwatch = this.plugin.settings.timerMode === 'stopwatch';
    actions.createEl('button', {
      text: defaultStopwatch
        ? this.plugin.t('startStopwatchCta')
        : `🍅 ${this.plugin.t('start')} ${this.plugin.settings.pomodoroMinutes}m`,
      cls: 'mod-cta atm-action-primary'
    }).onclick = () => this.plugin.openStartModal();
    actions.createEl('button', { text: this.plugin.t('addRecord'), cls: 'atm-action-secondary' }).onclick = () => this.plugin.openAddManualSessionModal(today);
    if (this.plugin.timer.running) {
      const pauseBtn = actions.createEl('button', { text: this.plugin.timer.paused ? this.plugin.t('resume') : this.plugin.t('pause'), cls: 'atm-action-secondary' });
      pauseBtn.onclick = () => this.plugin.togglePause();
      const stopBtn = actions.createEl('button', { text: this.plugin.t('stopAndLog'), cls: 'atm-action-secondary atm-danger-btn' });
      stopBtn.onclick = () => this.plugin.stopTimer(true);
    }
    if (this.viewMode === 'day') {
      actions.createEl('button', { text: this.plugin.t('daily'), cls: 'atm-action-secondary' }).onclick = async () => {
        const selectedSessions = this.plugin.getSessionsForDay(today);
        if (!selectedSessions.length) { new Notice(`${today} ${this.plugin.t('noDailyRecords')}`); return; }
        await this.plugin.writeDateToDaily(today);
      };
    }
    actions.createEl('button', { text: this.plugin.t('refresh'), cls: 'atm-action-secondary' }).onclick = () => this.render();

    const cards = root.createDiv({ cls: 'atm-cards' });
    if (this.viewMode === 'day') {
      this.statCard(cards, currentDay === today ? this.plugin.t('focusToday') : this.plugin.t('focusDay'), durationLabel(total), this.plugin.t('recordedTime'));
      this.statCard(cards, this.plugin.t('pomodoros'), `${sessions.filter(isPomodoroSession).length}`, this.plugin.t('pomodoroDesc'));
      const runningDesc = this.plugin.timer.mode === 'stopwatch'
        ? this.plugin.t('stopwatchRunningDesc')
        : this.plugin.t('runningDesc');
      this.statCard(cards, currentDay === today ? this.plugin.t('current') : this.plugin.t('viewingDate'), currentDay === today ? (this.plugin.timer.running ? this.plugin.timer.task : this.plugin.t('notRunning')) : today, currentDay === today ? (this.plugin.timer.running ? (this.plugin.timer.paused ? this.plugin.t('pausedDesc') : runningDesc) : this.plugin.t('readyDesc')) : this.plugin.t('historyDesc'));
    } else {
      this.statCard(cards, this.plugin.t('totalFocus'), durationLabel(total), `${range.start} – ${range.end}`);
      this.statCard(cards, this.plugin.t('pomodoros'), `${pomodoros}`, this.plugin.t('pomodoroDesc'));
      const manual = sessions.filter(s => sessionStatus(s) === 'manual').length;
      this.statCard(cards, this.plugin.t('completedCount'), `${completed}`, `${this.plugin.t('stoppedCount')}: ${stopped} · ${this.plugin.t('manualCount')}: ${manual}`);
    }

    if (this.viewMode !== 'day') {
      this.renderAggregate(root, sessions, range, total);
      return;
    }
    const grid = root.createDiv({ cls: 'atm-grid' });
    const dist = grid.createDiv({ cls: 'atm-panel atm-dist-panel' });
    dist.createEl('h3', { text: this.plugin.t('distribution') });
    this.renderDistribution(dist, sessions, total);
    if (sessions.length) this.renderDayGrid(dist, sessions);

    const timeline = grid.createDiv({ cls: 'atm-panel atm-block-panel' });
    timeline.createEl('h3', { text: this.plugin.t('timeline') });
    this.renderTimeBlocks(timeline, sessions);

    const tablePanel = root.createDiv({ cls: 'atm-panel atm-table-panel' });
    tablePanel.createEl('h3', { text: this.plugin.t('details') });
    this.renderTable(tablePanel, sessions);
  }
  renderAggregate(root, sessions, range, total) {
    const grid = root.createDiv({ cls: 'atm-grid' });
    const dist = grid.createDiv({ cls: 'atm-panel atm-dist-panel' });
    dist.createEl('h3', { text: this.plugin.t('distribution') });
    this.renderDistribution(dist, sessions, total);
    const trend = grid.createDiv({ cls: 'atm-panel atm-block-panel' });
    trend.createEl('h3', { text: this.plugin.t('dailyTrend') });
    this.renderDailyTrend(trend, sessions, range);
    const tablePanel = root.createDiv({ cls: 'atm-panel atm-table-panel' });
    tablePanel.createEl('h3', { text: this.plugin.t('details') });
    this.renderTable(tablePanel, sessions);
  }
  renderDailyTrend(parent, sessions, range) {
    const days = [];
    for (let date = range.start; date <= range.end; date = addDaysKey(date, 1)) days.push(date);
    const totals = new Map(days.map(date => [date, 0]));
    sessions.forEach(session => totals.set(session.date, (totals.get(session.date) || 0) + session.durationMin));
    const max = Math.max(1, ...totals.values());
    days.forEach(date => {
      const minutes = totals.get(date) || 0;
      const row = parent.createDiv({ cls: 'atm-bar-row' });
      row.createDiv({ text: date.slice(5), cls: 'atm-bar-label' });
      const barWrap = row.createDiv({ cls: 'atm-bar-wrap' });
      barWrap.createDiv({ cls: 'atm-bar' }).style.width = `${Math.max(minutes ? 3 : 0, minutes / max * 100)}%`;
      row.createDiv({ text: durationLabel(minutes), cls: 'atm-bar-value' });
    });
  }
  statCard(parent, title, value, desc) {
    const el = parent.createDiv({ cls: 'atm-card' });
    el.createDiv({ text: title, cls: 'atm-card-title' });
    el.createDiv({ text: value, cls: 'atm-card-value' });
    el.createDiv({ text: desc, cls: 'atm-muted' });
  }
  renderDistribution(parent, sessions, total) {
    if (!sessions.length) { parent.createEl('p', { text: this.plugin.t('noRecords'), cls: 'atm-muted' }); return; }
    const map = new Map();
    sessions.forEach(s => map.set(s.category, (map.get(s.category) || 0) + s.durationMin));
    [...map.entries()].sort((a,b)=>b[1]-a[1]).forEach(([cat, min]) => {
      const row = parent.createDiv({ cls: 'atm-bar-row' });
      row.createDiv({ text: cat, cls: 'atm-bar-label' });
      const barWrap = row.createDiv({ cls: 'atm-bar-wrap' });
      barWrap.createDiv({ cls: 'atm-bar' }).style.width = `${Math.max(3, min / total * 100)}%`;
      row.createDiv({ text: `${durationLabel(min)} · ${Math.round(min / total * 100)}%`, cls: 'atm-bar-value' });
    });
  }
  renderTimeline(parent, sessions) {
    this.renderTimeBlocks(parent, sessions);
  }
  categoryHue(category) {
    let hash = 0;
    String(category || 'Uncategorized').split('').forEach(ch => hash = ((hash << 5) - hash) + ch.charCodeAt(0));
    return Math.abs(hash) % 360;
  }
  renderDayGrid(parent, sessions) {
    const sorted = [...sessions].sort((a,b)=>a.start-b.start);
    const day = new Date(sorted[0].start);
    day.setHours(0, 0, 0, 0);
    const dayStart = day.getTime();
    const slotMin = 15;
    const wrap = parent.createDiv({ cls: 'atm-daygrid atm-daygrid-horizontal' });
    const uniqueCats = [...new Set(sorted.map(s => s.category || 'Uncategorized'))];

    const axis = wrap.createDiv({ cls: 'atm-daygrid-axis' });
    axis.createDiv({ cls: 'atm-daygrid-corner' });
    for (let h = 0; h <= 24; h++) {
      axis.createDiv({ text: h % 3 === 0 || h === 24 ? String(h) : '', cls: 'atm-daygrid-hour-top' });
    }

    for (let q = 0; q < 4; q++) {
      const row = wrap.createDiv({ cls: 'atm-daygrid-hrow' });
      row.createDiv({ text: `:${pad(q * slotMin)}`, cls: 'atm-daygrid-quarter' });
      for (let h = 0; h < 24; h++) {
        const slotStart = dayStart + (h * 60 + q * slotMin) * 60000;
        const slotEnd = slotStart + slotMin * 60000;
        let best = null;
        let bestOverlap = 0;
        sorted.forEach(s => {
          const start = s.start || slotStart;
          const end = s.end || start + (s.durationMin || 25) * 60000;
          const overlap = Math.max(0, Math.min(end, slotEnd) - Math.max(start, slotStart));
          if (overlap > bestOverlap) { bestOverlap = overlap; best = { session: s, start, end }; }
        });
        const cell = row.createDiv({ cls: 'atm-daygrid-cell' });
        cell.setAttribute('aria-label', `${pad(h)}:${pad(q * slotMin)}`);
        if (best) {
          const s = best.session;
          const fill = Math.max(.42, Math.min(1, bestOverlap / (slotMin * 60000)));
          cell.addClass('is-filled');
          cell.style.setProperty('--atm-block-hue', String(this.categoryHue(s.category)));
          cell.style.setProperty('--atm-cell-alpha', String(fill));
          cell.setAttribute('title', `${timeStr(best.start)}–${timeStr(best.end)} · ${s.task} · ${s.category} · ${durationLabel(s.durationMin)}`);
        }
      }
    }

    const legend = parent.createDiv({ cls: 'atm-daygrid-legend' });
    uniqueCats.forEach(cat => {
      const item = legend.createDiv({ cls: 'atm-daygrid-legend-item' });
      item.style.setProperty('--atm-block-hue', String(this.categoryHue(cat)));
      item.createSpan({ cls: 'atm-daygrid-dot' });
      item.createSpan({ text: cat });
    });
  }
  renderTimeBlocks(parent, sessions) {
    if (!sessions.length) { parent.createEl('p', { text: this.plugin.t('noTimeline'), cls: 'atm-muted' }); return; }
    const sorted = [...sessions].sort((a,b)=>a.start-b.start);
    const first = new Date(sorted[0].start);
    const last = new Date(Math.max(...sorted.map(s => s.end || s.start)));
    const startHour = Math.max(0, first.getHours() - 1);
    const endHour = Math.min(24, Math.max(startHour + 2, last.getHours() + 1));
    const day = new Date(sorted[0].start);
    day.setHours(0, 0, 0, 0);
    const rangeStart = day.getTime() + startHour * 60 * 60 * 1000;
    // Fixed-height scroll view: a little taller than before, but still compact.
    const hourHeight = 72;
    const totalHeight = Math.max(220, (endHour - startHour) * hourHeight);
    const viewportHeight = 380;
    const pxPerMin = hourHeight / 60;

    const wrap = parent.createDiv({ cls: 'atm-timeblock' });
    wrap.style.height = `${viewportHeight}px`;
    const canvas = wrap.createDiv({ cls: 'atm-timeblock-canvas' });
    canvas.style.height = `${totalHeight}px`;
    const hours = canvas.createDiv({ cls: 'atm-timeblock-hours' });
    const lane = canvas.createDiv({ cls: 'atm-timeblock-lane' });

    for (let h = startHour; h <= endHour; h++) {
      const top = (h - startHour) * hourHeight;
      const label = hours.createDiv({ text: `${pad(h)}:00`, cls: 'atm-hour-label' });
      label.style.top = `${top}px`;
      const line = lane.createDiv({ cls: 'atm-hour-line' });
      line.style.top = `${top}px`;
    }

    sorted.forEach((s, index) => {
      const start = s.start || rangeStart;
      const end = s.end || start + (s.durationMin || 25) * 60 * 1000;
      const top = Math.max(0, (start - rangeStart) / 60000 * pxPerMin);
      const height = Math.max(28, (end - start) / 60000 * pxPerMin - 10);
      const block = lane.createDiv({ cls: 'atm-time-block' });
      block.style.top = `${top}px`;
      block.style.height = `${height}px`;
      block.style.setProperty('--atm-block-hue', String((index * 43) % 360));
      block.createDiv({ text: `${timeStr(start)}–${timeStr(end)} · ${s.category} · ${durationLabel(s.durationMin)}`, cls: 'atm-time-block-range' });
      block.createDiv({ text: s.task, cls: 'atm-time-block-task' });
    });
  }
  renderTable(parent, sessions) {
    const tableWrap = parent.createDiv({ cls: 'atm-table-wrap' });
    const table = tableWrap.createEl('table', { cls: 'atm-table' });
    table.createEl('thead').innerHTML = `<tr><th>${this.plugin.t('time')}</th><th>${this.plugin.t('task')}</th><th>${this.plugin.t('category')}</th><th>${this.plugin.t('status')}</th><th>${this.plugin.t('note')}</th><th>${this.plugin.t('duration')}</th><th>${this.plugin.t('actions')}</th></tr>`;
    const tbody = table.createEl('tbody');
    sessions.sort((a,b)=>b.start-a.start).forEach(s => {
      const tr = tbody.createEl('tr');
      tr.createEl('td', { text: `${timeStr(s.start)}-${timeStr(s.end)}` });
      tr.createEl('td', { text: s.task });
      tr.createEl('td', { text: s.category });
      tr.createEl('td', { text: this.plugin.t(sessionStatus(s)) });
      tr.createEl('td', { text: s.notePath ? `[[${s.notePath.replace(/\.md$/, '')}]]` : '' });
      tr.createEl('td', { text: durationLabel(s.durationMin) });
      const actionTd = tr.createEl('td');
      const editBtn = actionTd.createEl('button', { text: this.plugin.t('edit'), cls: 'atm-small-btn' });
      editBtn.onclick = () => this.plugin.openEditSessionModal(s.id);
      const deleteBtn = actionTd.createEl('button', { text: this.plugin.t('delete'), cls: 'atm-small-btn atm-danger-btn' });
      deleteBtn.onclick = async () => {
        if (confirm(`${this.plugin.t('deleteConfirm')}\n${timeStr(s.start)}-${timeStr(s.end)} · ${s.task}`)) {
          await this.plugin.deleteSession(s.id);
        }
      };
    });
  }
}

module.exports = class TimeManagerPlugin extends Plugin {
  async onload() {
    await this.loadState();
    this.registerView(VIEW_TYPE, leaf => new TimeManagerView(leaf, this));
    this.addRibbonIcon('timer', this.displayName(), () => this.activateView());
    this.addCommand({ id: 'open-time-dashboard', name: this.t('openDashboard'), callback: () => this.activateView() });
    this.addCommand({ id: 'start-pomodoro', name: this.t('startPomodoro'), callback: () => this.openStartModal() });
    this.addCommand({ id: 'stop-pomodoro', name: this.t('stopAndLog'), callback: () => this.stopTimer(true) });
    this.addCommand({ id: 'cancel-pomodoro', name: this.t('cancelTimer'), callback: () => this.stopTimer(false) });
    this.addCommand({ id: 'pause-pomodoro', name: this.t('pause'), callback: () => this.pauseTimer() });
    this.addCommand({ id: 'resume-pomodoro', name: this.t('resume'), callback: () => this.resumeTimer() });
    this.addCommand({ id: 'write-daily-time-log', name: this.t('writeDaily'), callback: () => this.writeTodayToDaily() });
    this.addSettingTab(new TimeManagerSettingTab(this.app, this));
    this.knownWindows = new Set();
    this.registerEvent(this.app.workspace.on('layout-change', () => { this.ensureStatusBarTimer(); this.ensureTitleTimers(); }));
    this.registerEvent(this.app.workspace.on('window-open', (workspaceWindow, maybeWindow) => {
      const win = maybeWindow || (workspaceWindow && (workspaceWindow.win || workspaceWindow.window)) || workspaceWindow;
      if (!win || !win.document) return;
      this.knownWindows.add(win);
      win.setTimeout(() => { this.ensureStatusBarTimer(); this.ensureTitleTimers(); }, 250);
      win.setTimeout(() => { this.updateStatusBarTimer(); this.updateTitleTimers(); }, 750);
      win.setTimeout(() => { this.updateStatusBarTimer(); this.updateTitleTimers(); }, 1500);
      win.addEventListener('beforeunload', () => this.knownWindows.delete(win), { once: true });
    }));
    // Pop-out windows can create a separate status bar; the layout-change hook plus
    // the 1s tick below keep every open window in sync.
    this.interval = window.setInterval(() => this.tick(), 1000);
    this.registerInterval(this.interval);
    this.ensureStatusBarTimer();
    this.ensureTitleTimers();
    this.tick();
    if (this.settings.autoOpenDashboardOnLoad) {
      this.app.workspace.onLayoutReady(() => this.activateView());
    }
  }
  onunload() {
    if (this.statusBarEls) {
      for (const el of this.statusBarEls.values()) el.remove();
      this.statusBarEls.clear();
    }
    if (this.titleTimerEls) {
      for (const el of this.titleTimerEls.values()) el.remove();
      this.titleTimerEls.clear();
    }
  }

  async loadState() {
    const raw = await this.loadData() || {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, raw.settings || {});
    if (!['countdown', 'stopwatch'].includes(this.settings.timerMode)) this.settings.timerMode = 'countdown';
    if (!raw.settings || raw.settings.dailyFolder === 'Daily') this.settings.dailyFolder = '01 Daily';
    if (!['zh', 'en'].includes(this.settings.language)) this.settings.language = 'zh';
    if (typeof this.settings.showStatusBarTimer === 'undefined') this.settings.showStatusBarTimer = true;
    if (typeof this.settings.showTitleTimer === 'undefined') this.settings.showTitleTimer = true;
    if (typeof this.settings.completionSound === 'undefined') this.settings.completionSound = true;
    if (typeof this.settings.completionNotification === 'undefined') this.settings.completionNotification = true;
    if (typeof this.settings.enableDailyTimeLog === 'undefined') this.settings.enableDailyTimeLog = true;
    if (typeof this.settings.autoCreateDailyNote === 'undefined') this.settings.autoCreateDailyNote = true;
    if (typeof this.settings.autoOpenDashboardOnLoad === 'undefined') this.settings.autoOpenDashboardOnLoad = true;
    this.settings.todoFolders = parseList(this.settings.todoFolders);
    this.settings.todoDoneStatuses = parseList(this.settings.todoDoneStatuses);
    this.settings.categories = parseList(this.settings.categories);
    if (!this.settings.categories.length) this.settings.categories = DEFAULT_SETTINGS.categories;
    if (!this.settings.defaultCategory) this.settings.defaultCategory = this.settings.categories[0] || 'Work';
    this.timer = Object.assign({ running: false }, raw.timer || {});
    let migratedStatus = false;
    this.sessions = (Array.isArray(raw.sessions) ? raw.sessions : []).map(session => {
      if (session.status) return session;
      migratedStatus = true;
      return Object.assign({}, session, { status: sessionStatus(session) });
    });
    if (migratedStatus) await this.saveState();
  }
  t(key) {
    const lang = this.settings && this.settings.language === 'en' ? 'en' : 'zh';
    return (I18N[lang] && I18N[lang][key]) || I18N.zh[key] || key;
  }
  displayName() {
    const name = String(this.settings.userName || '').trim();
    return name ? `${name} Time Manager` : this.t('pluginName');
  }
  async saveState() { await this.saveData({ settings: this.settings, sessions: this.sessions, timer: this.timer }); }

  openStartModal() { new StartTimerModal(this.app, this).open(); }
  openAddManualSessionModal(date) { new AddManualSessionModal(this.app, this, date).open(); }
  openEditSessionModal(sessionId) { new EditSessionModal(this.app, this, sessionId).open(); }
  async updateSession(sessionId, patch) {
    const session = this.sessions.find(s => s.id === sessionId);
    if (!session) { new Notice(this.t('missingSession')); return; }
    Object.assign(session, patch);
    if (patch.durationMin) {
      session.end = session.start + Math.round(patch.durationMin) * 60 * 1000;
    }
    await this.saveState();
    if (this.settings.enableDailyTimeLog) await this.writeDateToDaily(session.date);
    new Notice(this.t('recordUpdated'));
    this.refreshViews();
  }
  async addManualSession(input) {
    const durationMin = Math.max(1, Math.round((input.end - input.start) / 60000));
    const session = {
      id: uid(),
      date: input.date,
      start: input.start,
      end: input.end,
      durationMin,
      task: String(input.task || '').trim(),
      category: input.category || this.settings.defaultCategory,
      notePath: String(input.notePath || '').trim(),
      type: 'manual',
      status: 'manual',
      timerFinished: false,
    };
    this.sessions.push(session);
    await this.saveState();
    if (this.settings.enableDailyTimeLog) await this.writeDateToDaily(session.date);
    new Notice(`${this.t('recorded')}：${session.task} · ${durationLabel(durationMin)}`);
    this.refreshViews();
  }
  async deleteSession(sessionId) {
    const idx = this.sessions.findIndex(s => s.id === sessionId);
    if (idx < 0) { new Notice(this.t('missingSession')); return; }
    const [removed] = this.sessions.splice(idx, 1);
    await this.saveState();
    const stillHasSessions = this.getSessionsForDay(removed.date).length > 0;
    if (this.settings.enableDailyTimeLog) {
      if (stillHasSessions) await this.writeDateToDaily(removed.date);
      else await this.removeDailyTimeLog(removed.date);
    }
    new Notice(this.t('recordDeleted'));
    this.refreshViews();
  }
  async activateView() {
    const leaves = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    let leaf = leaves[0];
    if (!leaf) { leaf = this.app.workspace.getRightLeaf(false); await leaf.setViewState({ type: VIEW_TYPE, active: true }); }
    this.app.workspace.revealLeaf(leaf);
    this.refreshViews();
  }
  refreshViews() { this.app.workspace.getLeavesOfType(VIEW_TYPE).forEach(l => l.view && l.view.render && l.view.render()); }

  async startPomodoro(task, category, mode = this.settings.timerMode) {
    if (this.timer.running) { new Notice(this.t('alreadyRunning')); return; }
    task = String(task || '').trim();
    if (!task) { new Notice(this.t('taskRequired')); return; }
    const active = this.app.workspace.getActiveFile();
    const now = Date.now();
    mode = mode === 'stopwatch' ? 'stopwatch' : 'countdown';
    const durationMs = this.settings.pomodoroMinutes * 60 * 1000;
    this.timer = {
      running: true,
      mode,
      paused: false,
      task,
      category: category || this.settings.defaultCategory,
      notePath: active ? active.path : '',
      start: now,
      end: mode === 'countdown' ? now + durationMs : 0,
      minutes: this.settings.pomodoroMinutes,
      durationMs,
      elapsedMs: 0,
      lastResumeAt: now,
    };
    await this.saveState();
    this.ensureStatusBarTimer();
    this.ensureTitleTimers();
    this.tick();
    new Notice(`${this.t('timerStarted')}：${task}`);
    this.refreshViews();
  }
  async stopTimer(record) {
    if (!this.timer.running) { new Notice(this.t('noRunningTimer')); return; }
    const t = this.timer;
    const now = Date.now();
    this.timer = { running: false };
    if (record) {
      const activeElapsedMs = Math.max(0, (t.elapsedMs || 0) + (t.paused ? 0 : now - (t.lastResumeAt || t.start)));
      const end = t.paused ? (t.pausedAt || now) : (t.mode === 'stopwatch' ? now : Math.min(now, t.end || now));
      const durationMin = Math.max(1, Math.round(activeElapsedMs / 60000));
      const sessionType = t.mode === 'stopwatch' ? 'stopwatch' : 'pomodoro';
      const session = { id: uid(), date: dayKey(t.start), start: t.start, end, durationMin, task: t.task, category: t.category, notePath: t.notePath, type: sessionType, status: 'stopped', timerFinished: false };
      this.sessions.push(session);
      if (this.settings.logToDailyOnComplete) await this.writeSessionToDaily(session);
      new Notice(`${this.t('recorded')}：${t.task} · ${durationLabel(durationMin)}`);
    } else {
      new Notice(this.t('cancelled'));
    }
    await this.saveState();
    this.tick();
    this.refreshViews();
  }
  async pauseTimer() {
    if (!this.timer.running) { new Notice(this.t('noRunningTimer')); return; }
    if (this.timer.paused) return;
    const now = Date.now();
    this.timer.elapsedMs = Math.max(0, (this.timer.elapsedMs || 0) + now - (this.timer.lastResumeAt || this.timer.start));
    this.timer.remainingMs = this.timer.mode === 'stopwatch'
      ? 0
      : Math.max(0, (this.timer.end || now) - now);
    this.timer.pausedAt = now;
    this.timer.paused = true;
    delete this.timer.lastResumeAt;
    await this.saveState();
    this.tick();
    this.refreshViews();
  }
  async resumeTimer() {
    if (!this.timer.running) { new Notice(this.t('noRunningTimer')); return; }
    if (!this.timer.paused) return;
    const now = Date.now();
    this.timer.lastResumeAt = now;
    if (this.timer.mode === 'stopwatch') {
      this.timer.end = 0;
    } else {
      this.timer.end = now + Math.max(0, this.timer.remainingMs || 0);
    }
    this.timer.paused = false;
    this.timer.pausedAt = 0;
    await this.saveState();
    this.tick();
    this.refreshViews();
  }
  async togglePause() {
    if (this.timer.paused) await this.resumeTimer();
    else await this.pauseTimer();
  }
  async completeTimer() {
    if (!this.timer.running) return;
    const t = this.timer;
    this.timer = { running: false };
    const session = { id: uid(), date: dayKey(t.start), start: t.start, end: t.end, durationMin: t.minutes, task: t.task, category: t.category, notePath: t.notePath, type: 'pomodoro', status: 'completed', timerFinished: true };
    this.sessions.push(session);
    if (this.settings.logToDailyOnComplete) await this.writeSessionToDaily(session);
    await this.saveState();
    this.notifyPomodoroComplete(t);
    this.tick();
    this.refreshViews();
  }
  notifyPomodoroComplete(timer) {
    const message = `🍅 ${this.t('timerComplete')}：${timer.task || this.t('unnamedTask')}`;
    new Notice(`${message}\n${this.t('takeBreak')}`, 10000);
    if (this.settings.completionSound) this.playCompletionSound();
    if (this.settings.completionNotification) this.showNativeNotification(message);
  }
  playCompletionSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [880, 1174.66, 1318.51];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const start = ctx.currentTime + i * 0.16;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.16);
      });
      window.setTimeout(() => ctx.close().catch(() => {}), 900);
    } catch (e) {}
  }
  async showNativeNotification(message) {
    try {
      if (typeof Notification === 'undefined') return;
      if (Notification.permission === 'default') await Notification.requestPermission();
      if (Notification.permission === 'granted') {
        new Notification(this.displayName(), { body: message, silent: false });
      }
    } catch (e) {}
  }
  tick() {
    if (this.timer.running && this.timer.mode !== 'stopwatch' && !this.timer.paused && Date.now() >= this.timer.end) this.completeTimer();
    this.updateStatusBarTimer();
    this.updateTitleTimers();
  }
  getWorkspaceDocuments() {
    const docs = new Set();
    if (typeof document !== 'undefined') docs.add(document);
    if (typeof activeDocument !== 'undefined') docs.add(activeDocument);
    if (this.knownWindows) {
      for (const win of this.knownWindows) {
        if (win && !win.closed && win.document) docs.add(win.document);
      }
    }
    try {
      this.app.workspace.iterateAllLeaves(leaf => {
        const doc = leaf && leaf.view && leaf.view.containerEl && leaf.view.containerEl.ownerDocument;
        if (doc) docs.add(doc);
      });
    } catch (e) {}
    const scan = (node) => {
      if (!node || typeof node !== 'object') return;
      const doc = node.containerEl && node.containerEl.ownerDocument;
      if (doc) docs.add(doc);
      if (Array.isArray(node.children)) node.children.forEach(scan);
    };
    try { scan(this.app.workspace.rootSplit); } catch (e) {}
    try { scan(this.app.workspace.floatingSplit); } catch (e) {}
    return [...docs].filter(Boolean);
  }
  injectTimerStyle(doc) {
    if (!doc || !doc.head || doc.getElementById('time-manager-window-style')) return;
    const style = doc.createElement('style');
    style.id = 'time-manager-window-style';
    style.textContent = `
      .tm-status-timer { cursor: pointer; font-weight: 600; color: var(--text-muted); max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .tm-status-timer.is-running { color: var(--text-accent); }
      .tm-status-timer.is-paused, .tm-title-timer.is-paused { color: var(--text-warning); }
      .tm-status-timer-popout { position: fixed; right: 12px; bottom: 6px; z-index: 50; padding: 2px 8px; border-radius: 8px; background: var(--background-primary); border: 1px solid var(--background-modifier-border); box-shadow: 0 1px 4px rgba(0,0,0,.08); font-size: 12px; }
      .tm-title-timer { display:inline-flex; align-items:center; margin-left:8px; padding:2px 8px; border-radius:999px; background: var(--background-modifier-hover); color: var(--text-accent); border: 1px solid var(--background-modifier-border); font-size: 12px; font-weight: 700; line-height: 1.4; white-space: nowrap; vertical-align: middle; cursor: pointer; }
      .tm-title-timer:not(.is-running) { color: var(--text-muted); }
    `;
    doc.head.appendChild(style);
  }
  makeStatusBarItem(doc) {
    this.injectTimerStyle(doc);
    const statusBar = doc.querySelector('.status-bar');
    let host = statusBar;
    let className = 'status-bar-item plugin-time-manager tm-status-timer';
    // Some Obsidian pop-out windows do not expose the normal status-bar element.
    // In that case create a tiny bottom bar inside that window only.
    if (!host) {
      host = doc.body;
      className = 'plugin-time-manager tm-status-timer tm-status-timer-popout';
    }
    let el = doc.querySelector('.tm-status-timer');
    if (!el) {
      el = doc.createElement('div');
      el.className = className;
      host.appendChild(el);
    }
    el.onclick = () => {
      if (this.timer.running) this.togglePause();
      else this.openStartModal();
    };
    return el;
  }
  getTitleHosts(doc) {
    const activeLeaf = this.app.workspace.getActiveViewOfType ? this.app.workspace.activeLeaf : null;
    const activeContainer = activeLeaf && activeLeaf.view && activeLeaf.view.containerEl && activeLeaf.view.containerEl.ownerDocument === doc
      ? activeLeaf.view.containerEl
      : null;
    const host = activeContainer && (activeContainer.querySelector('.view-header-title-container') || activeContainer.querySelector('.view-header-title'));
    if (host) return [host];
    const fallback = doc.querySelector('.workspace-leaf.mod-active .view-header-title-container')
      || doc.querySelector('.workspace-leaf.mod-active .view-header-title')
      || doc.querySelector('.mod-root .view-header-title-container')
      || doc.querySelector('.mod-root .view-header-title');
    return fallback ? [fallback] : [];
  }
  makeTitleTimer(host) {
    const doc = host.ownerDocument;
    this.injectTimerStyle(doc);
    let el = host.querySelector(':scope > .tm-title-timer');
    if (!el) {
      el = doc.createElement('span');
      el.className = 'tm-title-timer';
      host.appendChild(el);
    }
    el.onclick = (e) => {
      e.stopPropagation();
      if (this.timer.running) this.togglePause();
      else this.openStartModal();
    };
    return el;
  }
  getTitleTimerItems() {
    if (!this.titleTimerEls) this.titleTimerEls = new Map();
    const docs = this.getWorkspaceDocuments();
    const liveHosts = new Set();
    for (const doc of docs) {
      for (const host of this.getTitleHosts(doc)) {
        liveHosts.add(host);
        if (!this.titleTimerEls.has(host) || !host.contains(this.titleTimerEls.get(host))) {
          const el = this.makeTitleTimer(host);
          if (el) this.titleTimerEls.set(host, el);
        }
      }
    }
    for (const [host, el] of [...this.titleTimerEls.entries()]) {
      if (!liveHosts.has(host) || !host.isConnected || !el.isConnected) {
        el.remove();
        this.titleTimerEls.delete(host);
      }
    }
    return [...this.titleTimerEls.values()];
  }
  removeTitleTimers() {
    if (!this.titleTimerEls) return;
    for (const el of this.titleTimerEls.values()) el.remove();
    this.titleTimerEls.clear();
  }
  ensureTitleTimers() {
    if (!this.settings.showTitleTimer) {
      this.removeTitleTimers();
      return;
    }
    const els = this.getTitleTimerItems();
    els.forEach(el => el.style.display = 'inline-flex');
  }
  updateTitleTimers() {
    if (!this.settings.showTitleTimer) {
      this.removeTitleTimers();
      return;
    }
    const els = this.getTitleTimerItems();
    const running = this.timer.running;
    const paused = running && this.timer.paused;
    let text = this.timer.mode === 'stopwatch' ? `⏱ ${clockLabel(elapsedSeconds(this.timer))}` : `🍅 ${this.settings.pomodoroMinutes}:00`;
    let title = this.t('startPomodoro');
    if (paused) {
      const left = this.timer.mode === 'stopwatch'
        ? elapsedSeconds(this.timer)
        : Math.max(0, Math.ceil((this.timer.remainingMs || 0) / 1000));
      text = `${this.timer.mode === 'stopwatch' ? '⏱' : '🍅'} ${clockLabel(left)}`;
      title = `${this.displayName()} · ${this.t('pausedDesc')}`;
    } else if (running && this.timer.mode === 'stopwatch') {
      text = `⏱ ${clockLabel(elapsedSeconds(this.timer))}`;
      title = this.timer.task ? `${this.displayName()}：${this.timer.task}` : `${this.displayName()} ${this.t('runningDesc')}`;
    } else if (running) {
      const left = Math.max(0, Math.ceil((this.timer.end - Date.now()) / 1000));
      const mm = pad(Math.floor(left / 60));
      const ss = pad(left % 60);
      text = `🍅 ${mm}:${ss}`;
      title = this.timer.task ? `${this.displayName()}：${this.timer.task}` : `${this.displayName()} ${this.t('runningDesc')}`;
    }
    for (const el of els) {
      el.textContent = text;
      el.classList.toggle('is-running', running);
      el.classList.toggle('is-paused', paused);
      el.setAttribute('title', title);
      el.setAttribute('aria-label', title);
      el.style.display = 'inline-flex';
    }
  }
  getStatusBarItems() {
    if (!this.statusBarEls) this.statusBarEls = new Map();
    const docs = this.getWorkspaceDocuments();
    const liveDocs = new Set(docs);
    for (const doc of docs) {
      if (!this.statusBarEls.has(doc) || !doc.body.contains(this.statusBarEls.get(doc))) {
        const el = this.makeStatusBarItem(doc);
        if (el) this.statusBarEls.set(doc, el);
      }
    }
    for (const [doc, el] of [...this.statusBarEls.entries()]) {
      if (!liveDocs.has(doc) || !doc.body || !doc.body.contains(el)) this.statusBarEls.delete(doc);
    }
    return [...this.statusBarEls.values()];
  }
  ensureStatusBarTimer() {
    const els = this.getStatusBarItems();
    if (!this.settings.showStatusBarTimer) {
      els.forEach(el => el.hide ? el.hide() : el.style.display = 'none');
      return;
    }
    els.forEach(el => el.show ? el.show() : el.style.display = '');
  }
  updateStatusBarTimer() {
    const els = this.getStatusBarItems();
    if (!this.settings.showStatusBarTimer) {
      els.forEach(el => el.hide ? el.hide() : el.style.display = 'none');
      return;
    }
    this.ensureStatusBarTimer();
    for (const el of els) {
      if (this.timer.running) {
        const stopwatch = this.timer.mode === 'stopwatch';
        const left = stopwatch
          ? elapsedSeconds(this.timer)
          : (this.timer.paused
            ? Math.max(0, Math.ceil((this.timer.remainingMs || 0) / 1000))
            : Math.max(0, Math.ceil((this.timer.end - Date.now()) / 1000)));
        const task = this.timer.task ? ` · ${this.timer.task}` : '';
        el.setText ? el.setText(`${stopwatch ? '⏱' : '🍅'} ${clockLabel(left)}${task}`) : el.textContent = `${stopwatch ? '⏱' : '🍅'} ${clockLabel(left)}${task}`;
        el.addClass ? el.addClass('is-running') : el.classList.add('is-running');
        if (this.timer.paused) {
          el.addClass ? el.addClass('is-paused') : el.classList.add('is-paused');
        } else {
          el.removeClass ? el.removeClass('is-paused') : el.classList.remove('is-paused');
        }
        const stateDesc = this.timer.paused ? this.t('pausedDesc') : this.t('runningDesc');
        el.setAttribute('aria-label', `${this.displayName()} ${stateDesc}`);
        el.setAttribute('title', `${this.displayName()} ${stateDesc}`);
      } else {
        el.setText ? el.setText(this.settings.timerMode === 'stopwatch' ? '⏱ 00:00' : `🍅 ${this.settings.pomodoroMinutes}:00`) : el.textContent = this.settings.timerMode === 'stopwatch' ? '⏱ 00:00' : `🍅 ${this.settings.pomodoroMinutes}:00`;
        el.removeClass ? el.removeClass('is-running') : el.classList.remove('is-running');
        el.removeClass ? el.removeClass('is-paused') : el.classList.remove('is-paused');
        el.setAttribute('aria-label', this.t('startPomodoro'));
        el.setAttribute('title', this.t('startPomodoro'));
      }
    }
  }
  getDateRange(date, mode = 'day') {
    const current = new Date(`${date}T00:00:00`);
    if (mode === 'week') {
      const mondayOffset = (current.getDay() + 6) % 7;
      const start = new Date(current);
      start.setDate(current.getDate() - mondayOffset);
      return { start: dayKey(start.getTime()), end: addDaysKey(dayKey(start.getTime()), 6) };
    }
    if (mode === 'month') {
      const start = new Date(current.getFullYear(), current.getMonth(), 1);
      const end = new Date(current.getFullYear(), current.getMonth() + 1, 0);
      return { start: dayKey(start.getTime()), end: dayKey(end.getTime()) };
    }
    return { start: date, end: date };
  }
  getSessionsForDay(date) { return this.sessions.filter(s => s.date === date); }
  getSessionsForRange(start, end) {
    return this.sessions.filter(s => s.date >= start && s.date <= end);
  }
  getTodoSuggestions() {
    if (!this.settings.enableTodoSuggestions) return [];
    const field = String(this.settings.todoFrontmatterField || '').trim();
    const doneValues = new Set(parseList(this.settings.todoDoneStatuses).map(x => x.toLowerCase()));
    const folders = parseList(this.settings.todoFolders).map(normalizePath).filter(Boolean);
    const projectField = String(this.settings.todoProjectField || 'project').trim();
    const files = this.app.vault.getMarkdownFiles().filter(f => !folders.length || folders.some(folder => f.path === folder || f.path.startsWith(`${folder}/`)));
    return files.map(f => {
      const cache = this.app.metadataCache.getFileCache(f);
      const fm = (cache && cache.frontmatter) || {};
      const hasStatusField = field && typeof fm[field] !== 'undefined';
      if (field && !hasStatusField) return null;
      const status = hasStatusField ? String(fm[field] || '').trim().toLowerCase() : 'todo';
      if (field && (!status || doneValues.has(status))) return null;
      const projectRaw = projectField && fm[projectField] ? String(fm[projectField]).replace(/\[\[|\]\]/g, '') : '';
      const project = projectRaw ? ` · ${projectRaw}` : '';
      const statusTag = status === 'doing' ? 'doing' : status;
      return {
        label: `${f.basename}${project}`,
        name: f.basename,
        meta: `${statusTag}${projectRaw ? ' · ' + projectRaw : ''}`,
        status,
        path: f.path,
      };
    }).filter(Boolean).sort((a, b) => {
      const rank = s => s.status === 'doing' ? 0 : 1;
      return rank(a) - rank(b) || a.name.localeCompare(b.name, this.settings.language === 'zh' ? 'zh-Hans-CN' : 'en');
    });
  }
  dailyPath(date) {
    const folder = normalizePath(this.settings.dailyFolder || '01 Daily');
    const filename = formatDateKey(date, this.settings.dailyFilenameFormat || 'YYYY-MM-DD');
    return `${folder}/${filename}.md`;
  }
  async ensureFolderPath(folder) {
    const clean = normalizePath(folder);
    if (!clean) return;
    const parts = clean.split('/').filter(Boolean);
    let current = '';
    for (const part of parts) {
      current = current ? `${current}/${part}` : part;
      if (!this.app.vault.getAbstractFileByPath(current)) {
        await this.app.vault.createFolder(current).catch(() => {});
      }
    }
  }
  async ensureDaily(date) {
    const path = this.dailyPath(date);
    let file = this.app.vault.getAbstractFileByPath(path);
    if (!file) {
      if (!this.settings.autoCreateDailyNote) return null;
      await this.ensureFolderPath(this.settings.dailyFolder || '01 Daily');
      file = await this.app.vault.create(path, `---\ndate: ${date}\n---\n\n# ${date}\n\n`);
    }
    return file;
  }
  markdownForSessions(date, sessions) {
    const total = Math.round(sessions.reduce((sum, item) => sum + item.durationMin, 0));
    const sortedSessions = [...sessions].sort((a,b)=>a.start-b.start);
    const dvSessions = sortedSessions.map(s => ({
      time: `${timeStr(s.start)}-${timeStr(s.end)}`,
      task: s.task || '',
      category: s.category || 'Uncategorized',
      status: sessionStatus(s),
      type: s.type || 'pomodoro',
      note: s.notePath ? s.notePath.replace(/\.md$/, '') : '',
      duration: durationLabel(s.durationMin),
      minutes: Math.round(s.durationMin || 0),
    }));
    const dataJson = JSON.stringify(dvSessions, null, 2);
    const fallbackId = `time-manager-fallback-${date}`;
    const lines = [];
    lines.push(`<!-- time-manager:${date}:start -->`);
    lines.push(``);
    lines.push(`### 📂 ${this.settings.dailyLogHeading || 'Time Log'}`);
    lines.push(``);
    lines.push(`<div id="${fallbackId}" class="tm-daily-fallback">`);
    lines.push(`<p><strong>${escapeHtml(this.t('totalFocus'))}:</strong> ${escapeHtml(durationLabel(total))} · <strong>${escapeHtml(this.t('pomodoros'))}:</strong> ${sortedSessions.filter(isPomodoroSession).length}</p>`);
    lines.push(`<table><thead><tr><th>${escapeHtml(this.t('time'))}</th><th>${escapeHtml(this.t('task'))}</th><th>${escapeHtml(this.t('category'))}</th><th>${escapeHtml(this.t('status'))}</th><th>${escapeHtml(this.t('note'))}</th><th>${escapeHtml(this.t('duration'))}</th></tr></thead><tbody>`);
    sortedSessions.forEach(s => {
      lines.push(`<tr><td>${escapeHtml(`${timeStr(s.start)}-${timeStr(s.end)}`)}</td><td>${escapeHtml(s.task || '')}</td><td>${escapeHtml(s.category || 'Uncategorized')}</td><td>${escapeHtml(this.t(sessionStatus(s)))}</td><td>${escapeHtml(s.notePath || '')}</td><td>${escapeHtml(durationLabel(s.durationMin))}</td></tr>`);
    });
    lines.push(`</tbody></table>`);
    lines.push(`</div>`);
    lines.push(``);
    lines.push('```dataviewjs');
    lines.push(`const sessions = ${dataJson};`);
    lines.push(`const fallback = document.getElementById('${fallbackId}'); if (fallback) fallback.style.display = 'none';`);
    lines.push(`const pomodoros = sessions.filter(s => s.type !== 'manual' && s.type !== 'stopwatch').length;`);
    lines.push(`const total = sessions.reduce((sum, s) => sum + s.minutes, 0);`);
    lines.push(`const durationLabel = (mins) => { const h = Math.floor(mins / 60); const m = Math.round(mins % 60); return h <= 0 ? \`${'${m}'}m\` : \`${'${h}'}h ${'${m}'}m\`; };`);
    lines.push(`const byCat = new Map();`);
    lines.push(`for (const s of sessions) byCat.set(s.category, (byCat.get(s.category) || 0) + s.minutes);`);
    lines.push(`const entries = [...byCat.entries()].sort((a, b) => b[1] - a[1]).map(([category, minutes]) => ({ category, minutes, pct: total ? Math.round(minutes / total * 100) : 0 }));`);
    lines.push(`const colors = ['var(--primary)', 'var(--highlight)', '#9e94bd', '#c89a73', '#7eaa8e', '#8098ad'];`);
    lines.push(`let acc = 0;`);
    lines.push(`const gradient = entries.map((e, i) => { const start = acc; acc += e.pct; return colors[i % colors.length] + ' ' + start + '% ' + Math.max(acc, start + 1) + '%'; }).join(', ');`);
    lines.push(`const bars = entries.map((e, i) => \``);
    lines.push(`  <div class="tm-daily-bar-row">`);
    lines.push('    <div class="tm-daily-bar-head"><span>${e.category}</span><span>${durationLabel(e.minutes)} · ${e.pct}%</span></div>');
    lines.push(`    <div class="tm-daily-bar-track"><div class="tm-daily-bar-fill" style="width:${'${Math.max(3, e.pct)}'}%; background:${'${colors[i % colors.length]}'}"></div></div>`);
    lines.push(`  </div>\`).join('');`);
    lines.push(`dv.container.classList.add('tm-daily-timelog-block');`);
    lines.push(`const root = dv.el('div', '', { cls: 'tm-daily-card' });`);
    lines.push(`root.innerHTML = \``);
    lines.push(`<div class="tm-daily-title"><span class="tm-daily-folder-icon">📁</span><span>Time Log</span></div>`);
    lines.push(`<div class="tm-daily-summary">`);
    lines.push(`  <div><span>Total focus</span><strong>${'${durationLabel(total)}'}</strong></div>`);
    lines.push(`  <div><span>Pomodoros</span><strong>${'${pomodoros}'}</strong></div>`);
    lines.push(`</div>`);
    lines.push(`<div class="tm-daily-dist">`);
    lines.push("  <div class=\"tm-daily-donut\" style=\"background: conic-gradient(${gradient || 'var(--primary) 0% 100%'})\"><span>${durationLabel(total)}</span></div>");
    lines.push(`  <div class="tm-daily-bars">${'${bars}'}</div>`);
    lines.push(`</div>\`;`);
    lines.push(`const detailsHeading = dv.header(4, 'Session Details');`);
    lines.push(`detailsHeading.classList.add('tm-daily-section-title');`);
    lines.push(`dv.table(['Time (' + sessions.length + ')', 'Task', 'Category', 'Status', 'Note', 'Duration'], sessions.map(s => [s.time, s.task, s.category, s.status === 'completed' ? '${this.t('completed')}' : (s.status === 'manual' ? '${this.t('manual')}' : '${this.t('stopped')}'), s.note ? dv.fileLink(s.note) : '', s.duration]));`);
    lines.push('```');
    lines.push(`<!-- time-manager:${date}:end -->`);
    return lines.join('\n');
  }
  async writeDateToDaily(date) {
    if (!this.settings.enableDailyTimeLog) { new Notice(this.t('dailyDisabled')); return; }
    const sessions = this.getSessionsForDay(date);
    if (!sessions.length) { await this.removeDailyTimeLog(date); return; }
    const file = await this.ensureDaily(date);
    if (!file) { new Notice(this.t('dailyMissing')); return; }
    const old = await this.app.vault.read(file);
    const block = this.markdownForSessions(date, sessions);
    const re = new RegExp(`\\n?<!-- time-manager:${date}:start -->[\\s\\S]*?<!-- time-manager:${date}:end -->`);
    const next = re.test(old) ? old.replace(re, `\n${block}`) : `${old.trimEnd()}\n\n${block}\n`;
    await this.app.vault.modify(file, next);
    new Notice(`${this.t('writtenTo')} [[${file.path.replace(/\.md$/, '')}]]`);
  }
  async writeTodayToDaily() {
    const date = dayKey();
    const sessions = this.getSessionsForDay(date);
    if (!sessions.length) { new Notice(`${date} ${this.t('noDailyRecords')}`); return; }
    await this.writeDateToDaily(date);
  }
  async removeDailyTimeLog(date) {
    const path = this.dailyPath(date);
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!file) return;
    const old = await this.app.vault.read(file);
    const re = new RegExp(`\\n?<!-- time-manager:${date}:start -->[\\s\\S]*?<!-- time-manager:${date}:end -->`);
    if (re.test(old)) await this.app.vault.modify(file, old.replace(re, ''));
  }
  async writeSessionToDaily(session) {
    // Keep the daily note block idempotent by regenerating the whole day summary.
    await this.writeDateToDaily(session.date);
  }
};

class TimeManagerSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }
  addHeading(containerEl, text) { containerEl.createEl('h3', { text }); }
  display() {
    const { containerEl } = this;
    const p = this.plugin;
    containerEl.empty();
    containerEl.createEl('h2', { text: p.t('settingsTitle') });

    this.addHeading(containerEl, p.t('general'));
    new Setting(containerEl).setName(p.t('displayName')).setDesc(p.t('displayNameDesc')).addText(t => t.setValue(p.settings.userName || '').onChange(async v => { p.settings.userName = v.trim(); await p.saveState(); p.refreshViews(); }));
    new Setting(containerEl).setName(p.t('language')).addDropdown(d => d.addOption('zh', '中文').addOption('en', 'English').setValue(p.settings.language || 'zh').onChange(async v => { p.settings.language = v; await p.saveState(); this.display(); p.refreshViews(); p.updateStatusBarTimer(); p.updateTitleTimers(); }));
    new Setting(containerEl).setName(p.t('autoOpen')).addToggle(t => t.setValue(!!p.settings.autoOpenDashboardOnLoad).onChange(async v => { p.settings.autoOpenDashboardOnLoad = v; await p.saveState(); }));

    this.addHeading(containerEl, p.t('timer'));
    new Setting(containerEl).setName(p.t('defaultTimerMode')).addDropdown(d => d
      .addOption('countdown', p.t('countdown'))
      .addOption('stopwatch', p.t('stopwatch'))
      .setValue(p.settings.timerMode || 'countdown')
      .onChange(async v => { p.settings.timerMode = v; await p.saveState(); p.updateStatusBarTimer(); p.updateTitleTimers(); p.refreshViews(); }));
    new Setting(containerEl).setName(p.t('pomodoroMinutes')).addText(t => t.setValue(String(p.settings.pomodoroMinutes)).onChange(async v => { p.settings.pomodoroMinutes = Math.max(1, Number(v) || 25); await p.saveState(); p.updateStatusBarTimer(); p.refreshViews(); }));
    new Setting(containerEl).setName(p.t('defaultCategory')).addText(t => t.setValue(p.settings.defaultCategory).onChange(async v => { p.settings.defaultCategory = v.trim() || 'Work'; await p.saveState(); }));
    new Setting(containerEl).setName(p.t('categories')).setDesc(p.t('commaSeparated')).addTextArea(t => t.setValue(p.settings.categories.join(', ')).onChange(async v => { p.settings.categories = parseList(v); if (!p.settings.categories.length) p.settings.categories = DEFAULT_SETTINGS.categories; await p.saveState(); p.refreshViews(); }));

    this.addHeading(containerEl, p.t('dailyLog'));
    new Setting(containerEl).setName(p.t('enableDaily')).setDesc(p.t('enableDailyDesc')).addToggle(t => t.setValue(!!p.settings.enableDailyTimeLog).onChange(async v => { p.settings.enableDailyTimeLog = v; await p.saveState(); }));
    new Setting(containerEl).setName(p.t('dailyFolder')).setDesc(p.t('dailyFolderDesc')).addText(t => { t.setValue(p.settings.dailyFolder).onChange(async v => { p.settings.dailyFolder = normalizePath(v.trim() || '01 Daily'); await p.saveState(); }); new FolderSuggest(this.app, t.inputEl); });
    new Setting(containerEl).setName(p.t('filenameFormat')).setDesc(p.t('filenameFormatDesc')).addText(t => t.setValue(p.settings.dailyFilenameFormat || 'YYYY-MM-DD').onChange(async v => { p.settings.dailyFilenameFormat = v.trim() || 'YYYY-MM-DD'; await p.saveState(); }));
    new Setting(containerEl).setName(p.t('autoCreateDaily')).setDesc(p.t('autoCreateDailyDesc')).addToggle(t => t.setValue(!!p.settings.autoCreateDailyNote).onChange(async v => { p.settings.autoCreateDailyNote = v; await p.saveState(); }));
    new Setting(containerEl).setName(p.t('dailyHeading')).setDesc(p.t('dailyHeadingDesc')).addText(t => t.setValue(p.settings.dailyLogHeading || 'Time Log').onChange(async v => { p.settings.dailyLogHeading = v.trim() || 'Time Log'; await p.saveState(); }));
    new Setting(containerEl).setName(p.t('autoWriteDaily')).setDesc(p.t('autoWriteDailyDesc')).addToggle(t => t.setValue(!!p.settings.logToDailyOnComplete).onChange(async v => { p.settings.logToDailyOnComplete = v; await p.saveState(); }));

    this.addHeading(containerEl, p.t('todo'));
    new Setting(containerEl).setName(p.t('enableTodo')).setDesc(p.t('enableTodoDesc')).addToggle(t => t.setValue(!!p.settings.enableTodoSuggestions).onChange(async v => { p.settings.enableTodoSuggestions = v; await p.saveState(); }));
    new Setting(containerEl).setName(p.t('todoFolders')).setDesc(p.t('todoFoldersDesc')).addTextArea(t => { t.setValue(parseList(p.settings.todoFolders).join(', ')).onChange(async v => { p.settings.todoFolders = parseList(v).map(normalizePath); await p.saveState(); }); new FolderSuggest(this.app, t.inputEl, true); });
    new Setting(containerEl).setName(p.t('todoField')).setDesc(p.t('todoFieldDesc')).addText(t => t.setValue(p.settings.todoFrontmatterField || 'todo').onChange(async v => { p.settings.todoFrontmatterField = v.trim(); await p.saveState(); }));
    new Setting(containerEl).setName(p.t('projectField')).setDesc(p.t('projectFieldDesc')).addText(t => t.setValue(p.settings.todoProjectField || 'project').onChange(async v => { p.settings.todoProjectField = v.trim(); await p.saveState(); }));
    new Setting(containerEl).setName(p.t('doneStatuses')).setDesc(p.t('doneStatusesDesc')).addTextArea(t => t.setValue(parseList(p.settings.todoDoneStatuses).join(', ')).onChange(async v => { p.settings.todoDoneStatuses = parseList(v); await p.saveState(); }));

    this.addHeading(containerEl, p.t('reminders'));
    new Setting(containerEl).setName(p.t('completionSound')).setDesc(p.t('completionSoundDesc')).addToggle(t => t.setValue(!!p.settings.completionSound).onChange(async v => { p.settings.completionSound = v; await p.saveState(); }));
    new Setting(containerEl).setName(p.t('completionNotification')).setDesc(p.t('completionNotificationDesc')).addToggle(t => t.setValue(!!p.settings.completionNotification).onChange(async v => { p.settings.completionNotification = v; await p.saveState(); if (v && typeof Notification !== 'undefined' && Notification.permission === 'default') await Notification.requestPermission(); }));
    new Setting(containerEl).setName(p.t('titleTimer')).addToggle(t => t.setValue(!!p.settings.showTitleTimer).onChange(async v => { p.settings.showTitleTimer = v; await p.saveState(); p.ensureTitleTimers(); }));
    new Setting(containerEl).setName(p.t('statusTimer')).addToggle(t => t.setValue(!!p.settings.showStatusBarTimer).onChange(async v => { p.settings.showStatusBarTimer = v; await p.saveState(); p.ensureStatusBarTimer(); }));
  }
}
