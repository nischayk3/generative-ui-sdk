import { j as E, d as z } from "./index-D9u0JtRJ.js";
import * as l from "react";
import { useState as Se } from "react";
import { R as Ce, P as Ie, O as Re, C as je } from "./index-Btf8pVLP.js";
import { P as j } from "./index-Ck6gzJQD.js";
import { u as K } from "./index-xqkGMOJ8.js";
import { c as V } from "./index-V0MTCoRl.js";
import { S as Ae } from "./search-C1w8T_Gb.js";
var me = 1, Me = 0.9, $e = 0.8, De = 0.17, ee = 0.1, te = 0.999, Ne = 0.9999, Fe = 0.99, Ke = /[\\\/_+.#"@\[\(\{&]/, Pe = /[\\\/_+.#"@\[\(\{&]/g, Le = /[\s-]/, he = /[\s-]/g;
function ne(e, n, r, s, o, i, d) {
  if (i === n.length) return o === e.length ? me : Fe;
  var f = `${o},${i}`;
  if (d[f] !== void 0) return d[f];
  for (var b = s.charAt(i), a = r.indexOf(b, o), p = 0, h, C, w, I; a >= 0; ) h = ne(e, n, r, s, a + 1, i + 1, d), h > p && (a === o ? h *= me : Ke.test(e.charAt(a - 1)) ? (h *= $e, w = e.slice(o, a - 1).match(Pe), w && o > 0 && (h *= Math.pow(te, w.length))) : Le.test(e.charAt(a - 1)) ? (h *= Me, I = e.slice(o, a - 1).match(he), I && o > 0 && (h *= Math.pow(te, I.length))) : (h *= De, o > 0 && (h *= Math.pow(te, a - o))), e.charAt(a) !== n.charAt(i) && (h *= Ne)), (h < ee && r.charAt(a - 1) === s.charAt(i + 1) || s.charAt(i + 1) === s.charAt(i) && r.charAt(a - 1) !== s.charAt(i)) && (C = ne(e, n, r, s, a + 1, i + 2, d), C * ee > h && (h = C * ee)), h > p && (p = h), a = r.indexOf(b, a + 1);
  return d[f] = p, p;
}
function pe(e) {
  return e.toLowerCase().replace(he, " ");
}
function qe(e, n, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, ne(e, n, pe(e), pe(n), 0, 0, {});
}
var q = '[cmdk-group=""]', re = '[cmdk-group-items=""]', Ve = '[cmdk-group-heading=""]', ge = '[cmdk-item=""]', ve = `${ge}:not([aria-disabled="true"])`, le = "cmdk-item-select", N = "data-value", ze = (e, n, r) => qe(e, n, r), be = l.createContext(void 0), O = () => l.useContext(be), xe = l.createContext(void 0), ae = () => l.useContext(xe), ye = l.createContext(void 0), we = l.forwardRef((e, n) => {
  let r = F(() => {
    var t, c;
    return { search: "", value: (c = (t = e.value) != null ? t : e.defaultValue) != null ? c : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), s = F(() => /* @__PURE__ */ new Set()), o = F(() => /* @__PURE__ */ new Map()), i = F(() => /* @__PURE__ */ new Map()), d = F(() => /* @__PURE__ */ new Set()), f = ke(e), { label: b, children: a, value: p, onValueChange: h, filter: C, shouldFilter: w, loop: I, disablePointerSelection: H = !1, vimBindings: A = !0, ...B } = e, T = K(), ue = K(), W = K(), M = l.useRef(null), x = Ye();
  $(() => {
    if (p !== void 0) {
      let t = p.trim();
      r.current.value = t, k.emit();
    }
  }, [p]), $(() => {
    x(6, ie);
  }, []);
  let k = l.useMemo(() => ({ subscribe: (t) => (d.current.add(t), () => d.current.delete(t)), snapshot: () => r.current, setState: (t, c, m) => {
    var u, v, g, S;
    if (!Object.is(r.current[t], c)) {
      if (r.current[t] = c, t === "search") Y(), J(), x(1, X);
      else if (t === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let y = document.getElementById(W);
          y ? y.focus() : (u = document.getElementById(T)) == null || u.focus();
        }
        if (x(7, () => {
          var y;
          r.current.selectedItemId = (y = D()) == null ? void 0 : y.id, k.emit();
        }), m || x(5, ie), ((v = f.current) == null ? void 0 : v.value) !== void 0) {
          let y = c ?? "";
          (S = (g = f.current).onValueChange) == null || S.call(g, y);
          return;
        }
      }
      k.emit();
    }
  }, emit: () => {
    d.current.forEach((t) => t());
  } }), []), _ = l.useMemo(() => ({ value: (t, c, m) => {
    var u;
    c !== ((u = i.current.get(t)) == null ? void 0 : u.value) && (i.current.set(t, { value: c, keywords: m }), r.current.filtered.items.set(t, oe(c, m)), x(2, () => {
      J(), k.emit();
    }));
  }, item: (t, c) => (s.current.add(t), c && (o.current.has(c) ? o.current.get(c).add(t) : o.current.set(c, /* @__PURE__ */ new Set([t]))), x(3, () => {
    Y(), J(), r.current.value || X(), k.emit();
  }), () => {
    i.current.delete(t), s.current.delete(t), r.current.filtered.items.delete(t);
    let m = D();
    x(4, () => {
      Y(), m?.getAttribute("id") === t && X(), k.emit();
    });
  }), group: (t) => (o.current.has(t) || o.current.set(t, /* @__PURE__ */ new Set()), () => {
    i.current.delete(t), o.current.delete(t);
  }), filter: () => f.current.shouldFilter, label: b || e["aria-label"], getDisablePointerSelection: () => f.current.disablePointerSelection, listId: T, inputId: W, labelId: ue, listInnerRef: M }), []);
  function oe(t, c) {
    var m, u;
    let v = (u = (m = f.current) == null ? void 0 : m.filter) != null ? u : ze;
    return t ? v(t, r.current.search, c) : 0;
  }
  function J() {
    if (!r.current.search || f.current.shouldFilter === !1) return;
    let t = r.current.filtered.items, c = [];
    r.current.filtered.groups.forEach((u) => {
      let v = o.current.get(u), g = 0;
      v.forEach((S) => {
        let y = t.get(S);
        g = Math.max(y, g);
      }), c.push([u, g]);
    });
    let m = M.current;
    L().sort((u, v) => {
      var g, S;
      let y = u.getAttribute("id"), G = v.getAttribute("id");
      return ((g = t.get(G)) != null ? g : 0) - ((S = t.get(y)) != null ? S : 0);
    }).forEach((u) => {
      let v = u.closest(re);
      v ? v.appendChild(u.parentElement === v ? u : u.closest(`${re} > *`)) : m.appendChild(u.parentElement === m ? u : u.closest(`${re} > *`));
    }), c.sort((u, v) => v[1] - u[1]).forEach((u) => {
      var v;
      let g = (v = M.current) == null ? void 0 : v.querySelector(`${q}[${N}="${encodeURIComponent(u[0])}"]`);
      g?.parentElement.appendChild(g);
    });
  }
  function X() {
    let t = L().find((m) => m.getAttribute("aria-disabled") !== "true"), c = t?.getAttribute(N);
    k.setState("value", c || void 0);
  }
  function Y() {
    var t, c, m, u;
    if (!r.current.search || f.current.shouldFilter === !1) {
      r.current.filtered.count = s.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let v = 0;
    for (let g of s.current) {
      let S = (c = (t = i.current.get(g)) == null ? void 0 : t.value) != null ? c : "", y = (u = (m = i.current.get(g)) == null ? void 0 : m.keywords) != null ? u : [], G = oe(S, y);
      r.current.filtered.items.set(g, G), G > 0 && v++;
    }
    for (let [g, S] of o.current) for (let y of S) if (r.current.filtered.items.get(y) > 0) {
      r.current.filtered.groups.add(g);
      break;
    }
    r.current.filtered.count = v;
  }
  function ie() {
    var t, c, m;
    let u = D();
    u && (((t = u.parentElement) == null ? void 0 : t.firstChild) === u && ((m = (c = u.closest(q)) == null ? void 0 : c.querySelector(Ve)) == null || m.scrollIntoView({ block: "nearest" })), u.scrollIntoView({ block: "nearest" }));
  }
  function D() {
    var t;
    return (t = M.current) == null ? void 0 : t.querySelector(`${ge}[aria-selected="true"]`);
  }
  function L() {
    var t;
    return Array.from(((t = M.current) == null ? void 0 : t.querySelectorAll(ve)) || []);
  }
  function Q(t) {
    let c = L()[t];
    c && k.setState("value", c.getAttribute(N));
  }
  function Z(t) {
    var c;
    let m = D(), u = L(), v = u.findIndex((S) => S === m), g = u[v + t];
    (c = f.current) != null && c.loop && (g = v + t < 0 ? u[u.length - 1] : v + t === u.length ? u[0] : u[v + t]), g && k.setState("value", g.getAttribute(N));
  }
  function ce(t) {
    let c = D(), m = c?.closest(q), u;
    for (; m && !u; ) m = t > 0 ? Je(m, q) : Xe(m, q), u = m?.querySelector(ve);
    u ? k.setState("value", u.getAttribute(N)) : Z(t);
  }
  let de = () => Q(L().length - 1), se = (t) => {
    t.preventDefault(), t.metaKey ? de() : t.altKey ? ce(1) : Z(1);
  }, fe = (t) => {
    t.preventDefault(), t.metaKey ? Q(0) : t.altKey ? ce(-1) : Z(-1);
  };
  return l.createElement(j.div, { ref: n, tabIndex: -1, ...B, "cmdk-root": "", onKeyDown: (t) => {
    var c;
    (c = B.onKeyDown) == null || c.call(B, t);
    let m = t.nativeEvent.isComposing || t.keyCode === 229;
    if (!(t.defaultPrevented || m)) switch (t.key) {
      case "n":
      case "j": {
        A && t.ctrlKey && se(t);
        break;
      }
      case "ArrowDown": {
        se(t);
        break;
      }
      case "p":
      case "k": {
        A && t.ctrlKey && fe(t);
        break;
      }
      case "ArrowUp": {
        fe(t);
        break;
      }
      case "Home": {
        t.preventDefault(), Q(0);
        break;
      }
      case "End": {
        t.preventDefault(), de();
        break;
      }
      case "Enter": {
        t.preventDefault();
        let u = D();
        if (u) {
          let v = new Event(le);
          u.dispatchEvent(v);
        }
      }
    }
  } }, l.createElement("label", { "cmdk-label": "", htmlFor: _.inputId, id: _.labelId, style: Ze }, b), U(e, (t) => l.createElement(xe.Provider, { value: k }, l.createElement(be.Provider, { value: _ }, t))));
}), Oe = l.forwardRef((e, n) => {
  var r, s;
  let o = K(), i = l.useRef(null), d = l.useContext(ye), f = O(), b = ke(e), a = (s = (r = b.current) == null ? void 0 : r.forceMount) != null ? s : d?.forceMount;
  $(() => {
    if (!a) return f.item(o, d?.id);
  }, [a]);
  let p = Ee(o, i, [e.value, e.children, i], e.keywords), h = ae(), C = R((x) => x.value && x.value === p.current), w = R((x) => a || f.filter() === !1 ? !0 : x.search ? x.filtered.items.get(o) > 0 : !0);
  l.useEffect(() => {
    let x = i.current;
    if (!(!x || e.disabled)) return x.addEventListener(le, I), () => x.removeEventListener(le, I);
  }, [w, e.onSelect, e.disabled]);
  function I() {
    var x, k;
    H(), (k = (x = b.current).onSelect) == null || k.call(x, p.current);
  }
  function H() {
    h.setState("value", p.current, !0);
  }
  if (!w) return null;
  let { disabled: A, value: B, onSelect: T, forceMount: ue, keywords: W, ...M } = e;
  return l.createElement(j.div, { ref: V(i, n), ...M, id: o, "cmdk-item": "", role: "option", "aria-disabled": !!A, "aria-selected": !!C, "data-disabled": !!A, "data-selected": !!C, onPointerMove: A || f.getDisablePointerSelection() ? void 0 : H, onClick: A ? void 0 : I }, e.children);
}), Be = l.forwardRef((e, n) => {
  let { heading: r, children: s, forceMount: o, ...i } = e, d = K(), f = l.useRef(null), b = l.useRef(null), a = K(), p = O(), h = R((w) => o || p.filter() === !1 ? !0 : w.search ? w.filtered.groups.has(d) : !0);
  $(() => p.group(d), []), Ee(d, f, [e.value, e.heading, b]);
  let C = l.useMemo(() => ({ id: d, forceMount: o }), [o]);
  return l.createElement(j.div, { ref: V(f, n), ...i, "cmdk-group": "", role: "presentation", hidden: h ? void 0 : !0 }, r && l.createElement("div", { ref: b, "cmdk-group-heading": "", "aria-hidden": !0, id: a }, r), U(e, (w) => l.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? a : void 0 }, l.createElement(ye.Provider, { value: C }, w))));
}), Ge = l.forwardRef((e, n) => {
  let { alwaysRender: r, ...s } = e, o = l.useRef(null), i = R((d) => !d.search);
  return !r && !i ? null : l.createElement(j.div, { ref: V(o, n), ...s, "cmdk-separator": "", role: "separator" });
}), Ue = l.forwardRef((e, n) => {
  let { onValueChange: r, ...s } = e, o = e.value != null, i = ae(), d = R((a) => a.search), f = R((a) => a.selectedItemId), b = O();
  return l.useEffect(() => {
    e.value != null && i.setState("search", e.value);
  }, [e.value]), l.createElement(j.input, { ref: n, ...s, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": b.listId, "aria-labelledby": b.labelId, "aria-activedescendant": f, id: b.inputId, type: "text", value: o ? e.value : d, onChange: (a) => {
    o || i.setState("search", a.target.value), r?.(a.target.value);
  } });
}), He = l.forwardRef((e, n) => {
  let { children: r, label: s = "Suggestions", ...o } = e, i = l.useRef(null), d = l.useRef(null), f = R((a) => a.selectedItemId), b = O();
  return l.useEffect(() => {
    if (d.current && i.current) {
      let a = d.current, p = i.current, h, C = new ResizeObserver(() => {
        h = requestAnimationFrame(() => {
          let w = a.offsetHeight;
          p.style.setProperty("--cmdk-list-height", w.toFixed(1) + "px");
        });
      });
      return C.observe(a), () => {
        cancelAnimationFrame(h), C.unobserve(a);
      };
    }
  }, []), l.createElement(j.div, { ref: V(i, n), ...o, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": f, "aria-label": s, id: b.listId }, U(e, (a) => l.createElement("div", { ref: V(d, b.listInnerRef), "cmdk-list-sizer": "" }, a)));
}), Te = l.forwardRef((e, n) => {
  let { open: r, onOpenChange: s, overlayClassName: o, contentClassName: i, container: d, ...f } = e;
  return l.createElement(Ce, { open: r, onOpenChange: s }, l.createElement(Ie, { container: d }, l.createElement(Re, { "cmdk-overlay": "", className: o }), l.createElement(je, { "aria-label": e.label, "cmdk-dialog": "", className: i }, l.createElement(we, { ref: n, ...f }))));
}), We = l.forwardRef((e, n) => R((r) => r.filtered.count === 0) ? l.createElement(j.div, { ref: n, ...e, "cmdk-empty": "", role: "presentation" }) : null), _e = l.forwardRef((e, n) => {
  let { progress: r, children: s, label: o = "Loading...", ...i } = e;
  return l.createElement(j.div, { ref: n, ...i, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": o }, U(e, (d) => l.createElement("div", { "aria-hidden": !0 }, d)));
}), P = Object.assign(we, { List: He, Item: Oe, Input: Ue, Group: Be, Separator: Ge, Dialog: Te, Empty: We, Loading: _e });
function Je(e, n) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(n)) return r;
    r = r.nextElementSibling;
  }
}
function Xe(e, n) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(n)) return r;
    r = r.previousElementSibling;
  }
}
function ke(e) {
  let n = l.useRef(e);
  return $(() => {
    n.current = e;
  }), n;
}
var $ = typeof window > "u" ? l.useEffect : l.useLayoutEffect;
function F(e) {
  let n = l.useRef();
  return n.current === void 0 && (n.current = e()), n;
}
function R(e) {
  let n = ae(), r = () => e(n.snapshot());
  return l.useSyncExternalStore(n.subscribe, r, r);
}
function Ee(e, n, r, s = []) {
  let o = l.useRef(), i = O();
  return $(() => {
    var d;
    let f = (() => {
      var a;
      for (let p of r) {
        if (typeof p == "string") return p.trim();
        if (typeof p == "object" && "current" in p) return p.current ? (a = p.current.textContent) == null ? void 0 : a.trim() : o.current;
      }
    })(), b = s.map((a) => a.trim());
    i.value(e, f, b), (d = n.current) == null || d.setAttribute(N, f), o.current = f;
  }), o;
}
var Ye = () => {
  let [e, n] = l.useState(), r = F(() => /* @__PURE__ */ new Map());
  return $(() => {
    r.current.forEach((s) => s()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (s, o) => {
    r.current.set(s, o), n({});
  };
};
function Qe(e) {
  let n = e.type;
  return typeof n == "function" ? n(e.props) : "render" in n ? n.render(e.props) : e;
}
function U({ asChild: e, children: n }, r) {
  return e && l.isValidElement(n) ? l.cloneElement(Qe(n), { ref: n.ref }, r(n.props.children)) : r(n);
}
var Ze = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
function et({
  className: e,
  ...n
}) {
  return /* @__PURE__ */ E.jsx(
    P,
    {
      "data-slot": "command",
      className: z(
        "bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md",
        e
      ),
      ...n
    }
  );
}
function tt({
  className: e,
  ...n
}) {
  return /* @__PURE__ */ E.jsxs(
    "div",
    {
      "data-slot": "command-input-wrapper",
      className: "flex h-9 items-center gap-2 border-b px-3",
      children: [
        /* @__PURE__ */ E.jsx(Ae, { className: "size-4 shrink-0 opacity-50" }),
        /* @__PURE__ */ E.jsx(
          P.Input,
          {
            "data-slot": "command-input",
            className: z(
              "placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
              e
            ),
            ...n
          }
        )
      ]
    }
  );
}
function rt({
  className: e,
  ...n
}) {
  return /* @__PURE__ */ E.jsx(
    P.List,
    {
      "data-slot": "command-list",
      className: z(
        "max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto",
        e
      ),
      ...n
    }
  );
}
function nt({
  ...e
}) {
  return /* @__PURE__ */ E.jsx(
    P.Empty,
    {
      "data-slot": "command-empty",
      className: "py-6 text-center text-sm",
      ...e
    }
  );
}
function lt({
  className: e,
  ...n
}) {
  return /* @__PURE__ */ E.jsx(
    P.Group,
    {
      "data-slot": "command-group",
      className: z(
        "text-foreground [&_[cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium",
        e
      ),
      ...n
    }
  );
}
function at({
  className: e,
  ...n
}) {
  return /* @__PURE__ */ E.jsx(
    P.Item,
    {
      "data-slot": "command-item",
      className: z(
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        e
      ),
      ...n
    }
  );
}
const mt = ({
  placeholder: e = "Search...",
  items: n = [],
  emptyText: r = "No results found.",
  onValueChange: s,
  className: o = ""
}) => {
  const [i, d] = Se(""), f = (a) => {
    d(a), s && s(a);
  }, b = (a) => {
    const p = n.find((h) => h.value === a);
    p?.onSelect && p.onSelect(), f(a);
  };
  return /* @__PURE__ */ E.jsxs(et, { className: o, children: [
    /* @__PURE__ */ E.jsx(
      tt,
      {
        placeholder: e,
        value: i,
        onValueChange: f
      }
    ),
    /* @__PURE__ */ E.jsxs(rt, { children: [
      /* @__PURE__ */ E.jsx(nt, { children: r }),
      /* @__PURE__ */ E.jsx(lt, { children: n.map((a) => /* @__PURE__ */ E.jsx(
        at,
        {
          value: a.value,
          onSelect: () => b(a.value),
          children: a.label
        },
        a.value
      )) })
    ] })
  ] });
};
export {
  mt as CommandRenderer
};
