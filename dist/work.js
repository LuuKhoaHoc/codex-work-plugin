(function(){

;(function(){
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(_typeof(e) + " is not iterable"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var _window$__cdxKit = window.__cdxKit,
  useState = _window$__cdxKit.useState,
  useEffect = _window$__cdxKit.useEffect,
  useLayoutEffect = _window$__cdxKit.useLayoutEffect,
  useMemo = _window$__cdxKit.useMemo,
  useRef = _window$__cdxKit.useRef,
  useCallback = _window$__cdxKit.useCallback,
  invoke = _window$__cdxKit.invoke,
  tx = _window$__cdxKit.tx,
  intlLocale = _window$__cdxKit.intlLocale,
  WRITE_ARGS = _window$__cdxKit.WRITE_ARGS,
  readsOnly = _window$__cdxKit.readsOnly,
  run = _window$__cdxKit.run,
  getJson = _window$__cdxKit.getJson,
  glReq = _window$__cdxKit.glReq,
  enc = _window$__cdxKit.enc,
  K_CONNS = _window$__cdxKit.K_CONNS,
  K_VIEWS = _window$__cdxKit.K_VIEWS,
  K_ACTIVE = _window$__cdxKit.K_ACTIVE,
  K_PREFS = _window$__cdxKit.K_PREFS,
  readLs = _window$__cdxKit.readLs,
  writeLs = _window$__cdxKit.writeLs,
  loadConfig = _window$__cdxKit.loadConfig,
  uid = _window$__cdxKit.uid,
  DAY = _window$__cdxKit.DAY,
  startOfDay = _window$__cdxKit.startOfDay,
  ago = _window$__cdxKit.ago,
  agoLong = _window$__cdxKit.agoLong,
  fmtDate = _window$__cdxKit.fmtDate,
  fmtFull = _window$__cdxKit.fmtFull,
  dueInfo = _window$__cdxKit.dueInfo,
  fmtDuration = _window$__cdxKit.fmtDuration,
  SMALL = _window$__cdxKit.SMALL,
  pretty = _window$__cdxKit.pretty,
  splitLabel = _window$__cdxKit.splitLabel,
  isScope = _window$__cdxKit.isScope,
  RE_STATUS = _window$__cdxKit.RE_STATUS,
  RE_PRIORITY = _window$__cdxKit.RE_PRIORITY,
  KIND_ORDER = _window$__cdxKit.KIND_ORDER,
  statusKind = _window$__cdxKit.statusKind,
  LINEAR_KIND = _window$__cdxKit.LINEAR_KIND,
  PRIORITIES = _window$__cdxKit.PRIORITIES,
  priorityOf = _window$__cdxKit.priorityOf,
  person = _window$__cdxKit.person,
  hue = _window$__cdxKit.hue,
  initials = _window$__cdxKit.initials,
  readIssue = _window$__cdxKit.readIssue,
  GROUPS = _window$__cdxKit.GROUPS,
  SORTS = _window$__cdxKit.SORTS,
  cmp = _window$__cdxKit.cmp,
  labelScopes = _window$__cdxKit.labelScopes,
  groupIssues = _window$__cdxKit.groupIssues,
  matchQuery = _window$__cdxKit.matchQuery,
  MD_TAGS = _window$__cdxKit.MD_TAGS,
  MD_DROP = _window$__cdxKit.MD_DROP,
  refUrl = _window$__cdxKit.refUrl,
  REF_RE = _window$__cdxKit.REF_RE,
  linkRefs = _window$__cdxKit.linkRefs,
  renderMarkdown = _window$__cdxKit.renderMarkdown,
  openUrl = _window$__cdxKit.openUrl,
  copyText = _window$__cdxKit.copyText,
  viewKey = _window$__cdxKit.viewKey,
  readMr = _window$__cdxKit.readMr,
  loadView = _window$__cdxKit.loadView,
  _projNames = _window$__cdxKit._projNames,
  projectNames = _window$__cdxKit.projectNames,
  named = _window$__cdxKit.named,
  attachPipelines = _window$__cdxKit.attachPipelines,
  trackerUrl = _window$__cdxKit.trackerUrl,
  loadLabelColors = _window$__cdxKit.loadLabelColors,
  _cache = _window$__cdxKit._cache,
  _subs = _window$__cdxKit._subs,
  _put = _window$__cdxKit._put,
  _subscribe = _window$__cdxKit._subscribe,
  useCached = _window$__cdxKit.useCached,
  prefetch = _window$__cdxKit.prefetch,
  useLoad = _window$__cdxKit.useLoad,
  ICONS = _window$__cdxKit.ICONS,
  Icon = _window$__cdxKit.Icon,
  KIND_FILL = _window$__cdxKit.KIND_FILL,
  StatusIcon = _window$__cdxKit.StatusIcon,
  PriorityIcon = _window$__cdxKit.PriorityIcon,
  Avatar = _window$__cdxKit.Avatar,
  AvatarStack = _window$__cdxKit.AvatarStack,
  TitleText = _window$__cdxKit.TitleText,
  LabelColors = _window$__cdxKit.LabelColors,
  Label = _window$__cdxKit.Label,
  Labels = _window$__cdxKit.Labels,
  IconButton = _window$__cdxKit.IconButton,
  Tabs = _window$__cdxKit.Tabs,
  Popover = _window$__cdxKit.Popover,
  MenuItem = _window$__cdxKit.MenuItem,
  FilterMenu = _window$__cdxKit.FilterMenu,
  Search = _window$__cdxKit.Search,
  Empty = _window$__cdxKit.Empty,
  ViewBoundary = _window$__cdxKit.ViewBoundary,
  ErrorBanner = _window$__cdxKit.ErrorBanner,
  Skeleton = _window$__cdxKit.Skeleton,
  Markdown = _window$__cdxKit.Markdown,
  ExtLink = _window$__cdxKit.ExtLink,
  DueChip = _window$__cdxKit.DueChip;
/* work/30-issues.jsx */
/* Work page: issues as a list, a board or a timeline, and one issue in detail. */

/** Keyboard for a list: j/k or arrows move, Enter opens, "/" searches, Esc closes. */
function useListKeys(_ref) {
  var ids = _ref.ids,
    cursor = _ref.cursor,
    setCursor = _ref.setCursor,
    onOpen = _ref.onOpen,
    onEscape = _ref.onEscape,
    searchRef = _ref.searchRef;
  var st = useRef(null);
  st.current = {
    ids: ids,
    cursor: cursor,
    onOpen: onOpen,
    onEscape: onEscape
  };
  useEffect(function () {
    var key = function key(e) {
      var _searchRef$current, _s$onEscape;
      var page = document.getElementById("cdx-work");
      if (!page || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("#cdx-work dialog[open], #cdx-work .wk-menu")) return;
      var t = e.target,
        typing = t instanceof Element && (t.matches("input, textarea, select") || t.isContentEditable);
      if (typing && !page.contains(t)) return; // the chat composer keeps its own keys
      var s = st.current;
      if (typing) {
        if (e.key === "Escape") {
          t.blur();
          e.stopPropagation();
        }
        return;
      }
      var move = function move(d) {
        if (!s.ids.length) return;
        var i = Math.max(0, Math.min(s.ids.length - 1, (s.ids.indexOf(s.cursor) === -1 ? d > 0 ? -1 : 0 : s.ids.indexOf(s.cursor)) + d));
        setCursor(s.ids[i]);
        requestAnimationFrame(function () {
          var _page$querySelector;
          return (_page$querySelector = page.querySelector("[data-row=\"".concat(CSS.escape(s.ids[i]), "\"]"))) === null || _page$querySelector === void 0 ? void 0 : _page$querySelector.scrollIntoView({
            block: "nearest"
          });
        });
      };
      if (e.key === "j" || e.key === "ArrowDown") move(1);else if (e.key === "k" || e.key === "ArrowUp") move(-1);else if (e.key === "Enter" && s.cursor) s.onOpen(s.cursor);else if (e.key === "/") (_searchRef$current = searchRef.current) === null || _searchRef$current === void 0 || _searchRef$current.focus();else if (e.key === "Escape") (_s$onEscape = s.onEscape) === null || _s$onEscape === void 0 || _s$onEscape.call(s);else return;
      e.preventDefault();
      e.stopPropagation();
    };
    document.addEventListener("keydown", key, true);
    return function () {
      return document.removeEventListener("keydown", key, true);
    };
  }, [setCursor, searchRef]);
}
function GroupGlyph(_ref2) {
  var _colors$get;
  var g = _ref2.g,
    by = _ref2.by;
  var colors = React.useContext(LabelColors);
  if (by === "status") return /*#__PURE__*/React.createElement(StatusIcon, {
    kind: g.kind,
    color: g.label ? colors.get(g.label) : undefined
  });
  if (by === "priority") return /*#__PURE__*/React.createElement(PriorityIcon, {
    level: g.level
  });
  if (by === "assignee") return g.person ? /*#__PURE__*/React.createElement(Avatar, {
    person: g.person,
    size: 18
  }) : /*#__PURE__*/React.createElement(Icon, {
    name: "user",
    size: 14
  });
  if (by === "milestone") return /*#__PURE__*/React.createElement(Icon, {
    name: "milestone",
    size: 14
  });
  if (by.startsWith("label:") && g.label) return /*#__PURE__*/React.createElement("i", {
    className: "wk-label-dot",
    style: {
      background: (_colors$get = colors.get(g.label)) !== null && _colors$get !== void 0 ? _colors$get : "hsl(".concat(hue(g.label), " 45% 55%)")
    }
  });
  return /*#__PURE__*/React.createElement(Icon, {
    name: by === "project" ? "file" : "issues",
    size: 14
  });
}

// ── List ───────────────────────────────────────────────────────────────────
/** Which optional columns a list needs: a column nobody fills is left out. */
var listCols = function listCols(items) {
  return {
    // A column almost every row leaves blank is noise: comments show once a fair share of rows have some.
    tasks: items.some(function (i) {
      return i.tasks;
    }),
    due: items.some(function (i) {
      return i.due;
    }),
    comments: items.filter(function (i) {
      return i.comments > 0;
    }).length >= Math.max(1, items.length * 0.15),
    milestone: items.some(function (i) {
      return i.milestone;
    }),
    people: items.some(function (i) {
      return i.people.length;
    })
  };
};
// Every row lays its details out in the same fixed slots, so they read as columns.
var IssueRow = React.memo(function IssueRow(_ref3) {
  var it = _ref3.it,
    active = _ref3.active,
    cursor = _ref3.cursor,
    onOpen = _ref3.onOpen,
    showRepo = _ref3.showRepo,
    cols = _ref3.cols;
  var colors = React.useContext(LabelColors);
  return /*#__PURE__*/React.createElement("div", {
    role: "row",
    tabIndex: -1,
    "data-row": it.id,
    className: "wk-row".concat(active ? " active" : "").concat(cursor ? " cursor" : "").concat(it.closed ? " closed" : ""),
    onClick: function onClick() {
      return onOpen(it.id);
    }
  }, /*#__PURE__*/React.createElement(PriorityIcon, {
    level: it.priority
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-key"
  }, it.number != null ? "#".concat(it.number) : it.key), /*#__PURE__*/React.createElement(StatusIcon, {
    kind: it.status.kind,
    color: it.status.label ? colors.get(it.status.label) : undefined,
    title: tx(it.status.name)
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-title",
    title: it.title
  }, it.confidential && /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 13
  }), /*#__PURE__*/React.createElement(TitleText, {
    text: it.title
  })), /*#__PURE__*/React.createElement("span", {
    className: "wk-row-meta"
  }, /*#__PURE__*/React.createElement(Labels, {
    names: it.tags,
    max: 2
  }), showRepo && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-repo",
    title: it.repo
  }, it.repo), cols.milestone && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-ms",
    title: it.milestone ? tx("Milestone: {name}", {
      name: it.milestone.title
    }) : undefined
  }, it.milestone && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "milestone",
    size: 13
  }), it.milestone.title)), cols.tasks && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-num",
    title: it.tasks ? "".concat(it.tasks.completed_count, " of ").concat(it.tasks.count, " tasks done") : undefined
  }, it.tasks && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "tasks",
    size: 13
  }), it.tasks.completed_count, "/", it.tasks.count)), cols.comments && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-count",
    title: it.comments ? "".concat(it.comments, " comments") : undefined
  }, it.comments > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "comment",
    size: 13
  }), it.comments)), cols.due && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-due"
  }, /*#__PURE__*/React.createElement(DueChip, {
    due: it.due,
    closed: it.closed
  })), cols.people && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-people"
  }, /*#__PURE__*/React.createElement(AvatarStack, {
    people: it.people,
    max: 2
  })), /*#__PURE__*/React.createElement("time", {
    className: "wk-updated",
    title: tx("Updated {time}", {
      time: fmtFull(it.updatedAt)
    })
  }, ago(it.updatedAt))));
});
function IssueList(_ref4) {
  var groups = _ref4.groups,
    by = _ref4.by,
    collapsed = _ref4.collapsed,
    onToggle = _ref4.onToggle,
    openId = _ref4.openId,
    cursor = _ref4.cursor,
    onOpen = _ref4.onOpen,
    showRepo = _ref4.showRepo;
  // One width for the id column, so statuses and titles line up down the list.
  var keyW = useMemo(function () {
    return Math.min(14, groups.reduce(function (n, g) {
      return g.items.reduce(function (m, it) {
        return Math.max(m, (it.number != null ? "#".concat(it.number) : String(it.key)).length);
      }, n);
    }, 3));
  }, [groups]);
  var cols = useMemo(function () {
    return listCols(groups.flatMap(function (g) {
      return g.items;
    }));
  }, [groups]);
  return /*#__PURE__*/React.createElement("div", {
    className: "wk-list",
    role: "table",
    "aria-label": tx("Issues"),
    style: {
      "--key-w": "".concat(keyW + 0.5, "ch")
    }
  }, groups.map(function (g) {
    var shut = collapsed.includes(g.key);
    return /*#__PURE__*/React.createElement("section", {
      key: g.key,
      className: "wk-group"
    }, by !== "none" && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "wk-group-head",
      "aria-expanded": !shut,
      onClick: function onClick() {
        return onToggle(g.key);
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevron",
      size: 12,
      className: "wk-caret".concat(shut ? "" : " open")
    }), /*#__PURE__*/React.createElement(GroupGlyph, {
      g: g,
      by: by
    }), /*#__PURE__*/React.createElement("span", {
      className: "wk-group-name"
    }, g.name), /*#__PURE__*/React.createElement("span", {
      className: "wk-group-count"
    }, g.items.length)), !shut && g.items.map(function (it) {
      return /*#__PURE__*/React.createElement(IssueRow, {
        key: "".concat(g.key, ":").concat(it.id),
        it: it,
        active: openId === it.id,
        cursor: cursor === it.id,
        onOpen: onOpen,
        showRepo: showRepo && by !== "project",
        cols: cols
      });
    }));
  }));
}

// ── Board ──────────────────────────────────────────────────────────────────
var CARD_PAGE = 50;
function BoardColumn(_ref5) {
  var g = _ref5.g,
    by = _ref5.by,
    openId = _ref5.openId,
    onOpen = _ref5.onOpen,
    showRepo = _ref5.showRepo;
  var _useState = useState(CARD_PAGE),
    _useState2 = _slicedToArray(_useState, 2),
    limit = _useState2[0],
    setLimit = _useState2[1];
  var colors = React.useContext(LabelColors);
  return /*#__PURE__*/React.createElement("section", {
    className: "wk-col",
    "aria-label": g.name
  }, /*#__PURE__*/React.createElement("header", {
    className: "wk-col-head"
  }, /*#__PURE__*/React.createElement(GroupGlyph, {
    g: g,
    by: by
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-group-name"
  }, g.name), /*#__PURE__*/React.createElement("span", {
    className: "wk-group-count"
  }, g.items.length)), /*#__PURE__*/React.createElement("div", {
    className: "wk-col-body"
  }, g.items.slice(0, limit).map(function (it) {
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      key: it.id,
      "data-row": it.id,
      className: "wk-card".concat(openId === it.id ? " active" : ""),
      onClick: function onClick() {
        return onOpen(it.id);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "wk-card-top"
    }, by !== "status" && /*#__PURE__*/React.createElement(StatusIcon, {
      kind: it.status.kind,
      color: it.status.label ? colors.get(it.status.label) : undefined,
      title: tx(it.status.name)
    }), /*#__PURE__*/React.createElement("span", {
      className: "wk-key"
    }, showRepo && it.repo ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "wk-key-repo"
    }, it.repo), "#", it.number) : it.key), /*#__PURE__*/React.createElement(AvatarStack, {
      people: it.people,
      max: 2,
      size: 20
    })), /*#__PURE__*/React.createElement("span", {
      className: "wk-card-title"
    }, /*#__PURE__*/React.createElement(TitleText, {
      text: it.title
    })), it.tags.length > 0 && /*#__PURE__*/React.createElement(Labels, {
      names: it.tags,
      max: 2
    }), /*#__PURE__*/React.createElement("span", {
      className: "wk-card-foot"
    }, /*#__PURE__*/React.createElement(PriorityIcon, {
      level: it.priority
    }), /*#__PURE__*/React.createElement(DueChip, {
      due: it.due,
      closed: it.closed
    }), it.tasks && /*#__PURE__*/React.createElement("span", {
      className: "wk-meta-num"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "tasks",
      size: 13
    }), it.tasks.completed_count, "/", it.tasks.count), it.comments > 0 && /*#__PURE__*/React.createElement("span", {
      className: "wk-meta-num"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "comment",
      size: 13
    }), it.comments), /*#__PURE__*/React.createElement("time", {
      className: "wk-updated"
    }, ago(it.updatedAt))));
  }), g.items.length > limit && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-more",
    onClick: function onClick() {
      return setLimit(function (l) {
        return l + CARD_PAGE;
      });
    }
  }, "Show ", Math.min(CARD_PAGE, g.items.length - limit), " more")));
}
function IssueBoard(_ref6) {
  var groups = _ref6.groups,
    by = _ref6.by,
    openId = _ref6.openId,
    onOpen = _ref6.onOpen,
    showRepo = _ref6.showRepo;
  return /*#__PURE__*/React.createElement("div", {
    className: "wk-board"
  }, groups.map(function (g) {
    return /*#__PURE__*/React.createElement(BoardColumn, {
      key: g.key,
      g: g,
      by: by,
      openId: openId,
      onOpen: onOpen,
      showRepo: showRepo
    });
  }));
}

