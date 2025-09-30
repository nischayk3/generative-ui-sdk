import { j as e } from "./index-D9u0JtRJ.js";
import x from "react";
import { C as p } from "./checkbox-C3U8yyBS.js";
const b = (o) => {
  const { label: c, checked: d, disabled: n, required: a, onCheckedChange: s, className: r, ...l } = o, [i, h] = x.useState(d || !1), m = (t) => {
    h(t), s && typeof s == "function" && s(t);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `flex items-center space-x-2 ${r || ""}`, children: [
    /* @__PURE__ */ e.jsx(
      p,
      {
        checked: i,
        onCheckedChange: m,
        disabled: n,
        required: a,
        ...l
      }
    ),
    c && /* @__PURE__ */ e.jsxs("label", { className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", children: [
      c,
      a && /* @__PURE__ */ e.jsx("span", { className: "text-red-500 ml-1", children: "*" })
    ] })
  ] });
};
export {
  b as CheckboxRenderer
};
