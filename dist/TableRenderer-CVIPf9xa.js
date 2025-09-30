import { j as e } from "./index-D9u0JtRJ.js";
import d from "react";
import { T as V, a as _, b as N, c as R, d as E, e as g } from "./table-DyS9Mlgz.js";
import { C as q, a as A, b as F, c as G, d as I } from "./card-DPZSpLil.js";
import { B as k } from "./button-6Ivrhj03.js";
const U = ({
  title: h,
  description: u,
  columns: m,
  rows: x,
  sortable: c = !1,
  selectable: b = !1,
  pagination: o = !1,
  pageSize: r = 10,
  frameless: y = !1,
  className: C,
  ...P
}) => {
  const [n, T] = d.useState(1), [i, B] = d.useState(null), [a, v] = d.useState("asc"), t = d.useMemo(() => !i || !c ? x : [...x].sort((s, f) => {
    const l = s[i], j = f[i];
    if (l == null && j == null) return 0;
    if (l == null) return a === "asc" ? -1 : 1;
    if (j == null) return a === "asc" ? 1 : -1;
    const S = String(l), p = String(j);
    return S < p ? a === "asc" ? -1 : 1 : S > p ? a === "asc" ? 1 : -1 : 0;
  }), [x, i, a, c]), D = d.useMemo(() => {
    if (!o) return t;
    const s = (n - 1) * r;
    return t.slice(s, s + r);
  }, [t, n, r, o]), H = (s) => {
    !c || !s.sortable || (i === s.field ? v(a === "asc" ? "desc" : "asc") : (B(s.field), v("asc")));
  }, w = () => /* @__PURE__ */ e.jsx("div", { className: "rounded-md border w-full", children: /* @__PURE__ */ e.jsxs(V, { children: [
    /* @__PURE__ */ e.jsx(_, { children: /* @__PURE__ */ e.jsxs(N, { children: [
      b && /* @__PURE__ */ e.jsx(R, { className: "w-12", children: "Select" }),
      m.map((s) => /* @__PURE__ */ e.jsx(R, { className: s.sortable && c ? "cursor-pointer" : "", onClick: () => H(s), style: { width: s.width }, children: s.header }, s.field))
    ] }) }),
    /* @__PURE__ */ e.jsx(E, { children: D.map((s, f) => /* @__PURE__ */ e.jsxs(N, { children: [
      b && /* @__PURE__ */ e.jsx(g, { children: /* @__PURE__ */ e.jsx("input", { type: "checkbox" }) }),
      m.map((l) => /* @__PURE__ */ e.jsx(g, { children: String(s[l.field]) }, l.field))
    ] }, f)) })
  ] }) }), M = () => /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between pt-4", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "text-sm text-muted-foreground", children: [
      "Showing ",
      (n - 1) * r + 1,
      " to ",
      Math.min(n * r, t.length),
      " of ",
      t.length,
      " results"
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center space-x-2", children: [
      /* @__PURE__ */ e.jsx(k, { variant: "outline", size: "sm", onClick: () => T((s) => Math.max(1, s - 1)), disabled: n === 1, children: "Previous" }),
      /* @__PURE__ */ e.jsx(k, { variant: "outline", size: "sm", onClick: () => T((s) => Math.min(Math.ceil(t.length / r), s + 1)), disabled: n >= Math.ceil(t.length / r), children: "Next" })
    ] })
  ] });
  return y ? /* @__PURE__ */ e.jsxs("div", { className: C, children: [
    w(),
    o && M()
  ] }) : /* @__PURE__ */ e.jsxs(q, { className: C, ...P, children: [
    (h || u) && /* @__PURE__ */ e.jsxs(A, { children: [
      h && /* @__PURE__ */ e.jsx(F, { children: h }),
      u && /* @__PURE__ */ e.jsx(G, { children: u })
    ] }),
    /* @__PURE__ */ e.jsxs(I, { children: [
      w(),
      o && M()
    ] })
  ] });
};
export {
  U as TableRenderer
};
