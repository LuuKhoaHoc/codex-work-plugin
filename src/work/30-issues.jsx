/* Work page: issues as a list, a board or a timeline, and one issue in detail. */

/** Keyboard for a list: j/k or arrows move, Enter opens, "/" searches, Esc closes. */
function useListKeys({ ids, cursor, setCursor, onOpen, onEscape, searchRef }) {
  const st = useRef(null); st.current = { ids, cursor, onOpen, onEscape };
  useEffect(() => {
    const key = e => {
      const page = document.getElementById("cdx-work");
      if (!page || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("#cdx-work dialog[open], #cdx-work .wk-menu")) return;
      const t = e.target, typing = t instanceof Element && (t.matches("input, textarea, select") || t.isContentEditable);
      if (typing && !page.contains(t)) return;      // the chat composer keeps its own keys
      const s = st.current;
      if (typing) { if (e.key === "Escape") { t.blur(); e.stopPropagation(); } return; }
      const move = d => {
        if (!s.ids.length) return;
        const i = Math.max(0, Math.min(s.ids.length - 1, (s.ids.indexOf(s.cursor) === -1 ? (d > 0 ? -1 : 0) : s.ids.indexOf(s.cursor)) + d));
        setCursor(s.ids[i]);
        requestAnimationFrame(() => page.querySelector(`[data-row="${CSS.escape(s.ids[i])}"]`)?.scrollIntoView({ block: "nearest" }));
      };
      if (e.key === "j" || e.key === "ArrowDown") move(1);
      else if (e.key === "k" || e.key === "ArrowUp") move(-1);
      else if (e.key === "Enter" && s.cursor) s.onOpen(s.cursor);
      else if (e.key === "/") searchRef.current?.focus();
      else if (e.key === "Escape") s.onEscape?.();
      else return;
      e.preventDefault(); e.stopPropagation();
    };
    document.addEventListener("keydown", key, true);
    return () => document.removeEventListener("keydown", key, true);
  }, [setCursor, searchRef]);
}

function GroupGlyph({ g, by }) {
  const colors = React.useContext(LabelColors);
  if (by === "status") return <StatusIcon kind={g.kind} color={g.label ? colors.get(g.label) : undefined} />;
  if (by === "priority") return <PriorityIcon level={g.level} />;
  if (by === "assignee") return g.person ? <Avatar person={g.person} size={18} /> : <Icon name="user" size={14} />;
  if (by === "milestone") return <Icon name="milestone" size={14} />;
  if (by.startsWith("label:") && g.label) return <i className="wk-label-dot" style={{ background: colors.get(g.label) ?? `hsl(${hue(g.label)} 45% 55%)` }} />;
  return <Icon name={by === "project" ? "file" : "issues"} size={14} />;
}

