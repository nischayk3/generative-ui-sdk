import { a as ot, j as n, d as te } from "./index-D9u0JtRJ.js";
import * as o from "react";
import * as Ne from "react-dom";
import { c as be } from "./index-rKs9bXHr.js";
import { u as Pe, c as P } from "./index-C0UREtMP.js";
import { u as nt, c as rt } from "./index-_fjXc5CK.js";
import { u as L, a as st } from "./index-V0MTCoRl.js";
import { c as at } from "./index-xUOe3giu.js";
import { P as lt, D as ct } from "./index-BajYFdeE.js";
import { h as it, u as dt, R as ut, F as pt } from "./Combination-C7ucsgPM.js";
import { u as Ie } from "./index-xqkGMOJ8.js";
import { c as Re, R as ft, A as mt, C as ht, a as vt } from "./index-CSQWGIGt.js";
import { P as j } from "./index-Ck6gzJQD.js";
import { u as gt } from "./index-0ioNhtNM.js";
import { u as G } from "./index-CCKe-Mpx.js";
import { u as xt } from "./index-BZPx6jYI.js";
import { V as St } from "./index-Deui9-YD.js";
import { C as _e } from "./chevron-down-CaGYXoMU.js";
import { C as wt } from "./check-DtVBZ1CS.js";
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ct = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], yt = ot("chevron-up", Ct);
var It = [" ", "Enter", "ArrowUp", "ArrowDown"], Tt = [" ", "Enter"], J = "Select", [ie, de, bt] = rt(J), [oe] = at(J, [
  bt,
  Re
]), ue = Re(), [Pt, $] = oe(J), [Nt, Rt] = oe(J), Ee = (t) => {
  const {
    __scopeSelect: r,
    children: e,
    open: c,
    defaultOpen: l,
    onOpenChange: u,
    value: s,
    defaultValue: a,
    onValueChange: i,
    dir: f,
    name: g,
    autoComplete: w,
    disabled: N,
    required: T,
    form: y
  } = t, d = ue(r), [h, x] = o.useState(null), [m, v] = o.useState(null), [U, M] = o.useState(!1), ne = nt(f), [R, O] = Pe({
    prop: c,
    defaultProp: l ?? !1,
    onChange: u,
    caller: J
  }), [W, q] = Pe({
    prop: s,
    defaultProp: a,
    onChange: i,
    caller: J
  }), k = o.useRef(null), B = h ? y || !!h.closest("form") : !0, [z, V] = o.useState(/* @__PURE__ */ new Set()), H = Array.from(z).map((_) => _.props.value).join(";");
  return /* @__PURE__ */ n.jsx(ft, { ...d, children: /* @__PURE__ */ n.jsxs(
    Pt,
    {
      required: T,
      scope: r,
      trigger: h,
      onTriggerChange: x,
      valueNode: m,
      onValueNodeChange: v,
      valueNodeHasChildren: U,
      onValueNodeHasChildrenChange: M,
      contentId: Ie(),
      value: W,
      onValueChange: q,
      open: R,
      onOpenChange: O,
      dir: ne,
      triggerPointerDownPosRef: k,
      disabled: N,
      children: [
        /* @__PURE__ */ n.jsx(ie.Provider, { scope: r, children: /* @__PURE__ */ n.jsx(
          Nt,
          {
            scope: t.__scopeSelect,
            onNativeOptionAdd: o.useCallback((_) => {
              V((D) => new Set(D).add(_));
            }, []),
            onNativeOptionRemove: o.useCallback((_) => {
              V((D) => {
                const F = new Set(D);
                return F.delete(_), F;
              });
            }, []),
            children: e
          }
        ) }),
        B ? /* @__PURE__ */ n.jsxs(
          Je,
          {
            "aria-hidden": !0,
            required: T,
            tabIndex: -1,
            name: g,
            autoComplete: w,
            value: W,
            onChange: (_) => q(_.target.value),
            disabled: N,
            form: y,
            children: [
              W === void 0 ? /* @__PURE__ */ n.jsx("option", { value: "" }) : null,
              Array.from(z)
            ]
          },
          H
        ) : null
      ]
    }
  ) });
};
Ee.displayName = J;
var je = "SelectTrigger", Me = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, disabled: c = !1, ...l } = t, u = ue(e), s = $(je, e), a = s.disabled || c, i = L(r, s.onTriggerChange), f = de(e), g = o.useRef("touch"), [w, N, T] = et((d) => {
      const h = f().filter((v) => !v.disabled), x = h.find((v) => v.value === s.value), m = tt(h, d, x);
      m !== void 0 && s.onValueChange(m.value);
    }), y = (d) => {
      a || (s.onOpenChange(!0), T()), d && (s.triggerPointerDownPosRef.current = {
        x: Math.round(d.pageX),
        y: Math.round(d.pageY)
      });
    };
    return /* @__PURE__ */ n.jsx(mt, { asChild: !0, ...u, children: /* @__PURE__ */ n.jsx(
      j.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": s.contentId,
        "aria-expanded": s.open,
        "aria-required": s.required,
        "aria-autocomplete": "none",
        dir: s.dir,
        "data-state": s.open ? "open" : "closed",
        disabled: a,
        "data-disabled": a ? "" : void 0,
        "data-placeholder": Qe(s.value) ? "" : void 0,
        ...l,
        ref: i,
        onClick: P(l.onClick, (d) => {
          d.currentTarget.focus(), g.current !== "mouse" && y(d);
        }),
        onPointerDown: P(l.onPointerDown, (d) => {
          g.current = d.pointerType;
          const h = d.target;
          h.hasPointerCapture(d.pointerId) && h.releasePointerCapture(d.pointerId), d.button === 0 && d.ctrlKey === !1 && d.pointerType === "mouse" && (y(d), d.preventDefault());
        }),
        onKeyDown: P(l.onKeyDown, (d) => {
          const h = w.current !== "";
          !(d.ctrlKey || d.altKey || d.metaKey) && d.key.length === 1 && N(d.key), !(h && d.key === " ") && It.includes(d.key) && (y(), d.preventDefault());
        })
      }
    ) });
  }
);
Me.displayName = je;
var Ae = "SelectValue", Oe = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, className: c, style: l, children: u, placeholder: s = "", ...a } = t, i = $(Ae, e), { onValueNodeHasChildrenChange: f } = i, g = u !== void 0, w = L(r, i.onValueNodeChange);
    return G(() => {
      f(g);
    }, [f, g]), /* @__PURE__ */ n.jsx(
      j.span,
      {
        ...a,
        ref: w,
        style: { pointerEvents: "none" },
        children: Qe(i.value) ? /* @__PURE__ */ n.jsx(n.Fragment, { children: s }) : u
      }
    );
  }
);
Oe.displayName = Ae;
var _t = "SelectIcon", De = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, children: c, ...l } = t;
    return /* @__PURE__ */ n.jsx(j.span, { "aria-hidden": !0, ...l, ref: r, children: c || "▼" });
  }
);
De.displayName = _t;
var Et = "SelectPortal", Le = (t) => /* @__PURE__ */ n.jsx(lt, { asChild: !0, ...t });
Le.displayName = Et;
var Q = "SelectContent", ke = o.forwardRef(
  (t, r) => {
    const e = $(Q, t.__scopeSelect), [c, l] = o.useState();
    if (G(() => {
      l(new DocumentFragment());
    }, []), !e.open) {
      const u = c;
      return u ? Ne.createPortal(
        /* @__PURE__ */ n.jsx(Be, { scope: t.__scopeSelect, children: /* @__PURE__ */ n.jsx(ie.Slot, { scope: t.__scopeSelect, children: /* @__PURE__ */ n.jsx("div", { children: t.children }) }) }),
        u
      ) : null;
    }
    return /* @__PURE__ */ n.jsx(Ve, { ...t, ref: r });
  }
);
ke.displayName = Q;
var A = 10, [Be, Y] = oe(Q), jt = "SelectContentImpl", Mt = st("SelectContent.RemoveScroll"), Ve = o.forwardRef(
  (t, r) => {
    const {
      __scopeSelect: e,
      position: c = "item-aligned",
      onCloseAutoFocus: l,
      onEscapeKeyDown: u,
      onPointerDownOutside: s,
      //
      // PopperContent props
      side: a,
      sideOffset: i,
      align: f,
      alignOffset: g,
      arrowPadding: w,
      collisionBoundary: N,
      collisionPadding: T,
      sticky: y,
      hideWhenDetached: d,
      avoidCollisions: h,
      //
      ...x
    } = t, m = $(Q, e), [v, U] = o.useState(null), [M, ne] = o.useState(null), R = L(r, (p) => U(p)), [O, W] = o.useState(null), [q, k] = o.useState(
      null
    ), B = de(e), [z, V] = o.useState(!1), H = o.useRef(!1);
    o.useEffect(() => {
      if (v) return it(v);
    }, [v]), dt();
    const _ = o.useCallback(
      (p) => {
        const [I, ...E] = B().map((b) => b.ref.current), [S] = E.slice(-1), C = document.activeElement;
        for (const b of p)
          if (b === C || (b?.scrollIntoView({ block: "nearest" }), b === I && M && (M.scrollTop = 0), b === S && M && (M.scrollTop = M.scrollHeight), b?.focus(), document.activeElement !== C)) return;
      },
      [B, M]
    ), D = o.useCallback(
      () => _([O, v]),
      [_, O, v]
    );
    o.useEffect(() => {
      z && D();
    }, [z, D]);
    const { onOpenChange: F, triggerPointerDownPosRef: K } = m;
    o.useEffect(() => {
      if (v) {
        let p = { x: 0, y: 0 };
        const I = (S) => {
          p = {
            x: Math.abs(Math.round(S.pageX) - (K.current?.x ?? 0)),
            y: Math.abs(Math.round(S.pageY) - (K.current?.y ?? 0))
          };
        }, E = (S) => {
          p.x <= 10 && p.y <= 10 ? S.preventDefault() : v.contains(S.target) || F(!1), document.removeEventListener("pointermove", I), K.current = null;
        };
        return K.current !== null && (document.addEventListener("pointermove", I), document.addEventListener("pointerup", E, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", I), document.removeEventListener("pointerup", E, { capture: !0 });
        };
      }
    }, [v, F, K]), o.useEffect(() => {
      const p = () => F(!1);
      return window.addEventListener("blur", p), window.addEventListener("resize", p), () => {
        window.removeEventListener("blur", p), window.removeEventListener("resize", p);
      };
    }, [F]);
    const [pe, ae] = et((p) => {
      const I = B().filter((C) => !C.disabled), E = I.find((C) => C.ref.current === document.activeElement), S = tt(I, p, E);
      S && setTimeout(() => S.ref.current.focus());
    }), fe = o.useCallback(
      (p, I, E) => {
        const S = !H.current && !E;
        (m.value !== void 0 && m.value === I || S) && (W(p), S && (H.current = !0));
      },
      [m.value]
    ), me = o.useCallback(() => v?.focus(), [v]), ee = o.useCallback(
      (p, I, E) => {
        const S = !H.current && !E;
        (m.value !== void 0 && m.value === I || S) && k(p);
      },
      [m.value]
    ), le = c === "popper" ? xe : He, re = le === xe ? {
      side: a,
      sideOffset: i,
      align: f,
      alignOffset: g,
      arrowPadding: w,
      collisionBoundary: N,
      collisionPadding: T,
      sticky: y,
      hideWhenDetached: d,
      avoidCollisions: h
    } : {};
    return /* @__PURE__ */ n.jsx(
      Be,
      {
        scope: e,
        content: v,
        viewport: M,
        onViewportChange: ne,
        itemRefCallback: fe,
        selectedItem: O,
        onItemLeave: me,
        itemTextRefCallback: ee,
        focusSelectedItem: D,
        selectedItemText: q,
        position: c,
        isPositioned: z,
        searchRef: pe,
        children: /* @__PURE__ */ n.jsx(ut, { as: Mt, allowPinchZoom: !0, children: /* @__PURE__ */ n.jsx(
          pt,
          {
            asChild: !0,
            trapped: m.open,
            onMountAutoFocus: (p) => {
              p.preventDefault();
            },
            onUnmountAutoFocus: P(l, (p) => {
              m.trigger?.focus({ preventScroll: !0 }), p.preventDefault();
            }),
            children: /* @__PURE__ */ n.jsx(
              ct,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: u,
                onPointerDownOutside: s,
                onFocusOutside: (p) => p.preventDefault(),
                onDismiss: () => m.onOpenChange(!1),
                children: /* @__PURE__ */ n.jsx(
                  le,
                  {
                    role: "listbox",
                    id: m.contentId,
                    "data-state": m.open ? "open" : "closed",
                    dir: m.dir,
                    onContextMenu: (p) => p.preventDefault(),
                    ...x,
                    ...re,
                    onPlaced: () => V(!0),
                    ref: R,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...x.style
                    },
                    onKeyDown: P(x.onKeyDown, (p) => {
                      const I = p.ctrlKey || p.altKey || p.metaKey;
                      if (p.key === "Tab" && p.preventDefault(), !I && p.key.length === 1 && ae(p.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(p.key)) {
                        let S = B().filter((C) => !C.disabled).map((C) => C.ref.current);
                        if (["ArrowUp", "End"].includes(p.key) && (S = S.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(p.key)) {
                          const C = p.target, b = S.indexOf(C);
                          S = S.slice(b + 1);
                        }
                        setTimeout(() => _(S)), p.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }
);
Ve.displayName = jt;
var At = "SelectItemAlignedPosition", He = o.forwardRef((t, r) => {
  const { __scopeSelect: e, onPlaced: c, ...l } = t, u = $(Q, e), s = Y(Q, e), [a, i] = o.useState(null), [f, g] = o.useState(null), w = L(r, (R) => g(R)), N = de(e), T = o.useRef(!1), y = o.useRef(!0), { viewport: d, selectedItem: h, selectedItemText: x, focusSelectedItem: m } = s, v = o.useCallback(() => {
    if (u.trigger && u.valueNode && a && f && d && h && x) {
      const R = u.trigger.getBoundingClientRect(), O = f.getBoundingClientRect(), W = u.valueNode.getBoundingClientRect(), q = x.getBoundingClientRect();
      if (u.dir !== "rtl") {
        const C = q.left - O.left, b = W.left - C, X = R.left - b, Z = R.width + X, he = Math.max(Z, O.width), ve = window.innerWidth - A, ge = be(b, [
          A,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(A, ve - he)
        ]);
        a.style.minWidth = Z + "px", a.style.left = ge + "px";
      } else {
        const C = O.right - q.right, b = window.innerWidth - W.right - C, X = window.innerWidth - R.right - b, Z = R.width + X, he = Math.max(Z, O.width), ve = window.innerWidth - A, ge = be(b, [
          A,
          Math.max(A, ve - he)
        ]);
        a.style.minWidth = Z + "px", a.style.right = ge + "px";
      }
      const k = N(), B = window.innerHeight - A * 2, z = d.scrollHeight, V = window.getComputedStyle(f), H = parseInt(V.borderTopWidth, 10), _ = parseInt(V.paddingTop, 10), D = parseInt(V.borderBottomWidth, 10), F = parseInt(V.paddingBottom, 10), K = H + _ + z + F + D, pe = Math.min(h.offsetHeight * 5, K), ae = window.getComputedStyle(d), fe = parseInt(ae.paddingTop, 10), me = parseInt(ae.paddingBottom, 10), ee = R.top + R.height / 2 - A, le = B - ee, re = h.offsetHeight / 2, p = h.offsetTop + re, I = H + _ + p, E = K - I;
      if (I <= ee) {
        const C = k.length > 0 && h === k[k.length - 1].ref.current;
        a.style.bottom = "0px";
        const b = f.clientHeight - d.offsetTop - d.offsetHeight, X = Math.max(
          le,
          re + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (C ? me : 0) + b + D
        ), Z = I + X;
        a.style.height = Z + "px";
      } else {
        const C = k.length > 0 && h === k[0].ref.current;
        a.style.top = "0px";
        const X = Math.max(
          ee,
          H + d.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (C ? fe : 0) + re
        ) + E;
        a.style.height = X + "px", d.scrollTop = I - ee + d.offsetTop;
      }
      a.style.margin = `${A}px 0`, a.style.minHeight = pe + "px", a.style.maxHeight = B + "px", c?.(), requestAnimationFrame(() => T.current = !0);
    }
  }, [
    N,
    u.trigger,
    u.valueNode,
    a,
    f,
    d,
    h,
    x,
    u.dir,
    c
  ]);
  G(() => v(), [v]);
  const [U, M] = o.useState();
  G(() => {
    f && M(window.getComputedStyle(f).zIndex);
  }, [f]);
  const ne = o.useCallback(
    (R) => {
      R && y.current === !0 && (v(), m?.(), y.current = !1);
    },
    [v, m]
  );
  return /* @__PURE__ */ n.jsx(
    Dt,
    {
      scope: e,
      contentWrapper: a,
      shouldExpandOnScrollRef: T,
      onScrollButtonChange: ne,
      children: /* @__PURE__ */ n.jsx(
        "div",
        {
          ref: i,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: U
          },
          children: /* @__PURE__ */ n.jsx(
            j.div,
            {
              ...l,
              ref: w,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...l.style
              }
            }
          )
        }
      )
    }
  );
});
He.displayName = At;
var Ot = "SelectPopperPosition", xe = o.forwardRef((t, r) => {
  const {
    __scopeSelect: e,
    align: c = "start",
    collisionPadding: l = A,
    ...u
  } = t, s = ue(e);
  return /* @__PURE__ */ n.jsx(
    ht,
    {
      ...s,
      ...u,
      ref: r,
      align: c,
      collisionPadding: l,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...u.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
});
xe.displayName = Ot;
var [Dt, Te] = oe(Q, {}), Se = "SelectViewport", Fe = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, nonce: c, ...l } = t, u = Y(Se, e), s = Te(Se, e), a = L(r, u.onViewportChange), i = o.useRef(0);
    return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: c
        }
      ),
      /* @__PURE__ */ n.jsx(ie.Slot, { scope: e, children: /* @__PURE__ */ n.jsx(
        j.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...l,
          ref: a,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflow: "hidden auto",
            ...l.style
          },
          onScroll: P(l.onScroll, (f) => {
            const g = f.currentTarget, { contentWrapper: w, shouldExpandOnScrollRef: N } = s;
            if (N?.current && w) {
              const T = Math.abs(i.current - g.scrollTop);
              if (T > 0) {
                const y = window.innerHeight - A * 2, d = parseFloat(w.style.minHeight), h = parseFloat(w.style.height), x = Math.max(d, h);
                if (x < y) {
                  const m = x + T, v = Math.min(y, m), U = m - v;
                  w.style.height = v + "px", w.style.bottom === "0px" && (g.scrollTop = U > 0 ? U : 0, w.style.justifyContent = "flex-end");
                }
              }
            }
            i.current = g.scrollTop;
          })
        }
      ) })
    ] });
  }
);
Fe.displayName = Se;
var Ue = "SelectGroup", [Lt, kt] = oe(Ue), Bt = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, ...c } = t, l = Ie();
    return /* @__PURE__ */ n.jsx(Lt, { scope: e, id: l, children: /* @__PURE__ */ n.jsx(j.div, { role: "group", "aria-labelledby": l, ...c, ref: r }) });
  }
);
Bt.displayName = Ue;
var We = "SelectLabel", Vt = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, ...c } = t, l = kt(We, e);
    return /* @__PURE__ */ n.jsx(j.div, { id: l.id, ...c, ref: r });
  }
);
Vt.displayName = We;
var ce = "SelectItem", [Ht, ze] = oe(ce), Ke = o.forwardRef(
  (t, r) => {
    const {
      __scopeSelect: e,
      value: c,
      disabled: l = !1,
      textValue: u,
      ...s
    } = t, a = $(ce, e), i = Y(ce, e), f = a.value === c, [g, w] = o.useState(u ?? ""), [N, T] = o.useState(!1), y = L(
      r,
      (m) => i.itemRefCallback?.(m, c, l)
    ), d = Ie(), h = o.useRef("touch"), x = () => {
      l || (a.onValueChange(c), a.onOpenChange(!1));
    };
    if (c === "")
      throw new Error(
        "A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder."
      );
    return /* @__PURE__ */ n.jsx(
      Ht,
      {
        scope: e,
        value: c,
        disabled: l,
        textId: d,
        isSelected: f,
        onItemTextChange: o.useCallback((m) => {
          w((v) => v || (m?.textContent ?? "").trim());
        }, []),
        children: /* @__PURE__ */ n.jsx(
          ie.ItemSlot,
          {
            scope: e,
            value: c,
            disabled: l,
            textValue: g,
            children: /* @__PURE__ */ n.jsx(
              j.div,
              {
                role: "option",
                "aria-labelledby": d,
                "data-highlighted": N ? "" : void 0,
                "aria-selected": f && N,
                "data-state": f ? "checked" : "unchecked",
                "aria-disabled": l || void 0,
                "data-disabled": l ? "" : void 0,
                tabIndex: l ? void 0 : -1,
                ...s,
                ref: y,
                onFocus: P(s.onFocus, () => T(!0)),
                onBlur: P(s.onBlur, () => T(!1)),
                onClick: P(s.onClick, () => {
                  h.current !== "mouse" && x();
                }),
                onPointerUp: P(s.onPointerUp, () => {
                  h.current === "mouse" && x();
                }),
                onPointerDown: P(s.onPointerDown, (m) => {
                  h.current = m.pointerType;
                }),
                onPointerMove: P(s.onPointerMove, (m) => {
                  h.current = m.pointerType, l ? i.onItemLeave?.() : h.current === "mouse" && m.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: P(s.onPointerLeave, (m) => {
                  m.currentTarget === document.activeElement && i.onItemLeave?.();
                }),
                onKeyDown: P(s.onKeyDown, (m) => {
                  i.searchRef?.current !== "" && m.key === " " || (Tt.includes(m.key) && x(), m.key === " " && m.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }
);
Ke.displayName = ce;
var se = "SelectItemText", Ge = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, className: c, style: l, ...u } = t, s = $(se, e), a = Y(se, e), i = ze(se, e), f = Rt(se, e), [g, w] = o.useState(null), N = L(
      r,
      (x) => w(x),
      i.onItemTextChange,
      (x) => a.itemTextRefCallback?.(x, i.value, i.disabled)
    ), T = g?.textContent, y = o.useMemo(
      () => /* @__PURE__ */ n.jsx("option", { value: i.value, disabled: i.disabled, children: T }, i.value),
      [i.disabled, i.value, T]
    ), { onNativeOptionAdd: d, onNativeOptionRemove: h } = f;
    return G(() => (d(y), () => h(y)), [d, h, y]), /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx(j.span, { id: i.textId, ...u, ref: N }),
      i.isSelected && s.valueNode && !s.valueNodeHasChildren ? Ne.createPortal(u.children, s.valueNode) : null
    ] });
  }
);
Ge.displayName = se;
var $e = "SelectItemIndicator", Ye = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, ...c } = t;
    return ze($e, e).isSelected ? /* @__PURE__ */ n.jsx(j.span, { "aria-hidden": !0, ...c, ref: r }) : null;
  }
);
Ye.displayName = $e;
var we = "SelectScrollUpButton", qe = o.forwardRef((t, r) => {
  const e = Y(we, t.__scopeSelect), c = Te(we, t.__scopeSelect), [l, u] = o.useState(!1), s = L(r, c.onScrollButtonChange);
  return G(() => {
    if (e.viewport && e.isPositioned) {
      let a = function() {
        const f = i.scrollTop > 0;
        u(f);
      };
      const i = e.viewport;
      return a(), i.addEventListener("scroll", a), () => i.removeEventListener("scroll", a);
    }
  }, [e.viewport, e.isPositioned]), l ? /* @__PURE__ */ n.jsx(
    Ze,
    {
      ...t,
      ref: s,
      onAutoScroll: () => {
        const { viewport: a, selectedItem: i } = e;
        a && i && (a.scrollTop = a.scrollTop - i.offsetHeight);
      }
    }
  ) : null;
});
qe.displayName = we;
var Ce = "SelectScrollDownButton", Xe = o.forwardRef((t, r) => {
  const e = Y(Ce, t.__scopeSelect), c = Te(Ce, t.__scopeSelect), [l, u] = o.useState(!1), s = L(r, c.onScrollButtonChange);
  return G(() => {
    if (e.viewport && e.isPositioned) {
      let a = function() {
        const f = i.scrollHeight - i.clientHeight, g = Math.ceil(i.scrollTop) < f;
        u(g);
      };
      const i = e.viewport;
      return a(), i.addEventListener("scroll", a), () => i.removeEventListener("scroll", a);
    }
  }, [e.viewport, e.isPositioned]), l ? /* @__PURE__ */ n.jsx(
    Ze,
    {
      ...t,
      ref: s,
      onAutoScroll: () => {
        const { viewport: a, selectedItem: i } = e;
        a && i && (a.scrollTop = a.scrollTop + i.offsetHeight);
      }
    }
  ) : null;
});
Xe.displayName = Ce;
var Ze = o.forwardRef((t, r) => {
  const { __scopeSelect: e, onAutoScroll: c, ...l } = t, u = Y("SelectScrollButton", e), s = o.useRef(null), a = de(e), i = o.useCallback(() => {
    s.current !== null && (window.clearInterval(s.current), s.current = null);
  }, []);
  return o.useEffect(() => () => i(), [i]), G(() => {
    a().find((g) => g.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
  }, [a]), /* @__PURE__ */ n.jsx(
    j.div,
    {
      "aria-hidden": !0,
      ...l,
      ref: r,
      style: { flexShrink: 0, ...l.style },
      onPointerDown: P(l.onPointerDown, () => {
        s.current === null && (s.current = window.setInterval(c, 50));
      }),
      onPointerMove: P(l.onPointerMove, () => {
        u.onItemLeave?.(), s.current === null && (s.current = window.setInterval(c, 50));
      }),
      onPointerLeave: P(l.onPointerLeave, () => {
        i();
      })
    }
  );
}), Ft = "SelectSeparator", Ut = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, ...c } = t;
    return /* @__PURE__ */ n.jsx(j.div, { "aria-hidden": !0, ...c, ref: r });
  }
);
Ut.displayName = Ft;
var ye = "SelectArrow", Wt = o.forwardRef(
  (t, r) => {
    const { __scopeSelect: e, ...c } = t, l = ue(e), u = $(ye, e), s = Y(ye, e);
    return u.open && s.position === "popper" ? /* @__PURE__ */ n.jsx(vt, { ...l, ...c, ref: r }) : null;
  }
);
Wt.displayName = ye;
var zt = "SelectBubbleInput", Je = o.forwardRef(
  ({ __scopeSelect: t, value: r, ...e }, c) => {
    const l = o.useRef(null), u = L(c, l), s = xt(r);
    return o.useEffect(() => {
      const a = l.current;
      if (!a) return;
      const i = window.HTMLSelectElement.prototype, g = Object.getOwnPropertyDescriptor(
        i,
        "value"
      ).set;
      if (s !== r && g) {
        const w = new Event("change", { bubbles: !0 });
        g.call(a, r), a.dispatchEvent(w);
      }
    }, [s, r]), /* @__PURE__ */ n.jsx(
      j.select,
      {
        ...e,
        style: { ...St, ...e.style },
        ref: u,
        defaultValue: r
      }
    );
  }
);
Je.displayName = zt;
function Qe(t) {
  return t === "" || t === void 0;
}
function et(t) {
  const r = gt(t), e = o.useRef(""), c = o.useRef(0), l = o.useCallback(
    (s) => {
      const a = e.current + s;
      r(a), (function i(f) {
        e.current = f, window.clearTimeout(c.current), f !== "" && (c.current = window.setTimeout(() => i(""), 1e3));
      })(a);
    },
    [r]
  ), u = o.useCallback(() => {
    e.current = "", window.clearTimeout(c.current);
  }, []);
  return o.useEffect(() => () => window.clearTimeout(c.current), []), [e, l, u];
}
function tt(t, r, e) {
  const l = r.length > 1 && Array.from(r).every((f) => f === r[0]) ? r[0] : r, u = e ? t.indexOf(e) : -1;
  let s = Kt(t, Math.max(u, 0));
  l.length === 1 && (s = s.filter((f) => f !== e));
  const i = s.find(
    (f) => f.textValue.toLowerCase().startsWith(l.toLowerCase())
  );
  return i !== e ? i : void 0;
}
function Kt(t, r) {
  return t.map((e, c) => t[(r + c) % t.length]);
}
var Gt = Ee, $t = Me, Yt = Oe, qt = De, Xt = Le, Zt = ke, Jt = Fe, Qt = Ke, eo = Ge, to = Ye, oo = qe, no = Xe;
function To({
  ...t
}) {
  return /* @__PURE__ */ n.jsx(Gt, { "data-slot": "select", ...t });
}
function bo({
  ...t
}) {
  return /* @__PURE__ */ n.jsx(Yt, { "data-slot": "select-value", ...t });
}
function Po({
  className: t,
  size: r = "default",
  children: e,
  ...c
}) {
  return /* @__PURE__ */ n.jsxs(
    $t,
    {
      "data-slot": "select-trigger",
      "data-size": r,
      className: te(
        "border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        t
      ),
      ...c,
      children: [
        e,
        /* @__PURE__ */ n.jsx(qt, { asChild: !0, children: /* @__PURE__ */ n.jsx(_e, { className: "size-4 opacity-50" }) })
      ]
    }
  );
}
function No({
  className: t,
  children: r,
  position: e = "popper",
  ...c
}) {
  return /* @__PURE__ */ n.jsx(Xt, { children: /* @__PURE__ */ n.jsxs(
    Zt,
    {
      "data-slot": "select-content",
      className: te(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md",
        e === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        t
      ),
      position: e,
      ...c,
      children: [
        /* @__PURE__ */ n.jsx(ro, {}),
        /* @__PURE__ */ n.jsx(
          Jt,
          {
            className: te(
              "p-1",
              e === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
            ),
            children: r
          }
        ),
        /* @__PURE__ */ n.jsx(so, {})
      ]
    }
  ) });
}
function Ro({
  className: t,
  children: r,
  ...e
}) {
  return /* @__PURE__ */ n.jsxs(
    Qt,
    {
      "data-slot": "select-item",
      className: te(
        "focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        t
      ),
      ...e,
      children: [
        /* @__PURE__ */ n.jsx("span", { className: "absolute right-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ n.jsx(to, { children: /* @__PURE__ */ n.jsx(wt, { className: "size-4" }) }) }),
        /* @__PURE__ */ n.jsx(eo, { children: r })
      ]
    }
  );
}
function ro({
  className: t,
  ...r
}) {
  return /* @__PURE__ */ n.jsx(
    oo,
    {
      "data-slot": "select-scroll-up-button",
      className: te(
        "flex cursor-default items-center justify-center py-1",
        t
      ),
      ...r,
      children: /* @__PURE__ */ n.jsx(yt, { className: "size-4" })
    }
  );
}
function so({
  className: t,
  ...r
}) {
  return /* @__PURE__ */ n.jsx(
    no,
    {
      "data-slot": "select-scroll-down-button",
      className: te(
        "flex cursor-default items-center justify-center py-1",
        t
      ),
      ...r,
      children: /* @__PURE__ */ n.jsx(_e, { className: "size-4" })
    }
  );
}
export {
  To as S,
  Po as a,
  bo as b,
  No as c,
  Ro as d
};