// ── Timeline ───────────────────────────────────────────────────────────────
var ZOOMS = {
  week: 22,
  month: 8,
  quarter: 3
}; // px per day
function IssueTimeline(_ref7) {
  var _ZOOMS$zoom;
  var groups = _ref7.groups,
    by = _ref7.by,
    openId = _ref7.openId,
    onOpen = _ref7.onOpen,
    zoom = _ref7.zoom,
    showRepo = _ref7.showRepo;
  var px = (_ZOOMS$zoom = ZOOMS[zoom]) !== null && _ZOOMS$zoom !== void 0 ? _ZOOMS$zoom : ZOOMS.month;
  var scroller = useRef(null);
  var today = startOfDay(new Date());
  // A bar runs from its start date (or the day it was opened) to its due date.
  var span = function span(it) {
    var _it$milestone, _it$createdAt;
    var end = it.due ? startOfDay("".concat(it.due, "T00:00:00")) : (_it$milestone = it.milestone) !== null && _it$milestone !== void 0 && _it$milestone.due ? startOfDay("".concat(it.milestone.due, "T00:00:00")) : null;
    if (!end) return null;
    var start = startOfDay(it.start ? "".concat(it.start, "T00:00:00") : (_it$createdAt = it.createdAt) !== null && _it$createdAt !== void 0 ? _it$createdAt : end);
    if (start > end) start = new Date(end.getTime() - 2 * DAY);
    return {
      start: start,
      end: end
    };
  };
  var rows = useMemo(function () {
    return groups.map(function (g) {
      return _objectSpread(_objectSpread({}, g), {}, {
        rows: g.items.map(function (it) {
          return {
            it: it,
            s: span(it)
          };
        }).filter(function (r) {
          return r.s;
        })
      });
    }).filter(function (g) {
      return g.rows.length;
    });
  }, [groups]);
  var undated = useMemo(function () {
    return groups.reduce(function (n, g) {
      return n + g.items.filter(function (it) {
        return !span(it);
      }).length;
    }, 0);
  }, [groups]);
  var _useMemo = useMemo(function () {
      var lo = today.getTime(),
        hi = today.getTime();
      var _iterator = _createForOfIteratorHelper(rows),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var g = _step.value;
          var _iterator2 = _createForOfIteratorHelper(g.rows),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var r = _step2.value;
              lo = Math.min(lo, r.s.start.getTime());
              hi = Math.max(hi, r.s.end.getTime());
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      lo = Math.max(lo, today.getTime() - 120 * DAY); // old tickets start off-screen, not a year to the left
      var a = new Date(lo - 10 * DAY);
      a.setDate(1);
      var b = new Date(hi + 21 * DAY);
      // At least a screen and a half wide, so "today" can sit a third of the way in at any zoom.
      return {
        min: startOfDay(a),
        days: Math.max(Math.ceil(2600 / px), Math.round((startOfDay(b) - startOfDay(a)) / DAY))
      };
    }, [rows, px]),
    min = _useMemo.min,
    days = _useMemo.days;
  var x = function x(d) {
    return Math.round((d - min) / DAY * px);
  };
  var width = days * px;
  var months = useMemo(function () {
    var out = [];
    var c = new Date(min);
    while ((c - min) / DAY < days) {
      var next = new Date(c.getFullYear(), c.getMonth() + 1, 1);
      out.push({
        label: c.toLocaleDateString(intlLocale(), {
          month: "long",
          year: "numeric"
        }),
        left: x(c),
        width: Math.min(x(next), width) - x(c)
      });
      c.setTime(next.getTime());
    }
    return out;
  }, [min, days, px]);
  var ticks = useMemo(function () {
    var out = [];
    var c = new Date(min);
    c.setDate(c.getDate() + (8 - c.getDay()) % 7); // Mondays
    var step = zoom === "quarter" ? 14 : 7;
    while ((c - min) / DAY < days) {
      out.push({
        left: x(c),
        label: c.getDate()
      });
      c.setDate(c.getDate() + step);
    }
    return out;
  }, [min, days, px, zoom]);
  var toToday = useCallback(function () {
    var el = scroller.current;
    if (el) el.scrollLeft = Math.max(0, x(today) - (el.clientWidth - 320) / 3);
  }, [min, px]);
  useLayoutEffect(toToday, [toToday]);
  if (!rows.length) return /*#__PURE__*/React.createElement(Empty, {
    icon: "timeline",
    title: "Nothing to plot"
  }, tx("None of these issues has a due date or a dated milestone."));
  return /*#__PURE__*/React.createElement("div", {
    className: "wk-tl",
    ref: scroller,
    style: {
      "--tl-w": "".concat(width, "px")
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-tl-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-tl-corner"
  }, /*#__PURE__*/React.createElement("span", null, tx("Issue")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-chipbtn",
    onClick: toToday,
    title: tx("Scroll to today")
  }, tx("Today"))), /*#__PURE__*/React.createElement("div", {
    className: "wk-tl-scale"
  }, /*#__PURE__*/React.createElement("i", {
    className: "wk-tl-now",
    style: {
      left: x(today) + px / 2
    },
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "wk-tl-months"
  }, months.map(function (m, i) {
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        left: m.left,
        width: m.width
      }
    }, /*#__PURE__*/React.createElement("b", null, m.label));
  })), /*#__PURE__*/React.createElement("div", {
    className: "wk-tl-ticks"
  }, ticks.map(function (t, i) {
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        left: t.left
      }
    }, t.label);
  })))), /*#__PURE__*/React.createElement("div", {
    className: "wk-tl-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-tl-grid",
    "aria-hidden": "true"
  }, ticks.map(function (t, i) {
    return /*#__PURE__*/React.createElement("i", {
      key: i,
      style: {
        left: t.left
      }
    });
  }), /*#__PURE__*/React.createElement("i", {
    className: "today",
    style: {
      left: x(today) + px / 2
    }
  })), rows.map(function (g) {
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: g.key
    }, by !== "none" && /*#__PURE__*/React.createElement("div", {
      className: "wk-tl-row wk-tl-group"
    }, /*#__PURE__*/React.createElement("div", {
      className: "wk-tl-name"
    }, /*#__PURE__*/React.createElement(GroupGlyph, {
      g: g,
      by: by
    }), /*#__PURE__*/React.createElement("span", {
      className: "wk-group-name"
    }, g.name), /*#__PURE__*/React.createElement("span", {
      className: "wk-group-count"
    }, g.rows.length)), /*#__PURE__*/React.createElement("div", {
      className: "wk-tl-track"
    })), g.rows.map(function (_ref8) {
      var it = _ref8.it,
        s = _ref8.s;
      var left = Math.max(0, x(s.start)),
        w = Math.max(px, x(s.end) + px - left);
      var over = !it.closed && s.end < today;
      return /*#__PURE__*/React.createElement("div", {
        key: "".concat(g.key, ":").concat(it.id),
        "data-row": it.id,
        className: "wk-tl-row".concat(openId === it.id ? " active" : ""),
        onClick: function onClick() {
          return onOpen(it.id);
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "wk-tl-name"
      }, /*#__PURE__*/React.createElement("span", {
        className: "wk-key",
        title: it.key
      }, it.number != null ? "#".concat(it.number) : it.key), /*#__PURE__*/React.createElement("span", {
        className: "wk-title",
        title: it.title
      }, /*#__PURE__*/React.createElement(TitleText, {
        text: it.title
      })), /*#__PURE__*/React.createElement(AvatarStack, {
        people: it.people,
        max: 1,
        size: 20
      })), /*#__PURE__*/React.createElement("div", {
        className: "wk-tl-track"
      }, /*#__PURE__*/React.createElement("span", {
        className: "wk-bar wk-bar-".concat(it.status.kind).concat(over ? " over" : ""),
        style: {
          left: left,
          width: w
        },
        title: "".concat(it.title, "\n").concat(fmtDate(s.start, true), " \u2192 ").concat(fmtDate(s.end, true)).concat(over ? " \xB7 ".concat(tx("overdue")) : "")
      }), /*#__PURE__*/React.createElement("span", {
        className: "wk-bar-due".concat(over ? " over" : ""),
        style: {
          left: left + w + 8
        }
      }, fmtDate(s.end))));
    }));
  })), undated > 0 && /*#__PURE__*/React.createElement("p", {
    className: "wk-tl-note"
  }, undated === 1 ? tx("1 issue has no due date and is not on the timeline.") : tx("{n} issues have no due date and are not on the timeline.", {
    n: undated
  })));
}

// ── The view: toolbar + layout ─────────────────────────────────────────────
function IssuesView(_ref9) {
  var view = _ref9.view,
    items = _ref9.items,
    prefs = _ref9.prefs,
    setPrefs = _ref9.setPrefs,
    query = _ref9.query,
    openId = _ref9.openId,
    onOpen = _ref9.onOpen,
    onEscape = _ref9.onEscape,
    searchRef = _ref9.searchRef;
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    cursor = _useState4[0],
    setCursor = _useState4[1];
  var p = _objectSpread({
    layout: "list",
    group: "status",
    sort: "updated",
    state: "open",
    assignees: [],
    labels: [],
    priorities: [],
    milestones: [],
    projects: [],
    collapsed: [],
    zoom: "month"
  }, prefs);
  var set = function set(patch) {
    return setPrefs(_objectSpread(_objectSpread({}, p), patch));
  };
  var counts = useMemo(function () {
    return {
      open: items.filter(function (i) {
        return !i.closed;
      }).length,
      closed: items.filter(function (i) {
        return i.closed;
      }).length,
      all: items.length
    };
  }, [items]);
  var scoped = useMemo(function () {
    return items.filter(function (i) {
      return p.state === "all" || p.state === "closed" === i.closed;
    });
  }, [items, p.state]);
  var facets = useMemo(function () {
    var count = function count(arr, f) {
      var m = new Map();
      var _iterator3 = _createForOfIteratorHelper(arr),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var it = _step3.value;
          var _iterator4 = _createForOfIteratorHelper(f(it)),
            _step4;
          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
              var _m$get;
              var k = _step4.value;
              m.set(k, ((_m$get = m.get(k)) !== null && _m$get !== void 0 ? _m$get : 0) + 1);
            }
          } catch (err) {
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      return m;
    };
    var people = new Map();
    var _iterator5 = _createForOfIteratorHelper(scoped),
      _step5;
    try {
      for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
        var it = _step5.value;
        var _iterator6 = _createForOfIteratorHelper(it.people),
          _step6;
        try {
          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
            var x = _step6.value;
            people.set(x.username, x);
          }
        } catch (err) {
          _iterator6.e(err);
        } finally {
          _iterator6.f();
        }
      }
    } catch (err) {
      _iterator5.e(err);
    } finally {
      _iterator5.f();
    }
    var pc = count(scoped, function (it) {
      return it.people.length ? it.people.map(function (x) {
        return x.username;
      }) : [""];
    });
    var lc = count(scoped, function (it) {
        return it.tags;
      }),
      mc = count(scoped, function (it) {
        var _it$milestone$title, _it$milestone2;
        return [(_it$milestone$title = (_it$milestone2 = it.milestone) === null || _it$milestone2 === void 0 ? void 0 : _it$milestone2.title) !== null && _it$milestone$title !== void 0 ? _it$milestone$title : ""];
      }),
      rc = count(scoped, function (it) {
        var _it$repo;
        return [(_it$repo = it.repo) !== null && _it$repo !== void 0 ? _it$repo : ""];
      }),
      prc = count(scoped, function (it) {
        return [String(it.priority)];
      });
    var byCount = function byCount(m) {
      return _toConsumableArray(m.entries()).sort(function (a, b) {
        return b[1] - a[1] || String(a[0]).localeCompare(String(b[0]));
      });
    };
    return {
      assignees: byCount(pc).map(function (_ref0) {
        var _people$get;
        var _ref1 = _slicedToArray(_ref0, 2),
          u = _ref1[0],
          c = _ref1[1];
        return {
          value: u,
          label: u ? ((_people$get = people.get(u)) === null || _people$get === void 0 ? void 0 : _people$get.name) || u : tx("Unassigned"),
          count: c,
          icon: u ? /*#__PURE__*/React.createElement(Avatar, {
            person: people.get(u),
            size: 16
          }) : /*#__PURE__*/React.createElement(Icon, {
            name: "user",
            size: 14
          })
        };
      }),
      labels: byCount(lc).map(function (_ref10) {
        var _ref11 = _slicedToArray(_ref10, 2),
          l = _ref11[0],
          c = _ref11[1];
        return {
          value: l,
          label: "".concat(splitLabel(l).scope ? "".concat(pretty(splitLabel(l).scope), ": ") : "").concat(pretty(splitLabel(l).value)),
          count: c
        };
      }),
      milestones: byCount(mc).filter(function (_ref12) {
        var _ref13 = _slicedToArray(_ref12, 1),
          m = _ref13[0];
        return m;
      }).map(function (_ref14) {
        var _ref15 = _slicedToArray(_ref14, 2),
          m = _ref15[0],
          c = _ref15[1];
        return {
          value: m,
          label: m,
          count: c
        };
      }),
      projects: byCount(rc).filter(function (_ref16) {
        var _ref17 = _slicedToArray(_ref16, 1),
          r = _ref17[0];
        return r;
      }).map(function (_ref18) {
        var _ref19 = _slicedToArray(_ref18, 2),
          r = _ref19[0],
          c = _ref19[1];
        return {
          value: r,
          label: r,
          count: c
        };
      }),
      priorities: PRIORITIES.filter(function (x) {
        return prc.has(String(x.level));
      }).map(function (x) {
        return {
          value: String(x.level),
          label: x.name,
          count: prc.get(String(x.level)),
          icon: /*#__PURE__*/React.createElement(PriorityIcon, {
            level: x.level
          })
        };
      }),
      scopes: labelScopes(scoped)
    };
  }, [scoped]);
  var shown = useMemo(function () {
    var _cmp$p$sort;
    return scoped.filter(function (it) {
      var _it$milestone$title2, _it$milestone3, _it$repo2;
      return (!p.assignees.length || (it.people.length ? it.people.some(function (x) {
        return p.assignees.includes(x.username);
      }) : p.assignees.includes(""))) && (!p.labels.length || p.labels.every(function (l) {
        return it.labels.includes(l);
      })) && (!p.priorities.length || p.priorities.includes(String(it.priority))) && (!p.milestones.length || p.milestones.includes((_it$milestone$title2 = (_it$milestone3 = it.milestone) === null || _it$milestone3 === void 0 ? void 0 : _it$milestone3.title) !== null && _it$milestone$title2 !== void 0 ? _it$milestone$title2 : "")) && (!p.projects.length || p.projects.includes((_it$repo2 = it.repo) !== null && _it$repo2 !== void 0 ? _it$repo2 : "")) && matchQuery(query, it.title, it.key, it.repo, it.status.name, it.labels.join(" "), it.people.map(function (x) {
        return "".concat(x.username, " ").concat(x.name);
      }).join(" "));
    }).sort((_cmp$p$sort = cmp[p.sort]) !== null && _cmp$p$sort !== void 0 ? _cmp$p$sort : cmp.updated);
  }, [scoped, p.assignees, p.labels, p.priorities, p.milestones, p.projects, p.sort, query]);
  var by = p.layout === "board" && p.group === "none" ? "status" : p.group;
  var order = useMemo(function () {
    return window.OMP_WORK.columnsOf(view);
  }, [view.columns]);
  var groups = useMemo(function () {
    return groupIssues(shown, by, order);
  }, [shown, by, order]);
  var showRepo = facets.projects.length > 1 || view.scope === "group";
  var ids = useMemo(function () {
    return (p.layout === "list" ? groups.filter(function (g) {
      return !p.collapsed.includes(g.key);
    }) : groups).flatMap(function (g) {
      return g.items.map(function (i) {
        return i.id;
      });
    });
  }, [groups, p.collapsed, p.layout]);
  useListKeys({
    ids: ids,
    cursor: cursor,
    setCursor: setCursor,
    onOpen: onOpen,
    onEscape: onEscape,
    searchRef: searchRef
  });
  var filtered = p.assignees.length + p.labels.length + p.priorities.length + p.milestones.length + p.projects.length > 0 || !!query;
  var clear = function clear() {
    return set({
      assignees: [],
      labels: [],
      priorities: [],
      milestones: [],
      projects: []
    });
  };
  var groupOptions = [].concat(_toConsumableArray(GROUPS.slice(0, 5)), _toConsumableArray(facets.scopes.slice(0, 6).map(function (s) {
    return ["label:".concat(s), pretty(s)];
  })), [GROUPS[5]]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "wk-toolbar"
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: p.state,
    onChange: function onChange(state) {
      return set({
        state: state
      });
    },
    options: [["open", "Open", null, counts.open], ["closed", "Closed", null, counts.closed], ["all", "All", null, counts.all]]
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-sep"
  }), /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "user",
    label: "Assignee",
    options: facets.assignees,
    selected: p.assignees,
    onChange: function onChange(assignees) {
      return set({
        assignees: assignees
      });
    }
  }), /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "tag",
    label: "Label",
    options: facets.labels,
    selected: p.labels,
    onChange: function onChange(labels) {
      return set({
        labels: labels
      });
    }
  }), facets.priorities.length > 1 && /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "filter",
    label: "Priority",
    options: facets.priorities,
    selected: p.priorities,
    onChange: function onChange(priorities) {
      return set({
        priorities: priorities
      });
    },
    searchable: false
  }), facets.milestones.length > 0 && /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "milestone",
    label: "Milestone",
    options: facets.milestones,
    selected: p.milestones,
    onChange: function onChange(milestones) {
      return set({
        milestones: milestones
      });
    }
  }), facets.projects.length > 1 && /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "file",
    label: "Project",
    options: facets.projects,
    selected: p.projects,
    onChange: function onChange(projects) {
      return set({
        projects: projects
      });
    }
  }), filtered && !query && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-linkbtn",
    onClick: clear
  }, tx("Clear filters")), /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-fill"
  }), shown.length !== scoped.length && /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-count"
  }, shown.length, " of ", scoped.length), p.layout === "timeline" && /*#__PURE__*/React.createElement(Tabs, {
    value: p.zoom,
    onChange: function onChange(zoom) {
      return set({
        zoom: zoom
      });
    },
    options: [["week", "Weeks"], ["month", "Months"], ["quarter", "Quarters"]]
  }), /*#__PURE__*/React.createElement(Popover, {
    align: "end",
    button: function button(_ref20) {
      var open = _ref20.open,
        toggle = _ref20.toggle;
      return /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "wk-chip",
        "aria-expanded": open,
        onClick: toggle
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "sliders",
        size: 14
      }), tx("Display"));
    }
  }, function () {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "wk-menu-title"
    }, tx("Group by")), groupOptions.map(function (_ref21) {
      var _ref22 = _slicedToArray(_ref21, 2),
        id = _ref22[0],
        label = _ref22[1];
      return /*#__PURE__*/React.createElement(MenuItem, {
        key: id,
        checked: p.group === id,
        onClick: function onClick() {
          return set({
            group: id,
            collapsed: []
          });
        }
      }, label);
    }), /*#__PURE__*/React.createElement("div", {
      className: "wk-menu-title"
    }, tx("Order by")), SORTS.map(function (_ref23) {
      var _ref24 = _slicedToArray(_ref23, 2),
        id = _ref24[0],
        label = _ref24[1];
      return /*#__PURE__*/React.createElement(MenuItem, {
        key: id,
        checked: p.sort === id,
        onClick: function onClick() {
          return set({
            sort: id
          });
        }
      }, label);
    }));
  })), /*#__PURE__*/React.createElement("div", {
    className: "wk-content"
  }, !shown.length ? /*#__PURE__*/React.createElement(Empty, {
    icon: "issues",
    title: filtered ? "No issues match" : p.state === "open" ? "No open issues" : "No issues",
    action: filtered && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "wk-btn",
      onClick: clear
    }, tx("Clear filters"))
  }, filtered ? "Try fewer filters or another search." : "This view has nothing to show right now.") : p.layout === "board" ? /*#__PURE__*/React.createElement(IssueBoard, {
    groups: groups,
    by: by,
    openId: openId,
    onOpen: onOpen,
    showRepo: showRepo
  }) : p.layout === "timeline" ? /*#__PURE__*/React.createElement(IssueTimeline, {
    groups: groups,
    by: by,
    openId: openId,
    onOpen: onOpen,
    zoom: p.zoom,
    showRepo: showRepo
  }) : /*#__PURE__*/React.createElement(IssueList, {
    groups: groups,
    by: by,
    collapsed: p.collapsed,
    onToggle: function onToggle(k) {
      return set({
        collapsed: p.collapsed.includes(k) ? p.collapsed.filter(function (x) {
          return x !== k;
        }) : [].concat(_toConsumableArray(p.collapsed), [k])
      });
    },
    openId: openId,
    cursor: cursor,
    onOpen: onOpen,
    showRepo: showRepo
  })));
}

