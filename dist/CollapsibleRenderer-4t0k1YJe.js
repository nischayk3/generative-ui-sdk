import { j as e } from "./index-D9u0JtRJ.js";
import n from "react";
import { R as x, a as b, b as g } from "./index-Di4eoo3g.js";
import { B as a } from "./button-6Ivrhj03.js";
import { C as o } from "./chevron-down-CaGYXoMU.js";
function j({
  ...t
}) {
  return /* @__PURE__ */ e.jsx(x, { "data-slot": "collapsible", ...t });
}
function C({
  ...t
}) {
  return /* @__PURE__ */ e.jsx(
    b,
    {
      "data-slot": "collapsible-trigger",
      ...t
    }
  );
}
function h({
  ...t
}) {
  return /* @__PURE__ */ e.jsx(
    g,
    {
      "data-slot": "collapsible-content",
      ...t
    }
  );
}
const O = (t) => {
  const {
    title: i,
    content: r,
    defaultOpen: c = !1,
    disabled: p = !1,
    trigger: s,
    className: u,
    ...d
  } = t, [l, m] = n.useState(c), f = () => {
    if (s) {
      if (typeof s == "string")
        return /* @__PURE__ */ e.jsxs(a, { variant: "outline", className: "justify-between w-full", children: [
          s,
          /* @__PURE__ */ e.jsx(o, { className: `h-4 w-4 transition-transform duration-200 ${l ? "rotate-180" : ""}` })
        ] });
      if (n.isValidElement(s))
        return s;
    }
    return /* @__PURE__ */ e.jsxs(a, { variant: "outline", className: "justify-between w-full", children: [
      i || "Toggle",
      /* @__PURE__ */ e.jsx(o, { className: `h-4 w-4 transition-transform duration-200 ${l ? "rotate-180" : ""}` })
    ] });
  };
  return /* @__PURE__ */ e.jsxs(
    j,
    {
      open: l,
      onOpenChange: m,
      disabled: p,
      className: u,
      ...d,
      children: [
        /* @__PURE__ */ e.jsx(C, { asChild: !0, children: f() }),
        /* @__PURE__ */ e.jsx(h, { className: "mt-2 space-y-2", children: typeof r == "string" ? /* @__PURE__ */ e.jsx("div", { className: "rounded-md border px-4 py-3 text-sm", children: r }) : r })
      ]
    }
  );
};
export {
  O as CollapsibleRenderer
};
