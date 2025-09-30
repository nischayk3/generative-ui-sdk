import { j as Re, d as Je } from "./index-D9u0JtRJ.js";
import * as Ye from "react";
import { forwardRef as $e, createElement as se, useRef as O, useState as ye, useImperativeHandle as Ne, useLayoutEffect as Ze, useEffect as ge, useCallback as k, useMemo as Qe, createContext as en, useContext as nn } from "react";
const ze = en(null);
ze.displayName = "PanelGroupContext";
const F = {
  group: "data-panel-group",
  groupDirection: "data-panel-group-direction",
  groupId: "data-panel-group-id",
  panel: "data-panel",
  panelCollapsible: "data-panel-collapsible",
  panelId: "data-panel-id",
  panelSize: "data-panel-size",
  resizeHandleId: "data-panel-resize-handle-id"
}, xe = 10, ne = Ze, Ce = Ye.useId, tn = typeof Ce == "function" ? Ce : () => null;
let on = 0;
function Me(e = null) {
  const t = tn(), n = O(e || t || null);
  return n.current === null && (n.current = "" + on++), e ?? n.current;
}
function De({
  children: e,
  className: t = "",
  collapsedSize: n,
  collapsible: r,
  defaultSize: l,
  forwardedRef: o,
  id: i,
  maxSize: a,
  minSize: s,
  onCollapse: v,
  onExpand: L,
  onResize: f,
  order: u,
  style: z,
  tagName: x = "div",
  ...C
}) {
  const b = nn(ze);
  if (b === null)
    throw Error("Panel components must be rendered within a PanelGroup container");
  const {
    collapsePanel: m,
    expandPanel: R,
    getPanelSize: $,
    getPanelStyle: M,
    groupId: j,
    isPanelCollapsed: A,
    reevaluatePanelConstraints: h,
    registerPanel: q,
    resizePanel: X,
    unregisterPanel: te
  } = b, K = Me(i), N = O({
    callbacks: {
      onCollapse: v,
      onExpand: L,
      onResize: f
    },
    constraints: {
      collapsedSize: n,
      collapsible: r,
      defaultSize: l,
      maxSize: a,
      minSize: s
    },
    id: K,
    idIsFromProps: i !== void 0,
    order: u
  });
  O({
    didLogMissingDefaultSizeWarning: !1
  }), ne(() => {
    const {
      callbacks: G,
      constraints: _
    } = N.current, H = {
      ..._
    };
    N.current.id = K, N.current.idIsFromProps = i !== void 0, N.current.order = u, G.onCollapse = v, G.onExpand = L, G.onResize = f, _.collapsedSize = n, _.collapsible = r, _.defaultSize = l, _.maxSize = a, _.minSize = s, (H.collapsedSize !== _.collapsedSize || H.collapsible !== _.collapsible || H.maxSize !== _.maxSize || H.minSize !== _.minSize) && h(N.current, H);
  }), ne(() => {
    const G = N.current;
    return q(G), () => {
      te(G);
    };
  }, [u, K, q, te]), Ne(o, () => ({
    collapse: () => {
      m(N.current);
    },
    expand: (G) => {
      R(N.current, G);
    },
    getId() {
      return K;
    },
    getSize() {
      return $(N.current);
    },
    isCollapsed() {
      return A(N.current);
    },
    isExpanded() {
      return !A(N.current);
    },
    resize: (G) => {
      X(N.current, G);
    }
  }), [m, R, $, A, K, X]);
  const oe = M(N.current, l);
  return se(x, {
    ...C,
    children: e,
    className: t,
    id: K,
    style: {
      ...oe,
      ...z
    },
    // CSS selectors
    [F.groupId]: j,
    [F.panel]: "",
    [F.panelCollapsible]: r || void 0,
    [F.panelId]: K,
    [F.panelSize]: parseFloat("" + oe.flexGrow).toFixed(1)
  });
}
const rn = $e((e, t) => se(De, {
  ...e,
  forwardedRef: t
}));
De.displayName = "Panel";
rn.displayName = "forwardRef(Panel)";
function ke(e) {
  return e.type === "keydown";
}
function Ge(e) {
  return e.type.startsWith("pointer");
}
function _e(e) {
  return e.type.startsWith("mouse");
}
function ln(e) {
  if (Ge(e)) {
    if (e.isPrimary)
      return {
        x: e.clientX,
        y: e.clientY
      };
  } else if (_e(e))
    return {
      x: e.clientX,
      y: e.clientY
    };
  return {
    x: 1 / 0,
    y: 1 / 0
  };
}
function an() {
  if (typeof matchMedia == "function")
    return matchMedia("(pointer:coarse)").matches ? "coarse" : "fine";
}
const sn = 1, un = 2, cn = 4, fn = 8;
an();
let dn = /* @__PURE__ */ new Map();
function pe(e, t) {
  dn.set(e, t);
}
function pn() {
  const [e, t] = ye(0);
  return k(() => t((n) => n + 1), []);
}
function S(e, t) {
  if (!e)
    throw console.error(t), Error(t);
}
function Y(e, t, n = xe) {
  return e.toFixed(n) === t.toFixed(n) ? 0 : e > t ? 1 : -1;
}
function V(e, t, n = xe) {
  return Y(e, t, n) === 0;
}
function T(e, t, n) {
  return Y(e, t, n) === 0;
}
function yn(e, t, n) {
  if (e.length !== t.length)
    return !1;
  for (let r = 0; r < e.length; r++) {
    const l = e[r], o = t[r];
    if (!T(l, o, n))
      return !1;
  }
  return !0;
}
function ee({
  panelConstraints: e,
  panelIndex: t,
  size: n
}) {
  const r = e[t];
  S(r != null, `Panel constraints not found for index ${t}`);
  let {
    collapsedSize: l = 0,
    collapsible: o,
    maxSize: i = 100,
    minSize: a = 0
  } = r;
  if (Y(n, a) < 0)
    if (o) {
      const s = (l + a) / 2;
      Y(n, s) < 0 ? n = l : n = a;
    } else
      n = a;
  return n = Math.min(i, n), n = parseFloat(n.toFixed(xe)), n;
}
function ie({
  delta: e,
  initialLayout: t,
  panelConstraints: n,
  pivotIndices: r,
  prevLayout: l,
  trigger: o
}) {
  if (T(e, 0))
    return t;
  const i = [...t], [a, s] = r;
  S(a != null, "Invalid first pivot index"), S(s != null, "Invalid second pivot index");
  let v = 0;
  if (o === "keyboard") {
    {
      const f = e < 0 ? s : a, u = n[f];
      S(u, `Panel constraints not found for index ${f}`);
      const {
        collapsedSize: z = 0,
        collapsible: x,
        minSize: C = 0
      } = u;
      if (x) {
        const b = t[f];
        if (S(b != null, `Previous layout not found for panel index ${f}`), T(b, z)) {
          const m = C - b;
          Y(m, Math.abs(e)) > 0 && (e = e < 0 ? 0 - m : m);
        }
      }
    }
    {
      const f = e < 0 ? a : s, u = n[f];
      S(u, `No panel constraints found for index ${f}`);
      const {
        collapsedSize: z = 0,
        collapsible: x,
        minSize: C = 0
      } = u;
      if (x) {
        const b = t[f];
        if (S(b != null, `Previous layout not found for panel index ${f}`), T(b, C)) {
          const m = b - z;
          Y(m, Math.abs(e)) > 0 && (e = e < 0 ? 0 - m : m);
        }
      }
    }
  }
  {
    const f = e < 0 ? 1 : -1;
    let u = e < 0 ? s : a, z = 0;
    for (; ; ) {
      const C = t[u];
      S(C != null, `Previous layout not found for panel index ${u}`);
      const m = ee({
        panelConstraints: n,
        panelIndex: u,
        size: 100
      }) - C;
      if (z += m, u += f, u < 0 || u >= n.length)
        break;
    }
    const x = Math.min(Math.abs(e), Math.abs(z));
    e = e < 0 ? 0 - x : x;
  }
  {
    let u = e < 0 ? a : s;
    for (; u >= 0 && u < n.length; ) {
      const z = Math.abs(e) - Math.abs(v), x = t[u];
      S(x != null, `Previous layout not found for panel index ${u}`);
      const C = x - z, b = ee({
        panelConstraints: n,
        panelIndex: u,
        size: C
      });
      if (!T(x, b) && (v += x - b, i[u] = b, v.toFixed(3).localeCompare(Math.abs(e).toFixed(3), void 0, {
        numeric: !0
      }) >= 0))
        break;
      e < 0 ? u-- : u++;
    }
  }
  if (yn(l, i))
    return l;
  {
    const f = e < 0 ? s : a, u = t[f];
    S(u != null, `Previous layout not found for panel index ${f}`);
    const z = u + v, x = ee({
      panelConstraints: n,
      panelIndex: f,
      size: z
    });
    if (i[f] = x, !T(x, z)) {
      let C = z - x, m = e < 0 ? s : a;
      for (; m >= 0 && m < n.length; ) {
        const R = i[m];
        S(R != null, `Previous layout not found for panel index ${m}`);
        const $ = R + C, M = ee({
          panelConstraints: n,
          panelIndex: m,
          size: $
        });
        if (T(R, M) || (C -= M - R, i[m] = M), T(C, 0))
          break;
        e > 0 ? m-- : m++;
      }
    }
  }
  const L = i.reduce((f, u) => u + f, 0);
  return T(L, 100) ? i : l;
}
function gn({
  layout: e,
  panelsArray: t,
  pivotIndices: n
}) {
  let r = 0, l = 100, o = 0, i = 0;
  const a = n[0];
  S(a != null, "No pivot index found"), t.forEach((f, u) => {
    const {
      constraints: z
    } = f, {
      maxSize: x = 100,
      minSize: C = 0
    } = z;
    u === a ? (r = C, l = x) : (o += C, i += x);
  });
  const s = Math.min(l, 100 - o), v = Math.max(r, 100 - i), L = e[a];
  return {
    valueMax: s,
    valueMin: v,
    valueNow: L
  };
}
function fe(e, t = document) {
  return Array.from(t.querySelectorAll(`[${F.resizeHandleId}][data-panel-group-id="${e}"]`));
}
function zn(e, t, n = document) {
  const l = fe(e, n).findIndex((o) => o.getAttribute(F.resizeHandleId) === t);
  return l ?? null;
}
function Te(e, t, n) {
  const r = zn(e, t, n);
  return r != null ? [r, r + 1] : [-1, -1];
}
function xn(e) {
  return e instanceof HTMLElement ? !0 : typeof e == "object" && e !== null && "tagName" in e && "getAttribute" in e;
}
function Fe(e, t = document) {
  if (xn(t) && t.dataset.panelGroupId == e)
    return t;
  const n = t.querySelector(`[data-panel-group][data-panel-group-id="${e}"]`);
  return n || null;
}
function me(e, t = document) {
  const n = t.querySelector(`[${F.resizeHandleId}="${e}"]`);
  return n || null;
}
function mn(e, t, n, r = document) {
  var l, o, i, a;
  const s = me(t, r), v = fe(e, r), L = s ? v.indexOf(s) : -1, f = (l = (o = n[L]) === null || o === void 0 ? void 0 : o.id) !== null && l !== void 0 ? l : null, u = (i = (a = n[L + 1]) === null || a === void 0 ? void 0 : a.id) !== null && i !== void 0 ? i : null;
  return [f, u];
}
function hn({
  committedValuesRef: e,
  eagerValuesRef: t,
  groupId: n,
  layout: r,
  panelDataArray: l,
  panelGroupElement: o,
  setLayout: i
}) {
  O({
    didWarnAboutMissingResizeHandle: !1
  }), ne(() => {
    if (!o)
      return;
    const a = fe(n, o);
    for (let s = 0; s < l.length - 1; s++) {
      const {
        valueMax: v,
        valueMin: L,
        valueNow: f
      } = gn({
        layout: r,
        panelsArray: l,
        pivotIndices: [s, s + 1]
      }), u = a[s];
      if (u != null) {
        const z = l[s];
        S(z, `No panel data found for index "${s}"`), u.setAttribute("aria-controls", z.id), u.setAttribute("aria-valuemax", "" + Math.round(v)), u.setAttribute("aria-valuemin", "" + Math.round(L)), u.setAttribute("aria-valuenow", f != null ? "" + Math.round(f) : "");
      }
    }
    return () => {
      a.forEach((s, v) => {
        s.removeAttribute("aria-controls"), s.removeAttribute("aria-valuemax"), s.removeAttribute("aria-valuemin"), s.removeAttribute("aria-valuenow");
      });
    };
  }, [n, r, l, o]), ge(() => {
    if (!o)
      return;
    const a = t.current;
    S(a, "Eager values not found");
    const {
      panelDataArray: s
    } = a, v = Fe(n, o);
    S(v != null, `No group found for id "${n}"`);
    const L = fe(n, o);
    S(L, `No resize handles found for group id "${n}"`);
    const f = L.map((u) => {
      const z = u.getAttribute(F.resizeHandleId);
      S(z, "Resize handle element has no handle id attribute");
      const [x, C] = mn(n, z, s, o);
      if (x == null || C == null)
        return () => {
        };
      const b = (m) => {
        if (!m.defaultPrevented)
          switch (m.key) {
            case "Enter": {
              m.preventDefault();
              const R = s.findIndex(($) => $.id === x);
              if (R >= 0) {
                const $ = s[R];
                S($, `No panel data found for index ${R}`);
                const M = r[R], {
                  collapsedSize: j = 0,
                  collapsible: A,
                  minSize: h = 0
                } = $.constraints;
                if (M != null && A) {
                  const q = ie({
                    delta: T(M, j) ? h - j : j - M,
                    initialLayout: r,
                    panelConstraints: s.map((X) => X.constraints),
                    pivotIndices: Te(n, z, o),
                    prevLayout: r,
                    trigger: "keyboard"
                  });
                  r !== q && i(q);
                }
              }
              break;
            }
          }
      };
      return u.addEventListener("keydown", b), () => {
        u.removeEventListener("keydown", b);
      };
    });
    return () => {
      f.forEach((u) => u());
    };
  }, [o, e, t, n, r, l, i]);
}
function Ee(e, t) {
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
function He(e, t) {
  const n = e === "horizontal", {
    x: r,
    y: l
  } = ln(t);
  return n ? r : l;
}
function Sn(e, t, n, r, l) {
  const o = n === "horizontal", i = me(t, l);
  S(i, `No resize handle element found for id "${t}"`);
  const a = i.getAttribute(F.groupId);
  S(a, "Resize handle element has no group id attribute");
  let {
    initialCursorPosition: s
  } = r;
  const v = He(n, e), L = Fe(a, l);
  S(L, `No group element found for id "${a}"`);
  const f = L.getBoundingClientRect(), u = o ? f.width : f.height;
  return (v - s) / u * 100;
}
function Pn(e, t, n, r, l, o) {
  if (ke(e)) {
    const i = n === "horizontal";
    let a = 0;
    e.shiftKey ? a = 100 : l != null ? a = l : a = 10;
    let s = 0;
    switch (e.key) {
      case "ArrowDown":
        s = i ? 0 : a;
        break;
      case "ArrowLeft":
        s = i ? -a : 0;
        break;
      case "ArrowRight":
        s = i ? a : 0;
        break;
      case "ArrowUp":
        s = i ? 0 : -a;
        break;
      case "End":
        s = 100;
        break;
      case "Home":
        s = -100;
        break;
    }
    return s;
  } else
    return r == null ? 0 : Sn(e, t, n, r, o);
}
function vn({
  panelDataArray: e
}) {
  const t = Array(e.length), n = e.map((o) => o.constraints);
  let r = 0, l = 100;
  for (let o = 0; o < e.length; o++) {
    const i = n[o];
    S(i, `Panel constraints not found for index ${o}`);
    const {
      defaultSize: a
    } = i;
    a != null && (r++, t[o] = a, l -= a);
  }
  for (let o = 0; o < e.length; o++) {
    const i = n[o];
    S(i, `Panel constraints not found for index ${o}`);
    const {
      defaultSize: a
    } = i;
    if (a != null)
      continue;
    const s = e.length - r, v = l / s;
    r++, t[o] = v, l -= v;
  }
  return t;
}
function Z(e, t, n) {
  t.forEach((r, l) => {
    const o = e[l];
    S(o, `Panel data not found for index ${l}`);
    const {
      callbacks: i,
      constraints: a,
      id: s
    } = o, {
      collapsedSize: v = 0,
      collapsible: L
    } = a, f = n[s];
    if (f == null || r !== f) {
      n[s] = r;
      const {
        onCollapse: u,
        onExpand: z,
        onResize: x
      } = i;
      x && x(r, f), L && (u || z) && (z && (f == null || V(f, v)) && !V(r, v) && z(), u && (f == null || !V(f, v)) && V(r, v) && u());
    }
  });
}
function ce(e, t) {
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] != t[n])
      return !1;
  return !0;
}
function bn({
  defaultSize: e,
  dragState: t,
  layout: n,
  panelData: r,
  panelIndex: l,
  precision: o = 3
}) {
  const i = n[l];
  let a;
  return i == null ? a = e != null ? e.toFixed(o) : "1" : r.length === 1 ? a = "1" : a = i.toFixed(o), {
    flexBasis: 0,
    flexGrow: a,
    flexShrink: 1,
    // Without this, Panel sizes may be unintentionally overridden by their content
    overflow: "hidden",
    // Disable pointer events inside of a panel during resize
    // This avoid edge cases like nested iframes
    pointerEvents: t !== null ? "none" : void 0
  };
}
function In(e, t = 10) {
  let n = null;
  return (...l) => {
    n !== null && clearTimeout(n), n = setTimeout(() => {
      e(...l);
    }, t);
  };
}
function Le(e) {
  try {
    if (typeof localStorage < "u")
      e.getItem = (t) => localStorage.getItem(t), e.setItem = (t, n) => {
        localStorage.setItem(t, n);
      };
    else
      throw new Error("localStorage not supported in this environment");
  } catch (t) {
    console.error(t), e.getItem = () => null, e.setItem = () => {
    };
  }
}
function Be(e) {
  return `react-resizable-panels:${e}`;
}
function Oe(e) {
  return e.map((t) => {
    const {
      constraints: n,
      id: r,
      idIsFromProps: l,
      order: o
    } = t;
    return l ? r : o ? `${o}:${JSON.stringify(n)}` : JSON.stringify(n);
  }).sort((t, n) => t.localeCompare(n)).join(",");
}
function Ke(e, t) {
  try {
    const n = Be(e), r = t.getItem(n);
    if (r) {
      const l = JSON.parse(r);
      if (typeof l == "object" && l != null)
        return l;
    }
  } catch {
  }
  return null;
}
function Cn(e, t, n) {
  var r, l;
  const o = (r = Ke(e, n)) !== null && r !== void 0 ? r : {}, i = Oe(t);
  return (l = o[i]) !== null && l !== void 0 ? l : null;
}
function En(e, t, n, r, l) {
  var o;
  const i = Be(e), a = Oe(t), s = (o = Ke(e, l)) !== null && o !== void 0 ? o : {};
  s[a] = {
    expandToSizes: Object.fromEntries(n.entries()),
    layout: r
  };
  try {
    l.setItem(i, JSON.stringify(s));
  } catch (v) {
    console.error(v);
  }
}
function Ae({
  layout: e,
  panelConstraints: t
}) {
  const n = [...e], r = n.reduce((o, i) => o + i, 0);
  if (n.length !== t.length)
    throw Error(`Invalid ${t.length} panel layout: ${n.map((o) => `${o}%`).join(", ")}`);
  if (!T(r, 100) && n.length > 0)
    for (let o = 0; o < t.length; o++) {
      const i = n[o];
      S(i != null, `No layout data found for index ${o}`);
      const a = 100 / r * i;
      n[o] = a;
    }
  let l = 0;
  for (let o = 0; o < t.length; o++) {
    const i = n[o];
    S(i != null, `No layout data found for index ${o}`);
    const a = ee({
      panelConstraints: t,
      panelIndex: o,
      size: i
    });
    i != a && (l += i - a, n[o] = a);
  }
  if (!T(l, 0))
    for (let o = 0; o < t.length; o++) {
      const i = n[o];
      S(i != null, `No layout data found for index ${o}`);
      const a = i + l, s = ee({
        panelConstraints: t,
        panelIndex: o,
        size: a
      });
      if (i !== s && (l -= s - i, n[o] = s, T(l, 0)))
        break;
    }
  return n;
}
const Ln = 100, ae = {
  getItem: (e) => (Le(ae), ae.getItem(e)),
  setItem: (e, t) => {
    Le(ae), ae.setItem(e, t);
  }
}, we = {};
function We({
  autoSaveId: e = null,
  children: t,
  className: n = "",
  direction: r,
  forwardedRef: l,
  id: o = null,
  onLayout: i = null,
  keyboardResizeBy: a = null,
  storage: s = ae,
  style: v,
  tagName: L = "div",
  ...f
}) {
  const u = Me(o), z = O(null), [x, C] = ye(null), [b, m] = ye([]), R = pn(), $ = O({}), M = O(/* @__PURE__ */ new Map()), j = O(0), A = O({
    autoSaveId: e,
    direction: r,
    dragState: x,
    id: u,
    keyboardResizeBy: a,
    onLayout: i,
    storage: s
  }), h = O({
    layout: b,
    panelDataArray: [],
    panelDataArrayChanged: !1
  });
  O({
    didLogIdAndOrderWarning: !1,
    didLogPanelConstraintsWarning: !1,
    prevPanelIds: []
  }), Ne(l, () => ({
    getId: () => A.current.id,
    getLayout: () => {
      const {
        layout: c
      } = h.current;
      return c;
    },
    setLayout: (c) => {
      const {
        onLayout: p
      } = A.current, {
        layout: g,
        panelDataArray: y
      } = h.current, d = Ae({
        layout: c,
        panelConstraints: y.map((P) => P.constraints)
      });
      Ee(g, d) || (m(d), h.current.layout = d, p && p(d), Z(y, d, $.current));
    }
  }), []), ne(() => {
    A.current.autoSaveId = e, A.current.direction = r, A.current.dragState = x, A.current.id = u, A.current.onLayout = i, A.current.storage = s;
  }), hn({
    committedValuesRef: A,
    eagerValuesRef: h,
    groupId: u,
    layout: b,
    panelDataArray: h.current.panelDataArray,
    setLayout: m,
    panelGroupElement: z.current
  }), ge(() => {
    const {
      panelDataArray: c
    } = h.current;
    if (e) {
      if (b.length === 0 || b.length !== c.length)
        return;
      let p = we[e];
      p == null && (p = In(En, Ln), we[e] = p);
      const g = [...c], y = new Map(M.current);
      p(e, g, y, b, s);
    }
  }, [e, b, s]), ge(() => {
  });
  const q = k((c) => {
    const {
      onLayout: p
    } = A.current, {
      layout: g,
      panelDataArray: y
    } = h.current;
    if (c.constraints.collapsible) {
      const d = y.map((W) => W.constraints), {
        collapsedSize: P = 0,
        panelSize: I,
        pivotIndices: w
      } = J(y, c, g);
      if (S(I != null, `Panel size not found for panel "${c.id}"`), !V(I, P)) {
        M.current.set(c.id, I);
        const U = Q(y, c) === y.length - 1 ? I - P : P - I, E = ie({
          delta: U,
          initialLayout: g,
          panelConstraints: d,
          pivotIndices: w,
          prevLayout: g,
          trigger: "imperative-api"
        });
        ce(g, E) || (m(E), h.current.layout = E, p && p(E), Z(y, E, $.current));
      }
    }
  }, []), X = k((c, p) => {
    const {
      onLayout: g
    } = A.current, {
      layout: y,
      panelDataArray: d
    } = h.current;
    if (c.constraints.collapsible) {
      const P = d.map((B) => B.constraints), {
        collapsedSize: I = 0,
        panelSize: w = 0,
        minSize: W = 0,
        pivotIndices: U
      } = J(d, c, y), E = p ?? W;
      if (V(w, I)) {
        const B = M.current.get(c.id), re = B != null && B >= E ? B : E, de = Q(d, c) === d.length - 1 ? w - re : re - w, D = ie({
          delta: de,
          initialLayout: y,
          panelConstraints: P,
          pivotIndices: U,
          prevLayout: y,
          trigger: "imperative-api"
        });
        ce(y, D) || (m(D), h.current.layout = D, g && g(D), Z(d, D, $.current));
      }
    }
  }, []), te = k((c) => {
    const {
      layout: p,
      panelDataArray: g
    } = h.current, {
      panelSize: y
    } = J(g, c, p);
    return S(y != null, `Panel size not found for panel "${c.id}"`), y;
  }, []), K = k((c, p) => {
    const {
      panelDataArray: g
    } = h.current, y = Q(g, c);
    return bn({
      defaultSize: p,
      dragState: x,
      layout: b,
      panelData: g,
      panelIndex: y
    });
  }, [x, b]), N = k((c) => {
    const {
      layout: p,
      panelDataArray: g
    } = h.current, {
      collapsedSize: y = 0,
      collapsible: d,
      panelSize: P
    } = J(g, c, p);
    return S(P != null, `Panel size not found for panel "${c.id}"`), d === !0 && V(P, y);
  }, []), oe = k((c) => {
    const {
      layout: p,
      panelDataArray: g
    } = h.current, {
      collapsedSize: y = 0,
      collapsible: d,
      panelSize: P
    } = J(g, c, p);
    return S(P != null, `Panel size not found for panel "${c.id}"`), !d || Y(P, y) > 0;
  }, []), G = k((c) => {
    const {
      panelDataArray: p
    } = h.current;
    p.push(c), p.sort((g, y) => {
      const d = g.order, P = y.order;
      return d == null && P == null ? 0 : d == null ? -1 : P == null ? 1 : d - P;
    }), h.current.panelDataArrayChanged = !0, R();
  }, [R]);
  ne(() => {
    if (h.current.panelDataArrayChanged) {
      h.current.panelDataArrayChanged = !1;
      const {
        autoSaveId: c,
        onLayout: p,
        storage: g
      } = A.current, {
        layout: y,
        panelDataArray: d
      } = h.current;
      let P = null;
      if (c) {
        const w = Cn(c, d, g);
        w && (M.current = new Map(Object.entries(w.expandToSizes)), P = w.layout);
      }
      P == null && (P = vn({
        panelDataArray: d
      }));
      const I = Ae({
        layout: P,
        panelConstraints: d.map((w) => w.constraints)
      });
      Ee(y, I) || (m(I), h.current.layout = I, p && p(I), Z(d, I, $.current));
    }
  }), ne(() => {
    const c = h.current;
    return () => {
      c.layout = [];
    };
  }, []);
  const _ = k((c) => {
    let p = !1;
    const g = z.current;
    return g && window.getComputedStyle(g, null).getPropertyValue("direction") === "rtl" && (p = !0), function(d) {
      d.preventDefault();
      const P = z.current;
      if (!P)
        return () => null;
      const {
        direction: I,
        dragState: w,
        id: W,
        keyboardResizeBy: U,
        onLayout: E
      } = A.current, {
        layout: B,
        panelDataArray: re
      } = h.current, {
        initialLayout: ue
      } = w ?? {}, de = Te(W, c, P);
      let D = Pn(d, c, I, w, U, P);
      const be = I === "horizontal";
      be && p && (D = -D);
      const qe = re.map((Xe) => Xe.constraints), le = ie({
        delta: D,
        initialLayout: ue ?? B,
        panelConstraints: qe,
        pivotIndices: de,
        prevLayout: B,
        trigger: ke(d) ? "keyboard" : "mouse-or-touch"
      }), Ie = !ce(B, le);
      (Ge(d) || _e(d)) && j.current != D && (j.current = D, !Ie && D !== 0 ? be ? pe(c, D < 0 ? sn : un) : pe(c, D < 0 ? cn : fn) : pe(c, 0)), Ie && (m(le), h.current.layout = le, E && E(le), Z(re, le, $.current));
    };
  }, []), H = k((c, p) => {
    const {
      onLayout: g
    } = A.current, {
      layout: y,
      panelDataArray: d
    } = h.current, P = d.map((B) => B.constraints), {
      panelSize: I,
      pivotIndices: w
    } = J(d, c, y);
    S(I != null, `Panel size not found for panel "${c.id}"`);
    const U = Q(d, c) === d.length - 1 ? I - p : p - I, E = ie({
      delta: U,
      initialLayout: y,
      panelConstraints: P,
      pivotIndices: w,
      prevLayout: y,
      trigger: "imperative-api"
    });
    ce(y, E) || (m(E), h.current.layout = E, g && g(E), Z(d, E, $.current));
  }, []), he = k((c, p) => {
    const {
      layout: g,
      panelDataArray: y
    } = h.current, {
      collapsedSize: d = 0,
      collapsible: P
    } = p, {
      collapsedSize: I = 0,
      collapsible: w,
      maxSize: W = 100,
      minSize: U = 0
    } = c.constraints, {
      panelSize: E
    } = J(y, c, g);
    E != null && (P && w && V(E, d) ? V(d, I) || H(c, I) : E < U ? H(c, U) : E > W && H(c, W));
  }, [H]), Se = k((c, p) => {
    const {
      direction: g
    } = A.current, {
      layout: y
    } = h.current;
    if (!z.current)
      return;
    const d = me(c, z.current);
    S(d, `Drag handle element not found for id "${c}"`);
    const P = He(g, p);
    C({
      dragHandleId: c,
      dragHandleRect: d.getBoundingClientRect(),
      initialCursorPosition: P,
      initialLayout: y
    });
  }, []), Pe = k(() => {
    C(null);
  }, []), ve = k((c) => {
    const {
      panelDataArray: p
    } = h.current, g = Q(p, c);
    g >= 0 && (p.splice(g, 1), delete $.current[c.id], h.current.panelDataArrayChanged = !0, R());
  }, [R]), Ve = Qe(() => ({
    collapsePanel: q,
    direction: r,
    dragState: x,
    expandPanel: X,
    getPanelSize: te,
    getPanelStyle: K,
    groupId: u,
    isPanelCollapsed: N,
    isPanelExpanded: oe,
    reevaluatePanelConstraints: he,
    registerPanel: G,
    registerResizeHandle: _,
    resizePanel: H,
    startDragging: Se,
    stopDragging: Pe,
    unregisterPanel: ve,
    panelGroupElement: z.current
  }), [q, x, r, X, te, K, u, N, oe, he, G, _, H, Se, Pe, ve]), je = {
    display: "flex",
    flexDirection: r === "horizontal" ? "row" : "column",
    height: "100%",
    overflow: "hidden",
    width: "100%"
  };
  return se(ze.Provider, {
    value: Ve
  }, se(L, {
    ...f,
    children: t,
    className: n,
    id: o,
    ref: z,
    style: {
      ...je,
      ...v
    },
    // CSS selectors
    [F.group]: "",
    [F.groupDirection]: r,
    [F.groupId]: u
  }));
}
const Ue = $e((e, t) => se(We, {
  ...e,
  forwardedRef: t
}));
We.displayName = "PanelGroup";
Ue.displayName = "forwardRef(PanelGroup)";
function Q(e, t) {
  return e.findIndex((n) => n === t || n.id === t.id);
}
function J(e, t, n) {
  const r = Q(e, t), o = r === e.length - 1 ? [r - 1, r] : [r, r + 1], i = n[r];
  return {
    ...t.constraints,
    panelSize: i,
    pivotIndices: o
  };
}
function An({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ Re.jsx(
    Ue,
    {
      "data-slot": "resizable-panel-group",
      className: Je(
        "flex h-full w-full data-[panel-group-direction=vertical]:flex-col",
        e
      ),
      ...t
    }
  );
}
const $n = ({
  direction: e = "horizontal",
  children: t,
  ...n
}) => /* @__PURE__ */ Re.jsx(
  An,
  {
    direction: e,
    className: "rounded-lg border",
    ...n,
    children: t
  }
);
export {
  $n as ResizableRenderer
};