// ── Discussion threads (issues and merge requests) ─────────────────────────
function Threads(_ref25) {
  var _state$value;
  var state = _ref25.state,
    base = _ref25.base;
  if (state.loading && !state.value) return /*#__PURE__*/React.createElement(Skeleton, {
    rows: 3
  });
  if (state.error) return /*#__PURE__*/React.createElement(ErrorBanner, {
    message: state.error,
    onRetry: state.reload
  });
  var threads = (_state$value = state.value) !== null && _state$value !== void 0 ? _state$value : [];
  if (!threads.length) return /*#__PURE__*/React.createElement("p", {
    className: "wk-muted"
  }, tx("No comments yet."));
  return /*#__PURE__*/React.createElement("div", {
    className: "wk-threads"
  }, threads.map(function (t) {
    return /*#__PURE__*/React.createElement("article", {
      key: t.id,
      className: "wk-thread".concat(t.resolvable ? t.resolved ? " resolved" : " open" : "")
    }, (t.file || t.resolvable) && /*#__PURE__*/React.createElement("header", {
      className: "wk-thread-head"
    }, t.file && /*#__PURE__*/React.createElement("code", null, t.file), t.resolvable && /*#__PURE__*/React.createElement("span", {
      className: "wk-pill ".concat(t.resolved ? "ok" : "warn")
    }, tx(t.resolved ? "Resolved" : "Unresolved"))), t.notes.map(function (n) {
      return /*#__PURE__*/React.createElement("div", {
        key: n.id,
        className: "wk-note"
      }, /*#__PURE__*/React.createElement(Avatar, {
        person: {
          username: n.author,
          name: n.name
        },
        size: 24
      }), /*#__PURE__*/React.createElement("div", {
        className: "wk-note-body"
      }, /*#__PURE__*/React.createElement("div", {
        className: "wk-note-head"
      }, /*#__PURE__*/React.createElement("b", null, n.name || n.author), /*#__PURE__*/React.createElement("span", null, "@", n.author), /*#__PURE__*/React.createElement("time", {
        title: fmtFull(n.createdAt)
      }, agoLong(n.createdAt)), n.edited && /*#__PURE__*/React.createElement("span", null, tx("edited"))), /*#__PURE__*/React.createElement(Markdown, {
        source: n.body,
        base: base
      })));
    }));
  }));
}
function Prop(_ref26) {
  var label = _ref26.label,
    children = _ref26.children;
  return /*#__PURE__*/React.createElement("div", {
    className: "wk-prop"
  }, /*#__PURE__*/React.createElement("dt", null, tx(label)), /*#__PURE__*/React.createElement("dd", null, children));
}
function DetailHead(_ref27) {
  var crumbs = _ref27.crumbs,
    url = _ref27.url,
    onClose = _ref27.onClose,
    expanded = _ref27.expanded,
    onExpand = _ref27.onExpand,
    onAddToChat = _ref27.onAddToChat,
    chatText = _ref27.chatText;
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    copied = _useState6[0],
    setCopied = _useState6[1];
  return /*#__PURE__*/React.createElement("header", {
    className: "wk-detail-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-crumbs"
  }, crumbs), /*#__PURE__*/React.createElement("div", {
    className: "wk-detail-actions"
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: copied ? "check" : "link",
    label: copied ? "Link copied" : "Copy link",
    onClick: function onClick() {
      copyText(url);
      setCopied(true);
      setTimeout(function () {
        return setCopied(false);
      }, 1500);
    }
  }), onAddToChat && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-btn",
    onClick: function onClick() {
      return onAddToChat(chatText);
    },
    title: tx("Put this reference in the chat box")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "comment",
    size: 14
  }), tx("Add to chat")), /*#__PURE__*/React.createElement(Popover, {
    align: "end",
    className: "wk-split",
    button: function button(_ref28) {
      var open = _ref28.open,
        toggle = _ref28.toggle;
      return /*#__PURE__*/React.createElement("span", {
        className: "wk-btn-split"
      }, /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "wk-btn primary",
        onClick: function onClick(e) {
          return openUrl(url, e.shiftKey || e.ctrlKey || e.metaKey);
        },
        title: tx("Open in Codex's browser (Shift+click: system browser)")
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "external",
        size: 14
      }), tx("Open in browser")), /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "wk-btn primary",
        "aria-label": tx("More ways to open"),
        "aria-expanded": open,
        onClick: toggle
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "down",
        size: 12
      })));
    }
  }, function (close) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(MenuItem, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "eye",
        size: 14
      }),
      onClick: function onClick() {
        openUrl(url, false);
        close();
      }
    }, "Open in Codex browser"), /*#__PURE__*/React.createElement(MenuItem, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "external",
        size: 14
      }),
      onClick: function onClick() {
        openUrl(url, true);
        close();
      }
    }, "Open in system browser"));
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: expanded ? "collapse" : "expand",
    act: expanded ? "side-by-side" : "full-width",
    label: expanded ? "Side by side" : "Full width",
    onClick: onExpand
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "close",
    label: "Close (Esc)",
    onClick: onClose
  })));
}
function IssueDetail(_ref29) {
  var _mrs$value, _notes$value, _it$timeSpent, _it$timeSpent2;
  var it = _ref29.issue,
    view = _ref29.view,
    onClose = _ref29.onClose,
    expanded = _ref29.expanded,
    onExpand = _ref29.onExpand,
    onAddToChat = _ref29.onAddToChat;
  var colors = React.useContext(LabelColors);
  var client = useMemo(function () {
    return window.OMP_WORK.client(view, run);
  }, [view]);
  var notes = useLoad(client.hasNotes ? "notes:".concat(view.id, ":").concat(it.id, ":").concat(it.updatedAt) : "", function () {
    return client.notes(it);
  });
  var gl = view.platform === "gitlab" && it.raw.project_id;
  var mrs = useLoad(gl && it.mrCount ? "issue-mrs:".concat(it.raw.project_id, ":").concat(it.number, ":").concat(it.updatedAt) : "", /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return getJson(glReq(view, "projects/".concat(it.raw.project_id, "/issues/").concat(it.number, "/related_merge_requests")));
        case 1:
          return _context.a(2, _context.v.map(window.OMP_WORK_REVIEW.parseMr));
      }
    }, _callee);
  })));
  return /*#__PURE__*/React.createElement("aside", {
    className: "wk-detail".concat(expanded ? " expanded" : ""),
    "aria-label": tx("Issue {key}", {
      key: it.key
    })
  }, /*#__PURE__*/React.createElement(DetailHead, {
    url: it.url,
    onClose: onClose,
    expanded: expanded,
    onExpand: onExpand,
    onAddToChat: onAddToChat,
    chatText: window.OMP_WORK.formatIssueChatDraft(it),
    crumbs: /*#__PURE__*/React.createElement(React.Fragment, null, it.repo && /*#__PURE__*/React.createElement("span", null, it.repo), it.repo && /*#__PURE__*/React.createElement(Icon, {
      name: "chevron",
      size: 11
    }), /*#__PURE__*/React.createElement(ExtLink, {
      href: it.url
    }, it.number != null ? "#".concat(it.number) : it.key))
  }), /*#__PURE__*/React.createElement("div", {
    className: "wk-detail-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-detail-main"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wk-detail-title"
  }, it.title), /*#__PURE__*/React.createElement("p", {
    className: "wk-detail-sub"
  }, it.author ? /*#__PURE__*/React.createElement(React.Fragment, null, tx("Opened by"), " ", /*#__PURE__*/React.createElement("b", null, it.author.name || it.author.username)) : tx("Opened"), " ", /*#__PURE__*/React.createElement("time", {
    title: fmtFull(it.createdAt)
  }, agoLong(it.createdAt)), /*#__PURE__*/React.createElement("span", null, "\xB7 ", tx("updated {time}", {
    time: agoLong(it.updatedAt)
  }))), it.tasks && /*#__PURE__*/React.createElement("div", {
    className: "wk-progress",
    title: tx("{done} of {total} tasks done", {
      done: it.tasks.completed_count,
      total: it.tasks.count
    })
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: "".concat(it.tasks.completed_count / it.tasks.count * 100, "%")
    }
  }), /*#__PURE__*/React.createElement("span", null, tx("{done} of {total} tasks", {
    done: it.tasks.completed_count,
    total: it.tasks.count
  }))), /*#__PURE__*/React.createElement(Markdown, {
    source: it.body,
    base: it.url
  }), ((_mrs$value = mrs.value) === null || _mrs$value === void 0 ? void 0 : _mrs$value.length) > 0 && /*#__PURE__*/React.createElement("section", {
    className: "wk-section"
  }, /*#__PURE__*/React.createElement("h3", null, tx("Merge requests"), /*#__PURE__*/React.createElement("span", {
    className: "wk-group-count"
  }, mrs.value.length)), /*#__PURE__*/React.createElement("ul", {
    className: "wk-linked"
  }, mrs.value.map(function (m) {
    return /*#__PURE__*/React.createElement("li", {
      key: m.id
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mrs",
      size: 14,
      className: "wk-mr-".concat(m.state)
    }), /*#__PURE__*/React.createElement(ExtLink, {
      href: m.url
    }, m.title), /*#__PURE__*/React.createElement("span", {
      className: "wk-key"
    }, m.key), /*#__PURE__*/React.createElement("span", {
      className: "wk-pill ".concat(m.tone)
    }, m.statusLabel));
  }))), /*#__PURE__*/React.createElement("section", {
    className: "wk-section"
  }, /*#__PURE__*/React.createElement("h3", null, tx("Activity"), ((_notes$value = notes.value) === null || _notes$value === void 0 ? void 0 : _notes$value.length) > 0 && /*#__PURE__*/React.createElement("span", {
    className: "wk-group-count"
  }, notes.value.reduce(function (n, t) {
    return n + t.notes.length;
  }, 0))), client.hasNotes ? /*#__PURE__*/React.createElement(Threads, {
    state: notes,
    base: it.url
  }) : /*#__PURE__*/React.createElement("p", {
    className: "wk-muted"
  }, it.comments ? "".concat(tx("{n} comments.", {
    n: it.comments
  }), " ") : "", tx("Open the issue to read the conversation.")))), /*#__PURE__*/React.createElement("dl", {
    className: "wk-props"
  }, /*#__PURE__*/React.createElement(Prop, {
    label: "Status"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-prop-val"
  }, /*#__PURE__*/React.createElement(StatusIcon, {
    kind: it.status.kind,
    color: it.status.label ? colors.get(it.status.label) : undefined
  }), tx(it.status.name))), /*#__PURE__*/React.createElement(Prop, {
    label: "Priority"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-prop-val"
  }, /*#__PURE__*/React.createElement(PriorityIcon, {
    level: it.priority
  }), PRIORITIES[it.priority].name)), /*#__PURE__*/React.createElement(Prop, {
    label: it.people.length > 1 ? "Assignees" : "Assignee"
  }, it.people.length ? it.people.map(function (x) {
    return /*#__PURE__*/React.createElement("span", {
      key: x.username,
      className: "wk-prop-val"
    }, /*#__PURE__*/React.createElement(Avatar, {
      person: x,
      size: 18
    }), x.name || x.username);
  }) : /*#__PURE__*/React.createElement("span", {
    className: "wk-muted"
  }, tx("Unassigned"))), /*#__PURE__*/React.createElement(Prop, {
    label: "Labels"
  }, it.tags.length ? /*#__PURE__*/React.createElement("span", {
    className: "wk-labels wrap"
  }, it.tags.map(function (n) {
    return /*#__PURE__*/React.createElement(Label, {
      key: n,
      name: n
    });
  })) : /*#__PURE__*/React.createElement("span", {
    className: "wk-muted"
  }, tx("None"))), /*#__PURE__*/React.createElement(Prop, {
    label: "Milestone"
  }, it.milestone ? /*#__PURE__*/React.createElement("span", {
    className: "wk-prop-val"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "milestone",
    size: 14
  }), it.milestone.title) : /*#__PURE__*/React.createElement("span", {
    className: "wk-muted"
  }, tx("None"))), /*#__PURE__*/React.createElement(Prop, {
    label: "Due date"
  }, it.due ? /*#__PURE__*/React.createElement(DueChip, {
    due: it.due,
    closed: it.closed
  }) : /*#__PURE__*/React.createElement("span", {
    className: "wk-muted"
  }, tx("None"))), it.start && /*#__PURE__*/React.createElement(Prop, {
    label: "Start date"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-prop-val"
  }, fmtDate("".concat(it.start, "T00:00:00"), true))), it.weight != null && /*#__PURE__*/React.createElement(Prop, {
    label: "Weight"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-prop-val"
  }, it.weight)), (it.timeSpent || it.timeEstimate) && /*#__PURE__*/React.createElement(Prop, {
    label: "Time"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-prop-val"
  }, it.timeEstimate ? tx("{spent} spent of {estimate}", {
    spent: (_it$timeSpent = it.timeSpent) !== null && _it$timeSpent !== void 0 ? _it$timeSpent : "0h",
    estimate: it.timeEstimate
  }) : tx("{spent} spent", {
    spent: (_it$timeSpent2 = it.timeSpent) !== null && _it$timeSpent2 !== void 0 ? _it$timeSpent2 : "0h"
  }))), it.repo && /*#__PURE__*/React.createElement(Prop, {
    label: "Project"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-prop-val"
  }, it.repo)), /*#__PURE__*/React.createElement(Prop, {
    label: "Created"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-prop-val"
  }, fmtFull(it.createdAt))), it.closedAt && /*#__PURE__*/React.createElement(Prop, {
    label: "Closed"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-prop-val"
  }, fmtFull(it.closedAt))))));
}

