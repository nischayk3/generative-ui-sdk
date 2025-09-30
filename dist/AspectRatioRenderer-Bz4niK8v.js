import { j as e } from "./index-D9u0JtRJ.js";
import * as p from "react";
import { P as u } from "./index-Ck6gzJQD.js";
import { C as f, d as x } from "./card-DPZSpLil.js";
var h = "AspectRatio", n = p.forwardRef(
  (r, s) => {
    const { ratio: o = 1 / 1, style: t, ...a } = r;
    return /* @__PURE__ */ e.jsx(
      "div",
      {
        style: {
          // ensures inner element is contained
          position: "relative",
          // ensures padding bottom trick maths works
          width: "100%",
          paddingBottom: `${100 / o}%`
        },
        "data-radix-aspect-ratio-wrapper": "",
        children: /* @__PURE__ */ e.jsx(
          u.div,
          {
            ...a,
            ref: s,
            style: {
              ...t,
              // ensures children expand in ratio
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              left: 0
            }
          }
        )
      }
    );
  }
);
n.displayName = h;
var j = n;
function R({
  ...r
}) {
  return /* @__PURE__ */ e.jsx(j, { "data-slot": "aspect-ratio", ...r });
}
const C = (r) => {
  const {
    ratio: s = 16 / 9,
    children: o,
    content: t,
    className: a,
    showCard: d = !1,
    placeholder: c = "Content goes here",
    ...m
  } = r, l = () => o || (t ? typeof t == "string" ? /* @__PURE__ */ e.jsx("div", { className: "flex items-center justify-center h-full bg-muted rounded-md", children: /* @__PURE__ */ e.jsx("p", { className: "text-muted-foreground text-sm font-medium", children: t }) }) : t : /* @__PURE__ */ e.jsx("div", { className: "flex items-center justify-center h-full bg-muted rounded-md border-2 border-dashed border-muted-foreground/25", children: /* @__PURE__ */ e.jsxs("div", { className: "text-center", children: [
    /* @__PURE__ */ e.jsx("p", { className: "text-muted-foreground text-sm font-medium", children: c }),
    /* @__PURE__ */ e.jsxs("p", { className: "text-xs text-muted-foreground/70 mt-1", children: [
      "Ratio: ",
      s
    ] })
  ] }) })), i = /* @__PURE__ */ e.jsx(R, { ratio: s, className: a, ...m, children: l() });
  return d ? /* @__PURE__ */ e.jsx(f, { children: /* @__PURE__ */ e.jsx(x, { className: "p-0", children: i }) }) : i;
};
export {
  C as AspectRatioRenderer
};
