/* Work page: merge requests and pipelines (GitLab), list and detail. Read-only:
   no approve, merge, comment or retry here; those stay in the tracker. */

// ── CI status ──────────────────────────────────────────────────────────────
const CI_WORDS = { success: "Passed", failed: "Failed", running: "Running", pending: "Pending", created: "Created", canceled: "Canceled", skipped: "Skipped",
  manual: "Manual", scheduled: "Scheduled", preparing: "Preparing", waiting_for_resource: "Waiting", canceling: "Canceling" };
/** What started a pipeline ("merge_request_event" → "merge request event"), in the UI language. */
const sourceWord = s => tx(String(s ?? "").replace(/_/g, " "));
const ciWord = s => (CI_WORDS[s] ? tx(CI_WORDS[s]) : null) ?? pretty(String(s ?? "").replace(/_/g, " "));
function CiIcon({ status, size = 16 }) {
  const label = ciWord(status);
  let body;
  if (status === "success") body = <><circle cx="8" cy="8" r="6.25" /><path d="m5.25 8.25 1.9 1.9 3.6-4.1" /></>;
  else if (status === "failed") body = <><circle cx="8" cy="8" r="6.25" /><path d="m5.75 5.75 4.5 4.5M10.25 5.75l-4.5 4.5" /></>;
  else if (status === "running") body = <><circle cx="8" cy="8" r="6.25" opacity=".3" /><path className="wk-spin-arc" d="M8 1.75A6.25 6.25 0 0 1 14.25 8" /></>;
  else if (status === "canceled" || status === "skipped" || status === "canceling") body = <><circle cx="8" cy="8" r="6.25" /><path d="m4 12 8-8" /></>;
  else if (status === "manual") body = <><circle cx="8" cy="8" r="6.25" /><path d="M6.75 5.5v5l4-2.5z" fill="currentColor" stroke="none" /></>;
  else body = <><circle cx="8" cy="8" r="6.25" strokeDasharray="2.4 2.5" /><circle cx="8" cy="8" r="1.4" fill="currentColor" stroke="none" /></>;
  return <svg className={`wk-ci wk-ci-${status}`} width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={label}><title>{label}</title>{body}</svg>;
}
const CiBadge = ({ status }) => <span className={`wk-ci-badge wk-ci-${status}`}><CiIcon status={status} size={14} />{ciWord(status)}</span>;
// Not ".fixed": Codex's Tailwind has a utility by that name (position: fixed).
function Branch({ name, fixed }) { return <code className={`wk-branch${fixed ? " wk-branch-target" : ""}`} title={name}><Icon name="branch" size={12} /><span>{name}</span></code>; }

// ── Merge requests ─────────────────────────────────────────────────────────
const MR_GROUPS = [["status", "Merge status"], ["author", "Author"], ["target", "Target branch"], ["project", "Project"], ["none", "No grouping"]];
const MR_TONE_ORDER = { ok: 0, warn: 1, bad: 2, idle: 3 };
function MrStateIcon({ m, size = 16 }) {
  const cls = m.state === "merged" ? "merged" : m.state === "closed" ? "closed" : m.draft ? "draft" : "opened";
  return <Icon name={m.state === "merged" ? "merge" : "mrs"} size={size} className={`wk-mr-${cls}`} />;
}
// Details sit in fixed slots, so they line up as columns down the list.
const MrRow = React.memo(function MrRow({ m, active, cursor, onOpen, cols }) {
  return <div role="row" tabIndex={-1} data-row={m.id} className={`wk-row wk-row-2${active ? " active" : ""}${cursor ? " cursor" : ""}`} onClick={() => onOpen(m.id)}>
    <MrStateIcon m={m} />
    <span className="wk-row-main">
      <span className="wk-row-line"><span className="wk-title">{m.title}</span>{m.draft && <span className="wk-pill idle">{tx("Draft")}</span>}{m.conflicts && <span className="wk-pill bad">{tx("Conflicts")}</span>}</span>
      <span className="wk-row-sub"><span className="wk-key" title={m.key}>{cols.repo ? m.key : `!${m.number}`}</span><span className="wk-row-author">{m.authorP?.name || m.author}</span><Branch name={m.source} /><Icon name="chevron" size={10} /><Branch name={m.target} fixed /></span>
    </span>
    <span className="wk-row-meta">
      <Labels names={m.tags} max={2} />
      {cols.status && <span className="wk-cell wk-cell-status">{!m.draft && <span className={`wk-pill ${m.tone}`}>{tx(m.statusLabel)}</span>}</span>}
      {cols.ci && <span className="wk-cell wk-cell-ci">{m.pipeline && <CiIcon status={m.pipeline.status} />}</span>}
      {cols.comments && <span className="wk-cell wk-cell-count" title={m.comments ? `${m.comments} comments` : undefined}>{m.comments > 0 && <><Icon name="comment" size={13} />{m.comments}</>}</span>}
      {cols.people && <span className="wk-cell wk-cell-people" title={m.reviewerPs.length ? tx("Reviewers: {names}", { names: m.reviewerPs.map(r => r.name || r.username).join(", ") }) : undefined}><AvatarStack people={m.reviewerPs} max={2} /></span>}
      <time className="wk-updated" title={tx("Updated {time}", { time: fmtFull(m.updatedAt) })}>{ago(m.updatedAt)}</time>
    </span>
  </div>;
});