/* work/40-review.jsx */
/* Work page: merge requests and pipelines (GitLab), list and detail. Read-only:
   no approve, merge, comment or retry here; those stay in the tracker. */

// ── CI status ──────────────────────────────────────────────────────────────
var CI_WORDS = {
  success: "Passed",
  failed: "Failed",
  running: "Running",
  pending: "Pending",
  created: "Created",
  canceled: "Canceled",
  skipped: "Skipped",
  manual: "Manual",
  scheduled: "Scheduled",
  preparing: "Preparing",
  waiting_for_resource: "Waiting",
  canceling: "Canceling"
};
/** What started a pipeline ("merge_request_event" → "merge request event"), in the UI language. */
var sourceWord = function sourceWord(s) {
  return tx(String(s !== null && s !== void 0 ? s : "").replace(/_/g, " "));
};
var ciWord = function ciWord(s) {
  var _ref31;
  return (_ref31 = CI_WORDS[s] ? tx(CI_WORDS[s]) : null) !== null && _ref31 !== void 0 ? _ref31 : pretty(String(s !== null && s !== void 0 ? s : "").replace(/_/g, " "));
};
function CiIcon(_ref32) {
  var status = _ref32.status,
    _ref32$size = _ref32.size,
    size = _ref32$size === void 0 ? 16 : _ref32$size;
  var label = ciWord(status);
  var body;
  if (status === "success") body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "6.25"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m5.25 8.25 1.9 1.9 3.6-4.1"
  }));else if (status === "failed") body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "6.25"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m5.75 5.75 4.5 4.5M10.25 5.75l-4.5 4.5"
  }));else if (status === "running") body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "6.25",
    opacity: ".3"
  }), /*#__PURE__*/React.createElement("path", {
    className: "wk-spin-arc",
    d: "M8 1.75A6.25 6.25 0 0 1 14.25 8"
  }));else if (status === "canceled" || status === "skipped" || status === "canceling") body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "6.25"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m4 12 8-8"
  }));else if (status === "manual") body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "6.25"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6.75 5.5v5l4-2.5z",
    fill: "currentColor",
    stroke: "none"
  }));else body = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "6.25",
    strokeDasharray: "2.4 2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "1.4",
    fill: "currentColor",
    stroke: "none"
  }));
  return /*#__PURE__*/React.createElement("svg", {
    className: "wk-ci wk-ci-".concat(status),
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    role: "img",
    "aria-label": label
  }, /*#__PURE__*/React.createElement("title", null, label), body);
}
var CiBadge = function CiBadge(_ref33) {
  var status = _ref33.status;
  return /*#__PURE__*/React.createElement("span", {
    className: "wk-ci-badge wk-ci-".concat(status)
  }, /*#__PURE__*/React.createElement(CiIcon, {
    status: status,
    size: 14
  }), ciWord(status));
};
// Not ".fixed": Codex's Tailwind has a utility by that name (position: fixed).
function Branch(_ref34) {
  var name = _ref34.name,
    fixed = _ref34.fixed;
  return /*#__PURE__*/React.createElement("code", {
    className: "wk-branch".concat(fixed ? " wk-branch-target" : ""),
    title: name
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "branch",
    size: 12
  }), /*#__PURE__*/React.createElement("span", null, name));
}

// ── Merge requests ─────────────────────────────────────────────────────────
var MR_GROUPS = [["status", "Merge status"], ["author", "Author"], ["target", "Target branch"], ["project", "Project"], ["none", "No grouping"]];
var MR_TONE_ORDER = {
  ok: 0,
  warn: 1,
  bad: 2,
  idle: 3
};
function MrStateIcon(_ref35) {
  var m = _ref35.m,
    _ref35$size = _ref35.size,
    size = _ref35$size === void 0 ? 16 : _ref35$size;
  var cls = m.state === "merged" ? "merged" : m.state === "closed" ? "closed" : m.draft ? "draft" : "opened";
  return /*#__PURE__*/React.createElement(Icon, {
    name: m.state === "merged" ? "merge" : "mrs",
    size: size,
    className: "wk-mr-".concat(cls)
  });
}
// Details sit in fixed slots, so they line up as columns down the list.
var MrRow = React.memo(function MrRow(_ref36) {
  var _m$authorP;
  var m = _ref36.m,
    active = _ref36.active,
    cursor = _ref36.cursor,
    onOpen = _ref36.onOpen,
    cols = _ref36.cols;
  return /*#__PURE__*/React.createElement("div", {
    role: "row",
    tabIndex: -1,
    "data-row": m.id,
    className: "wk-row wk-row-2".concat(active ? " active" : "").concat(cursor ? " cursor" : ""),
    onClick: function onClick() {
      return onOpen(m.id);
    }
  }, /*#__PURE__*/React.createElement(MrStateIcon, {
    m: m
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-row-main"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-row-line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-title"
  }, m.title), m.draft && /*#__PURE__*/React.createElement("span", {
    className: "wk-pill idle"
  }, tx("Draft")), m.conflicts && /*#__PURE__*/React.createElement("span", {
    className: "wk-pill bad"
  }, tx("Conflicts"))), /*#__PURE__*/React.createElement("span", {
    className: "wk-row-sub"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-key",
    title: m.key
  }, cols.repo ? m.key : "!".concat(m.number)), /*#__PURE__*/React.createElement("span", {
    className: "wk-row-author"
  }, ((_m$authorP = m.authorP) === null || _m$authorP === void 0 ? void 0 : _m$authorP.name) || m.author), /*#__PURE__*/React.createElement(Branch, {
    name: m.source
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron",
    size: 10
  }), /*#__PURE__*/React.createElement(Branch, {
    name: m.target,
    fixed: true
  }))), /*#__PURE__*/React.createElement("span", {
    className: "wk-row-meta"
  }, /*#__PURE__*/React.createElement(Labels, {
    names: m.tags,
    max: 2
  }), cols.status && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-status"
  }, !m.draft && /*#__PURE__*/React.createElement("span", {
    className: "wk-pill ".concat(m.tone)
  }, tx(m.statusLabel))), cols.ci && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-ci"
  }, m.pipeline && /*#__PURE__*/React.createElement(CiIcon, {
    status: m.pipeline.status
  })), cols.comments && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-count",
    title: m.comments ? "".concat(m.comments, " comments") : undefined
  }, m.comments > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "comment",
    size: 13
  }), m.comments)), cols.people && /*#__PURE__*/React.createElement("span", {
    className: "wk-cell wk-cell-people",
    title: m.reviewerPs.length ? tx("Reviewers: {names}", {
      names: m.reviewerPs.map(function (r) {
        return r.name || r.username;
      }).join(", ")
    }) : undefined
  }, /*#__PURE__*/React.createElement(AvatarStack, {
    people: m.reviewerPs,
    max: 2
  })), /*#__PURE__*/React.createElement("time", {
    className: "wk-updated",
    title: tx("Updated {time}", {
      time: fmtFull(m.updatedAt)
    })
  }, ago(m.updatedAt))));
});
function MrsView(_ref37) {
  var items = _ref37.items,
    prefs = _ref37.prefs,
    setPrefs = _ref37.setPrefs,
    query = _ref37.query,
    openId = _ref37.openId,
    onOpen = _ref37.onOpen,
    onEscape = _ref37.onEscape,
    searchRef = _ref37.searchRef;
  var _useState7 = useState(null),
    _useState8 = _slicedToArray(_useState7, 2),
    cursor = _useState8[0],
    setCursor = _useState8[1];
  var p = _objectSpread({
    group: "status",
    authors: [],
    reviewers: [],
    labels: [],
    targets: [],
    drafts: true,
    collapsed: []
  }, prefs);
  var set = function set(patch) {
    return setPrefs(_objectSpread(_objectSpread({}, p), patch));
  };
  var facets = useMemo(function () {
    var tally = function tally(f) {
      var m = new Map();
      var _iterator7 = _createForOfIteratorHelper(items),
        _step7;
      try {
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          var it = _step7.value;
          var _iterator8 = _createForOfIteratorHelper(f(it)),
            _step8;
          try {
            for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
              var _m$get2;
              var k = _step8.value;
              m.set(k, ((_m$get2 = m.get(k)) !== null && _m$get2 !== void 0 ? _m$get2 : 0) + 1);
            }
          } catch (err) {
            _iterator8.e(err);
          } finally {
            _iterator8.f();
          }
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      return _toConsumableArray(m.entries()).sort(function (a, b) {
        return b[1] - a[1] || a[0].localeCompare(b[0]);
      });
    };
    var people = new Map();
    var _iterator9 = _createForOfIteratorHelper(items),
      _step9;
    try {
      for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
        var m = _step9.value;
        for (var _i = 0, _arr = [m.authorP].concat(_toConsumableArray(m.reviewerPs)); _i < _arr.length; _i++) {
          var x = _arr[_i];
          if (x) people.set(x.username, x);
        }
      }
    } catch (err) {
      _iterator9.e(err);
    } finally {
      _iterator9.f();
    }
    var who = function who(_ref38) {
      var _people$get2, _people$get3;
      var _ref39 = _slicedToArray(_ref38, 2),
        u = _ref39[0],
        c = _ref39[1];
      return {
        value: u,
        label: ((_people$get2 = people.get(u)) === null || _people$get2 === void 0 ? void 0 : _people$get2.name) || u,
        count: c,
        icon: /*#__PURE__*/React.createElement(Avatar, {
          person: (_people$get3 = people.get(u)) !== null && _people$get3 !== void 0 ? _people$get3 : {
            username: u
          },
          size: 16
        })
      };
    };
    return {
      authors: tally(function (m) {
        return [m.author];
      }).map(who),
      reviewers: tally(function (m) {
        return m.reviewers;
      }).map(who),
      labels: tally(function (m) {
        return m.tags;
      }).map(function (_ref40) {
        var _ref41 = _slicedToArray(_ref40, 2),
          l = _ref41[0],
          c = _ref41[1];
        return {
          value: l,
          label: "".concat(splitLabel(l).scope ? "".concat(pretty(splitLabel(l).scope), ": ") : "").concat(pretty(splitLabel(l).value)),
          count: c
        };
      }),
      targets: tally(function (m) {
        return [m.target];
      }).map(function (_ref42) {
        var _ref43 = _slicedToArray(_ref42, 2),
          t = _ref43[0],
          c = _ref43[1];
        return {
          value: t,
          label: t,
          count: c
        };
      }),
      drafts: items.filter(function (m) {
        return m.draft;
      }).length
    };
  }, [items]);
  var shown = useMemo(function () {
    return items.filter(function (m) {
      var _m$authorP2;
      return (p.drafts || !m.draft) && (!p.authors.length || p.authors.includes(m.author)) && (!p.reviewers.length || m.reviewers.some(function (r) {
        return p.reviewers.includes(r);
      })) && (!p.labels.length || p.labels.every(function (l) {
        return m.labels.includes(l);
      })) && (!p.targets.length || p.targets.includes(m.target)) && matchQuery(query, m.title, m.key, m.source, m.target, m.author, (_m$authorP2 = m.authorP) === null || _m$authorP2 === void 0 ? void 0 : _m$authorP2.name, m.labels.join(" "));
    });
  }, [items, p.drafts, p.authors, p.reviewers, p.labels, p.targets, query]);
  var groups = useMemo(function () {
    var g = new Map();
    var add = function add(key, meta, m) {
      var x = g.get(key);
      if (!x) g.set(key, x = _objectSpread(_objectSpread({
        key: key
      }, meta), {}, {
        items: []
      }));
      x.items.push(m);
    };
    var _iterator0 = _createForOfIteratorHelper(shown),
      _step0;
    try {
      for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
        var _m$authorP3;
        var m = _step0.value;
        if (p.group === "status") add(m.group, {
          name: tx(m.group),
          tone: m.draft ? "idle" : m.tone
        }, m);else if (p.group === "author") add(m.author, {
          name: ((_m$authorP3 = m.authorP) === null || _m$authorP3 === void 0 ? void 0 : _m$authorP3.name) || m.author,
          person: m.authorP
        }, m);else if (p.group === "target") add(m.target, {
          name: m.target
        }, m);else if (p.group === "project") add(m.repo, {
          name: m.repo || tx("No project")
        }, m);else add("all", {
          name: tx("All")
        }, m);
      }
    } catch (err) {
      _iterator0.e(err);
    } finally {
      _iterator0.f();
    }
    var out = _toConsumableArray(g.values());
    if (p.group === "status") out.sort(function (a, b) {
      return (a.key === "Draft") - (b.key === "Draft") || MR_TONE_ORDER[a.tone] - MR_TONE_ORDER[b.tone] || a.name.localeCompare(b.name);
    });else out.sort(function (a, b) {
      return b.items.length - a.items.length || a.name.localeCompare(b.name);
    });
    return out;
  }, [shown, p.group]);
  var ids = useMemo(function () {
    return groups.filter(function (g) {
      return !p.collapsed.includes(g.key);
    }).flatMap(function (g) {
      return g.items.map(function (m) {
        return m.id;
      });
    });
  }, [groups, p.collapsed]);
  useListKeys({
    ids: ids,
    cursor: cursor,
    setCursor: setCursor,
    onOpen: onOpen,
    onEscape: onEscape,
    searchRef: searchRef
  });
  // A column nobody fills is left out; the merge status is the group heading when grouped by it.
  var cols = useMemo(function () {
    return {
      repo: new Set(items.map(function (m) {
        return m.repo;
      })).size > 1,
      status: p.group !== "status",
      ci: shown.some(function (m) {
        return m.pipeline;
      }),
      comments: shown.some(function (m) {
        return m.comments > 0;
      }),
      people: shown.some(function (m) {
        return m.reviewerPs.length;
      })
    };
  }, [items, shown, p.group]);
  var filtered = p.authors.length + p.reviewers.length + p.labels.length + p.targets.length > 0 || !p.drafts || !!query;
  var clear = function clear() {
    return set({
      authors: [],
      reviewers: [],
      labels: [],
      targets: [],
      drafts: true
    });
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "wk-toolbar"
  }, /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "user",
    label: "Author",
    options: facets.authors,
    selected: p.authors,
    onChange: function onChange(authors) {
      return set({
        authors: authors
      });
    }
  }), facets.reviewers.length > 0 && /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "eye",
    label: "Reviewer",
    options: facets.reviewers,
    selected: p.reviewers,
    onChange: function onChange(reviewers) {
      return set({
        reviewers: reviewers
      });
    }
  }), facets.labels.length > 0 && /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "tag",
    label: "Label",
    options: facets.labels,
    selected: p.labels,
    onChange: function onChange(labels) {
      return set({
        labels: labels
      });
    }
  }), facets.targets.length > 1 && /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "branch",
    label: "Target",
    options: facets.targets,
    selected: p.targets,
    onChange: function onChange(targets) {
      return set({
        targets: targets
      });
    }
  }), facets.drafts > 0 && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-chip".concat(p.drafts ? "" : " on"),
    "aria-pressed": !p.drafts,
    onClick: function onClick() {
      return set({
        drafts: !p.drafts
      });
    }
  }, tx(p.drafts ? "Hide drafts" : "Drafts hidden")), filtered && !query && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-linkbtn",
    onClick: clear
  }, tx("Clear filters")), /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-fill"
  }), shown.length !== items.length && /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-count"
  }, shown.length, " of ", items.length), /*#__PURE__*/React.createElement(Popover, {
    align: "end",
    button: function button(_ref44) {
      var open = _ref44.open,
        toggle = _ref44.toggle;
      return /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "wk-chip",
        "aria-expanded": open,
        onClick: toggle
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "sliders",
        size: 14
      }), tx("Display"));
    }
  }, function () {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "wk-menu-title"
    }, tx("Group by")), MR_GROUPS.map(function (_ref45) {
      var _ref46 = _slicedToArray(_ref45, 2),
        id = _ref46[0],
        label = _ref46[1];
      return /*#__PURE__*/React.createElement(MenuItem, {
        key: id,
        checked: p.group === id,
        onClick: function onClick() {
          return set({
            group: id,
            collapsed: []
          });
        }
      }, label);
    }));
  })), /*#__PURE__*/React.createElement("div", {
    className: "wk-content"
  }, !shown.length ? /*#__PURE__*/React.createElement(Empty, {
    icon: "mrs",
    title: filtered ? "No merge requests match" : "No open merge requests",
    action: filtered && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "wk-btn",
      onClick: clear
    }, tx("Clear filters"))
  }, filtered ? "Try fewer filters or another search." : "Nothing is waiting here.") : /*#__PURE__*/React.createElement("div", {
    className: "wk-list",
    role: "table",
    "aria-label": tx("Merge requests")
  }, groups.map(function (g) {
    var _g$person;
    var shut = p.collapsed.includes(g.key);
    return /*#__PURE__*/React.createElement("section", {
      key: g.key,
      className: "wk-group"
    }, p.group !== "none" && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "wk-group-head",
      "aria-expanded": !shut,
      onClick: function onClick() {
        return set({
          collapsed: shut ? p.collapsed.filter(function (x) {
            return x !== g.key;
          }) : [].concat(_toConsumableArray(p.collapsed), [g.key])
        });
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevron",
      size: 12,
      className: "wk-caret".concat(shut ? "" : " open")
    }), p.group === "status" ? /*#__PURE__*/React.createElement("i", {
      className: "wk-tone-dot ".concat(g.tone)
    }) : p.group === "author" ? /*#__PURE__*/React.createElement(Avatar, {
      person: (_g$person = g.person) !== null && _g$person !== void 0 ? _g$person : {
        username: g.key
      },
      size: 18
    }) : /*#__PURE__*/React.createElement(Icon, {
      name: p.group === "target" ? "branch" : "file",
      size: 14
    }), /*#__PURE__*/React.createElement("span", {
      className: "wk-group-name"
    }, g.name), /*#__PURE__*/React.createElement("span", {
      className: "wk-group-count"
    }, g.items.length)), !shut && g.items.map(function (m) {
      return /*#__PURE__*/React.createElement(MrRow, {
        key: m.id,
        m: m,
        active: openId === m.id,
        cursor: cursor === m.id,
        onOpen: onOpen,
        cols: cols
      });
    }));
  }))));
}

