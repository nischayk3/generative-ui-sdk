import { j as r, D as o } from "./index-D9u0JtRJ.js";
import p from "react";
import { C as f, a as h, b as N, d as C } from "./card-DPZSpLil.js";
const $ = ({
  title: c,
  content: a,
  fields: l,
  components: n,
  layout: d = "default",
  className: u,
  ...m
}) => {
  const x = () => a ? p.isValidElement(a) ? a : typeof a == "string" ? /* @__PURE__ */ r.jsx("p", { className: "text-sm text-gray-700", children: a }) : null : null, g = () => !l || l.length === 0 ? null : /* @__PURE__ */ r.jsx("div", { className: "space-y-2", children: l.map((s, e) => typeof s == "object" && s.type ? /* @__PURE__ */ r.jsx(
    o,
    {
      component: s,
      onError: (t, i) => {
        console.error(`Section field error: ${i}`, t);
      }
    },
    `field-${e}`
  ) : typeof s == "object" && s.label && s.value ? /* @__PURE__ */ r.jsxs("div", { className: "flex justify-between items-center py-2 border-b border-gray-100", children: [
    /* @__PURE__ */ r.jsxs("span", { className: "font-medium text-gray-700", children: [
      s.label,
      ":"
    ] }),
    /* @__PURE__ */ r.jsx("span", { className: "text-gray-900", children: s.value })
  ] }, e) : /* @__PURE__ */ r.jsx("div", { className: "text-sm text-gray-700", children: typeof s == "string" ? s : JSON.stringify(s) }, e)) }), y = () => {
    if (!n || n.length === 0) return null;
    const s = () => {
      const e = n.length;
      if (d === "grid" && e > 0) {
        let t = "grid-cols-1";
        return e >= 2 && (t += " md:grid-cols-2"), e >= 3 && (t += " lg:grid-cols-3"), `grid ${t} gap-6`;
      }
      return "space-y-4";
    };
    return /* @__PURE__ */ r.jsx("div", { className: s(), children: n.map((e, t) => typeof e == "object" && e.type ? /* @__PURE__ */ r.jsx(
      o,
      {
        component: e,
        onError: (i, j) => {
          console.error(`Section component error: ${j}`, i);
        }
      },
      `component-${t}`
    ) : /* @__PURE__ */ r.jsx("div", { className: "text-sm text-gray-700", children: typeof e == "string" ? e : JSON.stringify(e) }, t)) });
  };
  return /* @__PURE__ */ r.jsxs(f, { className: u, ...m, children: [
    c && /* @__PURE__ */ r.jsx(h, { children: /* @__PURE__ */ r.jsx(N, { className: "text-lg", children: c }) }),
    /* @__PURE__ */ r.jsx(C, { children: /* @__PURE__ */ r.jsxs("div", { className: "space-y-6", children: [
      x(),
      g(),
      y()
    ] }) })
  ] });
};
export {
  $ as SectionRenderer
};