function MrsView({ items, prefs, setPrefs, query, openId, onOpen, onEscape, searchRef }) {
  const [cursor, setCursor] = useState(null);
  const p = { group: "status", authors: [], reviewers: [], labels: [], targets: [], drafts: true, collapsed: [], ...prefs };
  const set = patch => setPrefs({ ...p, ...patch });
  const facets = useMemo(() => {
    const tally = f => { const m = new Map(); for (const it of items) for (const k of f(it)) m.set(k, (m.get(k) ?? 0) + 1); return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); };
    const people = new Map(); for (const m of items) for (const x of [m.authorP, ...m.reviewerPs]) if (x) people.set(x.username, x);
    const who = ([u, c]) => ({ value: u, label: people.get(u)?.name || u, count: c, icon: <Avatar person={people.get(u) ?? { username: u }} size={16} /> });
    return {
      authors: tally(m => [m.author]).map(who), reviewers: tally(m => m.reviewers).map(who),
      labels: tally(m => m.tags).map(([l, c]) => ({ value: l, label: `${splitLabel(l).scope ? `${pretty(splitLabel(l).scope)}: ` : ""}${pretty(splitLabel(l).value)}`, count: c })),
      targets: tally(m => [m.target]).map(([t, c]) => ({ value: t, label: t, count: c })),
      drafts: items.filter(m => m.draft).length,
    };
  }, [items]);
  const shown = useMemo(() => items.filter(m =>
    (p.drafts || !m.draft) && (!p.authors.length || p.authors.includes(m.author)) && (!p.reviewers.length || m.reviewers.some(r => p.reviewers.includes(r))) &&
    (!p.labels.length || p.labels.every(l => m.labels.includes(l))) && (!p.targets.length || p.targets.includes(m.target)) &&
    matchQuery(query, m.title, m.key, m.source, m.target, m.author, m.authorP?.name, m.labels.join(" "))), [items, p.drafts, p.authors, p.reviewers, p.labels, p.targets, query]);
  const groups = useMemo(() => {
    const g = new Map();
    const add = (key, meta, m) => { let x = g.get(key); if (!x) g.set(key, (x = { key, ...meta, items: [] })); x.items.push(m); };
    for (const m of shown) {
      if (p.group === "status") add(m.group, { name: tx(m.group), tone: m.draft ? "idle" : m.tone }, m);
      else if (p.group === "author") add(m.author, { name: m.authorP?.name || m.author, person: m.authorP }, m);
      else if (p.group === "target") add(m.target, { name: m.target }, m);
      else if (p.group === "project") add(m.repo, { name: m.repo || tx("No project") }, m);
      else add("all", { name: tx("All") }, m);
    }
    const out = [...g.values()];
    if (p.group === "status") out.sort((a, b) => (a.key === "Draft") - (b.key === "Draft") || MR_TONE_ORDER[a.tone] - MR_TONE_ORDER[b.tone] || a.name.localeCompare(b.name));
    else out.sort((a, b) => b.items.length - a.items.length || a.name.localeCompare(b.name));
    return out;
  }, [shown, p.group]);
  const ids = useMemo(() => groups.filter(g => !p.collapsed.includes(g.key)).flatMap(g => g.items.map(m => m.id)), [groups, p.collapsed]);
  useListKeys({ ids, cursor, setCursor, onOpen, onEscape, searchRef });
  // A column nobody fills is left out; the merge status is the group heading when grouped by it.
  const cols = useMemo(() => ({ repo: new Set(items.map(m => m.repo)).size > 1, status: p.group !== "status", ci: shown.some(m => m.pipeline), comments: shown.some(m => m.comments > 0), people: shown.some(m => m.reviewerPs.length) }), [items, shown, p.group]);
  const filtered = p.authors.length + p.reviewers.length + p.labels.length + p.targets.length > 0 || !p.drafts || !!query;
  const clear = () => set({ authors: [], reviewers: [], labels: [], targets: [], drafts: true });
  return <>
    <div className="wk-toolbar">
      <FilterMenu icon="user" label="Author" options={facets.authors} selected={p.authors} onChange={authors => set({ authors })} />
      {facets.reviewers.length > 0 && <FilterMenu icon="eye" label="Reviewer" options={facets.reviewers} selected={p.reviewers} onChange={reviewers => set({ reviewers })} />}
      {facets.labels.length > 0 && <FilterMenu icon="tag" label="Label" options={facets.labels} selected={p.labels} onChange={labels => set({ labels })} />}
      {facets.targets.length > 1 && <FilterMenu icon="branch" label="Target" options={facets.targets} selected={p.targets} onChange={targets => set({ targets })} />}
      {facets.drafts > 0 && <button type="button" className={`wk-chip${p.drafts ? "" : " on"}`} aria-pressed={!p.drafts} onClick={() => set({ drafts: !p.drafts })}>{tx(p.drafts ? "Hide drafts" : "Drafts hidden")}</button>}
      {filtered && !query && <button type="button" className="wk-linkbtn" onClick={clear}>{tx("Clear filters")}</button>}
      <span className="wk-toolbar-fill" />
      {shown.length !== items.length && <span className="wk-toolbar-count">{shown.length} of {items.length}</span>}
      <Popover align="end" button={({ open, toggle }) => <button type="button" className="wk-chip" aria-expanded={open} onClick={toggle}><Icon name="sliders" size={14} />{tx("Display")}</button>}>
        {() => <><div className="wk-menu-title">{tx("Group by")}</div>{MR_GROUPS.map(([id, label]) => <MenuItem key={id} checked={p.group === id} onClick={() => set({ group: id, collapsed: [] })}>{label}</MenuItem>)}</>}
      </Popover>
    </div>
    <div className="wk-content">
      {!shown.length ? <Empty icon="mrs" title={filtered ? "No merge requests match" : "No open merge requests"} action={filtered && <button type="button" className="wk-btn" onClick={clear}>{tx("Clear filters")}</button>}>{filtered ? "Try fewer filters or another search." : "Nothing is waiting here."}</Empty>
        : <div className="wk-list" role="table" aria-label={tx("Merge requests")}>{groups.map(g => {
          const shut = p.collapsed.includes(g.key);
          return <section key={g.key} className="wk-group">
            {p.group !== "none" && <button type="button" className="wk-group-head" aria-expanded={!shut} onClick={() => set({ collapsed: shut ? p.collapsed.filter(x => x !== g.key) : [...p.collapsed, g.key] })}>
              <Icon name="chevron" size={12} className={`wk-caret${shut ? "" : " open"}`} />
              {p.group === "status" ? <i className={`wk-tone-dot ${g.tone}`} /> : p.group === "author" ? <Avatar person={g.person ?? { username: g.key }} size={18} /> : <Icon name={p.group === "target" ? "branch" : "file"} size={14} />}
              <span className="wk-group-name">{g.name}</span><span className="wk-group-count">{g.items.length}</span>
            </button>}
            {!shut && g.items.map(m => <MrRow key={m.id} m={m} active={openId === m.id} cursor={cursor === m.id} onOpen={onOpen} cols={cols} />)}
          </section>;
        })}</div>}
    </div>
  </>;
}