// ── Diff ───────────────────────────────────────────────────────────────────
/** A unified diff → rows with their old / new line numbers. */
function parseDiff(text) {
  var rows = [];
  var a = 0,
    b = 0;
  var _iterator1 = _createForOfIteratorHelper(String(text !== null && text !== void 0 ? text : "").split("\n")),
    _step1;
  try {
    for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
      var line = _step1.value;
      var h = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@(.*)$/.exec(line);
      if (h) {
        a = Number(h[1]);
        b = Number(h[2]);
        rows.push({
          t: "hunk",
          text: line
        });
        continue;
      }
      if (line.startsWith("\\")) continue;
      if (line.startsWith("+")) rows.push({
        t: "add",
        b: b++,
        text: line.slice(1)
      });else if (line.startsWith("-")) rows.push({
        t: "del",
        a: a++,
        text: line.slice(1)
      });else if (line !== "" || rows.length) rows.push({
        t: "ctx",
        a: a++,
        b: b++,
        text: line.slice(1)
      });
    }
  } catch (err) {
    _iterator1.e(err);
  } finally {
    _iterator1.f();
  }
  while (rows.length && rows[rows.length - 1].t === "ctx" && rows[rows.length - 1].text === "") rows.pop();
  return rows;
}
var BIG_DIFF = 400;
function DiffFile(_ref47) {
  var _f$new_path;
  var f = _ref47.f,
    startOpen = _ref47.startOpen;
  var rows = useMemo(function () {
    return parseDiff(f.diff);
  }, [f.diff]);
  var adds = rows.filter(function (r) {
      return r.t === "add";
    }).length,
    dels = rows.filter(function (r) {
      return r.t === "del";
    }).length;
  var _useState9 = useState(startOpen && rows.length <= BIG_DIFF),
    _useState0 = _slicedToArray(_useState9, 2),
    open = _useState0[0],
    setOpen = _useState0[1];
  var path = (_f$new_path = f.new_path) !== null && _f$new_path !== void 0 ? _f$new_path : f.old_path;
  var note = f.new_file ? tx("Added") : f.deleted_file ? tx("Deleted") : f.renamed_file ? tx("Renamed from {path}", {
    path: f.old_path
  }) : null;
  return /*#__PURE__*/React.createElement("section", {
    className: "wk-diff"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-diff-head",
    "aria-expanded": open,
    onClick: function onClick() {
      return setOpen(function (o) {
        return !o;
      });
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron",
    size: 12,
    className: "wk-caret".concat(open ? " open" : "")
  }), /*#__PURE__*/React.createElement("code", null, path), note && /*#__PURE__*/React.createElement("span", {
    className: "wk-pill idle"
  }, note), /*#__PURE__*/React.createElement("span", {
    className: "wk-diffstat"
  }, /*#__PURE__*/React.createElement("b", {
    className: "add"
  }, "+", adds), /*#__PURE__*/React.createElement("b", {
    className: "del"
  }, "\u2212", dels))), open && (rows.length ? /*#__PURE__*/React.createElement("div", {
    className: "wk-diff-body"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("tbody", null, rows.map(function (r, i) {
    var _r$a, _r$b;
    return r.t === "hunk" ? /*#__PURE__*/React.createElement("tr", {
      key: i,
      className: "hunk"
    }, /*#__PURE__*/React.createElement("td", {
      colSpan: 4
    }, r.text)) : /*#__PURE__*/React.createElement("tr", {
      key: i,
      className: r.t
    }, /*#__PURE__*/React.createElement("td", {
      className: "n"
    }, (_r$a = r.a) !== null && _r$a !== void 0 ? _r$a : ""), /*#__PURE__*/React.createElement("td", {
      className: "n"
    }, (_r$b = r.b) !== null && _r$b !== void 0 ? _r$b : ""), /*#__PURE__*/React.createElement("td", {
      className: "s",
      "aria-hidden": "true"
    }, r.t === "add" ? "+" : r.t === "del" ? "−" : ""), /*#__PURE__*/React.createElement("td", {
      className: "c"
    }, r.text || " "));
  })))) : /*#__PURE__*/React.createElement("p", {
    className: "wk-muted wk-diff-none"
  }, tx(f.too_large || f.collapsed ? "This diff is too large to show here." : "No text changes (binary file or mode change)."))));
}

// ── Pipeline jobs and a job's log ──────────────────────────────────────────
/** A job trace as plain lines: no colour codes, no section markers, no runner timestamps, no token values. */
function stripLog(text) {
  var raw = String(text !== null && text !== void 0 ? text : "").replace(/\x1b\[[0-9;]*[A-Za-z]/g, "").replace(/section_(start|end):\d+:[\w.-]+(\[[^\]]*\])?\r?/g, "").replace(/\r\n?/g, "\n");
  var out = [];
  var _iterator10 = _createForOfIteratorHelper(raw.split("\n")),
    _step10;
  try {
    for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
      var line = _step10.value;
      // Timestamped traces: "<time> <stream id><O|E><+ when it continues the previous line>text".
      var m = /^\d{4}-\d{2}-\d{2}T[\d:.]+Z \d{2}[OE]([+ ]?)(.*)$/.exec(line);
      var body = (m ? m[2] : line).replace(/\b(token|password|secret|authorization)=\S+/gi, "$1=[hidden]");
      if (m && m[1] === "+" && out.length) out[out.length - 1] += body;else if (body.trim() || out.length && out[out.length - 1] !== "") out.push(body.trimEnd());
    }
  } catch (err) {
    _iterator10.e(err);
  } finally {
    _iterator10.f();
  }
  return out.join("\n");
}
var LOG_TAIL = 300;
function JobLog(_ref48) {
  var view = _ref48.view,
    pid = _ref48.pid,
    job = _ref48.job;
  var log = useLoad("trace:".concat(pid, ":").concat(job.id, ":").concat(job.status), /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var lines, _t;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _t = stripLog;
          _context2.n = 1;
          return run(glReq(view, "projects/".concat(pid, "/jobs/").concat(job.id, "/trace")));
        case 1:
          lines = _t(_context2.v).split("\n");
          return _context2.a(2, {
            total: lines.length,
            text: lines.slice(-LOG_TAIL).join("\n").trim()
          });
      }
    }, _callee2);
  })));
  var box = useRef(null);
  useEffect(function () {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [log.value]);
  return /*#__PURE__*/React.createElement("section", {
    className: "wk-log"
  }, /*#__PURE__*/React.createElement("header", null, /*#__PURE__*/React.createElement(CiIcon, {
    status: job.status,
    size: 14
  }), /*#__PURE__*/React.createElement("b", null, job.name), /*#__PURE__*/React.createElement("span", {
    className: "wk-muted"
  }, log.value && log.value.total > LOG_TAIL ? "last ".concat(LOG_TAIL, " of ").concat(log.value.total, " lines") : "log"), /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-fill"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "refresh",
    label: "Reload log",
    onClick: log.reload,
    spin: log.loading
  }), /*#__PURE__*/React.createElement(ExtLink, {
    href: job.url,
    className: "wk-btn"
  }, tx("Open job"), /*#__PURE__*/React.createElement(Icon, {
    name: "external",
    size: 13
  }))), log.error ? /*#__PURE__*/React.createElement(ErrorBanner, {
    message: log.error,
    onRetry: log.reload
  }) : log.value ? log.value.text ? /*#__PURE__*/React.createElement("pre", {
    ref: box,
    tabIndex: 0
  }, log.value.text) : /*#__PURE__*/React.createElement("p", {
    className: "wk-muted"
  }, tx("This job has no log yet.")) : /*#__PURE__*/React.createElement(Skeleton, {
    rows: 4
  }));
}
function PipelineJobs(_ref50) {
  var _jobs$value$find;
  var view = _ref50.view,
    pipelineId = _ref50.pipelineId;
  var client = useMemo(function () {
    return window.OMP_WORK_REVIEW.client(view, run);
  }, [view]);
  var jobs = useLoad("jobs:".concat(pipelineId), function () {
    return client.jobs(pipelineId);
  }, 30000);
  var _useState1 = useState(null),
    _useState10 = _slicedToArray(_useState1, 2),
    sel = _useState10[0],
    setSel = _useState10[1];
  var pid = String(pipelineId).split(":")[0];
  if (jobs.error) return /*#__PURE__*/React.createElement(ErrorBanner, {
    message: jobs.error,
    onRetry: jobs.reload
  });
  if (!jobs.value) return /*#__PURE__*/React.createElement(Skeleton, {
    rows: 4
  });
  if (!jobs.value.length) return /*#__PURE__*/React.createElement("p", {
    className: "wk-muted"
  }, tx("This pipeline has no jobs."));
  var stages = window.OMP_WORK_REVIEW.stages(jobs.value);
  var job = (_jobs$value$find = jobs.value.find(function (j) {
    return j.id === sel;
  })) !== null && _jobs$value$find !== void 0 ? _jobs$value$find : null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "wk-stages"
  }, stages.map(function (s, i) {
    var worst = s.jobs.some(function (j) {
      return j.status === "failed";
    }) ? "failed" : s.jobs.some(function (j) {
      return j.status === "running";
    }) ? "running" : s.jobs.every(function (j) {
      return j.status === "success";
    }) ? "success" : s.jobs.every(function (j) {
      return j.status === "skipped" || j.status === "manual" || j.status === "canceled";
    }) ? s.jobs[0].status : "pending";
    return /*#__PURE__*/React.createElement("section", {
      key: s.name,
      className: "wk-stage"
    }, /*#__PURE__*/React.createElement("header", null, /*#__PURE__*/React.createElement(CiIcon, {
      status: worst,
      size: 14
    }), /*#__PURE__*/React.createElement("span", null, s.name), i < stages.length - 1 && /*#__PURE__*/React.createElement("i", {
      className: "wk-stage-line"
    })), s.jobs.map(function (j) {
      return /*#__PURE__*/React.createElement("button", {
        type: "button",
        key: j.id,
        className: "wk-job".concat(sel === j.id ? " on" : ""),
        "aria-pressed": sel === j.id,
        onClick: function onClick() {
          return setSel(sel === j.id ? null : j.id);
        },
        title: "".concat(j.name, ": ").concat(ciWord(j.status))
      }, /*#__PURE__*/React.createElement(CiIcon, {
        status: j.status,
        size: 14
      }), /*#__PURE__*/React.createElement("span", {
        className: "wk-job-name"
      }, j.name), j.duration != null && /*#__PURE__*/React.createElement("span", {
        className: "wk-job-time"
      }, fmtDuration(j.duration)));
    }));
  })), job ? /*#__PURE__*/React.createElement(JobLog, {
    view: view,
    pid: pid,
    job: job
  }) : /*#__PURE__*/React.createElement("p", {
    className: "wk-muted wk-hint"
  }, tx("Pick a job to read the end of its log.")));
}

