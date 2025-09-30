import { j as l } from "./index-D9u0JtRJ.js";
import S from "react";
import { S as g, a as b, b as V, c as v, d as y } from "./select-DzG_jNz7.js";
const _ = (c) => {
  const { label: a, options: r = [], placeholder: n, value: o, onValueChange: s, disabled: d, required: t, className: i, ...u } = c, [m, x] = S.useState(o), h = (e) => {
    x(e), s && typeof s == "function" && s(e);
  };
  return /* @__PURE__ */ l.jsxs("div", { className: `flex flex-col space-y-2 ${i || ""}`, children: [
    a && /* @__PURE__ */ l.jsxs("label", { className: "text-sm font-medium text-gray-900", children: [
      a,
      t && /* @__PURE__ */ l.jsx("span", { className: "text-red-500 ml-1", children: "*" })
    ] }),
    /* @__PURE__ */ l.jsxs(
      g,
      {
        value: m,
        onValueChange: h,
        disabled: d,
        required: t,
        ...u,
        children: [
          /* @__PURE__ */ l.jsx(b, { children: /* @__PURE__ */ l.jsx(V, { placeholder: n || "Select an option" }) }),
          /* @__PURE__ */ l.jsx(v, { children: r.map((e, p) => {
            const f = typeof e == "string" ? e : e.value, j = typeof e == "string" ? e : e.label;
            return /* @__PURE__ */ l.jsx(y, { value: f, children: j }, p);
          }) })
        ]
      }
    )
  ] });
};
export {
  _ as SelectRenderer
};