// ── Diff ───────────────────────────────────────────────────────────────────
/** A unified diff → rows with their old / new line numbers. */
function parseDiff(text) {
  const rows = []; let a = 0, b = 0;
  for (const line of String(text ?? "").split("\n")) {
    const h = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@(.*)$/.exec(line);
    if (h) { a = Number(h[1]); b = Number(h[2]); rows.push({ t: "hunk", text: line }); continue; }
    if (line.startsWith("\\")) continue;
    if (line.startsWith("+")) rows.push({ t: "add", b: b++, text: line.slice(1) });
    else if (line.startsWith("-")) rows.push({ t: "del", a: a++, text: line.slice(1) });
    else if (line !== "" || rows.length) rows.push({ t: "ctx", a: a++, b: b++, text: line.slice(1) });
  }
  while (rows.length && rows[rows.length - 1].t === "ctx" && rows[rows.length - 1].text === "") rows.pop();
  return rows;
}
const BIG_DIFF = 400;
function DiffFile({ f, startOpen }) {
  const rows = useMemo(() => parseDiff(f.diff), [f.diff]);
  const adds = rows.filter(r => r.t === "add").length, dels = rows.filter(r => r.t === "del").length;
  const [open, setOpen] = useState(startOpen && rows.length <= BIG_DIFF);
  const path = f.new_path ?? f.old_path;
  const note = f.new_file ? tx("Added") : f.deleted_file ? tx("Deleted") : f.renamed_file ? tx("Renamed from {path}", { path: f.old_path }) : null;
  return <section className="wk-diff">
    <button type="button" className="wk-diff-head" aria-expanded={open} onClick={() => setOpen(o => !o)}>
      <Icon name="chevron" size={12} className={`wk-caret${open ? " open" : ""}`} /><code>{path}</code>{note && <span className="wk-pill idle">{note}</span>}
      <span className="wk-diffstat"><b className="add">+{adds}</b><b className="del">−{dels}</b></span>
    </button>
    {open && (rows.length
      ? <div className="wk-diff-body"><table><tbody>{rows.map((r, i) => r.t === "hunk"
        ? <tr key={i} className="hunk"><td colSpan={4}>{r.text}</td></tr>
        : <tr key={i} className={r.t}><td className="n">{r.a ?? ""}</td><td className="n">{r.b ?? ""}</td><td className="s" aria-hidden="true">{r.t === "add" ? "+" : r.t === "del" ? "−" : ""}</td><td className="c">{r.text || " "}</td></tr>)}</tbody></table></div>
      : <p className="wk-muted wk-diff-none">{tx(f.too_large || f.collapsed ? "This diff is too large to show here." : "No text changes (binary file or mode change).")}</p>)}
  </section>;
}

