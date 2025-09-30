import * as i from "react";
import { u as B, c as g } from "./index-C0UREtMP.js";
import { u as R, a as H } from "./index-V0MTCoRl.js";
import { c as V, a as q } from "./index-xUOe3giu.js";
import { u as C } from "./index-xqkGMOJ8.js";
import { P as K, D as U } from "./index-BajYFdeE.js";
import { h as Y, R as Z, u as z, F as J } from "./Combination-C7ucsgPM.js";
import { P as _ } from "./index-bJPGoA-Y.js";
import { P as p } from "./index-Ck6gzJQD.js";
import { j as s } from "./index-D9u0JtRJ.js";
var D = "Dialog", [y, De] = V(D), [Q, u] = y(D), N = (e) => {
  const {
    __scopeDialog: t,
    children: n,
    open: a,
    defaultOpen: r,
    onOpenChange: o,
    modal: l = !0
  } = e, c = i.useRef(null), f = i.useRef(null), [v, x] = B({
    prop: a,
    defaultProp: r ?? !1,
    onChange: o,
    caller: D
  });
  return /* @__PURE__ */ s.jsx(
    Q,
    {
      scope: t,
      triggerRef: c,
      contentRef: f,
      contentId: C(),
      titleId: C(),
      descriptionId: C(),
      open: v,
      onOpenChange: x,
      onOpenToggle: i.useCallback(() => x(($) => !$), [x]),
      modal: l,
      children: n
    }
  );
};
N.displayName = D;
var O = "DialogTrigger", I = i.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...a } = e, r = u(O, n), o = R(t, r.triggerRef);
    return /* @__PURE__ */ s.jsx(
      p.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": r.open,
        "aria-controls": r.contentId,
        "data-state": P(r.open),
        ...a,
        ref: o,
        onClick: g(e.onClick, r.onOpenToggle)
      }
    );
  }
);
I.displayName = O;
var h = "DialogPortal", [X, A] = y(h, {
  forceMount: void 0
}), T = (e) => {
  const { __scopeDialog: t, forceMount: n, children: a, container: r } = e, o = u(h, t);
  return /* @__PURE__ */ s.jsx(X, { scope: t, forceMount: n, children: i.Children.map(a, (l) => /* @__PURE__ */ s.jsx(_, { present: n || o.open, children: /* @__PURE__ */ s.jsx(K, { asChild: !0, container: r, children: l }) })) });
};
T.displayName = h;
var m = "DialogOverlay", j = i.forwardRef(
  (e, t) => {
    const n = A(m, e.__scopeDialog), { forceMount: a = n.forceMount, ...r } = e, o = u(m, e.__scopeDialog);
    return o.modal ? /* @__PURE__ */ s.jsx(_, { present: a || o.open, children: /* @__PURE__ */ s.jsx(oe, { ...r, ref: t }) }) : null;
  }
);
j.displayName = m;
var ee = H("DialogOverlay.RemoveScroll"), oe = i.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...a } = e, r = u(m, n);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ s.jsx(Z, { as: ee, allowPinchZoom: !0, shards: [r.contentRef], children: /* @__PURE__ */ s.jsx(
        p.div,
        {
          "data-state": P(r.open),
          ...a,
          ref: t,
          style: { pointerEvents: "auto", ...a.style }
        }
      ) })
    );
  }
), d = "DialogContent", b = i.forwardRef(
  (e, t) => {
    const n = A(d, e.__scopeDialog), { forceMount: a = n.forceMount, ...r } = e, o = u(d, e.__scopeDialog);
    return /* @__PURE__ */ s.jsx(_, { present: a || o.open, children: o.modal ? /* @__PURE__ */ s.jsx(te, { ...r, ref: t }) : /* @__PURE__ */ s.jsx(re, { ...r, ref: t }) });
  }
);
b.displayName = d;
var te = i.forwardRef(
  (e, t) => {
    const n = u(d, e.__scopeDialog), a = i.useRef(null), r = R(t, n.contentRef, a);
    return i.useEffect(() => {
      const o = a.current;
      if (o) return Y(o);
    }, []), /* @__PURE__ */ s.jsx(
      M,
      {
        ...e,
        ref: r,
        trapFocus: n.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: g(e.onCloseAutoFocus, (o) => {
          o.preventDefault(), n.triggerRef.current?.focus();
        }),
        onPointerDownOutside: g(e.onPointerDownOutside, (o) => {
          const l = o.detail.originalEvent, c = l.button === 0 && l.ctrlKey === !0;
          (l.button === 2 || c) && o.preventDefault();
        }),
        onFocusOutside: g(
          e.onFocusOutside,
          (o) => o.preventDefault()
        )
      }
    );
  }
), re = i.forwardRef(
  (e, t) => {
    const n = u(d, e.__scopeDialog), a = i.useRef(!1), r = i.useRef(!1);
    return /* @__PURE__ */ s.jsx(
      M,
      {
        ...e,
        ref: t,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (o) => {
          e.onCloseAutoFocus?.(o), o.defaultPrevented || (a.current || n.triggerRef.current?.focus(), o.preventDefault()), a.current = !1, r.current = !1;
        },
        onInteractOutside: (o) => {
          e.onInteractOutside?.(o), o.defaultPrevented || (a.current = !0, o.detail.originalEvent.type === "pointerdown" && (r.current = !0));
          const l = o.target;
          n.triggerRef.current?.contains(l) && o.preventDefault(), o.detail.originalEvent.type === "focusin" && r.current && o.preventDefault();
        }
      }
    );
  }
), M = i.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, trapFocus: a, onOpenAutoFocus: r, onCloseAutoFocus: o, ...l } = e, c = u(d, n), f = i.useRef(null), v = R(t, f);
    return z(), /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(
        J,
        {
          asChild: !0,
          loop: !0,
          trapped: a,
          onMountAutoFocus: r,
          onUnmountAutoFocus: o,
          children: /* @__PURE__ */ s.jsx(
            U,
            {
              role: "dialog",
              id: c.contentId,
              "aria-describedby": c.descriptionId,
              "aria-labelledby": c.titleId,
              "data-state": P(c.open),
              ...l,
              ref: v,
              onDismiss: () => c.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx(ne, { titleId: c.titleId }),
        /* @__PURE__ */ s.jsx(se, { contentRef: f, descriptionId: c.descriptionId })
      ] })
    ] });
  }
), E = "DialogTitle", F = i.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...a } = e, r = u(E, n);
    return /* @__PURE__ */ s.jsx(p.h2, { id: r.titleId, ...a, ref: t });
  }
);
F.displayName = E;
var w = "DialogDescription", S = i.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...a } = e, r = u(w, n);
    return /* @__PURE__ */ s.jsx(p.p, { id: r.descriptionId, ...a, ref: t });
  }
);
S.displayName = w;
var W = "DialogClose", k = i.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...a } = e, r = u(W, n);
    return /* @__PURE__ */ s.jsx(
      p.button,
      {
        type: "button",
        ...a,
        ref: t,
        onClick: g(e.onClick, () => r.onOpenChange(!1))
      }
    );
  }
);
k.displayName = W;
function P(e) {
  return e ? "open" : "closed";
}
var G = "DialogTitleWarning", [ve, L] = q(G, {
  contentName: d,
  titleName: E,
  docsSlug: "dialog"
}), ne = ({ titleId: e }) => {
  const t = L(G), n = `\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;
  return i.useEffect(() => {
    e && (document.getElementById(e) || console.error(n));
  }, [n, e]), null;
}, ae = "DialogDescriptionWarning", se = ({ contentRef: e, descriptionId: t }) => {
  const a = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${L(ae).contentName}}.`;
  return i.useEffect(() => {
    const r = e.current?.getAttribute("aria-describedby");
    t && r && (document.getElementById(t) || console.warn(a));
  }, [a, e, t]), null;
}, xe = N, Ce = I, Re = T, _e = j, he = b, Ee = F, Pe = S, ye = k;
export {
  he as C,
  Pe as D,
  _e as O,
  Re as P,
  xe as R,
  Ce as T,
  ve as W,
  ye as a,
  Ee as b,
  De as c
};
