import { j as s, d as I } from "./index-D9u0JtRJ.js";
import * as i from "react";
import { u as $, c as P } from "./index-C0UREtMP.js";
import { u as A, a as L } from "./index-V0MTCoRl.js";
import { c as z } from "./index-xUOe3giu.js";
import { P as G, D as H } from "./index-BajYFdeE.js";
import { h as K, R as U, u as V, F as W } from "./Combination-C7ucsgPM.js";
import { u as Z } from "./index-xqkGMOJ8.js";
import { c as O, R as q, A as _, C as B, a as J } from "./index-CSQWGIGt.js";
import { P as j } from "./index-bJPGoA-Y.js";
import { P as w } from "./index-Ck6gzJQD.js";
var C = "Popover", [b] = z(C, [
  O
]), m = O(), [Q, u] = b(C), E = (e) => {
  const {
    __scopePopover: n,
    children: o,
    open: a,
    defaultOpen: t,
    onOpenChange: r,
    modal: c = !1
  } = e, p = m(n), f = i.useRef(null), [v, g] = i.useState(!1), [h, l] = $({
    prop: a,
    defaultProp: t ?? !1,
    onChange: r,
    caller: C
  });
  return /* @__PURE__ */ s.jsx(q, { ...p, children: /* @__PURE__ */ s.jsx(
    Q,
    {
      scope: n,
      contentId: Z(),
      triggerRef: f,
      open: h,
      onOpenChange: l,
      onOpenToggle: i.useCallback(() => l((x) => !x), [l]),
      hasCustomAnchor: v,
      onCustomAnchorAdd: i.useCallback(() => g(!0), []),
      onCustomAnchorRemove: i.useCallback(() => g(!1), []),
      modal: c,
      children: o
    }
  ) });
};
E.displayName = C;
var F = "PopoverAnchor", X = i.forwardRef(
  (e, n) => {
    const { __scopePopover: o, ...a } = e, t = u(F, o), r = m(o), { onCustomAnchorAdd: c, onCustomAnchorRemove: p } = t;
    return i.useEffect(() => (c(), () => p()), [c, p]), /* @__PURE__ */ s.jsx(_, { ...r, ...a, ref: n });
  }
);
X.displayName = F;
var N = "PopoverTrigger", S = i.forwardRef(
  (e, n) => {
    const { __scopePopover: o, ...a } = e, t = u(N, o), r = m(o), c = A(n, t.triggerRef), p = /* @__PURE__ */ s.jsx(
      w.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": t.open,
        "aria-controls": t.contentId,
        "data-state": k(t.open),
        ...a,
        ref: c,
        onClick: P(e.onClick, t.onOpenToggle)
      }
    );
    return t.hasCustomAnchor ? p : /* @__PURE__ */ s.jsx(_, { asChild: !0, ...r, children: p });
  }
);
S.displayName = N;
var R = "PopoverPortal", [Y, ee] = b(R, {
  forceMount: void 0
}), y = (e) => {
  const { __scopePopover: n, forceMount: o, children: a, container: t } = e, r = u(R, n);
  return /* @__PURE__ */ s.jsx(Y, { scope: n, forceMount: o, children: /* @__PURE__ */ s.jsx(j, { present: o || r.open, children: /* @__PURE__ */ s.jsx(G, { asChild: !0, container: t, children: a }) }) });
};
y.displayName = R;
var d = "PopoverContent", D = i.forwardRef(
  (e, n) => {
    const o = ee(d, e.__scopePopover), { forceMount: a = o.forceMount, ...t } = e, r = u(d, e.__scopePopover);
    return /* @__PURE__ */ s.jsx(j, { present: a || r.open, children: r.modal ? /* @__PURE__ */ s.jsx(te, { ...t, ref: n }) : /* @__PURE__ */ s.jsx(re, { ...t, ref: n }) });
  }
);
D.displayName = d;
var oe = L("PopoverContent.RemoveScroll"), te = i.forwardRef(
  (e, n) => {
    const o = u(d, e.__scopePopover), a = i.useRef(null), t = A(n, a), r = i.useRef(!1);
    return i.useEffect(() => {
      const c = a.current;
      if (c) return K(c);
    }, []), /* @__PURE__ */ s.jsx(U, { as: oe, allowPinchZoom: !0, children: /* @__PURE__ */ s.jsx(
      M,
      {
        ...e,
        ref: t,
        trapFocus: o.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: P(e.onCloseAutoFocus, (c) => {
          c.preventDefault(), r.current || o.triggerRef.current?.focus();
        }),
        onPointerDownOutside: P(
          e.onPointerDownOutside,
          (c) => {
            const p = c.detail.originalEvent, f = p.button === 0 && p.ctrlKey === !0, v = p.button === 2 || f;
            r.current = v;
          },
          { checkForDefaultPrevented: !1 }
        ),
        onFocusOutside: P(
          e.onFocusOutside,
          (c) => c.preventDefault(),
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
), re = i.forwardRef(
  (e, n) => {
    const o = u(d, e.__scopePopover), a = i.useRef(!1), t = i.useRef(!1);
    return /* @__PURE__ */ s.jsx(
      M,
      {
        ...e,
        ref: n,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (r) => {
          e.onCloseAutoFocus?.(r), r.defaultPrevented || (a.current || o.triggerRef.current?.focus(), r.preventDefault()), a.current = !1, t.current = !1;
        },
        onInteractOutside: (r) => {
          e.onInteractOutside?.(r), r.defaultPrevented || (a.current = !0, r.detail.originalEvent.type === "pointerdown" && (t.current = !0));
          const c = r.target;
          o.triggerRef.current?.contains(c) && r.preventDefault(), r.detail.originalEvent.type === "focusin" && t.current && r.preventDefault();
        }
      }
    );
  }
), M = i.forwardRef(
  (e, n) => {
    const {
      __scopePopover: o,
      trapFocus: a,
      onOpenAutoFocus: t,
      onCloseAutoFocus: r,
      disableOutsidePointerEvents: c,
      onEscapeKeyDown: p,
      onPointerDownOutside: f,
      onFocusOutside: v,
      onInteractOutside: g,
      ...h
    } = e, l = u(d, o), x = m(o);
    return V(), /* @__PURE__ */ s.jsx(
      W,
      {
        asChild: !0,
        loop: !0,
        trapped: a,
        onMountAutoFocus: t,
        onUnmountAutoFocus: r,
        children: /* @__PURE__ */ s.jsx(
          H,
          {
            asChild: !0,
            disableOutsidePointerEvents: c,
            onInteractOutside: g,
            onEscapeKeyDown: p,
            onPointerDownOutside: f,
            onFocusOutside: v,
            onDismiss: () => l.onOpenChange(!1),
            children: /* @__PURE__ */ s.jsx(
              B,
              {
                "data-state": k(l.open),
                role: "dialog",
                id: l.contentId,
                ...x,
                ...h,
                ref: n,
                style: {
                  ...h.style,
                  "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
                  "--radix-popover-content-available-width": "var(--radix-popper-available-width)",
                  "--radix-popover-content-available-height": "var(--radix-popper-available-height)",
                  "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
                  "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
                }
              }
            )
          }
        )
      }
    );
  }
), T = "PopoverClose", ne = i.forwardRef(
  (e, n) => {
    const { __scopePopover: o, ...a } = e, t = u(T, o);
    return /* @__PURE__ */ s.jsx(
      w.button,
      {
        type: "button",
        ...a,
        ref: n,
        onClick: P(e.onClick, () => t.onOpenChange(!1))
      }
    );
  }
);
ne.displayName = T;
var ae = "PopoverArrow", se = i.forwardRef(
  (e, n) => {
    const { __scopePopover: o, ...a } = e, t = m(o);
    return /* @__PURE__ */ s.jsx(J, { ...t, ...a, ref: n });
  }
);
se.displayName = ae;
function k(e) {
  return e ? "open" : "closed";
}
var ce = E, ie = S, pe = y, ue = D;
function Re({
  ...e
}) {
  return /* @__PURE__ */ s.jsx(ce, { "data-slot": "popover", ...e });
}
function Ae({
  ...e
}) {
  return /* @__PURE__ */ s.jsx(ie, { "data-slot": "popover-trigger", ...e });
}
function Oe({
  className: e,
  align: n = "center",
  sideOffset: o = 4,
  ...a
}) {
  return /* @__PURE__ */ s.jsx(pe, { children: /* @__PURE__ */ s.jsx(
    ue,
    {
      "data-slot": "popover-content",
      align: n,
      sideOffset: o,
      className: I(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden",
        e
      ),
      ...a
    }
  ) });
}
export {
  Re as P,
  Ae as a,
  Oe as b
};
