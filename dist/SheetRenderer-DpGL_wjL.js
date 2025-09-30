import { j as t, d as n } from "./index-D9u0JtRJ.js";
import c from "react";
import { R as b, T as y, C as v, a as N, b as S, D as C, P as O, O as T } from "./index-Btf8pVLP.js";
import { X as w } from "./x-C0cRezWI.js";
import { B as l } from "./button-6Ivrhj03.js";
function P({ ...s }) {
  return /* @__PURE__ */ t.jsx(b, { "data-slot": "sheet", ...s });
}
function R({
  ...s
}) {
  return /* @__PURE__ */ t.jsx(y, { "data-slot": "sheet-trigger", ...s });
}
function k({
  ...s
}) {
  return /* @__PURE__ */ t.jsx(O, { "data-slot": "sheet-portal", ...s });
}
function z({
  className: s,
  ...e
}) {
  return /* @__PURE__ */ t.jsx(
    T,
    {
      "data-slot": "sheet-overlay",
      className: n(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        s
      ),
      ...e
    }
  );
}
function D({
  className: s,
  children: e,
  side: a = "right",
  ...o
}) {
  return /* @__PURE__ */ t.jsxs(k, { children: [
    /* @__PURE__ */ t.jsx(z, {}),
    /* @__PURE__ */ t.jsxs(
      v,
      {
        "data-slot": "sheet-content",
        className: n(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          a === "right" && "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          a === "left" && "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          a === "top" && "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
          a === "bottom" && "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
          s
        ),
        ...o,
        children: [
          e,
          /* @__PURE__ */ t.jsxs(N, { className: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none", children: [
            /* @__PURE__ */ t.jsx(w, { className: "size-4" }),
            /* @__PURE__ */ t.jsx("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
}
function B({ className: s, ...e }) {
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      "data-slot": "sheet-header",
      className: n("flex flex-col gap-1.5 p-4", s),
      ...e
    }
  );
}
function E({
  className: s,
  ...e
}) {
  return /* @__PURE__ */ t.jsx(
    S,
    {
      "data-slot": "sheet-title",
      className: n("text-foreground font-semibold", s),
      ...e
    }
  );
}
function _({
  className: s,
  ...e
}) {
  return /* @__PURE__ */ t.jsx(
    C,
    {
      "data-slot": "sheet-description",
      className: n("text-muted-foreground text-sm", s),
      ...e
    }
  );
}
const A = (s) => {
  const {
    trigger: e,
    title: a,
    description: o,
    content: r,
    side: u = "right",
    className: h,
    open: f,
    onOpenChange: i,
    ...p
  } = s, [m, x] = c.useState(f || !1), g = (d) => {
    x(d), i && typeof i == "function" && i(d);
  }, j = () => typeof e == "string" ? /* @__PURE__ */ t.jsx(l, { variant: "outline", children: e }) : e && typeof e == "object" && e.text ? /* @__PURE__ */ t.jsx(l, { variant: e.variant || "outline", children: e.text }) : c.isValidElement(e) ? e : /* @__PURE__ */ t.jsx(l, { variant: "outline", children: "Open Panel" });
  return /* @__PURE__ */ t.jsxs(P, { open: m, onOpenChange: g, ...p, children: [
    /* @__PURE__ */ t.jsx(R, { asChild: !0, children: j() }),
    /* @__PURE__ */ t.jsxs(D, { side: u, className: h, children: [
      (a || o) && /* @__PURE__ */ t.jsxs(B, { children: [
        a && /* @__PURE__ */ t.jsx(E, { children: a }),
        o && /* @__PURE__ */ t.jsx(_, { children: o })
      ] }),
      /* @__PURE__ */ t.jsx("div", { className: "mt-6", children: typeof r == "string" ? /* @__PURE__ */ t.jsx("div", { className: "prose prose-sm max-w-none", children: /* @__PURE__ */ t.jsx("p", { children: r }) }) : r })
    ] })
  ] });
};
export {
  A as SheetRenderer
};
