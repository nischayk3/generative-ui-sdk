import { j as r, d as s } from "./index-D9u0JtRJ.js";
import m from "react";
import { S as i } from "./index-V0MTCoRl.js";
import { C as b } from "./chevron-right-CNzi1g9C.js";
function x({ ...e }) {
  return /* @__PURE__ */ r.jsx("nav", { "aria-label": "breadcrumb", "data-slot": "breadcrumb", ...e });
}
function f({ className: e, ...a }) {
  return /* @__PURE__ */ r.jsx(
    "ol",
    {
      "data-slot": "breadcrumb-list",
      className: s(
        "text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5",
        e
      ),
      ...a
    }
  );
}
function p({ className: e, ...a }) {
  return /* @__PURE__ */ r.jsx(
    "li",
    {
      "data-slot": "breadcrumb-item",
      className: s("inline-flex items-center gap-1.5", e),
      ...a
    }
  );
}
function j({
  asChild: e,
  className: a,
  ...n
}) {
  const l = e ? i : "a";
  return /* @__PURE__ */ r.jsx(
    l,
    {
      "data-slot": "breadcrumb-link",
      className: s("hover:text-foreground transition-colors", a),
      ...n
    }
  );
}
function h({ className: e, ...a }) {
  return /* @__PURE__ */ r.jsx(
    "span",
    {
      "data-slot": "breadcrumb-page",
      role: "link",
      "aria-disabled": "true",
      "aria-current": "page",
      className: s("text-foreground font-normal", e),
      ...a
    }
  );
}
function g({
  children: e,
  className: a,
  ...n
}) {
  return /* @__PURE__ */ r.jsx(
    "li",
    {
      "data-slot": "breadcrumb-separator",
      role: "presentation",
      "aria-hidden": "true",
      className: s("[&>svg]:size-3.5", a),
      ...n,
      children: e ?? /* @__PURE__ */ r.jsx(b, {})
    }
  );
}
const R = (e) => {
  const { items: a = [], separator: n, className: l, ...d } = e, u = (t, o, c) => /* @__PURE__ */ r.jsxs(m.Fragment, { children: [
    /* @__PURE__ */ r.jsx(p, { children: c ? /* @__PURE__ */ r.jsx(h, { children: t.title || t.label || t }) : /* @__PURE__ */ r.jsx(j, { href: t.href || "#", children: t.title || t.label || t }) }),
    !c && /* @__PURE__ */ r.jsx(g, {})
  ] }, o);
  return /* @__PURE__ */ r.jsx(x, { className: l, ...d, children: /* @__PURE__ */ r.jsx(f, { children: a.map((t, o) => {
    const c = o === a.length - 1;
    return u(t, o, c);
  }) }) });
};
export {
  R as BreadcrumbRenderer
};