// ── List ───────────────────────────────────────────────────────────────────
/** Which optional columns a list needs: a column nobody fills is left out. */
const listCols = items => ({
  // A column almost every row leaves blank is noise: comments show once a fair share of rows have some.
  tasks: items.some(i => i.tasks), due: items.some(i => i.due), comments: items.filter(i => i.comments > 0).length >= Math.max(1, items.length * 0.15),
  milestone: items.some(i => i.milestone), people: items.some(i => i.people.length),
});
// Every row lays its details out in the same fixed slots, so they read as columns.
const IssueRow = React.memo(function IssueRow({ it, active, cursor, onOpen, showRepo, cols }) {
  const colors = React.useContext(LabelColors);
  return <div role="row" tabIndex={-1} data-row={it.id} className={`wk-row${active ? " active" : ""}${cursor ? " cursor" : ""}${it.closed ? " closed" : ""}`} onClick={() => onOpen(it.id)}>
    <PriorityIcon level={it.priority} />
    <span className="wk-key">{it.number != null ? `#${it.number}` : it.key}</span>
    <StatusIcon kind={it.status.kind} color={it.status.label ? colors.get(it.status.label) : undefined} title={tx(it.status.name)} />
    <span className="wk-title" title={it.title}>{it.confidential && <Icon name="lock" size={13} />}<TitleText text={it.title} /></span>
    <span className="wk-row-meta">
      <Labels names={it.tags} max={2} />
      {showRepo && <span className="wk-cell wk-cell-repo" title={it.repo}>{it.repo}</span>}
      {cols.milestone && <span className="wk-cell wk-cell-ms" title={it.milestone ? tx("Milestone: {name}", { name: it.milestone.title }) : undefined}>{it.milestone && <><Icon name="milestone" size={13} />{it.milestone.title}</>}</span>}
      {cols.tasks && <span className="wk-cell wk-cell-num" title={it.tasks ? `${it.tasks.completed_count} of ${it.tasks.count} tasks done` : undefined}>{it.tasks && <><Icon name="tasks" size={13} />{it.tasks.completed_count}/{it.tasks.count}</>}</span>}
      {cols.comments && <span className="wk-cell wk-cell-count" title={it.comments ? `${it.comments} comments` : undefined}>{it.comments > 0 && <><Icon name="comment" size={13} />{it.comments}</>}</span>}
      {cols.due && <span className="wk-cell wk-cell-due"><DueChip due={it.due} closed={it.closed} /></span>}
      {cols.people && <span className="wk-cell wk-cell-people"><AvatarStack people={it.people} max={2} /></span>}
      <time className="wk-updated" title={tx("Updated {time}", { time: fmtFull(it.updatedAt) })}>{ago(it.updatedAt)}</time>
    </span>
  </div>;
});

function IssueList({ groups, by, collapsed, onToggle, openId, cursor, onOpen, showRepo }) {
  // One width for the id column, so statuses and titles line up down the list.
  const keyW = useMemo(() => Math.min(14, groups.reduce((n, g) => g.items.reduce((m, it) => Math.max(m, (it.number != null ? `#${it.number}` : String(it.key)).length), n), 3)), [groups]);
  const cols = useMemo(() => listCols(groups.flatMap(g => g.items)), [groups]);
  return <div className="wk-list" role="table" aria-label={tx("Issues")} style={{ "--key-w": `${keyW + 0.5}ch` }}>
    {groups.map(g => {
      const shut = collapsed.includes(g.key);
      return <section key={g.key} className="wk-group">
        {by !== "none" && <button type="button" className="wk-group-head" aria-expanded={!shut} onClick={() => onToggle(g.key)}>
          <Icon name="chevron" size={12} className={`wk-caret${shut ? "" : " open"}`} /><GroupGlyph g={g} by={by} />
          <span className="wk-group-name">{g.name}</span><span className="wk-group-count">{g.items.length}</span>
        </button>}
        {!shut && g.items.map(it => <IssueRow key={`${g.key}:${it.id}`} it={it} active={openId === it.id} cursor={cursor === it.id} onOpen={onOpen} showRepo={showRepo && by !== "project"} cols={cols} />)}
      </section>;
    })}
  </div>;
}