// ── Pipeline jobs and a job's log ──────────────────────────────────────────
/** A job trace as plain lines: no colour codes, no section markers, no runner timestamps, no token values. */
function stripLog(text) {
  const raw = String(text ?? "").replace(/\x1b\[[0-9;]*[A-Za-z]/g, "").replace(/section_(start|end):\d+:[\w.-]+(\[[^\]]*\])?\r?/g, "").replace(/\r\n?/g, "\n");
  const out = [];
  for (const line of raw.split("\n")) {
    // Timestamped traces: "<time> <stream id><O|E><+ when it continues the previous line>text".
    const m = /^\d{4}-\d{2}-\d{2}T[\d:.]+Z \d{2}[OE]([+ ]?)(.*)$/.exec(line);
    const body = (m ? m[2] : line).replace(/\b(token|password|secret|authorization)=\S+/gi, "$1=[hidden]");
    if (m && m[1] === "+" && out.length) out[out.length - 1] += body;
    else if (body.trim() || (out.length && out[out.length - 1] !== "")) out.push(body.trimEnd());
  }
  return out.join("\n");
}
const LOG_TAIL = 300;
function JobLog({ view, pid, job }) {
  const log = useLoad(`trace:${pid}:${job.id}:${job.status}`, async () => {
    const lines = stripLog(await run(glReq(view, `projects/${pid}/jobs/${job.id}/trace`))).split("\n");
    return { total: lines.length, text: lines.slice(-LOG_TAIL).join("\n").trim() };
  });
  const box = useRef(null);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [log.value]);
  return <section className="wk-log">
    <header><CiIcon status={job.status} size={14} /><b>{job.name}</b><span className="wk-muted">{log.value && log.value.total > LOG_TAIL ? `last ${LOG_TAIL} of ${log.value.total} lines` : "log"}</span>
      <span className="wk-toolbar-fill" /><IconButton icon="refresh" label="Reload log" onClick={log.reload} spin={log.loading} /><ExtLink href={job.url} className="wk-btn">{tx("Open job")}<Icon name="external" size={13} /></ExtLink></header>
    {log.error ? <ErrorBanner message={log.error} onRetry={log.reload} /> : log.value ? (log.value.text ? <pre ref={box} tabIndex={0}>{log.value.text}</pre> : <p className="wk-muted">{tx("This job has no log yet.")}</p>) : <Skeleton rows={4} />}
  </section>;
}
function PipelineJobs({ view, pipelineId }) {
  const client = useMemo(() => window.OMP_WORK_REVIEW.client(view, run), [view]);
  const jobs = useLoad(`jobs:${pipelineId}`, () => client.jobs(pipelineId), 30000);
  const [sel, setSel] = useState(null);
  const pid = String(pipelineId).split(":")[0];
  if (jobs.error) return <ErrorBanner message={jobs.error} onRetry={jobs.reload} />;
  if (!jobs.value) return <Skeleton rows={4} />;
  if (!jobs.value.length) return <p className="wk-muted">{tx("This pipeline has no jobs.")}</p>;
  const stages = window.OMP_WORK_REVIEW.stages(jobs.value);
  const job = jobs.value.find(j => j.id === sel) ?? null;
  return <>
    <div className="wk-stages">{stages.map((s, i) => {
      const worst = s.jobs.some(j => j.status === "failed") ? "failed" : s.jobs.some(j => j.status === "running") ? "running" : s.jobs.every(j => j.status === "success") ? "success" : s.jobs.every(j => j.status === "skipped" || j.status === "manual" || j.status === "canceled") ? s.jobs[0].status : "pending";
      return <section key={s.name} className="wk-stage">
        <header><CiIcon status={worst} size={14} /><span>{s.name}</span>{i < stages.length - 1 && <i className="wk-stage-line" />}</header>
        {s.jobs.map(j => <button type="button" key={j.id} className={`wk-job${sel === j.id ? " on" : ""}`} aria-pressed={sel === j.id} onClick={() => setSel(sel === j.id ? null : j.id)} title={`${j.name}: ${ciWord(j.status)}`}>
          <CiIcon status={j.status} size={14} /><span className="wk-job-name">{j.name}</span>{j.duration != null && <span className="wk-job-time">{fmtDuration(j.duration)}</span>}
        </button>)}
      </section>;
    })}</div>
    {job ? <JobLog view={view} pid={pid} job={job} /> : <p className="wk-muted wk-hint">{tx("Pick a job to read the end of its log.")}</p>}
  </>;
}

