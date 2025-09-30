import { j as e } from "./index-D9u0JtRJ.js";
import j from "react";
import { S as p } from "./slider-DKo2IeUM.js";
const g = (c) => {
  const {
    label: l,
    value: s = [0],
    onValueChange: a,
    min: t = 0,
    max: r = 100,
    step: x = 1,
    disabled: d,
    className: m,
    ...o
  } = c, [n, f] = j.useState(Array.isArray(s) ? s : [s]), u = (i) => {
    f(i), a && typeof a == "function" && a(i);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `flex flex-col space-y-4 ${m || ""}`, children: [
    l && /* @__PURE__ */ e.jsxs("div", { className: "flex justify-between items-center", children: [
      /* @__PURE__ */ e.jsx("label", { className: "text-sm font-medium text-gray-900", children: l }),
      /* @__PURE__ */ e.jsx("span", { className: "text-sm text-gray-600", children: n[0] })
    ] }),
    /* @__PURE__ */ e.jsx(
      p,
      {
        value: n,
        onValueChange: u,
        min: t,
        max: r,
        step: x,
        disabled: d,
        className: "w-full",
        ...o
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "flex justify-between text-xs text-gray-500", children: [
      /* @__PURE__ */ e.jsx("span", { children: t }),
      /* @__PURE__ */ e.jsx("span", { children: r })
    ] })
  ] });
};
export {
  g as SliderRenderer
};