// ── Board ──────────────────────────────────────────────────────────────────
const CARD_PAGE = 50;
function BoardColumn({ g, by, openId, onOpen, showRepo }) {
  const [limit, setLimit] = useState(CARD_PAGE);
  const colors = React.useContext(LabelColors);
  return <section className="wk-col" aria-label={g.name}>
    <header className="wk-col-head"><GroupGlyph g={g} by={by} /><span className="wk-group-name">{g.name}</span><span className="wk-group-count">{g.items.length}</span></header>
    <div className="wk-col-body">
      {g.items.slice(0, limit).map(it => <button type="button" key={it.id} data-row={it.id} className={`wk-card${openId === it.id ? " active" : ""}`} onClick={() => onOpen(it.id)}>
        <span className="wk-card-top">
          {by !== "status" && <StatusIcon kind={it.status.kind} color={it.status.label ? colors.get(it.status.label) : undefined} title={tx(it.status.name)} />}
          <span className="wk-key">{showRepo && it.repo ? <><span className="wk-key-repo">{it.repo}</span>#{it.number}</> : it.key}</span>
          <AvatarStack people={it.people} max={2} size={20} />
        </span>
        <span className="wk-card-title"><TitleText text={it.title} /></span>
        {it.tags.length > 0 && <Labels names={it.tags} max={2} />}
        <span className="wk-card-foot">
          <PriorityIcon level={it.priority} />
          <DueChip due={it.due} closed={it.closed} />
          {it.tasks && <span className="wk-meta-num"><Icon name="tasks" size={13} />{it.tasks.completed_count}/{it.tasks.count}</span>}
          {it.comments > 0 && <span className="wk-meta-num"><Icon name="comment" size={13} />{it.comments}</span>}
          <time className="wk-updated">{ago(it.updatedAt)}</time>
        </span>
      </button>)}
      {g.items.length > limit && <button type="button" className="wk-more" onClick={() => setLimit(l => l + CARD_PAGE)}>Show {Math.min(CARD_PAGE, g.items.length - limit)} more</button>}
    </div>
  </section>;
}
function IssueBoard({ groups, by, openId, onOpen, showRepo }) {
  return <div className="wk-board">{groups.map(g => <BoardColumn key={g.key} g={g} by={by} openId={openId} onOpen={onOpen} showRepo={showRepo} />)}</div>;
}

// ── Timeline ───────────────────────────────────────────────────────────────
const ZOOMS = { week: 22, month: 8, quarter: 3 };   // px per day
function IssueTimeline({ groups, by, openId, onOpen, zoom, showRepo }) {
  const px = ZOOMS[zoom] ?? ZOOMS.month;
  const scroller = useRef(null);
  const today = startOfDay(new Date());
  // A bar runs from its start date (or the day it was opened) to its due date.
  const span = it => {
    const end = it.due ? startOfDay(`${it.due}T00:00:00`) : it.milestone?.due ? startOfDay(`${it.milestone.due}T00:00:00`) : null;
    if (!end) return null;
    let start = startOfDay(it.start ? `${it.start}T00:00:00` : it.createdAt ?? end);
    if (start > end) start = new Date(end.getTime() - 2 * DAY);
    return { start, end };
  };
  const rows = useMemo(() => groups.map(g => ({ ...g, rows: g.items.map(it => ({ it, s: span(it) })).filter(r => r.s) })).filter(g => g.rows.length), [groups]);
  const undated = useMemo(() => groups.reduce((n, g) => n + g.items.filter(it => !span(it)).length, 0), [groups]);
  const { min, days } = useMemo(() => {
    let lo = today.getTime(), hi = today.getTime();
    for (const g of rows) for (const r of g.rows) { lo = Math.min(lo, r.s.start.getTime()); hi = Math.max(hi, r.s.end.getTime()); }
    lo = Math.max(lo, today.getTime() - 120 * DAY);                      // old tickets start off-screen, not a year to the left
    const a = new Date(lo - 10 * DAY); a.setDate(1);
    const b = new Date(hi + 21 * DAY);
    // At least a screen and a half wide, so "today" can sit a third of the way in at any zoom.
    return { min: startOfDay(a), days: Math.max(Math.ceil(2600 / px), Math.round((startOfDay(b) - startOfDay(a)) / DAY)) };
  }, [rows, px]);
  const x = d => Math.round(((d - min) / DAY) * px);
  const width = days * px;
  const months = useMemo(() => {
    const out = []; const c = new Date(min);
    while ((c - min) / DAY < days) { const next = new Date(c.getFullYear(), c.getMonth() + 1, 1); out.push({ label: c.toLocaleDateString(intlLocale(), { month: "long", year: "numeric" }), left: x(c), width: Math.min(x(next), width) - x(c) }); c.setTime(next.getTime()); }
    return out;
  }, [min, days, px]);
  const ticks = useMemo(() => {
    const out = []; const c = new Date(min); c.setDate(c.getDate() + ((8 - c.getDay()) % 7));   // Mondays
    const step = zoom === "quarter" ? 14 : 7;
    while ((c - min) / DAY < days) { out.push({ left: x(c), label: c.getDate() }); c.setDate(c.getDate() + step); }
    return out;
  }, [min, days, px, zoom]);
  const toToday = useCallback(() => { const el = scroller.current; if (el) el.scrollLeft = Math.max(0, x(today) - (el.clientWidth - 320) / 3); }, [min, px]);
  useLayoutEffect(toToday, [toToday]);
  if (!rows.length) return <Empty icon="timeline" title="Nothing to plot">{tx("None of these issues has a due date or a dated milestone.")}</Empty>;
  return <div className="wk-tl" ref={scroller} style={{ "--tl-w": `${width}px` }}>
    <div className="wk-tl-head">
      <div className="wk-tl-corner"><span>{tx("Issue")}</span><button type="button" className="wk-chipbtn" onClick={toToday} title={tx("Scroll to today")}>{tx("Today")}</button></div>
      <div className="wk-tl-scale">
        <i className="wk-tl-now" style={{ left: x(today) + px / 2 }} aria-hidden="true" />
        <div className="wk-tl-months">{months.map((m, i) => <span key={i} style={{ left: m.left, width: m.width }}><b>{m.label}</b></span>)}</div>
        <div className="wk-tl-ticks">{ticks.map((t, i) => <span key={i} style={{ left: t.left }}>{t.label}</span>)}</div>
      </div>
    </div>
    <div className="wk-tl-body">
      <div className="wk-tl-grid" aria-hidden="true">{ticks.map((t, i) => <i key={i} style={{ left: t.left }} />)}<i className="today" style={{ left: x(today) + px / 2 }} /></div>
      {rows.map(g => <React.Fragment key={g.key}>
        {by !== "none" && <div className="wk-tl-row wk-tl-group"><div className="wk-tl-name"><GroupGlyph g={g} by={by} /><span className="wk-group-name">{g.name}</span><span className="wk-group-count">{g.rows.length}</span></div><div className="wk-tl-track" /></div>}
        {g.rows.map(({ it, s }) => {
          const left = Math.max(0, x(s.start)), w = Math.max(px, x(s.end) + px - left);
          const over = !it.closed && s.end < today;
          return <div key={`${g.key}:${it.id}`} data-row={it.id} className={`wk-tl-row${openId === it.id ? " active" : ""}`} onClick={() => onOpen(it.id)}>
            <div className="wk-tl-name"><span className="wk-key" title={it.key}>{it.number != null ? `#${it.number}` : it.key}</span><span className="wk-title" title={it.title}><TitleText text={it.title} /></span><AvatarStack people={it.people} max={1} size={20} /></div>
            <div className="wk-tl-track">
              <span className={`wk-bar wk-bar-${it.status.kind}${over ? " over" : ""}`} style={{ left, width: w }} title={`${it.title}\n${fmtDate(s.start, true)} → ${fmtDate(s.end, true)}${over ? ` · ${tx("overdue")}` : ""}`} />
              <span className={`wk-bar-due${over ? " over" : ""}`} style={{ left: left + w + 8 }}>{fmtDate(s.end)}</span>
            </div>
          </div>;
        })}
      </React.Fragment>)}
    </div>
    {undated > 0 && <p className="wk-tl-note">{undated === 1 ? tx("1 issue has no due date and is not on the timeline.") : tx("{n} issues have no due date and are not on the timeline.", { n: undated })}</p>}
  </div>;
}

// ── The view: toolbar + layout ─────────────────────────────────────────────
function IssuesView({ view, items, prefs, setPrefs, query, openId, onOpen, onEscape, searchRef }) {
  const [cursor, setCursor] = useState(null);
  const p = { layout: "list", group: "status", sort: "updated", state: "open", assignees: [], labels: [], priorities: [], milestones: [], projects: [], collapsed: [], zoom: "month", ...prefs };
  const set = patch => setPrefs({ ...p, ...patch });
  const counts = useMemo(() => ({ open: items.filter(i => !i.closed).length, closed: items.filter(i => i.closed).length, all: items.length }), [items]);
  const scoped = useMemo(() => items.filter(i => p.state === "all" || (p.state === "closed") === i.closed), [items, p.state]);
  const facets = useMemo(() => {
    const count = (arr, f) => { const m = new Map(); for (const it of arr) for (const k of f(it)) m.set(k, (m.get(k) ?? 0) + 1); return m; };
    const people = new Map(); for (const it of scoped) for (const x of it.people) people.set(x.username, x);
    const pc = count(scoped, it => (it.people.length ? it.people.map(x => x.username) : [""]));
    const lc = count(scoped, it => it.tags), mc = count(scoped, it => [it.milestone?.title ?? ""]), rc = count(scoped, it => [it.repo ?? ""]), prc = count(scoped, it => [String(it.priority)]);
    const byCount = m => [...m.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
    return {
      assignees: byCount(pc).map(([u, c]) => ({ value: u, label: u ? people.get(u)?.name || u : tx("Unassigned"), count: c, icon: u ? <Avatar person={people.get(u)} size={16} /> : <Icon name="user" size={14} /> })),
      labels: byCount(lc).map(([l, c]) => ({ value: l, label: `${splitLabel(l).scope ? `${pretty(splitLabel(l).scope)}: ` : ""}${pretty(splitLabel(l).value)}`, count: c })),
      milestones: byCount(mc).filter(([m]) => m).map(([m, c]) => ({ value: m, label: m, count: c })),
      projects: byCount(rc).filter(([r]) => r).map(([r, c]) => ({ value: r, label: r, count: c })),
      priorities: PRIORITIES.filter(x => prc.has(String(x.level))).map(x => ({ value: String(x.level), label: x.name, count: prc.get(String(x.level)), icon: <PriorityIcon level={x.level} /> })),
      scopes: labelScopes(scoped),
    };
  }, [scoped]);
  const shown = useMemo(() => scoped.filter(it =>
    (!p.assignees.length || (it.people.length ? it.people.some(x => p.assignees.includes(x.username)) : p.assignees.includes(""))) &&
    (!p.labels.length || p.labels.every(l => it.labels.includes(l))) &&
    (!p.priorities.length || p.priorities.includes(String(it.priority))) &&
    (!p.milestones.length || p.milestones.includes(it.milestone?.title ?? "")) &&
    (!p.projects.length || p.projects.includes(it.repo ?? "")) &&
    matchQuery(query, it.title, it.key, it.repo, it.status.name, it.labels.join(" "), it.people.map(x => `${x.username} ${x.name}`).join(" "))
  ).sort(cmp[p.sort] ?? cmp.updated), [scoped, p.assignees, p.labels, p.priorities, p.milestones, p.projects, p.sort, query]);
  const by = p.layout === "board" && p.group === "none" ? "status" : p.group;
  const order = useMemo(() => window.OMP_WORK.columnsOf(view), [view.columns]);
  const groups = useMemo(() => groupIssues(shown, by, order), [shown, by, order]);
  const showRepo = facets.projects.length > 1 || view.scope === "group";
  const ids = useMemo(() => (p.layout === "list" ? groups.filter(g => !p.collapsed.includes(g.key)) : groups).flatMap(g => g.items.map(i => i.id)), [groups, p.collapsed, p.layout]);
  useListKeys({ ids, cursor, setCursor, onOpen, onEscape, searchRef });
  const filtered = p.assignees.length + p.labels.length + p.priorities.length + p.milestones.length + p.projects.length > 0 || !!query;
  const clear = () => set({ assignees: [], labels: [], priorities: [], milestones: [], projects: [] });
  const groupOptions = [...GROUPS.slice(0, 5), ...facets.scopes.slice(0, 6).map(s => [`label:${s}`, pretty(s)]), GROUPS[5]];
  return <>
    <div className="wk-toolbar">
      <Tabs value={p.state} onChange={state => set({ state })} options={[["open", "Open", null, counts.open], ["closed", "Closed", null, counts.closed], ["all", "All", null, counts.all]]} />
      <span className="wk-toolbar-sep" />
      <FilterMenu icon="user" label="Assignee" options={facets.assignees} selected={p.assignees} onChange={assignees => set({ assignees })} />
      <FilterMenu icon="tag" label="Label" options={facets.labels} selected={p.labels} onChange={labels => set({ labels })} />
      {facets.priorities.length > 1 && <FilterMenu icon="filter" label="Priority" options={facets.priorities} selected={p.priorities} onChange={priorities => set({ priorities })} searchable={false} />}
      {facets.milestones.length > 0 && <FilterMenu icon="milestone" label="Milestone" options={facets.milestones} selected={p.milestones} onChange={milestones => set({ milestones })} />}
      {facets.projects.length > 1 && <FilterMenu icon="file" label="Project" options={facets.projects} selected={p.projects} onChange={projects => set({ projects })} />}
      {filtered && !query && <button type="button" className="wk-linkbtn" onClick={clear}>{tx("Clear filters")}</button>}
      <span className="wk-toolbar-fill" />
      {shown.length !== scoped.length && <span className="wk-toolbar-count">{shown.length} of {scoped.length}</span>}
      {p.layout === "timeline" && <Tabs value={p.zoom} onChange={zoom => set({ zoom })} options={[["week", "Weeks"], ["month", "Months"], ["quarter", "Quarters"]]} />}
      <Popover align="end" button={({ open, toggle }) => <button type="button" className="wk-chip" aria-expanded={open} onClick={toggle}><Icon name="sliders" size={14} />{tx("Display")}</button>}>
        {() => <>
          <div className="wk-menu-title">{tx("Group by")}</div>
          {groupOptions.map(([id, label]) => <MenuItem key={id} checked={p.group === id} onClick={() => set({ group: id, collapsed: [] })}>{label}</MenuItem>)}
          <div className="wk-menu-title">{tx("Order by")}</div>
          {SORTS.map(([id, label]) => <MenuItem key={id} checked={p.sort === id} onClick={() => set({ sort: id })}>{label}</MenuItem>)}
        </>}
      </Popover>
    </div>
    <div className="wk-content">
      {!shown.length
        ? <Empty icon="issues" title={filtered ? "No issues match" : p.state === "open" ? "No open issues" : "No issues"}
          action={filtered && <button type="button" className="wk-btn" onClick={clear}>{tx("Clear filters")}</button>}>{filtered ? "Try fewer filters or another search." : "This view has nothing to show right now."}</Empty>
        : p.layout === "board" ? <IssueBoard groups={groups} by={by} openId={openId} onOpen={onOpen} showRepo={showRepo} />
        : p.layout === "timeline" ? <IssueTimeline groups={groups} by={by} openId={openId} onOpen={onOpen} zoom={p.zoom} showRepo={showRepo} />
        : <IssueList groups={groups} by={by} collapsed={p.collapsed} onToggle={k => set({ collapsed: p.collapsed.includes(k) ? p.collapsed.filter(x => x !== k) : [...p.collapsed, k] })} openId={openId} cursor={cursor} onOpen={onOpen} showRepo={showRepo} />}
    </div>
  </>;
}

// ── Discussion threads (issues and merge requests) ─────────────────────────
function Threads({ state, base }) {
  if (state.loading && !state.value) return <Skeleton rows={3} />;
  if (state.error) return <ErrorBanner message={state.error} onRetry={state.reload} />;
  const threads = state.value ?? [];
  if (!threads.length) return <p className="wk-muted">{tx("No comments yet.")}</p>;
  return <div className="wk-threads">{threads.map(t => <article key={t.id} className={`wk-thread${t.resolvable ? (t.resolved ? " resolved" : " open") : ""}`}>
    {(t.file || t.resolvable) && <header className="wk-thread-head">{t.file && <code>{t.file}</code>}{t.resolvable && <span className={`wk-pill ${t.resolved ? "ok" : "warn"}`}>{tx(t.resolved ? "Resolved" : "Unresolved")}</span>}</header>}
    {t.notes.map(n => <div key={n.id} className="wk-note">
      <Avatar person={{ username: n.author, name: n.name }} size={24} />
      <div className="wk-note-body"><div className="wk-note-head"><b>{n.name || n.author}</b><span>@{n.author}</span><time title={fmtFull(n.createdAt)}>{agoLong(n.createdAt)}</time>{n.edited && <span>{tx("edited")}</span>}</div><Markdown source={n.body} base={base} /></div>
    </div>)}
  </article>)}</div>;
}

function Prop({ label, children }) {
  return <div className="wk-prop"><dt>{tx(label)}</dt><dd>{children}</dd></div>;
}
function DetailHead({ crumbs, url, onClose, expanded, onExpand, onAddToChat, chatText }) {
  const [copied, setCopied] = useState(false);
  return <header className="wk-detail-head">
    <div className="wk-crumbs">{crumbs}</div>
    <div className="wk-detail-actions">
      <IconButton icon={copied ? "check" : "link"} label={copied ? "Link copied" : "Copy link"} onClick={() => { copyText(url); setCopied(true); setTimeout(() => setCopied(false), 1500); }} />
      {onAddToChat && <button type="button" className="wk-btn" onClick={() => onAddToChat(chatText)} title={tx("Put this reference in the chat box")}><Icon name="comment" size={14} />{tx("Add to chat")}</button>}
      <Popover align="end" className="wk-split" button={({ open, toggle }) => <span className="wk-btn-split">
        <button type="button" className="wk-btn primary" onClick={e => openUrl(url, e.shiftKey || e.ctrlKey || e.metaKey)} title={tx("Open in Codex's browser (Shift+click: system browser)")}><Icon name="external" size={14} />{tx("Open in browser")}</button>
        <button type="button" className="wk-btn primary" aria-label={tx("More ways to open")} aria-expanded={open} onClick={toggle}><Icon name="down" size={12} /></button>
      </span>}>
        {close => <>
          <MenuItem icon={<Icon name="eye" size={14} />} onClick={() => { openUrl(url, false); close(); }}>Open in Codex browser</MenuItem>
          <MenuItem icon={<Icon name="external" size={14} />} onClick={() => { openUrl(url, true); close(); }}>Open in system browser</MenuItem>
        </>}
      </Popover>
      <IconButton icon={expanded ? "collapse" : "expand"} act={expanded ? "side-by-side" : "full-width"} label={expanded ? "Side by side" : "Full width"} onClick={onExpand} />
      <IconButton icon="close" label="Close (Esc)" onClick={onClose} />
    </div>
  </header>;
}

function IssueDetail({ issue: it, view, onClose, expanded, onExpand, onAddToChat }) {
  const colors = React.useContext(LabelColors);
  const client = useMemo(() => window.OMP_WORK.client(view, run), [view]);
  const notes = useLoad(client.hasNotes ? `notes:${view.id}:${it.id}:${it.updatedAt}` : "", () => client.notes(it));
  const gl = view.platform === "gitlab" && it.raw.project_id;
  const mrs = useLoad(gl && it.mrCount ? `issue-mrs:${it.raw.project_id}:${it.number}:${it.updatedAt}` : "",
    async () => (await getJson(glReq(view, `projects/${it.raw.project_id}/issues/${it.number}/related_merge_requests`))).map(window.OMP_WORK_REVIEW.parseMr));
  return <aside className={`wk-detail${expanded ? " expanded" : ""}`} aria-label={tx("Issue {key}", { key: it.key })}>
    <DetailHead url={it.url} onClose={onClose} expanded={expanded} onExpand={onExpand} onAddToChat={onAddToChat} chatText={window.OMP_WORK.formatIssueChatDraft(it)}
      crumbs={<>{it.repo && <span>{it.repo}</span>}{it.repo && <Icon name="chevron" size={11} />}<ExtLink href={it.url}>{it.number != null ? `#${it.number}` : it.key}</ExtLink></>} />
    <div className="wk-detail-scroll">
      <div className="wk-detail-main">
        <h2 className="wk-detail-title">{it.title}</h2>
        <p className="wk-detail-sub">
          {it.author ? <>{tx("Opened by")} <b>{it.author.name || it.author.username}</b></> : tx("Opened")} <time title={fmtFull(it.createdAt)}>{agoLong(it.createdAt)}</time>
          <span>· {tx("updated {time}", { time: agoLong(it.updatedAt) })}</span>
        </p>
        {it.tasks && <div className="wk-progress" title={tx("{done} of {total} tasks done", { done: it.tasks.completed_count, total: it.tasks.count })}><i style={{ width: `${(it.tasks.completed_count / it.tasks.count) * 100}%` }} /><span>{tx("{done} of {total} tasks", { done: it.tasks.completed_count, total: it.tasks.count })}</span></div>}
        <Markdown source={it.body} base={it.url} />
        {mrs.value?.length > 0 && <section className="wk-section"><h3>{tx("Merge requests")}<span className="wk-group-count">{mrs.value.length}</span></h3>
          <ul className="wk-linked">{mrs.value.map(m => <li key={m.id}><Icon name="mrs" size={14} className={`wk-mr-${m.state}`} /><ExtLink href={m.url}>{m.title}</ExtLink><span className="wk-key">{m.key}</span><span className={`wk-pill ${m.tone}`}>{m.statusLabel}</span></li>)}</ul></section>}
        <section className="wk-section"><h3>{tx("Activity")}{notes.value?.length > 0 && <span className="wk-group-count">{notes.value.reduce((n, t) => n + t.notes.length, 0)}</span>}</h3>
          {client.hasNotes ? <Threads state={notes} base={it.url} /> : <p className="wk-muted">{it.comments ? `${tx("{n} comments.", { n: it.comments })} ` : ""}{tx("Open the issue to read the conversation.")}</p>}
        </section>
      </div>
      <dl className="wk-props">
        <Prop label="Status"><span className="wk-prop-val"><StatusIcon kind={it.status.kind} color={it.status.label ? colors.get(it.status.label) : undefined} />{tx(it.status.name)}</span></Prop>
        <Prop label="Priority"><span className="wk-prop-val"><PriorityIcon level={it.priority} />{PRIORITIES[it.priority].name}</span></Prop>
        <Prop label={it.people.length > 1 ? "Assignees" : "Assignee"}>{it.people.length ? it.people.map(x => <span key={x.username} className="wk-prop-val"><Avatar person={x} size={18} />{x.name || x.username}</span>) : <span className="wk-muted">{tx("Unassigned")}</span>}</Prop>
        <Prop label="Labels">{it.tags.length ? <span className="wk-labels wrap">{it.tags.map(n => <Label key={n} name={n} />)}</span> : <span className="wk-muted">{tx("None")}</span>}</Prop>
        <Prop label="Milestone">{it.milestone ? <span className="wk-prop-val"><Icon name="milestone" size={14} />{it.milestone.title}</span> : <span className="wk-muted">{tx("None")}</span>}</Prop>
        <Prop label="Due date">{it.due ? <DueChip due={it.due} closed={it.closed} /> : <span className="wk-muted">{tx("None")}</span>}</Prop>
        {it.start && <Prop label="Start date"><span className="wk-prop-val">{fmtDate(`${it.start}T00:00:00`, true)}</span></Prop>}
        {it.weight != null && <Prop label="Weight"><span className="wk-prop-val">{it.weight}</span></Prop>}
        {(it.timeSpent || it.timeEstimate) && <Prop label="Time"><span className="wk-prop-val">{it.timeEstimate ? tx("{spent} spent of {estimate}", { spent: it.timeSpent ?? "0h", estimate: it.timeEstimate }) : tx("{spent} spent", { spent: it.timeSpent ?? "0h" })}</span></Prop>}
        {it.repo && <Prop label="Project"><span className="wk-prop-val">{it.repo}</span></Prop>}
        <Prop label="Created"><span className="wk-prop-val">{fmtFull(it.createdAt)}</span></Prop>
        {it.closedAt && <Prop label="Closed"><span className="wk-prop-val">{fmtFull(it.closedAt)}</span></Prop>}
      </dl>
    </div>
  </aside>;
}
