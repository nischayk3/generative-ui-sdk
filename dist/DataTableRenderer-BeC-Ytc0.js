import { a as T, j as e, d as R } from "./index-D9u0JtRJ.js";
import * as h from "react";
import { T as A, a as B, b as k, c as M, d as H, e as N } from "./table-DyS9Mlgz.js";
import { I } from "./input-DCrloU8Y.js";
import { B as S } from "./button-6Ivrhj03.js";
import { B as _ } from "./badge-DmghYnjC.js";
import { S as z } from "./search-C1w8T_Gb.js";
import { C as U, a as V, b as q, c as O, d as E } from "./card-DPZSpLil.js";
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
], K = T("arrow-up-down", F);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
], $ = T("funnel", P), v = h.forwardRef(({ className: b, data: i = [], columns: o = [], searchable: m = !0, sortable: p = !0, filterable: g = !1, onRowClick: x, ...y }, u) => {
  const [d, C] = h.useState(""), [n, w] = h.useState(null), f = h.useMemo(() => d ? i.filter(
    (r) => Object.values(r).some(
      (s) => String(s).toLowerCase().includes(d.toLowerCase())
    )
  ) : i, [i, d]), l = h.useMemo(() => n ? [...f].sort((r, s) => {
    const a = String(r[n.key] || ""), c = String(s[n.key] || "");
    return a < c ? n.direction === "asc" ? -1 : 1 : a > c ? n.direction === "asc" ? 1 : -1 : 0;
  }) : f, [f, n]), t = (r) => {
    p && w((s) => s?.key === r ? s.direction === "asc" ? { key: r, direction: "desc" } : null : { key: r, direction: "asc" });
  }, L = (r) => typeof r == "boolean" ? /* @__PURE__ */ e.jsx(_, { variant: r ? "default" : "secondary", children: String(r) }) : typeof r == "number" ? /* @__PURE__ */ e.jsx("span", { className: "font-medium", children: r.toLocaleString() }) : String(r);
  return /* @__PURE__ */ e.jsxs("div", { ref: u, className: R("space-y-4", b), ...y, children: [
    m && /* @__PURE__ */ e.jsxs("div", { className: "flex items-center space-x-2", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "relative flex-1", children: [
        /* @__PURE__ */ e.jsx(z, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" }),
        /* @__PURE__ */ e.jsx(
          I,
          {
            placeholder: "Search...",
            value: d,
            onChange: (r) => C(r.target.value),
            className: "pl-10"
          }
        )
      ] }),
      g && /* @__PURE__ */ e.jsx(S, { variant: "outline", size: "sm", children: /* @__PURE__ */ e.jsx($, { className: "h-4 w-4" }) })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "rounded-md border", children: /* @__PURE__ */ e.jsxs(A, { children: [
      /* @__PURE__ */ e.jsx(B, { children: /* @__PURE__ */ e.jsx(k, { children: o.map((r, s) => {
        const a = typeof r == "string", c = a ? r.toLowerCase() : r.key, j = a ? r : r.title, D = a ? !0 : r.sortable !== !1;
        return /* @__PURE__ */ e.jsx(M, { children: p && D ? /* @__PURE__ */ e.jsxs(
          S,
          {
            variant: "ghost",
            size: "sm",
            className: "-ml-3 h-8 font-medium",
            onClick: () => t(c),
            children: [
              j,
              /* @__PURE__ */ e.jsx(K, { className: "ml-2 h-4 w-4" })
            ]
          }
        ) : /* @__PURE__ */ e.jsx("span", { className: "font-medium", children: j }) }, s);
      }) }) }),
      /* @__PURE__ */ e.jsx(H, { children: l.length === 0 ? /* @__PURE__ */ e.jsx(k, { children: /* @__PURE__ */ e.jsx(N, { colSpan: o.length, className: "text-center py-6 text-muted-foreground", children: "No data found" }) }) : l.map((r, s) => /* @__PURE__ */ e.jsx(
        k,
        {
          className: x ? "cursor-pointer hover:bg-muted/50" : "",
          onClick: () => x?.(r),
          children: o.map((a, c) => {
            const j = typeof a == "string" ? a.toLowerCase() : a.key;
            return /* @__PURE__ */ e.jsx(N, { children: L(r[j]) }, c);
          })
        },
        s
      )) })
    ] }) }),
    l.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "flex items-center justify-between text-sm text-muted-foreground", children: /* @__PURE__ */ e.jsxs("span", { children: [
      "Showing ",
      l.length,
      " of ",
      i.length,
      " results"
    ] }) })
  ] });
});
v.displayName = "DataTable";
const ee = (b) => {
  const {
    title: i,
    description: o,
    data: m = [],
    columns: p = [],
    searchable: g = !0,
    sortable: x = !0,
    filterable: y = !1,
    onRowClick: u,
    className: d,
    ...C
  } = b, n = p.map((t) => typeof t == "string" ? {
    key: t.toLowerCase().replace(/\s+/g, ""),
    title: t,
    sortable: !0
  } : t.header && t.field ? {
    key: t.field,
    title: t.header,
    sortable: t.sortable !== !1
  } : t.title && t.key ? t : {
    key: t.key || t.field || t.accessor || t.dataIndex || "unknown",
    title: t.title || t.header || t.label || t.name || "Unknown",
    sortable: t.sortable !== !1
  }), w = n.length > 0 ? n : m.length > 0 ? Object.keys(m[0]).map((t) => ({
    key: t,
    title: t.charAt(0).toUpperCase() + t.slice(1),
    sortable: !0
  })) : [], f = (t) => {
    u && typeof u == "function" && u(t);
  }, l = /* @__PURE__ */ e.jsx(
    v,
    {
      data: m,
      columns: w,
      searchable: g,
      sortable: x,
      filterable: y,
      onRowClick: f,
      className: d,
      ...C
    }
  );
  return i || o ? /* @__PURE__ */ e.jsxs(U, { children: [
    /* @__PURE__ */ e.jsxs(V, { children: [
      i && /* @__PURE__ */ e.jsx(q, { children: i }),
      o && /* @__PURE__ */ e.jsx(O, { children: o })
    ] }),
    /* @__PURE__ */ e.jsx(E, { children: l })
  ] }) : l;
};
export {
  ee as DataTableRenderer
};
