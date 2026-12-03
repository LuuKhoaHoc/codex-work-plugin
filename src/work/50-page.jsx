/* Work page: the shell (view list on the left, the active view on the right)
   and the dialog that edits connections and views. Views and connections are
   local settings; nothing here writes to a tracker. */

const KIND_ICON = { issues: "issues", mrs: "mrs", pipelines: "pipelines" };
const LAYOUTS = [["list", "List", "list"], ["board", "Board", "board"], ["timeline", "Timeline", "timeline"]];
const whoLabel = (v) => tx(window.OMP_WORK_VIEWS.whoOptions(v.kind, v.platform).find(([id]) => id === v.who)?.[1] ?? "");
const kindName = k => tx(window.OMP_WORK_VIEWS.KINDS[k] ?? k);

// ── Settings dialog ────────────────────────────────────────────────────────
function Field({ label, hint, children }) {
  return <label className="wk-field"><span className="wk-field-label">{tx(label)}</span>{children}{hint && <span className="wk-field-hint">{tx(hint)}</span>}</label>;
}
function ConnForm({ conn, onChange }) {
  const W = window.OMP_WORK;
  const [test, setTest] = useState(null);
  const set = patch => { setTest(null); onChange({ ...conn, ...patch }); };
  const check = async () => {
    setTest({ busy: true });
    try { setTest({ ok: tx("Signed in as {user}", { user: await W.client(conn, run).whoami() }) }); } catch (e) { setTest({ err: String(e?.message ?? e) }); }
  };
  return <>
    <Field label="Name"><input value={conn.name ?? ""} onChange={e => set({ name: e.target.value })} placeholder={tx("Company GitLab")} autoFocus /></Field>
    <div className="wk-field-row">
      <Field label="Platform"><select value={conn.platform} onChange={e => set({ platform: e.target.value, via: W.transports(e.target.value)[0].id })}>{Object.entries(W.PLATFORMS).map(([id, p]) => <option key={id} value={id}>{p.label}</option>)}</select></Field>
      <Field label="Sign-in"><select value={conn.via} onChange={e => set({ via: e.target.value })}>{W.transports(conn.platform).filter(t => !t.disabled).map(t => <option key={t.id} value={t.id}>{tx(t.label)}</option>)}</select></Field>
    </div>
    {conn.platform === "gitlab" && <Field label="Host" hint="Leave empty for gitlab.com."><input value={conn.host ?? ""} onChange={e => set({ host: e.target.value.trim() })} placeholder="gitlab.example.com" spellCheck={false} /></Field>}
    {conn.via === "token" && <Field label="Token variable" hint="The name of an environment variable. The token itself never enters this app."><input value={conn.tokenEnv ?? ""} onChange={e => set({ tokenEnv: e.target.value.trim() })} placeholder="GITLAB_TOKEN" spellCheck={false} /></Field>}
    <p className="wk-field-hint">{W.PLATFORMS[conn.platform]?.hint}</p>
    <div className="wk-test"><button type="button" className="wk-btn" onClick={check} disabled={test?.busy}>{tx(test?.busy ? "Checking…" : "Test sign-in")}</button>{test?.ok && <span className="ok"><Icon name="check" size={14} />{test.ok}</span>}{test?.err && <span className="bad">{test.err}</span>}</div>
  </>;
}
function ViewForm({ view, conns, onChange }) {
  const V = window.OMP_WORK_VIEWS;
  const conn = conns.find(c => c.id === view.connId);
  const set = patch => onChange({ ...view, ...patch });
  const resolved = useMemo(() => V.resolve(view, conns), [view, conns]);
  const places = useLoad(resolved ? `places:${view.connId}:${view.scope}` : "", () => V.loadChoices("places", resolved, run));
  const whos = conn ? V.whoOptions(view.kind, conn.platform) : [];
  const listId = `wk-places-${view.id}`;
  return <>
    <Field label="Name"><input value={view.name ?? ""} onChange={e => set({ name: e.target.value })} placeholder={tx("Team issues")} autoFocus /></Field>
    <div className="wk-field-row">
      <Field label="Connection"><select value={view.connId} onChange={e => set({ connId: e.target.value })}>{conns.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
      <Field label="Shows"><select value={view.kind} onChange={e => set({ kind: e.target.value, who: "all", scope: e.target.value === "pipelines" ? "project" : view.scope })}>{(conn ? V.kinds(conn.platform) : ["issues"]).map(k => <option key={k} value={k}>{kindName(k)}</option>)}</select></Field>
    </div>
    {conn?.platform === "linear"
      ? <Field label="Team key" hint="For example ENG."><input value={view.team ?? ""} onChange={e => set({ team: e.target.value.trim() })} list={listId} spellCheck={false} /></Field>
      : <div className="wk-field-row">
        {conn?.platform === "gitlab" && view.kind !== "pipelines" && <Field label="From"><select value={view.scope} onChange={e => set({ scope: e.target.value })}><option value="project">{tx("One project")}</option><option value="group">{tx("A group")}</option></select></Field>}
        <Field label={conn?.platform === "github" ? "Repository" : view.scope === "group" ? "Group path" : "Project path"}><input value={view.project ?? ""} onChange={e => set({ project: e.target.value.trim() })} list={listId} placeholder={conn?.platform === "github" ? "owner/name" : view.scope === "group" ? "company/erp" : "group/project"} spellCheck={false} /></Field>
      </div>}
    <datalist id={listId}>{(places.value ?? []).map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</datalist>
    {whos.length > 0 && <Field label="Whose"><select value={view.who} onChange={e => set({ who: e.target.value })}>{whos.map(([id, label]) => <option key={id} value={id}>{tx(label)}</option>)}</select></Field>}
    {view.who === "team" && whos.length > 0 && <Field label="Team members" hint="Usernames, separated by commas."><input value={view.members ?? ""} onChange={e => set({ members: e.target.value })} placeholder="ana, bao, chi" spellCheck={false} /></Field>}
    {view.kind === "issues" && conn?.platform !== "linear" && <Field label="Status labels" hint="Optional. The order of the labels that act as statuses, e.g. STATUS::TODO, STATUS::DOING."><input value={view.columns ?? ""} onChange={e => set({ columns: e.target.value })} spellCheck={false} /></Field>}
    {view.kind === "pipelines" && <Field label="Branch" hint="Optional: only this ref."><input value={view.branch ?? ""} onChange={e => set({ branch: e.target.value.trim() })} placeholder="main" spellCheck={false} /></Field>}
  </>;
}
/** `target`: { type: "view" | "conn", id? } — id absent: a new one. */
function SettingsDialog({ config, target, onSave, onClose }) {
  const ref = useRef(null);
  const isView = target.type === "view";
  const [draft, setDraft] = useState(() => {
    const found = (isView ? config.views : config.conns).find(x => x.id === target.id);
    if (found) return { ...found };
    return isView
      ? { id: uid("v"), connId: config.conns[0]?.id ?? "", name: "", kind: "issues", project: "", scope: "project", who: "all", members: "", columns: "", team: "", branch: "" }
      : { id: uid("c"), name: "", platform: "gitlab", via: "cli", host: "", tokenEnv: "" };
  });
  const [asked, setAsked] = useState(false);
  useEffect(() => { ref.current?.showModal(); }, []);
  const existing = !!target.id;
  const problems = isView ? window.OMP_WORK_VIEWS.validateView(draft, config.conns.find(c => c.id === draft.connId)) : window.OMP_WORK.validate(draft);
  const save = e => {
    e.preventDefault();
    if (problems.length) return;
    const key = isView ? "views" : "conns";
    const list = existing ? config[key].map(x => (x.id === draft.id ? draft : x)) : [...config[key], draft];
    onSave({ ...config, [key]: list }, isView ? draft.id : null);
  };
  const remove = () => {
    if (!asked) { setAsked(true); return; }
    onSave(isView ? { ...config, views: config.views.filter(v => v.id !== draft.id) }
      : { conns: config.conns.filter(c => c.id !== draft.id), views: config.views.filter(v => v.connId !== draft.id) }, null);
  };
  const orphaned = !isView && existing ? config.views.filter(v => v.connId === draft.id).length : 0;
  return <dialog ref={ref} className="wk-dialog" onClose={onClose} aria-labelledby="wk-dialog-title">
    <form onSubmit={save}>
      <header><h2 id="wk-dialog-title">{tx(existing ? (isView ? "Edit view" : "Edit connection") : (isView ? "New view" : "New connection"))}</h2><IconButton icon="close" label="Close" onClick={onClose} /></header>
      <div className="wk-dialog-body">
        {isView ? <ViewForm view={draft} conns={config.conns} onChange={setDraft} /> : <ConnForm conn={draft} onChange={setDraft} />}
        {problems.length > 0 && <ul className="wk-problems">{problems.map(x => <li key={x}>{tx(x)}</li>)}</ul>}
      </div>
      <footer>
        {existing && <button type="button" className="wk-btn danger" onClick={remove}>{asked ? (orphaned ? tx("Remove it and its {n} views", { n: orphaned }) : tx("Really remove")) : tx("Remove")}</button>}
        <span className="wk-toolbar-fill" />
        <button type="button" className="wk-btn" onClick={onClose}>{tx("Cancel")}</button>
        <button type="submit" className="wk-btn primary" disabled={problems.length > 0}>{tx("Save")}</button>
      </footer>
    </form>
  </dialog>;
}

// ── Sidebar ────────────────────────────────────────────────────────────────
function SideItem({ view, resolved, active, onPick }) {
  const items = useCached(viewKey(resolved));
  let badge = null;
  if (items && view.kind === "issues") badge = items.filter(i => !i.closed).length;
  else if (items && view.kind === "mrs") badge = items.length;
  const last = items && view.kind === "pipelines" ? items[0] : null;
  return <button type="button" className={`wk-side-item${active ? " on" : ""}`} aria-current={active ? "page" : undefined} onClick={() => onPick(view.id)} title={view.project || view.team || view.name}>
    <Icon name={KIND_ICON[view.kind]} /><span className="wk-side-name">{view.name}</span>
    {last ? <CiIcon status={last.status} size={14} /> : badge != null && <span className="wk-side-count">{badge}</span>}
  </button>;
}
function ConnRow({ conn, onEdit }) {
  const me = useLoad(`me:${conn.id}:${conn.via}:${conn.host}:${conn.tokenEnv}`, () => window.OMP_WORK.client(conn, run).whoami());
  return <button type="button" className="wk-side-conn" onClick={() => onEdit(conn.id)} title={tx("Edit connection")}>
    <i className={`wk-tone-dot ${me.error ? "bad" : me.value ? "ok" : "idle"}`} />
    <span className="wk-side-name">{conn.name}</span>
    <span className="wk-side-sub">{me.error ? tx("sign-in failed") : me.value ? `@${me.value}` : "…"}</span>
  </button>;
}

// ── Page ───────────────────────────────────────────────────────────────────
function WorkPage({ onAddToChat }) {
  const [config, setConfig] = useState(loadConfig);
  const [activeId, setActiveId] = useState(() => localStorage.getItem(K_ACTIVE) ?? "");
  const [allPrefs, setAllPrefs] = useState(() => readLs(K_PREFS, {}));
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);
  const [dialog, setDialog] = useState(null);
  const searchRef = useRef(null);
  const pageRef = useRef(null);
  const [narrow, setNarrow] = useState(false);   // beside Codex's browser pane: the view list folds into the title
  const V = window.OMP_WORK_VIEWS;
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 900));
    ro.observe(pageRef.current);
    return () => ro.disconnect();
  }, []);

  const view = config.views.find(v => v.id === activeId) ?? config.views[0] ?? null;
  const resolved = useMemo(() => (view ? V.resolve(view, config.conns) : null), [view, config.conns]);
  const key = viewKey(resolved);
  const data = useLoad(key, () => loadView(resolved), 120000);
  const items = data.value ?? [];
  const colorsKey = resolved && resolved.kind !== "pipelines" ? `labels:${resolved.connId}:${resolved.scope}:${resolved.project}` : "";
  const colors = useLoad(colorsKey, () => loadLabelColors(resolved));
  const colorMap = useMemo(() => colors.value ?? new Map(), [colors.value]);

  const prefs = allPrefs[view?.id] ?? {};
  const setPrefs = useCallback(p => setAllPrefs(all => { const next = { ...all, [view.id]: p }; writeLs(K_PREFS, next); return next; }), [view?.id]);
  const expanded = !!allPrefs._expanded;
  const setExpanded = v => setAllPrefs(all => { const next = { ...all, _expanded: v }; writeLs(K_PREFS, next); return next; });

  const pick = id => { setActiveId(id); localStorage.setItem(K_ACTIVE, id); setOpenId(null); setQuery(""); };
  const saveConfig = (next, viewId) => {
    writeLs(K_CONNS, next.conns); writeLs(K_VIEWS, next.views); setConfig(next); setDialog(null);
    if (viewId) pick(viewId);
  };
  // Fill the other views' counts once the one on screen is in.
  useEffect(() => {
    if (!data.value) return;
    let stop = false;
    (async () => { for (const v of config.views) { if (stop) return; const r = V.resolve(v, config.conns); if (r && v.id !== view?.id) await prefetch(viewKey(r), () => loadView(r)); } })();
    return () => { stop = true; };
  }, [!!data.value, config]);

  const open = openId ? items.find(i => i.id === openId) ?? null : null;
  const closeDetail = useCallback(() => setOpenId(null), []);
  const addToChat = onAddToChat ? text => onAddToChat(text) : null;
  const layout = prefs.layout ?? "list";
  const byKind = ["issues", "mrs", "pipelines"].map(k => [k, config.views.filter(v => v.kind === k)]).filter(([, vs]) => vs.length);
  const url = resolved ? trackerUrl(resolved) : null;
  // Shift/Ctrl/Cmd+click on any tracker link: the system browser instead of Codex's.
  const linkClick = e => {
    const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
    if (!a || !/^https?:/.test(a.href)) return;
    if (e.shiftKey || e.ctrlKey || e.metaKey) { e.preventDefault(); openUrl(a.href, true); }
    else window.__cdxTabs.showBrowser?.();
  };
  // The host marks the page while it shares the window with Codex's browser pane.
  const [split, setSplit] = useState(false);
  useEffect(() => {
    const host = document.getElementById("cdx-work"); if (!host) return undefined;
    const read = () => setSplit(host.hasAttribute("data-split"));
    const mo = new MutationObserver(read); mo.observe(host, { attributes: true, attributeFilter: ["data-split"] }); read();
    return () => mo.disconnect();
  }, []);
  const viewProps = { view: resolved, items, prefs, setPrefs, query, openId, onOpen: setOpenId, onEscape: closeDetail, searchRef };
  const detailProps = { view: resolved, onClose: closeDetail, expanded, onExpand: () => setExpanded(!expanded), onAddToChat: addToChat };

  return <LabelColors.Provider value={colorMap}>
    <div className={`wk-page${narrow ? " no-side" : ""}`} ref={pageRef} onClickCapture={linkClick}>
      <nav className="wk-side" aria-label={tx("Work views")}>
        <header className="wk-side-head"><h1>{tx("Work")}</h1><IconButton icon="plus" label="New view" onClick={() => setDialog({ type: config.conns.length ? "view" : "conn" })} /></header>
        <div className="wk-side-scroll">
          {byKind.map(([k, vs]) => <section key={k}>
            <h2 className="wk-side-label">{kindName(k)}</h2>
            {vs.map(v => <SideItem key={v.id} view={v} resolved={V.resolve(v, config.conns)} active={v.id === view?.id} onPick={pick} />)}
          </section>)}
          {!config.views.length && <p className="wk-side-empty">{tx("No views yet.")}</p>}
        </div>
        <footer className="wk-side-foot">
          <h2 className="wk-side-label">{tx("Connections")}</h2>
          {config.conns.map(c => <ConnRow key={c.id} conn={c} onEdit={id => setDialog({ type: "conn", id })} />)}
          <button type="button" className="wk-side-item" onClick={() => setDialog({ type: "conn" })}><Icon name="plus" /><span className="wk-side-name">{tx("Add connection")}</span></button>
        </footer>
      </nav>
      <main className="wk-main">
        {!resolved ? <Empty icon="issues" title={config.conns.length ? "Add your first view" : "Connect a tracker"}
          action={<button type="button" className="wk-btn primary" onClick={() => setDialog({ type: config.conns.length ? "view" : "conn" })}>{tx(config.conns.length ? "New view" : "Add connection")}</button>}>
          {config.conns.length ? "A view is a saved list: a team's issues, a project's merge requests or its pipelines." : "Work reads issues, merge requests and pipelines from GitLab, GitHub or Linear. It never changes them."}
        </Empty> : <>
          <header className="wk-head">
            <div className="wk-head-title">
              <Popover className="wk-viewpick" button={({ open: o, toggle }) => <button type="button" className="wk-head-name" aria-expanded={o} onClick={toggle}><h1>{view.name}</h1><Icon name="down" size={12} /></button>}>
                {close => <>
                  {config.views.map(v => <MenuItem key={v.id} icon={<Icon name={KIND_ICON[v.kind]} size={14} />} checked={v.id === view.id} onClick={() => { pick(v.id); close(); }}>{v.name}</MenuItem>)}
                  <div className="wk-menu-foot"><MenuItem icon={<Icon name="plus" size={14} />} onClick={() => { setDialog({ type: "view" }); close(); }}>New view</MenuItem></div>
                </>}
              </Popover>
              <span className="wk-head-sub">{[resolved.project || resolved.team, whoLabel(resolved)].filter(Boolean).join(" · ")}</span>
            </div>
            <div className="wk-head-actions">
              {resolved.kind === "issues" && <Tabs value={layout} onChange={l => setPrefs({ ...prefs, layout: l })} options={LAYOUTS} />}
              <Search value={query} onChange={setQuery} placeholder={tx("Search {what}", { what: kindName(resolved.kind).toLowerCase() })} inputRef={searchRef} />
              <span className="wk-synced" title={data.at ? tx("Loaded {time}", { time: fmtFull(data.at) }) : ""}>{data.loading ? tx("Syncing…") : data.at ? tx("Synced {time}", { time: agoLong(new Date(data.at).toISOString()) }) : ""}</span>
              <IconButton icon="refresh" label="Refresh" onClick={data.reload} spin={data.loading} />
              {url && <IconButton icon="external" label="Open this list in the tracker" onClick={e => openUrl(url, e.shiftKey || e.ctrlKey || e.metaKey)} />}
              <IconButton icon="edit" label="Edit view" onClick={() => setDialog({ type: "view", id: view.id })} />
              {split && <IconButton icon="expand" label="Use the full page (covers the browser pane)" act="full-page" onClick={() => window.__cdxTabs.fullPage?.()} />}
            </div>
          </header>
          <ErrorBanner message={data.error} onRetry={data.reload} />
          <ViewBoundary key={key}><div className={`wk-body${open ? " has-detail" : ""}${open && expanded ? " detail-full" : ""}`}>
            <div className="wk-pane">
              {!data.value ? (data.error ? null : <Skeleton rows={12} />)
                : resolved.kind === "issues" ? <IssuesView {...viewProps} />
                : resolved.kind === "mrs" ? <MrsView {...viewProps} />
                : <PipelinesView {...viewProps} />}
            </div>
            {open && (resolved.kind === "issues" ? <IssueDetail key={open.id} issue={open} {...detailProps} />
              : resolved.kind === "mrs" ? <MrDetail key={open.id} mr={open} {...detailProps} />
              : <PipelineDetail key={open.id} pipe={open} {...detailProps} />)}
          </div></ViewBoundary>
        </>}
      </main>
      {dialog && <SettingsDialog config={config} target={dialog} onSave={saveConfig} onClose={() => setDialog(null)} />}
    </div>
  </LabelColors.Provider>;
}
window.__cdxPanels.register("work", WorkPage);
