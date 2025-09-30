import { j as e } from "./index-D9u0JtRJ.js";
import p from "react";
import { S as x } from "./switch-C-0QWmGN.js";
const u = (a) => {
  const { label: t, checked: d, onCheckedChange: s, disabled: n, required: r, className: o, ...i } = a, [l, h] = p.useState(d || !1), m = (c) => {
    h(c), s && typeof s == "function" && s(c);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `flex items-center space-x-2 ${o || ""}`, children: [
    /* @__PURE__ */ e.jsx(
      x,
      {
        checked: l,
        onCheckedChange: m,
        disabled: n,
        ...i
      }
    ),
    t && /* @__PURE__ */ e.jsxs("label", { className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", children: [
      t,
      r && /* @__PURE__ */ e.jsx("span", { className: "text-red-500 ml-1", children: "*" })
    ] })
  ] });
};
export {
  u as SwitchRenderer
};