// ── One merge request ──────────────────────────────────────────────────────
function Check(_ref51) {
  var tone = _ref51.tone,
    children = _ref51.children;
  return /*#__PURE__*/React.createElement("li", {
    className: "wk-check ".concat(tone)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: tone === "ok" ? "check" : tone === "bad" ? "close" : tone === "warn" ? "alert" : "clock",
    size: 14
  }), /*#__PURE__*/React.createElement("span", null, children));
}
function MrDetail(_ref52) {
  var _notes$value2, _notes$value3, _m$raw$changes_count, _m$authorP4, _notes$value4;
  var m = _ref52.mr,
    view = _ref52.view,
    onClose = _ref52.onClose,
    expanded = _ref52.expanded,
    onExpand = _ref52.onExpand,
    onAddToChat = _ref52.onAddToChat;
  var MrExtra = window.__cdxPanels.slot("mr-extra"); // Insights' QC checklist, when that plugin is installed
  var _useState11 = useState("overview"),
    _useState12 = _slicedToArray(_useState11, 2),
    tab = _useState12[0],
    setTab = _useState12[1];
  var client = useMemo(function () {
    return window.OMP_WORK_REVIEW.client(view, run);
  }, [view]);
  var _String$split = String(m.id).split(":"),
    _String$split2 = _slicedToArray(_String$split, 2),
    pid = _String$split2[0],
    iid = _String$split2[1];
  var path = "projects/".concat(pid, "/merge_requests/").concat(iid);
  var stamp = "".concat(m.id, ":").concat(m.updatedAt);
  var notes = useLoad("mr-notes:".concat(stamp), function () {
    return client.notes(m.id);
  });
  var approvals = useLoad("mr-appr:".concat(stamp), function () {
    return client.approvals(m.id);
  });
  var diffs = useLoad(tab === "changes" ? "mr-diffs:".concat(stamp) : "", function () {
    return getJson(glReq(view, "".concat(path, "/diffs?per_page=100")));
  });
  var commits = useLoad(tab === "commits" ? "mr-commits:".concat(stamp) : "", function () {
    return getJson(glReq(view, "".concat(path, "/commits?per_page=100")));
  });
  useEffect(function () {
    setTab("overview");
  }, [m.id]);
  var open = ((_notes$value2 = notes.value) !== null && _notes$value2 !== void 0 ? _notes$value2 : []).filter(function (t) {
    return t.resolvable && !t.resolved;
  }).length;
  var threads = ((_notes$value3 = notes.value) !== null && _notes$value3 !== void 0 ? _notes$value3 : []).filter(function (t) {
    return t.resolvable;
  }).length;
  var a = approvals.value;
  var changes = (_m$raw$changes_count = m.raw.changes_count) !== null && _m$raw$changes_count !== void 0 ? _m$raw$changes_count : null;
  return /*#__PURE__*/React.createElement("aside", {
    className: "wk-detail".concat(expanded ? " expanded" : ""),
    "aria-label": tx("Merge request {key}", {
      key: m.key
    })
  }, /*#__PURE__*/React.createElement(DetailHead, {
    url: m.url,
    onClose: onClose,
    expanded: expanded,
    onExpand: onExpand,
    onAddToChat: onAddToChat,
    chatText: "".concat(m.key, ": ").concat(m.title, "\n").concat(m.url),
    crumbs: /*#__PURE__*/React.createElement(React.Fragment, null, m.repo && /*#__PURE__*/React.createElement("span", null, m.repo), m.repo && /*#__PURE__*/React.createElement(Icon, {
      name: "chevron",
      size: 11
    }), /*#__PURE__*/React.createElement(ExtLink, {
      href: m.url
    }, "!", m.number))
  }), /*#__PURE__*/React.createElement("div", {
    className: "wk-detail-tabs"
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    options: [["overview", "Overview"], ["changes", "Changes", null, changes], ["commits", "Commits"]].concat(_toConsumableArray(m.pipeline ? [["pipeline", "Pipeline"]] : []))
  })), /*#__PURE__*/React.createElement("div", {
    className: "wk-detail-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-detail-main"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wk-detail-title"
  }, m.title), /*#__PURE__*/React.createElement("p", {
    className: "wk-detail-sub"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-state mr-".concat(m.state === "merged" ? "merged" : m.draft ? "draft" : "opened")
  }, /*#__PURE__*/React.createElement(MrStateIcon, {
    m: m,
    size: 14
  }), tx(m.state === "merged" ? "Merged" : m.draft ? "Draft" : "Open")), /*#__PURE__*/React.createElement("b", null, ((_m$authorP4 = m.authorP) === null || _m$authorP4 === void 0 ? void 0 : _m$authorP4.name) || m.author), " ", tx("wants to merge"), " ", /*#__PURE__*/React.createElement(Branch, {
    name: m.source
  }), " ", tx("into"), " ", /*#__PURE__*/React.createElement(Branch, {
    name: m.target
  }), /*#__PURE__*/React.createElement("span", null, "\xB7 ", tx("updated {time}", {
    time: agoLong(m.updatedAt)
  }))), tab === "overview" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("ul", {
    className: "wk-checks",
    "aria-label": tx("Merge checks")
  }, /*#__PURE__*/React.createElement(Check, {
    tone: m.tone
  }, m.tone === "ok" ? tx("Ready to merge") : tx("Merge status: {status}", {
    status: tx(m.statusLabel)
  })), m.pipeline ? /*#__PURE__*/React.createElement(Check, {
    tone: m.pipeline.tone
  }, tx("Pipeline {status}", {
    status: ciWord(m.pipeline.status).toLowerCase()
  }), " ", /*#__PURE__*/React.createElement(ExtLink, {
    href: m.pipeline.url
  }, "#", String(m.pipeline.id).split(":")[1])) : /*#__PURE__*/React.createElement(Check, {
    tone: "idle"
  }, tx("No pipeline for this head")), a && /*#__PURE__*/React.createElement(Check, {
    tone: a.left > 0 ? "warn" : a.by.length ? "ok" : "idle"
  }, a.by.length ? tx("Approved by {names}", {
    names: a.by.join(", ")
  }) : tx("No approvals yet"), a.left > 0 ? " \xB7 ".concat(tx("{n} more needed", {
    n: a.left
  })) : ""), /*#__PURE__*/React.createElement(Check, {
    tone: m.conflicts ? "bad" : "ok"
  }, tx(m.conflicts ? "Has merge conflicts" : "No conflicts with the target branch")), threads > 0 && /*#__PURE__*/React.createElement(Check, {
    tone: open ? "warn" : "ok"
  }, open ? tx("{open} of {total} threads unresolved", {
    open: open,
    total: threads
  }) : tx("All {total} threads resolved", {
    total: threads
  }))), /*#__PURE__*/React.createElement("div", {
    className: "wk-inline-props"
  }, m.reviewerPs.length > 0 && /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("em", null, tx("Reviewers")), /*#__PURE__*/React.createElement(AvatarStack, {
    people: m.reviewerPs,
    max: 5
  }), m.reviewerPs.map(function (r) {
    return r.name || r.username;
  }).join(", ")), m.milestone && /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("em", null, tx("Milestone")), /*#__PURE__*/React.createElement(Icon, {
    name: "milestone",
    size: 13
  }), m.milestone), m.tags.length > 0 && /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("em", null, tx("Labels")), /*#__PURE__*/React.createElement("span", {
    className: "wk-labels wrap"
  }, m.tags.map(function (n) {
    return /*#__PURE__*/React.createElement(Label, {
      key: n,
      name: n
    });
  })))), /*#__PURE__*/React.createElement(Markdown, {
    source: m.body,
    base: m.url
  }), MrExtra && /*#__PURE__*/React.createElement(MrExtra, {
    m: m,
    view: view,
    path: path,
    stamp: stamp
  }), /*#__PURE__*/React.createElement("section", {
    className: "wk-section"
  }, /*#__PURE__*/React.createElement("h3", null, tx("Activity"), ((_notes$value4 = notes.value) === null || _notes$value4 === void 0 ? void 0 : _notes$value4.length) > 0 && /*#__PURE__*/React.createElement("span", {
    className: "wk-group-count"
  }, notes.value.reduce(function (n, t) {
    return n + t.notes.length;
  }, 0))), /*#__PURE__*/React.createElement(Threads, {
    state: notes,
    base: m.url
  }))), tab === "changes" && (diffs.error ? /*#__PURE__*/React.createElement(ErrorBanner, {
    message: diffs.error,
    onRetry: diffs.reload
  }) : !diffs.value ? /*#__PURE__*/React.createElement(Skeleton, {
    rows: 6
  }) : !diffs.value.length ? /*#__PURE__*/React.createElement("p", {
    className: "wk-muted"
  }, tx("No changes.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "wk-muted wk-hint"
  }, tx("{n} files changed. Reading only: comment and approve in the tracker.", {
    n: "".concat(diffs.value.length).concat(diffs.value.length === 100 ? "+" : "")
  })), diffs.value.map(function (f, i) {
    return /*#__PURE__*/React.createElement(DiffFile, {
      key: "".concat(f.old_path, ":").concat(f.new_path),
      f: f,
      startOpen: i < 8
    });
  }))), tab === "commits" && (commits.error ? /*#__PURE__*/React.createElement(ErrorBanner, {
    message: commits.error,
    onRetry: commits.reload
  }) : !commits.value ? /*#__PURE__*/React.createElement(Skeleton, {
    rows: 5
  }) : /*#__PURE__*/React.createElement("ul", {
    className: "wk-commits"
  }, commits.value.map(function (c) {
    return /*#__PURE__*/React.createElement("li", {
      key: c.id
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "commit",
      size: 14
    }), /*#__PURE__*/React.createElement("span", {
      className: "wk-title"
    }, c.title), /*#__PURE__*/React.createElement("span", {
      className: "wk-muted"
    }, c.author_name), /*#__PURE__*/React.createElement("time", {
      className: "wk-updated",
      title: fmtFull(c.authored_date)
    }, ago(c.authored_date)), /*#__PURE__*/React.createElement(ExtLink, {
      href: c.web_url,
      className: "wk-sha"
    }, c.short_id));
  }))), tab === "pipeline" && m.pipeline && /*#__PURE__*/React.createElement(PipelineJobs, {
    view: view,
    pipelineId: m.pipeline.id
  }))));
}

// ── Pipelines ──────────────────────────────────────────────────────────────
var PIPE_TABS = [["all", "All"], ["running", "Running"], ["failed", "Failed"], ["success", "Passed"], ["other", "Skipped or manual"]];
var pipeBucket = function pipeBucket(s) {
  return s === "success" ? "success" : s === "failed" ? "failed" : /^(running|pending|created|preparing|waiting_for_resource|scheduled)$/.test(s) ? "running" : "other";
};
var PipeRow = React.memo(function PipeRow(_ref53) {
  var p = _ref53.p,
    active = _ref53.active,
    cursor = _ref53.cursor,
    onOpen = _ref53.onOpen;
  var isMr = p.ref.startsWith("!");
  return /*#__PURE__*/React.createElement("div", {
    role: "row",
    tabIndex: -1,
    "data-row": p.id,
    className: "wk-row wk-row-pipe".concat(active ? " active" : "").concat(cursor ? " cursor" : ""),
    onClick: function onClick() {
      return onOpen(p.id);
    }
  }, /*#__PURE__*/React.createElement(CiBadge, {
    status: p.status
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-key"
  }, p.key), /*#__PURE__*/React.createElement("span", {
    className: "wk-pipe-ref"
  }, isMr ? /*#__PURE__*/React.createElement("span", {
    className: "wk-branch"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mrs",
    size: 12
  }), /*#__PURE__*/React.createElement("span", null, tx("Merge request {key}", {
    key: p.ref
  }))) : /*#__PURE__*/React.createElement(Branch, {
    name: p.ref
  }), p.raw.name && /*#__PURE__*/React.createElement("span", {
    className: "wk-title"
  }, p.raw.name)), /*#__PURE__*/React.createElement("span", {
    className: "wk-row-meta"
  }, /*#__PURE__*/React.createElement("code", {
    className: "wk-sha"
  }, p.sha), /*#__PURE__*/React.createElement("span", {
    className: "wk-source"
  }, sourceWord(p.source)), /*#__PURE__*/React.createElement("time", {
    className: "wk-updated",
    title: tx("Updated {time}", {
      time: fmtFull(p.updatedAt)
    })
  }, ago(p.updatedAt))));
});
function PipelinesView(_ref54) {
  var items = _ref54.items,
    prefs = _ref54.prefs,
    setPrefs = _ref54.setPrefs,
    query = _ref54.query,
    openId = _ref54.openId,
    onOpen = _ref54.onOpen,
    onEscape = _ref54.onEscape,
    searchRef = _ref54.searchRef;
  var _useState13 = useState(null),
    _useState14 = _slicedToArray(_useState13, 2),
    cursor = _useState14[0],
    setCursor = _useState14[1];
  var p = _objectSpread({
    bucket: "all",
    refs: [],
    sources: []
  }, prefs);
  var set = function set(patch) {
    return setPrefs(_objectSpread(_objectSpread({}, p), patch));
  };
  var counts = useMemo(function () {
    var c = {
      all: items.length,
      running: 0,
      failed: 0,
      success: 0,
      other: 0
    };
    var _iterator11 = _createForOfIteratorHelper(items),
      _step11;
    try {
      for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
        var x = _step11.value;
        var b = pipeBucket(x.status);
        if (b in c) c[b]++;
      }
    } catch (err) {
      _iterator11.e(err);
    } finally {
      _iterator11.f();
    }
    return c;
  }, [items]);
  var facets = useMemo(function () {
    var tally = function tally(f) {
      var m = new Map();
      var _iterator12 = _createForOfIteratorHelper(items),
        _step12;
      try {
        for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
          var _m$get3;
          var it = _step12.value;
          m.set(f(it), ((_m$get3 = m.get(f(it))) !== null && _m$get3 !== void 0 ? _m$get3 : 0) + 1);
        }
      } catch (err) {
        _iterator12.e(err);
      } finally {
        _iterator12.f();
      }
      return _toConsumableArray(m.entries()).sort(function (a, b) {
        return b[1] - a[1];
      }).map(function (_ref55) {
        var _ref56 = _slicedToArray(_ref55, 2),
          v = _ref56[0],
          c = _ref56[1];
        return {
          value: v,
          label: sourceWord(v),
          count: c
        };
      });
    };
    return {
      refs: tally(function (x) {
        return x.ref;
      }),
      sources: tally(function (x) {
        return x.source;
      })
    };
  }, [items]);
  var shown = useMemo(function () {
    return items.filter(function (x) {
      return (p.bucket === "all" || pipeBucket(x.status) === p.bucket) && (!p.refs.length || p.refs.includes(x.ref)) && (!p.sources.length || p.sources.includes(x.source)) && matchQuery(query, x.key, x.ref, x.sha, x.status, x.source, x.raw.name);
    });
  }, [items, p.bucket, p.refs, p.sources, query]);
  var ids = useMemo(function () {
    return shown.map(function (x) {
      return x.id;
    });
  }, [shown]);
  useListKeys({
    ids: ids,
    cursor: cursor,
    setCursor: setCursor,
    onOpen: onOpen,
    onEscape: onEscape,
    searchRef: searchRef
  });
  var filtered = p.refs.length + p.sources.length > 0 || p.bucket !== "all" || !!query;
  var clear = function clear() {
    return set({
      refs: [],
      sources: [],
      bucket: "all"
    });
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "wk-toolbar"
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: p.bucket,
    onChange: function onChange(bucket) {
      return set({
        bucket: bucket
      });
    },
    options: PIPE_TABS.map(function (_ref57) {
      var _ref58 = _slicedToArray(_ref57, 2),
        id = _ref58[0],
        label = _ref58[1];
      return [id, label, null, counts[id]];
    })
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-sep"
  }), /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "branch",
    label: "Ref",
    options: facets.refs,
    selected: p.refs,
    onChange: function onChange(refs) {
      return set({
        refs: refs
      });
    }
  }), facets.sources.length > 1 && /*#__PURE__*/React.createElement(FilterMenu, {
    icon: "filter",
    label: "Trigger",
    options: facets.sources,
    selected: p.sources,
    onChange: function onChange(sources) {
      return set({
        sources: sources
      });
    },
    searchable: false
  }), filtered && !query && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-linkbtn",
    onClick: clear
  }, tx("Clear filters")), /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-fill"
  }), shown.length !== items.length && /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-count"
  }, shown.length, " of ", items.length)), /*#__PURE__*/React.createElement("div", {
    className: "wk-content"
  }, !shown.length ? /*#__PURE__*/React.createElement(Empty, {
    icon: "pipelines",
    title: filtered ? "No pipelines match" : "No pipelines yet",
    action: filtered && /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "wk-btn",
      onClick: clear
    }, tx("Clear filters"))
  }, filtered ? "Try another status or search." : "Pipelines show up here once the project runs one.") : /*#__PURE__*/React.createElement("div", {
    className: "wk-list",
    role: "table",
    "aria-label": tx("Pipelines")
  }, shown.map(function (x) {
    return /*#__PURE__*/React.createElement(PipeRow, {
      key: x.id,
      p: x,
      active: openId === x.id,
      cursor: cursor === x.id,
      onOpen: onOpen
    });
  }))));
}
function PipelineDetail(_ref59) {
  var _full$value, _d$status, _d$created_at;
  var p = _ref59.pipe,
    view = _ref59.view,
    onClose = _ref59.onClose,
    expanded = _ref59.expanded,
    onExpand = _ref59.onExpand,
    onAddToChat = _ref59.onAddToChat;
  var _String$split3 = String(p.id).split(":"),
    _String$split4 = _slicedToArray(_String$split3, 2),
    pid = _String$split4[0],
    id = _String$split4[1];
  var full = useLoad("pipe:".concat(p.id, ":").concat(p.status), function () {
    return getJson(glReq(view, "projects/".concat(pid, "/pipelines/").concat(id)));
  });
  var d = (_full$value = full.value) !== null && _full$value !== void 0 ? _full$value : p.raw;
  var user = person(d.user);
  return /*#__PURE__*/React.createElement("aside", {
    className: "wk-detail".concat(expanded ? " expanded" : ""),
    "aria-label": tx("Pipeline {key}", {
      key: p.key
    })
  }, /*#__PURE__*/React.createElement(DetailHead, {
    url: p.url,
    onClose: onClose,
    expanded: expanded,
    onExpand: onExpand,
    onAddToChat: onAddToChat,
    chatText: "Pipeline ".concat(p.key, " (").concat(p.status, ") on ").concat(p.ref, "\n").concat(p.url),
    crumbs: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, tx("Pipeline")), /*#__PURE__*/React.createElement(Icon, {
      name: "chevron",
      size: 11
    }), /*#__PURE__*/React.createElement(ExtLink, {
      href: p.url
    }, p.key))
  }), /*#__PURE__*/React.createElement("div", {
    className: "wk-detail-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-detail-main"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wk-detail-title"
  }, d.name || (p.ref.startsWith("!") ? tx("Merge request {key}", {
    key: p.ref
  }) : p.ref)), /*#__PURE__*/React.createElement("p", {
    className: "wk-detail-sub"
  }, /*#__PURE__*/React.createElement(CiBadge, {
    status: (_d$status = d.status) !== null && _d$status !== void 0 ? _d$status : p.status
  }), user && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Avatar, {
    person: user,
    size: 18
  }), /*#__PURE__*/React.createElement("b", null, user.name)), /*#__PURE__*/React.createElement("span", null, "\xB7 ", sourceWord(p.source)), /*#__PURE__*/React.createElement("time", {
    title: fmtFull(d.created_at)
  }, "\xB7 ", agoLong((_d$created_at = d.created_at) !== null && _d$created_at !== void 0 ? _d$created_at : p.updatedAt))), /*#__PURE__*/React.createElement("div", {
    className: "wk-inline-props"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("em", null, tx("Ref")), p.ref.startsWith("!") ? /*#__PURE__*/React.createElement("span", {
    className: "wk-branch"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mrs",
    size: 12
  }), /*#__PURE__*/React.createElement("span", null, p.ref)) : /*#__PURE__*/React.createElement(Branch, {
    name: p.ref
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("em", null, tx("Commit")), /*#__PURE__*/React.createElement("code", {
    className: "wk-sha"
  }, p.sha)), d.duration != null && /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("em", null, tx("Duration")), /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 13
  }), fmtDuration(d.duration)), d.queued_duration != null && d.queued_duration >= 1 && /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("em", null, tx("Queued")), fmtDuration(d.queued_duration)), d.coverage != null && /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("em", null, tx("Coverage")), d.coverage, "%")), d.yaml_errors && /*#__PURE__*/React.createElement(ErrorBanner, {
    message: d.yaml_errors
  }), /*#__PURE__*/React.createElement("section", {
    className: "wk-section"
  }, /*#__PURE__*/React.createElement("h3", null, tx("Jobs")), /*#__PURE__*/React.createElement(PipelineJobs, {
    view: view,
    pipelineId: p.id
  })))));
}

/* work/50-page.jsx */
/* Work page: the shell (view list on the left, the active view on the right)
   and the dialog that edits connections and views. Views and connections are
   local settings; nothing here writes to a tracker. */

