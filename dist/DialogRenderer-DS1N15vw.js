import { j as a, d as n } from "./index-D9u0JtRJ.js";
import l from "react";
import { R as m, T as p, C as j, a as h, b as v, D, P as b, O as y } from "./index-Btf8pVLP.js";
import { X as C } from "./x-C0cRezWI.js";
import { B as N } from "./button-6Ivrhj03.js";
function O({
  ...t
}) {
  return /* @__PURE__ */ a.jsx(m, { "data-slot": "dialog", ...t });
}
function z({
  ...t
}) {
  return /* @__PURE__ */ a.jsx(p, { "data-slot": "dialog-trigger", ...t });
}
function R({
  ...t
}) {
  return /* @__PURE__ */ a.jsx(b, { "data-slot": "dialog-portal", ...t });
}
function T({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    y,
    {
      "data-slot": "dialog-overlay",
      className: n(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        t
      ),
      ...e
    }
  );
}
function _({
  className: t,
  children: e,
  showCloseButton: o = !0,
  ...s
}) {
  return /* @__PURE__ */ a.jsxs(R, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ a.jsx(T, {}),
    /* @__PURE__ */ a.jsxs(
      j,
      {
        "data-slot": "dialog-content",
        className: n(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          t
        ),
        ...s,
        children: [
          e,
          o && /* @__PURE__ */ a.jsxs(
            h,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ a.jsx(C, {}),
                /* @__PURE__ */ a.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function k({ className: t, ...e }) {
  return /* @__PURE__ */ a.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: n("flex flex-col gap-2 text-center sm:text-left", t),
      ...e
    }
  );
}
function E({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    v,
    {
      "data-slot": "dialog-title",
      className: n("text-lg leading-none font-semibold", t),
      ...e
    }
  );
}
function w({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    D,
    {
      "data-slot": "dialog-description",
      className: n("text-muted-foreground text-sm", t),
      ...e
    }
  );
}
const S = ({
  title: t,
  description: e,
  content: o,
  trigger: s,
  open: i,
  onOpenChange: c,
  className: u,
  ...g
}) => {
  const [f, d] = l.useState(i || !1), x = (r) => {
    d(r), c?.(r);
  };
  return l.useEffect(() => {
    i !== void 0 && d(i);
  }, [i]), /* @__PURE__ */ a.jsxs(O, { open: f, onOpenChange: x, children: [
    s && /* @__PURE__ */ a.jsx(z, { asChild: !0, children: l.isValidElement(s) ? s : /* @__PURE__ */ a.jsx(N, { variant: "outline", children: typeof s == "string" ? s : "Open Dialog" }) }),
    /* @__PURE__ */ a.jsxs(_, { className: u, ...g, children: [
      (t || e) && /* @__PURE__ */ a.jsxs(k, { children: [
        t && /* @__PURE__ */ a.jsx(E, { children: t }),
        e && /* @__PURE__ */ a.jsx(w, { children: e })
      ] }),
      o && /* @__PURE__ */ a.jsx("div", { className: "py-4", children: l.isValidElement(o) ? o : /* @__PURE__ */ a.jsx("div", { children: o }) })
    ] })
  ] });
};
export {
  S as DialogRenderer
};
