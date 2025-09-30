import { j as i, d as $ } from "./index-D9u0JtRJ.js";
import * as m from "react";
import { c as I } from "./index-xUOe3giu.js";
import { P as c } from "./index-Ck6gzJQD.js";
var u = "Progress", d = 100, [R] = I(u), [j, y] = R(u), f = m.forwardRef(
  (r, e) => {
    const {
      __scopeProgress: t,
      value: o = null,
      max: a,
      getValueLabel: N = E,
      ...b
    } = r;
    (a || a === 0) && !p(a) && console.error(_(`${a}`, "Progress"));
    const s = p(a) ? a : d;
    o !== null && !v(o, s) && console.error(w(`${o}`, "Progress"));
    const n = v(o, s) ? o : null, h = l(n) ? N(n, s) : void 0;
    return /* @__PURE__ */ i.jsx(j, { scope: t, value: n, max: s, children: /* @__PURE__ */ i.jsx(
      c.div,
      {
        "aria-valuemax": s,
        "aria-valuemin": 0,
        "aria-valuenow": l(n) ? n : void 0,
        "aria-valuetext": h,
        role: "progressbar",
        "data-state": P(n, s),
        "data-value": n ?? void 0,
        "data-max": s,
        ...b,
        ref: e
      }
    ) });
  }
);
f.displayName = u;
var g = "ProgressIndicator", x = m.forwardRef(
  (r, e) => {
    const { __scopeProgress: t, ...o } = r, a = y(g, t);
    return /* @__PURE__ */ i.jsx(
      c.div,
      {
        "data-state": P(a.value, a.max),
        "data-value": a.value ?? void 0,
        "data-max": a.max,
        ...o,
        ref: e
      }
    );
  }
);
x.displayName = g;
function E(r, e) {
  return `${Math.round(r / e * 100)}%`;
}
function P(r, e) {
  return r == null ? "indeterminate" : r === e ? "complete" : "loading";
}
function l(r) {
  return typeof r == "number";
}
function p(r) {
  return l(r) && !isNaN(r) && r > 0;
}
function v(r, e) {
  return l(r) && !isNaN(r) && r <= e && r >= 0;
}
function _(r, e) {
  return `Invalid prop \`max\` of value \`${r}\` supplied to \`${e}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${d}\`.`;
}
function w(r, e) {
  return `Invalid prop \`value\` of value \`${r}\` supplied to \`${e}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${d} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
var M = f, V = x;
function A({
  className: r,
  value: e,
  ...t
}) {
  return /* @__PURE__ */ i.jsx(
    M,
    {
      "data-slot": "progress",
      className: $(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        r
      ),
      ...t,
      children: /* @__PURE__ */ i.jsx(
        V,
        {
          "data-slot": "progress-indicator",
          className: "bg-primary h-full w-full flex-1 transition-all",
          style: { transform: `translateX(-${100 - (e || 0)}%)` }
        }
      )
    }
  );
}
const S = ({
  value: r,
  max: e = 100,
  className: t,
  ...o
}) => /* @__PURE__ */ i.jsx(
  A,
  {
    value: r,
    max: e,
    className: t,
    ...o
  }
);
export {
  S as ProgressRenderer
};