var KIND_ICON = {
  issues: "issues",
  mrs: "mrs",
  pipelines: "pipelines"
};
var LAYOUTS = [["list", "List", "list"], ["board", "Board", "board"], ["timeline", "Timeline", "timeline"]];
var whoLabel = function whoLabel(v) {
  var _window$OMP_WORK_VIEW, _window$OMP_WORK_VIEW2;
  return tx((_window$OMP_WORK_VIEW = (_window$OMP_WORK_VIEW2 = window.OMP_WORK_VIEWS.whoOptions(v.kind, v.platform).find(function (_ref60) {
    var _ref61 = _slicedToArray(_ref60, 1),
      id = _ref61[0];
    return id === v.who;
  })) === null || _window$OMP_WORK_VIEW2 === void 0 ? void 0 : _window$OMP_WORK_VIEW2[1]) !== null && _window$OMP_WORK_VIEW !== void 0 ? _window$OMP_WORK_VIEW : "");
};
var kindName = function kindName(k) {
  var _window$OMP_WORK_VIEW3;
  return tx((_window$OMP_WORK_VIEW3 = window.OMP_WORK_VIEWS.KINDS[k]) !== null && _window$OMP_WORK_VIEW3 !== void 0 ? _window$OMP_WORK_VIEW3 : k);
};

// ── Settings dialog ────────────────────────────────────────────────────────
function Field(_ref62) {
  var label = _ref62.label,
    hint = _ref62.hint,
    children = _ref62.children;
  return /*#__PURE__*/React.createElement("label", {
    className: "wk-field"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wk-field-label"
  }, tx(label)), children, hint && /*#__PURE__*/React.createElement("span", {
    className: "wk-field-hint"
  }, tx(hint)));
}
function ConnForm(_ref63) {
  var _conn$name, _conn$host, _conn$tokenEnv, _W$PLATFORMS$conn$pla;
  var conn = _ref63.conn,
    onChange = _ref63.onChange;
  var W = window.OMP_WORK;
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    test = _useState16[0],
    setTest = _useState16[1];
  var set = function set(patch) {
    setTest(null);
    onChange(_objectSpread(_objectSpread({}, conn), patch));
  };
  var check = /*#__PURE__*/function () {
    var _ref64 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var _e$message, _t2, _t3, _t4, _t5, _t6;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            setTest({
              busy: true
            });
            _context3.p = 1;
            _t2 = setTest;
            _t3 = tx;
            _context3.n = 2;
            return W.client(conn, run).whoami();
          case 2:
            _t4 = _context3.v;
            _t5 = _t3("Signed in as {user}", {
              user: _t4
            });
            _t2({
              ok: _t5
            });
            _context3.n = 4;
            break;
          case 3:
            _context3.p = 3;
            _t6 = _context3.v;
            setTest({
              err: String((_e$message = _t6 === null || _t6 === void 0 ? void 0 : _t6.message) !== null && _e$message !== void 0 ? _e$message : _t6)
            });
          case 4:
            return _context3.a(2);
        }
      }, _callee3, null, [[1, 3]]);
    }));
    return function check() {
      return _ref64.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Field, {
    label: "Name"
  }, /*#__PURE__*/React.createElement("input", {
    value: (_conn$name = conn.name) !== null && _conn$name !== void 0 ? _conn$name : "",
    onChange: function onChange(e) {
      return set({
        name: e.target.value
      });
    },
    placeholder: tx("Company GitLab"),
    autoFocus: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "wk-field-row"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Platform"
  }, /*#__PURE__*/React.createElement("select", {
    value: conn.platform,
    onChange: function onChange(e) {
      return set({
        platform: e.target.value,
        via: W.transports(e.target.value)[0].id
      });
    }
  }, Object.entries(W.PLATFORMS).map(function (_ref65) {
    var _ref66 = _slicedToArray(_ref65, 2),
      id = _ref66[0],
      p = _ref66[1];
    return /*#__PURE__*/React.createElement("option", {
      key: id,
      value: id
    }, p.label);
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "Sign-in"
  }, /*#__PURE__*/React.createElement("select", {
    value: conn.via,
    onChange: function onChange(e) {
      return set({
        via: e.target.value
      });
    }
  }, W.transports(conn.platform).filter(function (t) {
    return !t.disabled;
  }).map(function (t) {
    return /*#__PURE__*/React.createElement("option", {
      key: t.id,
      value: t.id
    }, tx(t.label));
  })))), conn.platform === "gitlab" && /*#__PURE__*/React.createElement(Field, {
    label: "Host",
    hint: "Leave empty for gitlab.com."
  }, /*#__PURE__*/React.createElement("input", {
    value: (_conn$host = conn.host) !== null && _conn$host !== void 0 ? _conn$host : "",
    onChange: function onChange(e) {
      return set({
        host: e.target.value.trim()
      });
    },
    placeholder: "gitlab.example.com",
    spellCheck: false
  })), conn.via === "token" && /*#__PURE__*/React.createElement(Field, {
    label: "Token variable",
    hint: "The name of an environment variable. The token itself never enters this app."
  }, /*#__PURE__*/React.createElement("input", {
    value: (_conn$tokenEnv = conn.tokenEnv) !== null && _conn$tokenEnv !== void 0 ? _conn$tokenEnv : "",
    onChange: function onChange(e) {
      return set({
        tokenEnv: e.target.value.trim()
      });
    },
    placeholder: "GITLAB_TOKEN",
    spellCheck: false
  })), /*#__PURE__*/React.createElement("p", {
    className: "wk-field-hint"
  }, (_W$PLATFORMS$conn$pla = W.PLATFORMS[conn.platform]) === null || _W$PLATFORMS$conn$pla === void 0 ? void 0 : _W$PLATFORMS$conn$pla.hint), /*#__PURE__*/React.createElement("div", {
    className: "wk-test"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-btn",
    onClick: check,
    disabled: test === null || test === void 0 ? void 0 : test.busy
  }, tx(test !== null && test !== void 0 && test.busy ? "Checking…" : "Test sign-in")), (test === null || test === void 0 ? void 0 : test.ok) && /*#__PURE__*/React.createElement("span", {
    className: "ok"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14
  }), test.ok), (test === null || test === void 0 ? void 0 : test.err) && /*#__PURE__*/React.createElement("span", {
    className: "bad"
  }, test.err)));
}
function ViewForm(_ref67) {
  var _view$name, _view$team, _view$project, _places$value, _view$members, _view$columns, _view$branch;
  var view = _ref67.view,
    conns = _ref67.conns,
    onChange = _ref67.onChange;
  var V = window.OMP_WORK_VIEWS;
  var conn = conns.find(function (c) {
    return c.id === view.connId;
  });
  var set = function set(patch) {
    return onChange(_objectSpread(_objectSpread({}, view), patch));
  };
  var resolved = useMemo(function () {
    return V.resolve(view, conns);
  }, [view, conns]);
  var places = useLoad(resolved ? "places:".concat(view.connId, ":").concat(view.scope) : "", function () {
    return V.loadChoices("places", resolved, run);
  });
  var whos = conn ? V.whoOptions(view.kind, conn.platform) : [];
  var listId = "wk-places-".concat(view.id);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Field, {
    label: "Name"
  }, /*#__PURE__*/React.createElement("input", {
    value: (_view$name = view.name) !== null && _view$name !== void 0 ? _view$name : "",
    onChange: function onChange(e) {
      return set({
        name: e.target.value
      });
    },
    placeholder: tx("Team issues"),
    autoFocus: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "wk-field-row"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Connection"
  }, /*#__PURE__*/React.createElement("select", {
    value: view.connId,
    onChange: function onChange(e) {
      return set({
        connId: e.target.value
      });
    }
  }, conns.map(function (c) {
    return /*#__PURE__*/React.createElement("option", {
      key: c.id,
      value: c.id
    }, c.name);
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "Shows"
  }, /*#__PURE__*/React.createElement("select", {
    value: view.kind,
    onChange: function onChange(e) {
      return set({
        kind: e.target.value,
        who: "all",
        scope: e.target.value === "pipelines" ? "project" : view.scope
      });
    }
  }, (conn ? V.kinds(conn.platform) : ["issues"]).map(function (k) {
    return /*#__PURE__*/React.createElement("option", {
      key: k,
      value: k
    }, kindName(k));
  })))), (conn === null || conn === void 0 ? void 0 : conn.platform) === "linear" ? /*#__PURE__*/React.createElement(Field, {
    label: "Team key",
    hint: "For example ENG."
  }, /*#__PURE__*/React.createElement("input", {
    value: (_view$team = view.team) !== null && _view$team !== void 0 ? _view$team : "",
    onChange: function onChange(e) {
      return set({
        team: e.target.value.trim()
      });
    },
    list: listId,
    spellCheck: false
  })) : /*#__PURE__*/React.createElement("div", {
    className: "wk-field-row"
  }, (conn === null || conn === void 0 ? void 0 : conn.platform) === "gitlab" && view.kind !== "pipelines" && /*#__PURE__*/React.createElement(Field, {
    label: "From"
  }, /*#__PURE__*/React.createElement("select", {
    value: view.scope,
    onChange: function onChange(e) {
      return set({
        scope: e.target.value
      });
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "project"
  }, tx("One project")), /*#__PURE__*/React.createElement("option", {
    value: "group"
  }, tx("A group")))), /*#__PURE__*/React.createElement(Field, {
    label: (conn === null || conn === void 0 ? void 0 : conn.platform) === "github" ? "Repository" : view.scope === "group" ? "Group path" : "Project path"
  }, /*#__PURE__*/React.createElement("input", {
    value: (_view$project = view.project) !== null && _view$project !== void 0 ? _view$project : "",
    onChange: function onChange(e) {
      return set({
        project: e.target.value.trim()
      });
    },
    list: listId,
    placeholder: (conn === null || conn === void 0 ? void 0 : conn.platform) === "github" ? "owner/name" : view.scope === "group" ? "company/erp" : "group/project",
    spellCheck: false
  }))), /*#__PURE__*/React.createElement("datalist", {
    id: listId
  }, ((_places$value = places.value) !== null && _places$value !== void 0 ? _places$value : []).map(function (o) {
    return /*#__PURE__*/React.createElement("option", {
      key: o.value,
      value: o.value
    }, o.label);
  })), whos.length > 0 && /*#__PURE__*/React.createElement(Field, {
    label: "Whose"
  }, /*#__PURE__*/React.createElement("select", {
    value: view.who,
    onChange: function onChange(e) {
      return set({
        who: e.target.value
      });
    }
  }, whos.map(function (_ref68) {
    var _ref69 = _slicedToArray(_ref68, 2),
      id = _ref69[0],
      label = _ref69[1];
    return /*#__PURE__*/React.createElement("option", {
      key: id,
      value: id
    }, tx(label));
  }))), view.who === "team" && whos.length > 0 && /*#__PURE__*/React.createElement(Field, {
    label: "Team members",
    hint: "Usernames, separated by commas."
  }, /*#__PURE__*/React.createElement("input", {
    value: (_view$members = view.members) !== null && _view$members !== void 0 ? _view$members : "",
    onChange: function onChange(e) {
      return set({
        members: e.target.value
      });
    },
    placeholder: "ana, bao, chi",
    spellCheck: false
  })), view.kind === "issues" && (conn === null || conn === void 0 ? void 0 : conn.platform) !== "linear" && /*#__PURE__*/React.createElement(Field, {
    label: "Status labels",
    hint: "Optional. The order of the labels that act as statuses, e.g. STATUS::TODO, STATUS::DOING."
  }, /*#__PURE__*/React.createElement("input", {
    value: (_view$columns = view.columns) !== null && _view$columns !== void 0 ? _view$columns : "",
    onChange: function onChange(e) {
      return set({
        columns: e.target.value
      });
    },
    spellCheck: false
  })), view.kind === "pipelines" && /*#__PURE__*/React.createElement(Field, {
    label: "Branch",
    hint: "Optional: only this ref."
  }, /*#__PURE__*/React.createElement("input", {
    value: (_view$branch = view.branch) !== null && _view$branch !== void 0 ? _view$branch : "",
    onChange: function onChange(e) {
      return set({
        branch: e.target.value.trim()
      });
    },
    placeholder: "main",
    spellCheck: false
  })));
}
/** `target`: { type: "view" | "conn", id? } — id absent: a new one. */
function SettingsDialog(_ref70) {
  var config = _ref70.config,
    target = _ref70.target,
    onSave = _ref70.onSave,
    onClose = _ref70.onClose;
  var ref = useRef(null);
  var isView = target.type === "view";
  var _useState17 = useState(function () {
      var _config$conns$0$id, _config$conns$;
      var found = (isView ? config.views : config.conns).find(function (x) {
        return x.id === target.id;
      });
      if (found) return _objectSpread({}, found);
      return isView ? {
        id: uid("v"),
        connId: (_config$conns$0$id = (_config$conns$ = config.conns[0]) === null || _config$conns$ === void 0 ? void 0 : _config$conns$.id) !== null && _config$conns$0$id !== void 0 ? _config$conns$0$id : "",
        name: "",
        kind: "issues",
        project: "",
        scope: "project",
        who: "all",
        members: "",
        columns: "",
        team: "",
        branch: ""
      } : {
        id: uid("c"),
        name: "",
        platform: "gitlab",
        via: "cli",
        host: "",
        tokenEnv: ""
      };
    }),
    _useState18 = _slicedToArray(_useState17, 2),
    draft = _useState18[0],
    setDraft = _useState18[1];
  var _useState19 = useState(false),
    _useState20 = _slicedToArray(_useState19, 2),
    asked = _useState20[0],
    setAsked = _useState20[1];
  useEffect(function () {
    var _ref$current;
    (_ref$current = ref.current) === null || _ref$current === void 0 || _ref$current.showModal();
  }, []);
  var existing = !!target.id;
  var problems = isView ? window.OMP_WORK_VIEWS.validateView(draft, config.conns.find(function (c) {
    return c.id === draft.connId;
  })) : window.OMP_WORK.validate(draft);
  var save = function save(e) {
    e.preventDefault();
    if (problems.length) return;
    var key = isView ? "views" : "conns";
    var list = existing ? config[key].map(function (x) {
      return x.id === draft.id ? draft : x;
    }) : [].concat(_toConsumableArray(config[key]), [draft]);
    onSave(_objectSpread(_objectSpread({}, config), {}, _defineProperty({}, key, list)), isView ? draft.id : null);
  };
  var remove = function remove() {
    if (!asked) {
      setAsked(true);
      return;
    }
    onSave(isView ? _objectSpread(_objectSpread({}, config), {}, {
      views: config.views.filter(function (v) {
        return v.id !== draft.id;
      })
    }) : {
      conns: config.conns.filter(function (c) {
        return c.id !== draft.id;
      }),
      views: config.views.filter(function (v) {
        return v.connId !== draft.id;
      })
    }, null);
  };
  var orphaned = !isView && existing ? config.views.filter(function (v) {
    return v.connId === draft.id;
  }).length : 0;
  return /*#__PURE__*/React.createElement("dialog", {
    ref: ref,
    className: "wk-dialog",
    onClose: onClose,
    "aria-labelledby": "wk-dialog-title"
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: save
  }, /*#__PURE__*/React.createElement("header", null, /*#__PURE__*/React.createElement("h2", {
    id: "wk-dialog-title"
  }, tx(existing ? isView ? "Edit view" : "Edit connection" : isView ? "New view" : "New connection")), /*#__PURE__*/React.createElement(IconButton, {
    icon: "close",
    label: "Close",
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    className: "wk-dialog-body"
  }, isView ? /*#__PURE__*/React.createElement(ViewForm, {
    view: draft,
    conns: config.conns,
    onChange: setDraft
  }) : /*#__PURE__*/React.createElement(ConnForm, {
    conn: draft,
    onChange: setDraft
  }), problems.length > 0 && /*#__PURE__*/React.createElement("ul", {
    className: "wk-problems"
  }, problems.map(function (x) {
    return /*#__PURE__*/React.createElement("li", {
      key: x
    }, tx(x));
  }))), /*#__PURE__*/React.createElement("footer", null, existing && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-btn danger",
    onClick: remove
  }, asked ? orphaned ? tx("Remove it and its {n} views", {
    n: orphaned
  }) : tx("Really remove") : tx("Remove")), /*#__PURE__*/React.createElement("span", {
    className: "wk-toolbar-fill"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-btn",
    onClick: onClose
  }, tx("Cancel")), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "wk-btn primary",
    disabled: problems.length > 0
  }, tx("Save")))));
}

// ── Sidebar ────────────────────────────────────────────────────────────────
function SideItem(_ref71) {
  var view = _ref71.view,
    resolved = _ref71.resolved,
    active = _ref71.active,
    onPick = _ref71.onPick;
  var items = useCached(viewKey(resolved));
  var badge = null;
  if (items && view.kind === "issues") badge = items.filter(function (i) {
    return !i.closed;
  }).length;else if (items && view.kind === "mrs") badge = items.length;
  var last = items && view.kind === "pipelines" ? items[0] : null;
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-side-item".concat(active ? " on" : ""),
    "aria-current": active ? "page" : undefined,
    onClick: function onClick() {
      return onPick(view.id);
    },
    title: view.project || view.team || view.name
  }, /*#__PURE__*/React.createElement(Icon, {
    name: KIND_ICON[view.kind]
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-side-name"
  }, view.name), last ? /*#__PURE__*/React.createElement(CiIcon, {
    status: last.status,
    size: 14
  }) : badge != null && /*#__PURE__*/React.createElement("span", {
    className: "wk-side-count"
  }, badge));
}
function ConnRow(_ref72) {
  var conn = _ref72.conn,
    onEdit = _ref72.onEdit;
  var me = useLoad("me:".concat(conn.id, ":").concat(conn.via, ":").concat(conn.host, ":").concat(conn.tokenEnv), function () {
    return window.OMP_WORK.client(conn, run).whoami();
  });
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-side-conn",
    onClick: function onClick() {
      return onEdit(conn.id);
    },
    title: tx("Edit connection")
  }, /*#__PURE__*/React.createElement("i", {
    className: "wk-tone-dot ".concat(me.error ? "bad" : me.value ? "ok" : "idle")
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-side-name"
  }, conn.name), /*#__PURE__*/React.createElement("span", {
    className: "wk-side-sub"
  }, me.error ? tx("sign-in failed") : me.value ? "@".concat(me.value) : "…"));
}

