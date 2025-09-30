import { j as n, d as p } from "./index-D9u0JtRJ.js";
import * as d from "react";
import { P as m } from "./index-Ck6gzJQD.js";
var v = "Separator", e = "horizontal", u = ["horizontal", "vertical"], s = d.forwardRef((r, t) => {
  const { decorative: o, orientation: a = e, ...l } = r, i = f(a) ? a : e, c = o ? { role: "none" } : { "aria-orientation": i === "vertical" ? i : void 0, role: "separator" };
  return /* @__PURE__ */ n.jsx(
    m.div,
    {
      "data-orientation": i,
      ...c,
      ...l,
      ref: t
    }
  );
});
s.displayName = v;
function f(r) {
  return u.includes(r);
}
var h = s;
function N({
  className: r,
  orientation: t = "horizontal",
  decorative: o = !0,
  ...a
}) {
  return /* @__PURE__ */ n.jsx(
    h,
    {
      "data-slot": "separator",
      decorative: o,
      orientation: t,
      className: p(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        r
      ),
      ...a
    }
  );
}
const z = (r) => {
  const { orientation: t = "horizontal", className: o, ...a } = r;
  return /* @__PURE__ */ n.jsx(
    N,
    {
      orientation: t,
      className: `my-4 ${o || ""}`,
      ...a
    }
  );
};
export {
  z as SeparatorRenderer
};