// ── One merge request ──────────────────────────────────────────────────────
function Check({ tone, children }) {
  return <li className={`wk-check ${tone}`}><Icon name={tone === "ok" ? "check" : tone === "bad" ? "close" : tone === "warn" ? "alert" : "clock"} size={14} /><span>{children}</span></li>;
}
function MrDetail({ mr: m, view, onClose, expanded, onExpand, onAddToChat }) {
  const MrExtra = window.__cdxPanels.slot("mr-extra");   // Insights' QC checklist, when that plugin is installed
  const [tab, setTab] = useState("overview");
  const client = useMemo(() => window.OMP_WORK_REVIEW.client(view, run), [view]);
  const [pid, iid] = String(m.id).split(":");
  const path = `projects/${pid}/merge_requests/${iid}`;
  const stamp = `${m.id}:${m.updatedAt}`;
  const notes = useLoad(`mr-notes:${stamp}`, () => client.notes(m.id));
  const approvals = useLoad(`mr-appr:${stamp}`, () => client.approvals(m.id));
  const diffs = useLoad(tab === "changes" ? `mr-diffs:${stamp}` : "", () => getJson(glReq(view, `${path}/diffs?per_page=100`)));
  const commits = useLoad(tab === "commits" ? `mr-commits:${stamp}` : "", () => getJson(glReq(view, `${path}/commits?per_page=100`)));
  useEffect(() => { setTab("overview"); }, [m.id]);
  const open = (notes.value ?? []).filter(t => t.resolvable && !t.resolved).length;
  const threads = (notes.value ?? []).filter(t => t.resolvable).length;
  const a = approvals.value;
  const changes = m.raw.changes_count ?? null;
  return <aside className={`wk-detail${expanded ? " expanded" : ""}`} aria-label={tx("Merge request {key}", { key: m.key })}>
    <DetailHead url={m.url} onClose={onClose} expanded={expanded} onExpand={onExpand} onAddToChat={onAddToChat} chatText={`${m.key}: ${m.title}\n${m.url}`}
      crumbs={<>{m.repo && <span>{m.repo}</span>}{m.repo && <Icon name="chevron" size={11} />}<ExtLink href={m.url}>!{m.number}</ExtLink></>} />
    <div className="wk-detail-tabs"><Tabs value={tab} onChange={setTab} options={[["overview", "Overview"], ["changes", "Changes", null, changes], ["commits", "Commits"], ...(m.pipeline ? [["pipeline", "Pipeline"]] : [])]} /></div>
    <div className="wk-detail-scroll">
      <div className="wk-detail-main">
        <h2 className="wk-detail-title">{m.title}</h2>
        <p className="wk-detail-sub">
          <span className={`wk-state mr-${m.state === "merged" ? "merged" : m.draft ? "draft" : "opened"}`}><MrStateIcon m={m} size={14} />{tx(m.state === "merged" ? "Merged" : m.draft ? "Draft" : "Open")}</span>
          <b>{m.authorP?.name || m.author}</b> {tx("wants to merge")} <Branch name={m.source} /> {tx("into")} <Branch name={m.target} /><span>· {tx("updated {time}", { time: agoLong(m.updatedAt) })}</span>
        </p>
        {tab === "overview" && <>
          <ul className="wk-checks" aria-label={tx("Merge checks")}>
            <Check tone={m.tone}>{m.tone === "ok" ? tx("Ready to merge") : tx("Merge status: {status}", { status: tx(m.statusLabel) })}</Check>
            {m.pipeline ? <Check tone={m.pipeline.tone}>{tx("Pipeline {status}", { status: ciWord(m.pipeline.status).toLowerCase() })} <ExtLink href={m.pipeline.url}>#{String(m.pipeline.id).split(":")[1]}</ExtLink></Check> : <Check tone="idle">{tx("No pipeline for this head")}</Check>}
            {a && <Check tone={a.left > 0 ? "warn" : a.by.length ? "ok" : "idle"}>{a.by.length ? tx("Approved by {names}", { names: a.by.join(", ") }) : tx("No approvals yet")}{a.left > 0 ? ` · ${tx("{n} more needed", { n: a.left })}` : ""}</Check>}
            <Check tone={m.conflicts ? "bad" : "ok"}>{tx(m.conflicts ? "Has merge conflicts" : "No conflicts with the target branch")}</Check>
            {threads > 0 && <Check tone={open ? "warn" : "ok"}>{open ? tx("{open} of {total} threads unresolved", { open, total: threads }) : tx("All {total} threads resolved", { total: threads })}</Check>}
          </ul>
          <div className="wk-inline-props">
            {m.reviewerPs.length > 0 && <span><em>{tx("Reviewers")}</em><AvatarStack people={m.reviewerPs} max={5} />{m.reviewerPs.map(r => r.name || r.username).join(", ")}</span>}
            {m.milestone && <span><em>{tx("Milestone")}</em><Icon name="milestone" size={13} />{m.milestone}</span>}
            {m.tags.length > 0 && <span><em>{tx("Labels")}</em><span className="wk-labels wrap">{m.tags.map(n => <Label key={n} name={n} />)}</span></span>}
          </div>
          <Markdown source={m.body} base={m.url} />
          {MrExtra && <MrExtra m={m} view={view} path={path} stamp={stamp} />}
          <section className="wk-section"><h3>{tx("Activity")}{notes.value?.length > 0 && <span className="wk-group-count">{notes.value.reduce((n, t) => n + t.notes.length, 0)}</span>}</h3><Threads state={notes} base={m.url} /></section>
        </>}
        {tab === "changes" && (diffs.error ? <ErrorBanner message={diffs.error} onRetry={diffs.reload} /> : !diffs.value ? <Skeleton rows={6} /> : !diffs.value.length ? <p className="wk-muted">{tx("No changes.")}</p> : <>
          <p className="wk-muted wk-hint">{tx("{n} files changed. Reading only: comment and approve in the tracker.", { n: `${diffs.value.length}${diffs.value.length === 100 ? "+" : ""}` })}</p>
          {diffs.value.map((f, i) => <DiffFile key={`${f.old_path}:${f.new_path}`} f={f} startOpen={i < 8} />)}
        </>)}
        {tab === "commits" && (commits.error ? <ErrorBanner message={commits.error} onRetry={commits.reload} /> : !commits.value ? <Skeleton rows={5} /> : <ul className="wk-commits">{commits.value.map(c => <li key={c.id}>
          <Icon name="commit" size={14} /><span className="wk-title">{c.title}</span><span className="wk-muted">{c.author_name}</span><time className="wk-updated" title={fmtFull(c.authored_date)}>{ago(c.authored_date)}</time><ExtLink href={c.web_url} className="wk-sha">{c.short_id}</ExtLink>
        </li>)}</ul>)}
        {tab === "pipeline" && m.pipeline && <PipelineJobs view={view} pipelineId={m.pipeline.id} />}
      </div>
    </div>
  </aside>;
}

// ── Pipelines ──────────────────────────────────────────────────────────────
const PIPE_TABS = [["all", "All"], ["running", "Running"], ["failed", "Failed"], ["success", "Passed"], ["other", "Skipped or manual"]];
const pipeBucket = s => (s === "success" ? "success" : s === "failed" ? "failed" : /^(running|pending|created|preparing|waiting_for_resource|scheduled)$/.test(s) ? "running" : "other");
const PipeRow = React.memo(function PipeRow({ p, active, cursor, onOpen }) {
  const isMr = p.ref.startsWith("!");
  return <div role="row" tabIndex={-1} data-row={p.id} className={`wk-row wk-row-pipe${active ? " active" : ""}${cursor ? " cursor" : ""}`} onClick={() => onOpen(p.id)}>
    <CiBadge status={p.status} />
    <span className="wk-key">{p.key}</span>
    <span className="wk-pipe-ref">{isMr ? <span className="wk-branch"><Icon name="mrs" size={12} /><span>{tx("Merge request {key}", { key: p.ref })}</span></span> : <Branch name={p.ref} />}{p.raw.name && <span className="wk-title">{p.raw.name}</span>}</span>
    <span className="wk-row-meta">
      <code className="wk-sha">{p.sha}</code>
      <span className="wk-source">{sourceWord(p.source)}</span>
      <time className="wk-updated" title={tx("Updated {time}", { time: fmtFull(p.updatedAt) })}>{ago(p.updatedAt)}</time>
    </span>
  </div>;
});
function PipelinesView({ items, prefs, setPrefs, query, openId, onOpen, onEscape, searchRef }) {
  const [cursor, setCursor] = useState(null);
  const p = { bucket: "all", refs: [], sources: [], ...prefs };
  const set = patch => setPrefs({ ...p, ...patch });
  const counts = useMemo(() => { const c = { all: items.length, running: 0, failed: 0, success: 0, other: 0 }; for (const x of items) { const b = pipeBucket(x.status); if (b in c) c[b]++; } return c; }, [items]);
  const facets = useMemo(() => {
    const tally = f => { const m = new Map(); for (const it of items) m.set(f(it), (m.get(f(it)) ?? 0) + 1); return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([v, c]) => ({ value: v, label: sourceWord(v), count: c })); };
    return { refs: tally(x => x.ref), sources: tally(x => x.source) };
  }, [items]);
  const shown = useMemo(() => items.filter(x => (p.bucket === "all" || pipeBucket(x.status) === p.bucket) && (!p.refs.length || p.refs.includes(x.ref)) && (!p.sources.length || p.sources.includes(x.source)) &&
    matchQuery(query, x.key, x.ref, x.sha, x.status, x.source, x.raw.name)), [items, p.bucket, p.refs, p.sources, query]);
  const ids = useMemo(() => shown.map(x => x.id), [shown]);
  useListKeys({ ids, cursor, setCursor, onOpen, onEscape, searchRef });
  const filtered = p.refs.length + p.sources.length > 0 || p.bucket !== "all" || !!query;
  const clear = () => set({ refs: [], sources: [], bucket: "all" });
  return <>
    <div className="wk-toolbar">
      <Tabs value={p.bucket} onChange={bucket => set({ bucket })} options={PIPE_TABS.map(([id, label]) => [id, label, null, counts[id]])} />
      <span className="wk-toolbar-sep" />
      <FilterMenu icon="branch" label="Ref" options={facets.refs} selected={p.refs} onChange={refs => set({ refs })} />
      {facets.sources.length > 1 && <FilterMenu icon="filter" label="Trigger" options={facets.sources} selected={p.sources} onChange={sources => set({ sources })} searchable={false} />}
      {filtered && !query && <button type="button" className="wk-linkbtn" onClick={clear}>{tx("Clear filters")}</button>}
      <span className="wk-toolbar-fill" />
      {shown.length !== items.length && <span className="wk-toolbar-count">{shown.length} of {items.length}</span>}
    </div>
    <div className="wk-content">
      {!shown.length ? <Empty icon="pipelines" title={filtered ? "No pipelines match" : "No pipelines yet"} action={filtered && <button type="button" className="wk-btn" onClick={clear}>{tx("Clear filters")}</button>}>{filtered ? "Try another status or search." : "Pipelines show up here once the project runs one."}</Empty>
        : <div className="wk-list" role="table" aria-label={tx("Pipelines")}>{shown.map(x => <PipeRow key={x.id} p={x} active={openId === x.id} cursor={cursor === x.id} onOpen={onOpen} />)}</div>}
    </div>
  </>;
}
function PipelineDetail({ pipe: p, view, onClose, expanded, onExpand, onAddToChat }) {
  const [pid, id] = String(p.id).split(":");
  const full = useLoad(`pipe:${p.id}:${p.status}`, () => getJson(glReq(view, `projects/${pid}/pipelines/${id}`)));
  const d = full.value ?? p.raw;
  const user = person(d.user);
  return <aside className={`wk-detail${expanded ? " expanded" : ""}`} aria-label={tx("Pipeline {key}", { key: p.key })}>
    <DetailHead url={p.url} onClose={onClose} expanded={expanded} onExpand={onExpand} onAddToChat={onAddToChat} chatText={`Pipeline ${p.key} (${p.status}) on ${p.ref}\n${p.url}`}
      crumbs={<><span>{tx("Pipeline")}</span><Icon name="chevron" size={11} /><ExtLink href={p.url}>{p.key}</ExtLink></>} />
    <div className="wk-detail-scroll">
      <div className="wk-detail-main">
        <h2 className="wk-detail-title">{d.name || (p.ref.startsWith("!") ? tx("Merge request {key}", { key: p.ref }) : p.ref)}</h2>
        <p className="wk-detail-sub"><CiBadge status={d.status ?? p.status} />{user && <><Avatar person={user} size={18} /><b>{user.name}</b></>}<span>· {sourceWord(p.source)}</span><time title={fmtFull(d.created_at)}>· {agoLong(d.created_at ?? p.updatedAt)}</time></p>
        <div className="wk-inline-props">
          <span><em>{tx("Ref")}</em>{p.ref.startsWith("!") ? <span className="wk-branch"><Icon name="mrs" size={12} /><span>{p.ref}</span></span> : <Branch name={p.ref} />}</span>
          <span><em>{tx("Commit")}</em><code className="wk-sha">{p.sha}</code></span>
          {d.duration != null && <span><em>{tx("Duration")}</em><Icon name="clock" size={13} />{fmtDuration(d.duration)}</span>}
          {d.queued_duration != null && d.queued_duration >= 1 && <span><em>{tx("Queued")}</em>{fmtDuration(d.queued_duration)}</span>}
          {d.coverage != null && <span><em>{tx("Coverage")}</em>{d.coverage}%</span>}
        </div>
        {d.yaml_errors && <ErrorBanner message={d.yaml_errors} />}
        <section className="wk-section"><h3>{tx("Jobs")}</h3><PipelineJobs view={view} pipelineId={p.id} /></section>
      </div>
    </div>
  </aside>;
}