// ── Page ───────────────────────────────────────────────────────────────────
function WorkPage(_ref73) {
  var _ref76, _config$views$find, _data$value, _allPrefs$view$id, _items$find, _prefs$layout;
  var onAddToChat = _ref73.onAddToChat;
  var _useState21 = useState(loadConfig),
    _useState22 = _slicedToArray(_useState21, 2),
    config = _useState22[0],
    setConfig = _useState22[1];
  var _useState23 = useState(function () {
      var _localStorage$getItem;
      return (_localStorage$getItem = localStorage.getItem(K_ACTIVE)) !== null && _localStorage$getItem !== void 0 ? _localStorage$getItem : "";
    }),
    _useState24 = _slicedToArray(_useState23, 2),
    activeId = _useState24[0],
    setActiveId = _useState24[1];
  var _useState25 = useState(function () {
      return readLs(K_PREFS, {});
    }),
    _useState26 = _slicedToArray(_useState25, 2),
    allPrefs = _useState26[0],
    setAllPrefs = _useState26[1];
  var _useState27 = useState(""),
    _useState28 = _slicedToArray(_useState27, 2),
    query = _useState28[0],
    setQuery = _useState28[1];
  var _useState29 = useState(null),
    _useState30 = _slicedToArray(_useState29, 2),
    openId = _useState30[0],
    setOpenId = _useState30[1];
  var _useState31 = useState(null),
    _useState32 = _slicedToArray(_useState31, 2),
    dialog = _useState32[0],
    setDialog = _useState32[1];
  var searchRef = useRef(null);
  var pageRef = useRef(null);
  var _useState33 = useState(false),
    _useState34 = _slicedToArray(_useState33, 2),
    narrow = _useState34[0],
    setNarrow = _useState34[1]; // beside Codex's browser pane: the view list folds into the title
  var V = window.OMP_WORK_VIEWS;
  useLayoutEffect(function () {
    var ro = new ResizeObserver(function (_ref74) {
      var _ref75 = _slicedToArray(_ref74, 1),
        e = _ref75[0];
      return setNarrow(e.contentRect.width < 900);
    });
    ro.observe(pageRef.current);
    return function () {
      return ro.disconnect();
    };
  }, []);
  var view = (_ref76 = (_config$views$find = config.views.find(function (v) {
    return v.id === activeId;
  })) !== null && _config$views$find !== void 0 ? _config$views$find : config.views[0]) !== null && _ref76 !== void 0 ? _ref76 : null;
  var resolved = useMemo(function () {
    return view ? V.resolve(view, config.conns) : null;
  }, [view, config.conns]);
  var key = viewKey(resolved);
  var data = useLoad(key, function () {
    return loadView(resolved);
  }, 120000);
  var items = (_data$value = data.value) !== null && _data$value !== void 0 ? _data$value : [];
  var colorsKey = resolved && resolved.kind !== "pipelines" ? "labels:".concat(resolved.connId, ":").concat(resolved.scope, ":").concat(resolved.project) : "";
  var colors = useLoad(colorsKey, function () {
    return loadLabelColors(resolved);
  });
  var colorMap = useMemo(function () {
    var _colors$value;
    return (_colors$value = colors.value) !== null && _colors$value !== void 0 ? _colors$value : new Map();
  }, [colors.value]);
  var prefs = (_allPrefs$view$id = allPrefs[view === null || view === void 0 ? void 0 : view.id]) !== null && _allPrefs$view$id !== void 0 ? _allPrefs$view$id : {};
  var setPrefs = useCallback(function (p) {
    return setAllPrefs(function (all) {
      var next = _objectSpread(_objectSpread({}, all), {}, _defineProperty({}, view.id, p));
      writeLs(K_PREFS, next);
      return next;
    });
  }, [view === null || view === void 0 ? void 0 : view.id]);
  var expanded = !!allPrefs._expanded;
  var setExpanded = function setExpanded(v) {
    return setAllPrefs(function (all) {
      var next = _objectSpread(_objectSpread({}, all), {}, {
        _expanded: v
      });
      writeLs(K_PREFS, next);
      return next;
    });
  };
  var pick = function pick(id) {
    setActiveId(id);
    localStorage.setItem(K_ACTIVE, id);
    setOpenId(null);
    setQuery("");
  };
  var saveConfig = function saveConfig(next, viewId) {
    writeLs(K_CONNS, next.conns);
    writeLs(K_VIEWS, next.views);
    setConfig(next);
    setDialog(null);
    if (viewId) pick(viewId);
  };
  // Fill the other views' counts once the one on screen is in.
  useEffect(function () {
    if (!data.value) return;
    var stop = false;
    _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
      var _iterator13, _step13, _loop, _ret, _t7;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            _iterator13 = _createForOfIteratorHelper(config.views);
            _context5.p = 1;
            _loop = /*#__PURE__*/_regenerator().m(function _loop() {
              var v, r;
              return _regenerator().w(function (_context4) {
                while (1) switch (_context4.n) {
                  case 0:
                    v = _step13.value;
                    if (!stop) {
                      _context4.n = 1;
                      break;
                    }
                    return _context4.a(2, {
                      v: void 0
                    });
                  case 1:
                    r = V.resolve(v, config.conns);
                    if (!(r && v.id !== (view === null || view === void 0 ? void 0 : view.id))) {
                      _context4.n = 2;
                      break;
                    }
                    _context4.n = 2;
                    return prefetch(viewKey(r), function () {
                      return loadView(r);
                    });
                  case 2:
                    return _context4.a(2);
                }
              }, _loop);
            });
            _iterator13.s();
          case 2:
            if ((_step13 = _iterator13.n()).done) {
              _context5.n = 5;
              break;
            }
            return _context5.d(_regeneratorValues(_loop()), 3);
          case 3:
            _ret = _context5.v;
            if (!_ret) {
              _context5.n = 4;
              break;
            }
            return _context5.a(2, _ret.v);
          case 4:
            _context5.n = 2;
            break;
          case 5:
            _context5.n = 7;
            break;
          case 6:
            _context5.p = 6;
            _t7 = _context5.v;
            _iterator13.e(_t7);
          case 7:
            _context5.p = 7;
            _iterator13.f();
            return _context5.f(7);
          case 8:
            return _context5.a(2);
        }
      }, _callee4, null, [[1, 6, 7, 8]]);
    }))();
    return function () {
      stop = true;
    };
  }, [!!data.value, config]);
  var open = openId ? (_items$find = items.find(function (i) {
    return i.id === openId;
  })) !== null && _items$find !== void 0 ? _items$find : null : null;
  var closeDetail = useCallback(function () {
    return setOpenId(null);
  }, []);
  var addToChat = onAddToChat ? function (text) {
    return onAddToChat(text);
  } : null;
  var layout = (_prefs$layout = prefs.layout) !== null && _prefs$layout !== void 0 ? _prefs$layout : "list";
  var byKind = ["issues", "mrs", "pipelines"].map(function (k) {
    return [k, config.views.filter(function (v) {
      return v.kind === k;
    })];
  }).filter(function (_ref78) {
    var _ref79 = _slicedToArray(_ref78, 2),
      vs = _ref79[1];
    return vs.length;
  });
  var url = resolved ? trackerUrl(resolved) : null;
  // Shift/Ctrl/Cmd+click on any tracker link: the system browser instead of Codex's.
  var linkClick = function linkClick(e) {
    var _window$__cdxTabs$sho, _window$__cdxTabs;
    var a = e.target instanceof Element ? e.target.closest("a[href]") : null;
    if (!a || !/^https?:/.test(a.href)) return;
    if (e.shiftKey || e.ctrlKey || e.metaKey) {
      e.preventDefault();
      openUrl(a.href, true);
    } else (_window$__cdxTabs$sho = (_window$__cdxTabs = window.__cdxTabs).showBrowser) === null || _window$__cdxTabs$sho === void 0 || _window$__cdxTabs$sho.call(_window$__cdxTabs);
  };
  // The host marks the page while it shares the window with Codex's browser pane.
  var _useState35 = useState(false),
    _useState36 = _slicedToArray(_useState35, 2),
    split = _useState36[0],
    setSplit = _useState36[1];
  useEffect(function () {
    var host = document.getElementById("cdx-work");
    if (!host) return undefined;
    var read = function read() {
      return setSplit(host.hasAttribute("data-split"));
    };
    var mo = new MutationObserver(read);
    mo.observe(host, {
      attributes: true,
      attributeFilter: ["data-split"]
    });
    read();
    return function () {
      return mo.disconnect();
    };
  }, []);
  var viewProps = {
    view: resolved,
    items: items,
    prefs: prefs,
    setPrefs: setPrefs,
    query: query,
    openId: openId,
    onOpen: setOpenId,
    onEscape: closeDetail,
    searchRef: searchRef
  };
  var detailProps = {
    view: resolved,
    onClose: closeDetail,
    expanded: expanded,
    onExpand: function onExpand() {
      return setExpanded(!expanded);
    },
    onAddToChat: addToChat
  };
  return /*#__PURE__*/React.createElement(LabelColors.Provider, {
    value: colorMap
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-page".concat(narrow ? " no-side" : ""),
    ref: pageRef,
    onClickCapture: linkClick
  }, /*#__PURE__*/React.createElement("nav", {
    className: "wk-side",
    "aria-label": tx("Work views")
  }, /*#__PURE__*/React.createElement("header", {
    className: "wk-side-head"
  }, /*#__PURE__*/React.createElement("h1", null, tx("Work")), /*#__PURE__*/React.createElement(IconButton, {
    icon: "plus",
    label: "New view",
    onClick: function onClick() {
      return setDialog({
        type: config.conns.length ? "view" : "conn"
      });
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "wk-side-scroll"
  }, byKind.map(function (_ref80) {
    var _ref81 = _slicedToArray(_ref80, 2),
      k = _ref81[0],
      vs = _ref81[1];
    return /*#__PURE__*/React.createElement("section", {
      key: k
    }, /*#__PURE__*/React.createElement("h2", {
      className: "wk-side-label"
    }, kindName(k)), vs.map(function (v) {
      return /*#__PURE__*/React.createElement(SideItem, {
        key: v.id,
        view: v,
        resolved: V.resolve(v, config.conns),
        active: v.id === (view === null || view === void 0 ? void 0 : view.id),
        onPick: pick
      });
    }));
  }), !config.views.length && /*#__PURE__*/React.createElement("p", {
    className: "wk-side-empty"
  }, tx("No views yet."))), /*#__PURE__*/React.createElement("footer", {
    className: "wk-side-foot"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "wk-side-label"
  }, tx("Connections")), config.conns.map(function (c) {
    return /*#__PURE__*/React.createElement(ConnRow, {
      key: c.id,
      conn: c,
      onEdit: function onEdit(id) {
        return setDialog({
          type: "conn",
          id: id
        });
      }
    });
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "wk-side-item",
    onClick: function onClick() {
      return setDialog({
        type: "conn"
      });
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus"
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-side-name"
  }, tx("Add connection"))))), /*#__PURE__*/React.createElement("main", {
    className: "wk-main"
  }, !resolved ? /*#__PURE__*/React.createElement(Empty, {
    icon: "issues",
    title: config.conns.length ? "Add your first view" : "Connect a tracker",
    action: /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "wk-btn primary",
      onClick: function onClick() {
        return setDialog({
          type: config.conns.length ? "view" : "conn"
        });
      }
    }, tx(config.conns.length ? "New view" : "Add connection"))
  }, config.conns.length ? "A view is a saved list: a team's issues, a project's merge requests or its pipelines." : "Work reads issues, merge requests and pipelines from GitLab, GitHub or Linear. It never changes them.") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
    className: "wk-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-head-title"
  }, /*#__PURE__*/React.createElement(Popover, {
    className: "wk-viewpick",
    button: function button(_ref82) {
      var o = _ref82.open,
        toggle = _ref82.toggle;
      return /*#__PURE__*/React.createElement("button", {
        type: "button",
        className: "wk-head-name",
        "aria-expanded": o,
        onClick: toggle
      }, /*#__PURE__*/React.createElement("h1", null, view.name), /*#__PURE__*/React.createElement(Icon, {
        name: "down",
        size: 12
      }));
    }
  }, function (close) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, config.views.map(function (v) {
      return /*#__PURE__*/React.createElement(MenuItem, {
        key: v.id,
        icon: /*#__PURE__*/React.createElement(Icon, {
          name: KIND_ICON[v.kind],
          size: 14
        }),
        checked: v.id === view.id,
        onClick: function onClick() {
          pick(v.id);
          close();
        }
      }, v.name);
    }), /*#__PURE__*/React.createElement("div", {
      className: "wk-menu-foot"
    }, /*#__PURE__*/React.createElement(MenuItem, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 14
      }),
      onClick: function onClick() {
        setDialog({
          type: "view"
        });
        close();
      }
    }, "New view")));
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-head-sub"
  }, [resolved.project || resolved.team, whoLabel(resolved)].filter(Boolean).join(" · "))), /*#__PURE__*/React.createElement("div", {
    className: "wk-head-actions"
  }, resolved.kind === "issues" && /*#__PURE__*/React.createElement(Tabs, {
    value: layout,
    onChange: function onChange(l) {
      return setPrefs(_objectSpread(_objectSpread({}, prefs), {}, {
        layout: l
      }));
    },
    options: LAYOUTS
  }), /*#__PURE__*/React.createElement(Search, {
    value: query,
    onChange: setQuery,
    placeholder: tx("Search {what}", {
      what: kindName(resolved.kind).toLowerCase()
    }),
    inputRef: searchRef
  }), /*#__PURE__*/React.createElement("span", {
    className: "wk-synced",
    title: data.at ? tx("Loaded {time}", {
      time: fmtFull(data.at)
    }) : ""
  }, data.loading ? tx("Syncing…") : data.at ? tx("Synced {time}", {
    time: agoLong(new Date(data.at).toISOString())
  }) : ""), /*#__PURE__*/React.createElement(IconButton, {
    icon: "refresh",
    label: "Refresh",
    onClick: data.reload,
    spin: data.loading
  }), url && /*#__PURE__*/React.createElement(IconButton, {
    icon: "external",
    label: "Open this list in the tracker",
    onClick: function onClick(e) {
      return openUrl(url, e.shiftKey || e.ctrlKey || e.metaKey);
    }
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "edit",
    label: "Edit view",
    onClick: function onClick() {
      return setDialog({
        type: "view",
        id: view.id
      });
    }
  }), split && /*#__PURE__*/React.createElement(IconButton, {
    icon: "expand",
    label: "Use the full page (covers the browser pane)",
    act: "full-page",
    onClick: function onClick() {
      var _window$__cdxTabs$ful, _window$__cdxTabs2;
      return (_window$__cdxTabs$ful = (_window$__cdxTabs2 = window.__cdxTabs).fullPage) === null || _window$__cdxTabs$ful === void 0 ? void 0 : _window$__cdxTabs$ful.call(_window$__cdxTabs2);
    }
  }))), /*#__PURE__*/React.createElement(ErrorBanner, {
    message: data.error,
    onRetry: data.reload
  }), /*#__PURE__*/React.createElement(ViewBoundary, {
    key: key
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-body".concat(open ? " has-detail" : "").concat(open && expanded ? " detail-full" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "wk-pane"
  }, !data.value ? data.error ? null : /*#__PURE__*/React.createElement(Skeleton, {
    rows: 12
  }) : resolved.kind === "issues" ? /*#__PURE__*/React.createElement(IssuesView, viewProps) : resolved.kind === "mrs" ? /*#__PURE__*/React.createElement(MrsView, viewProps) : /*#__PURE__*/React.createElement(PipelinesView, viewProps)), open && (resolved.kind === "issues" ? /*#__PURE__*/React.createElement(IssueDetail, _extends({
    key: open.id,
    issue: open
  }, detailProps)) : resolved.kind === "mrs" ? /*#__PURE__*/React.createElement(MrDetail, _extends({
    key: open.id,
    mr: open
  }, detailProps)) : /*#__PURE__*/React.createElement(PipelineDetail, _extends({
    key: open.id,
    pipe: open
  }, detailProps))))))), dialog && /*#__PURE__*/React.createElement(SettingsDialog, {
    config: config,
    target: dialog,
    onSave: saveConfig,
    onClose: function onClose() {
      return setDialog(null);
    }
  })));
}
window.__cdxPanels.register("work", WorkPage);
})();

})();
