import { a as k, j as e, d as r } from "./index-D9u0JtRJ.js";
import C from "react";
import { b } from "./button-6Ivrhj03.js";
import { C as z } from "./chevron-left-ByPdyWNI.js";
import { C as M } from "./chevron-right-CNzi1g9C.js";
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
], E = k("ellipsis", w);
function R({ className: t, ...s }) {
  return /* @__PURE__ */ e.jsx(
    "nav",
    {
      role: "navigation",
      "aria-label": "pagination",
      "data-slot": "pagination",
      className: r("mx-auto flex w-full justify-center", t),
      ...s
    }
  );
}
function _({
  className: t,
  ...s
}) {
  return /* @__PURE__ */ e.jsx(
    "ul",
    {
      "data-slot": "pagination-content",
      className: r("flex flex-row items-center gap-1", t),
      ...s
    }
  );
}
function m({ ...t }) {
  return /* @__PURE__ */ e.jsx("li", { "data-slot": "pagination-item", ...t });
}
function h({
  className: t,
  isActive: s,
  size: l = "icon",
  ...p
}) {
  return /* @__PURE__ */ e.jsx(
    "a",
    {
      "aria-current": s ? "page" : void 0,
      "data-slot": "pagination-link",
      "data-active": s,
      className: r(
        b({
          variant: s ? "outline" : "ghost",
          size: l
        }),
        t
      ),
      ...p
    }
  );
}
function I({
  className: t,
  ...s
}) {
  return /* @__PURE__ */ e.jsxs(
    h,
    {
      "aria-label": "Go to previous page",
      size: "default",
      className: r("gap-1 px-2.5 sm:pl-2.5", t),
      ...s,
      children: [
        /* @__PURE__ */ e.jsx(z, {}),
        /* @__PURE__ */ e.jsx("span", { className: "hidden sm:block", children: "Previous" })
      ]
    }
  );
}
function L({
  className: t,
  ...s
}) {
  return /* @__PURE__ */ e.jsxs(
    h,
    {
      "aria-label": "Go to next page",
      size: "default",
      className: r("gap-1 px-2.5 sm:pr-2.5", t),
      ...s,
      children: [
        /* @__PURE__ */ e.jsx("span", { className: "hidden sm:block", children: "Next" }),
        /* @__PURE__ */ e.jsx(M, {})
      ]
    }
  );
}
function S({
  className: t,
  ...s
}) {
  return /* @__PURE__ */ e.jsxs(
    "span",
    {
      "aria-hidden": !0,
      "data-slot": "pagination-ellipsis",
      className: r("flex size-9 items-center justify-center", t),
      ...s,
      children: [
        /* @__PURE__ */ e.jsx(E, { className: "size-4" }),
        /* @__PURE__ */ e.jsx("span", { className: "sr-only", children: "More pages" })
      ]
    }
  );
}
const F = (t) => {
  const {
    totalItems: s = 100,
    pageSize: l = 10,
    currentPage: p = 1,
    onPageChange: u,
    showPrevious: f = !0,
    showNext: g = !0,
    showEllipsis: G = !0,
    className: j,
    ...N
  } = t, i = Math.ceil(s / l), [a, P] = C.useState(p), x = (n) => {
    n < 1 || n > i || (P(n), u && typeof u == "function" && u(n));
  }, v = () => {
    const c = [], o = [];
    for (let d = Math.max(2, a - 2); d <= Math.min(i - 1, a + 2); d++)
      c.push(d);
    return a - 2 > 2 ? o.push(1, "...") : o.push(1), o.push(...c), a + 2 < i - 1 ? o.push("...", i) : i > 1 && o.push(i), o;
  };
  if (i <= 1)
    return null;
  const y = v();
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col items-center space-y-4", children: [
    /* @__PURE__ */ e.jsx(R, { className: j, ...N, children: /* @__PURE__ */ e.jsxs(_, { children: [
      f && /* @__PURE__ */ e.jsx(m, { children: /* @__PURE__ */ e.jsx(
        I,
        {
          onClick: () => x(a - 1),
          className: a === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"
        }
      ) }),
      y.map((n, c) => /* @__PURE__ */ e.jsx(m, { children: n === "..." ? /* @__PURE__ */ e.jsx(S, {}) : /* @__PURE__ */ e.jsx(
        h,
        {
          onClick: () => x(n),
          isActive: n === a,
          className: "cursor-pointer",
          children: n
        }
      ) }, c)),
      g && /* @__PURE__ */ e.jsx(m, { children: /* @__PURE__ */ e.jsx(
        L,
        {
          onClick: () => x(a + 1),
          className: a === i ? "pointer-events-none opacity-50" : "cursor-pointer"
        }
      ) })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "text-sm text-muted-foreground", children: [
      "Showing ",
      (a - 1) * l + 1,
      " to ",
      Math.min(a * l, s),
      " of ",
      s,
      " results"
    ] })
  ] });
};
export {
  F as PaginationRenderer
};
