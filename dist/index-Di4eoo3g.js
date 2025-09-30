import * as o from "react";
import { u as I, c as O } from "./index-C0UREtMP.js";
import { c as S } from "./index-xUOe3giu.js";
import { u as D } from "./index-CCKe-Mpx.js";
import { u as M } from "./index-V0MTCoRl.js";
import { P as v } from "./index-Ck6gzJQD.js";
import { P as L } from "./index-bJPGoA-Y.js";
import { u as k } from "./index-xqkGMOJ8.js";
import { j as c } from "./index-D9u0JtRJ.js";
var f = "Collapsible", [F, V] = S(f), [B, g] = F(f), T = o.forwardRef(
  (e, s) => {
    const {
      __scopeCollapsible: r,
      open: a,
      defaultOpen: t,
      disabled: l,
      onOpenChange: i,
      ...m
    } = e, [d, p] = I({
      prop: a,
      defaultProp: t ?? !1,
      onChange: i,
      caller: f
    });
    return /* @__PURE__ */ c.jsx(
      B,
      {
        scope: r,
        disabled: l,
        contentId: k(),
        open: d,
        onOpenToggle: o.useCallback(() => p((C) => !C), [p]),
        children: /* @__PURE__ */ c.jsx(
          v.div,
          {
            "data-state": x(d),
            "data-disabled": l ? "" : void 0,
            ...m,
            ref: s
          }
        )
      }
    );
  }
);
T.displayName = f;
var j = "CollapsibleTrigger", w = o.forwardRef(
  (e, s) => {
    const { __scopeCollapsible: r, ...a } = e, t = g(j, r);
    return /* @__PURE__ */ c.jsx(
      v.button,
      {
        type: "button",
        "aria-controls": t.contentId,
        "aria-expanded": t.open || !1,
        "data-state": x(t.open),
        "data-disabled": t.disabled ? "" : void 0,
        disabled: t.disabled,
        ...a,
        ref: s,
        onClick: O(e.onClick, t.onOpenToggle)
      }
    );
  }
);
w.displayName = j;
var R = "CollapsibleContent", A = o.forwardRef(
  (e, s) => {
    const { forceMount: r, ...a } = e, t = g(R, e.__scopeCollapsible);
    return /* @__PURE__ */ c.jsx(L, { present: r || t.open, children: ({ present: l }) => /* @__PURE__ */ c.jsx(G, { ...a, ref: s, present: l }) });
  }
);
A.displayName = R;
var G = o.forwardRef((e, s) => {
  const { __scopeCollapsible: r, present: a, children: t, ...l } = e, i = g(R, r), [m, d] = o.useState(a), p = o.useRef(null), C = M(s, p), h = o.useRef(0), P = h.current, y = o.useRef(0), N = y.current, b = i.open || m, _ = o.useRef(b), u = o.useRef(void 0);
  return o.useEffect(() => {
    const n = requestAnimationFrame(() => _.current = !1);
    return () => cancelAnimationFrame(n);
  }, []), D(() => {
    const n = p.current;
    if (n) {
      u.current = u.current || {
        transitionDuration: n.style.transitionDuration,
        animationName: n.style.animationName
      }, n.style.transitionDuration = "0s", n.style.animationName = "none";
      const E = n.getBoundingClientRect();
      h.current = E.height, y.current = E.width, _.current || (n.style.transitionDuration = u.current.transitionDuration, n.style.animationName = u.current.animationName), d(a);
    }
  }, [i.open, a]), /* @__PURE__ */ c.jsx(
    v.div,
    {
      "data-state": x(i.open),
      "data-disabled": i.disabled ? "" : void 0,
      id: i.contentId,
      hidden: !b,
      ...l,
      ref: C,
      style: {
        "--radix-collapsible-content-height": P ? `${P}px` : void 0,
        "--radix-collapsible-content-width": N ? `${N}px` : void 0,
        ...e.style
      },
      children: b && t
    }
  );
});
function x(e) {
  return e ? "open" : "closed";
}
var W = T, X = w, Y = A;
export {
  Y as C,
  W as R,
  X as T,
  w as a,
  A as b,
  V as c
};
