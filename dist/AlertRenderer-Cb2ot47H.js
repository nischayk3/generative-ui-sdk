import { a as c, j as e, A as o, h as i } from "./index-D9u0JtRJ.js";
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const u = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], h = c("circle-x", u);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], x = c("info", m), b = ({
  title: r,
  description: s,
  variant: t = "default",
  className: a,
  ...d
}) => {
  const n = () => {
    switch (t) {
      case "destructive":
        return /* @__PURE__ */ e.jsx(h, { className: "h-4 w-4 text-red-600" });
      default:
        return /* @__PURE__ */ e.jsx(x, { className: "h-4 w-4" });
    }
  }, l = () => {
    switch (t) {
      case "destructive":
        return "border-red-200 bg-red-50 text-red-800";
      default:
        return "border-blue-200 bg-blue-50 text-blue-800";
    }
  };
  return /* @__PURE__ */ e.jsxs(o, { className: `${l()} ${a || ""}`, ...d, children: [
    n(),
    /* @__PURE__ */ e.jsxs(i, { children: [
      r && /* @__PURE__ */ e.jsx("div", { className: "font-medium", children: r }),
      s && /* @__PURE__ */ e.jsx("div", { className: r ? "mt-1" : "", children: s })
    ] })
  ] });
};
export {
  b as AlertRenderer
};
