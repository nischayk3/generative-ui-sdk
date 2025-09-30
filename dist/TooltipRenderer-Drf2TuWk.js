import { j as l, d as K } from "./index-D9u0JtRJ.js";
import * as s from "react";
import { u as W, c as C } from "./index-C0UREtMP.js";
import { u as N, b as J } from "./index-V0MTCoRl.js";
import { c as Q } from "./index-xUOe3giu.js";
import { P as Z, D as ee } from "./index-BajYFdeE.js";
import { u as te } from "./index-xqkGMOJ8.js";
import { c as H, R as oe, A as re, a as ne, C as se } from "./index-CSQWGIGt.js";
import { P as S } from "./index-bJPGoA-Y.js";
import { P as ae } from "./index-Ck6gzJQD.js";
import { R as ie } from "./index-Deui9-YD.js";
var [_] = Q("Tooltip", [
  H
]), O = H(), G = "TooltipProvider", le = 700, D = "tooltip.open", [ce, L] = _(G), F = (e) => {
  const {
    __scopeTooltip: o,
    delayDuration: t = le,
    skipDelayDuration: r = 300,
    disableHoverableContent: n = !1,
    children: c
  } = e, i = s.useRef(!0), x = s.useRef(!1), a = s.useRef(0);
  return s.useEffect(() => {
    const d = a.current;
    return () => window.clearTimeout(d);
  }, []), /* @__PURE__ */ l.jsx(
    ce,
    {
      scope: o,
      isOpenDelayedRef: i,
      delayDuration: t,
      onOpen: s.useCallback(() => {
        window.clearTimeout(a.current), i.current = !1;
      }, []),
      onClose: s.useCallback(() => {
        window.clearTimeout(a.current), a.current = window.setTimeout(
          () => i.current = !0,
          r
        );
      }, [r]),
      isPointerInTransitRef: x,
      onPointerInTransitChange: s.useCallback((d) => {
        x.current = d;
      }, []),
      disableHoverableContent: n,
      children: c
    }
  );
};
F.displayName = G;
var E = "Tooltip", [ue, j] = _(E), z = (e) => {
  const {
    __scopeTooltip: o,
    children: t,
    open: r,
    defaultOpen: n,
    onOpenChange: c,
    disableHoverableContent: i,
    delayDuration: x
  } = e, a = L(E, e.__scopeTooltip), d = O(o), [u, f] = s.useState(null), v = te(), p = s.useRef(0), h = i ?? a.disableHoverableContent, T = x ?? a.delayDuration, m = s.useRef(!1), [y, g] = W({
    prop: r,
    defaultProp: n ?? !1,
    onChange: (I) => {
      I ? (a.onOpen(), document.dispatchEvent(new CustomEvent(D))) : a.onClose(), c?.(I);
    },
    caller: E
  }), w = s.useMemo(() => y ? m.current ? "delayed-open" : "instant-open" : "closed", [y]), P = s.useCallback(() => {
    window.clearTimeout(p.current), p.current = 0, m.current = !1, g(!0);
  }, [g]), R = s.useCallback(() => {
    window.clearTimeout(p.current), p.current = 0, g(!1);
  }, [g]), M = s.useCallback(() => {
    window.clearTimeout(p.current), p.current = window.setTimeout(() => {
      m.current = !0, g(!0), p.current = 0;
    }, T);
  }, [T, g]);
  return s.useEffect(() => () => {
    p.current && (window.clearTimeout(p.current), p.current = 0);
  }, []), /* @__PURE__ */ l.jsx(oe, { ...d, children: /* @__PURE__ */ l.jsx(
    ue,
    {
      scope: o,
      contentId: v,
      open: y,
      stateAttribute: w,
      trigger: u,
      onTriggerChange: f,
      onTriggerEnter: s.useCallback(() => {
        a.isOpenDelayedRef.current ? M() : P();
      }, [a.isOpenDelayedRef, M, P]),
      onTriggerLeave: s.useCallback(() => {
        h ? R() : (window.clearTimeout(p.current), p.current = 0);
      }, [R, h]),
      onOpen: P,
      onClose: R,
      disableHoverableContent: h,
      children: t
    }
  ) });
};
z.displayName = E;
var A = "TooltipTrigger", $ = s.forwardRef(
  (e, o) => {
    const { __scopeTooltip: t, ...r } = e, n = j(A, t), c = L(A, t), i = O(t), x = s.useRef(null), a = N(o, x, n.onTriggerChange), d = s.useRef(!1), u = s.useRef(!1), f = s.useCallback(() => d.current = !1, []);
    return s.useEffect(() => () => document.removeEventListener("pointerup", f), [f]), /* @__PURE__ */ l.jsx(re, { asChild: !0, ...i, children: /* @__PURE__ */ l.jsx(
      ae.button,
      {
        "aria-describedby": n.open ? n.contentId : void 0,
        "data-state": n.stateAttribute,
        ...r,
        ref: a,
        onPointerMove: C(e.onPointerMove, (v) => {
          v.pointerType !== "touch" && !u.current && !c.isPointerInTransitRef.current && (n.onTriggerEnter(), u.current = !0);
        }),
        onPointerLeave: C(e.onPointerLeave, () => {
          n.onTriggerLeave(), u.current = !1;
        }),
        onPointerDown: C(e.onPointerDown, () => {
          n.open && n.onClose(), d.current = !0, document.addEventListener("pointerup", f, { once: !0 });
        }),
        onFocus: C(e.onFocus, () => {
          d.current || n.onOpen();
        }),
        onBlur: C(e.onBlur, n.onClose),
        onClick: C(e.onClick, n.onClose)
      }
    ) });
  }
);
$.displayName = A;
var k = "TooltipPortal", [pe, de] = _(k, {
  forceMount: void 0
}), B = (e) => {
  const { __scopeTooltip: o, forceMount: t, children: r, container: n } = e, c = j(k, o);
  return /* @__PURE__ */ l.jsx(pe, { scope: o, forceMount: t, children: /* @__PURE__ */ l.jsx(S, { present: t || c.open, children: /* @__PURE__ */ l.jsx(Z, { asChild: !0, container: n, children: r }) }) });
};
B.displayName = k;
var b = "TooltipContent", U = s.forwardRef(
  (e, o) => {
    const t = de(b, e.__scopeTooltip), { forceMount: r = t.forceMount, side: n = "top", ...c } = e, i = j(b, e.__scopeTooltip);
    return /* @__PURE__ */ l.jsx(S, { present: r || i.open, children: i.disableHoverableContent ? /* @__PURE__ */ l.jsx(V, { side: n, ...c, ref: o }) : /* @__PURE__ */ l.jsx(fe, { side: n, ...c, ref: o }) });
  }
), fe = s.forwardRef((e, o) => {
  const t = j(b, e.__scopeTooltip), r = L(b, e.__scopeTooltip), n = s.useRef(null), c = N(o, n), [i, x] = s.useState(null), { trigger: a, onClose: d } = t, u = n.current, { onPointerInTransitChange: f } = r, v = s.useCallback(() => {
    x(null), f(!1);
  }, [f]), p = s.useCallback(
    (h, T) => {
      const m = h.currentTarget, y = { x: h.clientX, y: h.clientY }, g = me(y, m.getBoundingClientRect()), w = Te(y, g), P = ge(T.getBoundingClientRect()), R = Ce([...w, ...P]);
      x(R), f(!0);
    },
    [f]
  );
  return s.useEffect(() => () => v(), [v]), s.useEffect(() => {
    if (a && u) {
      const h = (m) => p(m, u), T = (m) => p(m, a);
      return a.addEventListener("pointerleave", h), u.addEventListener("pointerleave", T), () => {
        a.removeEventListener("pointerleave", h), u.removeEventListener("pointerleave", T);
      };
    }
  }, [a, u, p, v]), s.useEffect(() => {
    if (i) {
      const h = (T) => {
        const m = T.target, y = { x: T.clientX, y: T.clientY }, g = a?.contains(m) || u?.contains(m), w = !ye(y, i);
        g ? v() : w && (v(), d());
      };
      return document.addEventListener("pointermove", h), () => document.removeEventListener("pointermove", h);
    }
  }, [a, u, i, d, v]), /* @__PURE__ */ l.jsx(V, { ...e, ref: c });
}), [xe, ve] = _(E, { isInside: !1 }), he = J("TooltipContent"), V = s.forwardRef(
  (e, o) => {
    const {
      __scopeTooltip: t,
      children: r,
      "aria-label": n,
      onEscapeKeyDown: c,
      onPointerDownOutside: i,
      ...x
    } = e, a = j(b, t), d = O(t), { onClose: u } = a;
    return s.useEffect(() => (document.addEventListener(D, u), () => document.removeEventListener(D, u)), [u]), s.useEffect(() => {
      if (a.trigger) {
        const f = (v) => {
          v.target?.contains(a.trigger) && u();
        };
        return window.addEventListener("scroll", f, { capture: !0 }), () => window.removeEventListener("scroll", f, { capture: !0 });
      }
    }, [a.trigger, u]), /* @__PURE__ */ l.jsx(
      ee,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: c,
        onPointerDownOutside: i,
        onFocusOutside: (f) => f.preventDefault(),
        onDismiss: u,
        children: /* @__PURE__ */ l.jsxs(
          se,
          {
            "data-state": a.stateAttribute,
            ...d,
            ...x,
            ref: o,
            style: {
              ...x.style,
              "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [
              /* @__PURE__ */ l.jsx(he, { children: r }),
              /* @__PURE__ */ l.jsx(xe, { scope: t, isInside: !0, children: /* @__PURE__ */ l.jsx(ie, { id: a.contentId, role: "tooltip", children: n || r }) })
            ]
          }
        )
      }
    );
  }
);
U.displayName = b;
var Y = "TooltipArrow", q = s.forwardRef(
  (e, o) => {
    const { __scopeTooltip: t, ...r } = e, n = O(t);
    return ve(
      Y,
      t
    ).isInside ? null : /* @__PURE__ */ l.jsx(ne, { ...n, ...r, ref: o });
  }
);
q.displayName = Y;
function me(e, o) {
  const t = Math.abs(o.top - e.y), r = Math.abs(o.bottom - e.y), n = Math.abs(o.right - e.x), c = Math.abs(o.left - e.x);
  switch (Math.min(t, r, n, c)) {
    case c:
      return "left";
    case n:
      return "right";
    case t:
      return "top";
    case r:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function Te(e, o, t = 5) {
  const r = [];
  switch (o) {
    case "top":
      r.push(
        { x: e.x - t, y: e.y + t },
        { x: e.x + t, y: e.y + t }
      );
      break;
    case "bottom":
      r.push(
        { x: e.x - t, y: e.y - t },
        { x: e.x + t, y: e.y - t }
      );
      break;
    case "left":
      r.push(
        { x: e.x + t, y: e.y - t },
        { x: e.x + t, y: e.y + t }
      );
      break;
    case "right":
      r.push(
        { x: e.x - t, y: e.y - t },
        { x: e.x - t, y: e.y + t }
      );
      break;
  }
  return r;
}
function ge(e) {
  const { top: o, right: t, bottom: r, left: n } = e;
  return [
    { x: n, y: o },
    { x: t, y: o },
    { x: t, y: r },
    { x: n, y: r }
  ];
}
function ye(e, o) {
  const { x: t, y: r } = e;
  let n = !1;
  for (let c = 0, i = o.length - 1; c < o.length; i = c++) {
    const x = o[c], a = o[i], d = x.x, u = x.y, f = a.x, v = a.y;
    u > r != v > r && t < (f - d) * (r - u) / (v - u) + d && (n = !n);
  }
  return n;
}
function Ce(e) {
  const o = e.slice();
  return o.sort((t, r) => t.x < r.x ? -1 : t.x > r.x ? 1 : t.y < r.y ? -1 : t.y > r.y ? 1 : 0), be(o);
}
function be(e) {
  if (e.length <= 1) return e.slice();
  const o = [];
  for (let r = 0; r < e.length; r++) {
    const n = e[r];
    for (; o.length >= 2; ) {
      const c = o[o.length - 1], i = o[o.length - 2];
      if ((c.x - i.x) * (n.y - i.y) >= (c.y - i.y) * (n.x - i.x)) o.pop();
      else break;
    }
    o.push(n);
  }
  o.pop();
  const t = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const n = e[r];
    for (; t.length >= 2; ) {
      const c = t[t.length - 1], i = t[t.length - 2];
      if ((c.x - i.x) * (n.y - i.y) >= (c.y - i.y) * (n.x - i.x)) t.pop();
      else break;
    }
    t.push(n);
  }
  return t.pop(), o.length === 1 && t.length === 1 && o[0].x === t[0].x && o[0].y === t[0].y ? o : o.concat(t);
}
var we = F, Pe = z, Re = $, Ee = B, je = U, _e = q;
function X({
  delayDuration: e = 0,
  ...o
}) {
  return /* @__PURE__ */ l.jsx(
    we,
    {
      "data-slot": "tooltip-provider",
      delayDuration: e,
      ...o
    }
  );
}
function Oe({
  ...e
}) {
  return /* @__PURE__ */ l.jsx(X, { children: /* @__PURE__ */ l.jsx(Pe, { "data-slot": "tooltip", ...e }) });
}
function De({
  ...e
}) {
  return /* @__PURE__ */ l.jsx(Re, { "data-slot": "tooltip-trigger", ...e });
}
function Ae({
  className: e,
  sideOffset: o = 0,
  children: t,
  ...r
}) {
  return /* @__PURE__ */ l.jsx(Ee, { children: /* @__PURE__ */ l.jsxs(
    je,
    {
      "data-slot": "tooltip-content",
      sideOffset: o,
      className: K(
        "bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--radix-tooltip-content-transform-origin) rounded-md px-3 py-1.5 text-xs text-balance",
        e
      ),
      ...r,
      children: [
        t,
        /* @__PURE__ */ l.jsx(_e, { className: "bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" })
      ]
    }
  ) });
}
const $e = ({
  content: e,
  children: o,
  ...t
}) => /* @__PURE__ */ l.jsx(X, { children: /* @__PURE__ */ l.jsxs(Oe, { ...t, children: [
  /* @__PURE__ */ l.jsx(De, { asChild: !0, children: o }),
  /* @__PURE__ */ l.jsx(Ae, { children: e })
] }) });
export {
  $e as TooltipRenderer
};
