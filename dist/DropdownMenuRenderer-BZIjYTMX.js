import { j as a, d as ee } from "./index-D9u0JtRJ.js";
import * as c from "react";
import fe from "react";
import { c as M, u as cn } from "./index-C0UREtMP.js";
import { u as k, a as un, c as Me } from "./index-V0MTCoRl.js";
import { c as ge } from "./index-xUOe3giu.js";
import { P as S, d as dn } from "./index-Ck6gzJQD.js";
import { c as ln, u as pn } from "./index-_fjXc5CK.js";
import { P as fn, D as mn } from "./index-BajYFdeE.js";
import { h as vn, u as Mn, R as gn, F as hn } from "./Combination-C7ucsgPM.js";
import { c as he, R as xn, A as wn, C as _n, a as Cn } from "./index-CSQWGIGt.js";
import { P as V } from "./index-bJPGoA-Y.js";
import { c as xe, I as Rn, R as Dn } from "./index-DMf3Gdq_.js";
import { u as we } from "./index-0ioNhtNM.js";
import { u as me } from "./index-xqkGMOJ8.js";
import { B as J } from "./button-6Ivrhj03.js";
var Q = ["Enter", " "], Pn = ["ArrowDown", "PageUp", "Home"], _e = ["ArrowUp", "PageDown", "End"], En = [...Pn, ..._e], In = {
  ltr: [...Q, "ArrowRight"],
  rtl: [...Q, "ArrowLeft"]
}, bn = {
  ltr: ["ArrowLeft"],
  rtl: ["ArrowRight"]
}, L = "Menu", [A, Sn, yn] = ln(L), [R, Ce] = ge(L, [
  yn,
  he,
  xe
]), X = he(), Re = xe(), [Nn, D] = R(L), [Tn, F] = R(L), De = (e) => {
  const { __scopeMenu: t, open: n = !1, children: o, dir: r, onOpenChange: s, modal: d = !0 } = e, l = X(t), [m, v] = c.useState(null), p = c.useRef(!1), u = we(s), f = pn(r);
  return c.useEffect(() => {
    const w = () => {
      p.current = !0, document.addEventListener("pointerdown", g, { capture: !0, once: !0 }), document.addEventListener("pointermove", g, { capture: !0, once: !0 });
    }, g = () => p.current = !1;
    return document.addEventListener("keydown", w, { capture: !0 }), () => {
      document.removeEventListener("keydown", w, { capture: !0 }), document.removeEventListener("pointerdown", g, { capture: !0 }), document.removeEventListener("pointermove", g, { capture: !0 });
    };
  }, []), /* @__PURE__ */ a.jsx(xn, { ...l, children: /* @__PURE__ */ a.jsx(
    Nn,
    {
      scope: t,
      open: n,
      onOpenChange: u,
      content: m,
      onContentChange: v,
      children: /* @__PURE__ */ a.jsx(
        Tn,
        {
          scope: t,
          onClose: c.useCallback(() => u(!1), [u]),
          isUsingKeyboardRef: p,
          dir: f,
          modal: d,
          children: o
        }
      )
    }
  ) });
};
De.displayName = L;
var jn = "MenuAnchor", ne = c.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...o } = e, r = X(n);
    return /* @__PURE__ */ a.jsx(wn, { ...r, ...o, ref: t });
  }
);
ne.displayName = jn;
var te = "MenuPortal", [An, Pe] = R(te, {
  forceMount: void 0
}), Ee = (e) => {
  const { __scopeMenu: t, forceMount: n, children: o, container: r } = e, s = D(te, t);
  return /* @__PURE__ */ a.jsx(An, { scope: t, forceMount: n, children: /* @__PURE__ */ a.jsx(V, { present: n || s.open, children: /* @__PURE__ */ a.jsx(fn, { asChild: !0, container: r, children: o }) }) });
};
Ee.displayName = te;
var _ = "MenuContent", [On, oe] = R(_), Ie = c.forwardRef(
  (e, t) => {
    const n = Pe(_, e.__scopeMenu), { forceMount: o = n.forceMount, ...r } = e, s = D(_, e.__scopeMenu), d = F(_, e.__scopeMenu);
    return /* @__PURE__ */ a.jsx(A.Provider, { scope: e.__scopeMenu, children: /* @__PURE__ */ a.jsx(V, { present: o || s.open, children: /* @__PURE__ */ a.jsx(A.Slot, { scope: e.__scopeMenu, children: d.modal ? /* @__PURE__ */ a.jsx(kn, { ...r, ref: t }) : /* @__PURE__ */ a.jsx(Ln, { ...r, ref: t }) }) }) });
  }
), kn = c.forwardRef(
  (e, t) => {
    const n = D(_, e.__scopeMenu), o = c.useRef(null), r = k(t, o);
    return c.useEffect(() => {
      const s = o.current;
      if (s) return vn(s);
    }, []), /* @__PURE__ */ a.jsx(
      re,
      {
        ...e,
        ref: r,
        trapFocus: n.open,
        disableOutsidePointerEvents: n.open,
        disableOutsideScroll: !0,
        onFocusOutside: M(
          e.onFocusOutside,
          (s) => s.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => n.onOpenChange(!1)
      }
    );
  }
), Ln = c.forwardRef((e, t) => {
  const n = D(_, e.__scopeMenu);
  return /* @__PURE__ */ a.jsx(
    re,
    {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => n.onOpenChange(!1)
    }
  );
}), Fn = un("MenuContent.ScrollLock"), re = c.forwardRef(
  (e, t) => {
    const {
      __scopeMenu: n,
      loop: o = !1,
      trapFocus: r,
      onOpenAutoFocus: s,
      onCloseAutoFocus: d,
      disableOutsidePointerEvents: l,
      onEntryFocus: m,
      onEscapeKeyDown: v,
      onPointerDownOutside: p,
      onFocusOutside: u,
      onInteractOutside: f,
      onDismiss: w,
      disableOutsideScroll: g,
      ...P
    } = e, y = D(_, n), E = F(_, n), Qe = X(n), en = Re(n), ue = Sn(n), [nn, ie] = c.useState(null), G = c.useRef(null), tn = k(t, G, y.onContentChange), K = c.useRef(0), U = c.useRef(""), on = c.useRef(0), H = c.useRef(null), de = c.useRef("right"), W = c.useRef(0), rn = g ? gn : c.Fragment, an = g ? { as: Fn, allowPinchZoom: !0 } : void 0, sn = (i) => {
      const b = U.current + i, C = ue().filter((x) => !x.disabled), N = document.activeElement, Z = C.find((x) => x.ref.current === N)?.textValue, q = C.map((x) => x.textValue), le = Zn(q, b, Z), T = C.find((x) => x.textValue === le)?.ref.current;
      (function x(pe) {
        U.current = pe, window.clearTimeout(K.current), pe !== "" && (K.current = window.setTimeout(() => x(""), 1e3));
      })(b), T && setTimeout(() => T.focus());
    };
    c.useEffect(() => () => window.clearTimeout(K.current), []), Mn();
    const I = c.useCallback((i) => de.current === H.current?.side && Jn(i, H.current?.area), []);
    return /* @__PURE__ */ a.jsx(
      On,
      {
        scope: n,
        searchRef: U,
        onItemEnter: c.useCallback(
          (i) => {
            I(i) && i.preventDefault();
          },
          [I]
        ),
        onItemLeave: c.useCallback(
          (i) => {
            I(i) || (G.current?.focus(), ie(null));
          },
          [I]
        ),
        onTriggerLeave: c.useCallback(
          (i) => {
            I(i) && i.preventDefault();
          },
          [I]
        ),
        pointerGraceTimerRef: on,
        onPointerGraceIntentChange: c.useCallback((i) => {
          H.current = i;
        }, []),
        children: /* @__PURE__ */ a.jsx(rn, { ...an, children: /* @__PURE__ */ a.jsx(
          hn,
          {
            asChild: !0,
            trapped: r,
            onMountAutoFocus: M(s, (i) => {
              i.preventDefault(), G.current?.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: d,
            children: /* @__PURE__ */ a.jsx(
              mn,
              {
                asChild: !0,
                disableOutsidePointerEvents: l,
                onEscapeKeyDown: v,
                onPointerDownOutside: p,
                onFocusOutside: u,
                onInteractOutside: f,
                onDismiss: w,
                children: /* @__PURE__ */ a.jsx(
                  Dn,
                  {
                    asChild: !0,
                    ...en,
                    dir: E.dir,
                    orientation: "vertical",
                    loop: o,
                    currentTabStopId: nn,
                    onCurrentTabStopIdChange: ie,
                    onEntryFocus: M(m, (i) => {
                      E.isUsingKeyboardRef.current || i.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ a.jsx(
                      _n,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": Be(y.open),
                        "data-radix-menu-content": "",
                        dir: E.dir,
                        ...Qe,
                        ...P,
                        ref: tn,
                        style: { outline: "none", ...P.style },
                        onKeyDown: M(P.onKeyDown, (i) => {
                          const C = i.target.closest("[data-radix-menu-content]") === i.currentTarget, N = i.ctrlKey || i.altKey || i.metaKey, Z = i.key.length === 1;
                          C && (i.key === "Tab" && i.preventDefault(), !N && Z && sn(i.key));
                          const q = G.current;
                          if (i.target !== q || !En.includes(i.key)) return;
                          i.preventDefault();
                          const T = ue().filter((x) => !x.disabled).map((x) => x.ref.current);
                          _e.includes(i.key) && T.reverse(), Hn(T);
                        }),
                        onBlur: M(e.onBlur, (i) => {
                          i.currentTarget.contains(i.target) || (window.clearTimeout(K.current), U.current = "");
                        }),
                        onPointerMove: M(
                          e.onPointerMove,
                          O((i) => {
                            const b = i.target, C = W.current !== i.clientX;
                            if (i.currentTarget.contains(b) && C) {
                              const N = i.clientX > W.current ? "right" : "left";
                              de.current = N, W.current = i.clientX;
                            }
                          })
                        )
                      }
                    )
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
Ie.displayName = _;
var Gn = "MenuGroup", ae = c.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...o } = e;
    return /* @__PURE__ */ a.jsx(S.div, { role: "group", ...o, ref: t });
  }
);
ae.displayName = Gn;
var Kn = "MenuLabel", be = c.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...o } = e;
    return /* @__PURE__ */ a.jsx(S.div, { ...o, ref: t });
  }
);
be.displayName = Kn;
var $ = "MenuItem", ve = "menu.itemSelect", Y = c.forwardRef(
  (e, t) => {
    const { disabled: n = !1, onSelect: o, ...r } = e, s = c.useRef(null), d = F($, e.__scopeMenu), l = oe($, e.__scopeMenu), m = k(t, s), v = c.useRef(!1), p = () => {
      const u = s.current;
      if (!n && u) {
        const f = new CustomEvent(ve, { bubbles: !0, cancelable: !0 });
        u.addEventListener(ve, (w) => o?.(w), { once: !0 }), dn(u, f), f.defaultPrevented ? v.current = !1 : d.onClose();
      }
    };
    return /* @__PURE__ */ a.jsx(
      Se,
      {
        ...r,
        ref: m,
        disabled: n,
        onClick: M(e.onClick, p),
        onPointerDown: (u) => {
          e.onPointerDown?.(u), v.current = !0;
        },
        onPointerUp: M(e.onPointerUp, (u) => {
          v.current || u.currentTarget?.click();
        }),
        onKeyDown: M(e.onKeyDown, (u) => {
          const f = l.searchRef.current !== "";
          n || f && u.key === " " || Q.includes(u.key) && (u.currentTarget.click(), u.preventDefault());
        })
      }
    );
  }
);
Y.displayName = $;
var Se = c.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, disabled: o = !1, textValue: r, ...s } = e, d = oe($, n), l = Re(n), m = c.useRef(null), v = k(t, m), [p, u] = c.useState(!1), [f, w] = c.useState("");
    return c.useEffect(() => {
      const g = m.current;
      g && w((g.textContent ?? "").trim());
    }, [s.children]), /* @__PURE__ */ a.jsx(
      A.ItemSlot,
      {
        scope: n,
        disabled: o,
        textValue: r ?? f,
        children: /* @__PURE__ */ a.jsx(Rn, { asChild: !0, ...l, focusable: !o, children: /* @__PURE__ */ a.jsx(
          S.div,
          {
            role: "menuitem",
            "data-highlighted": p ? "" : void 0,
            "aria-disabled": o || void 0,
            "data-disabled": o ? "" : void 0,
            ...s,
            ref: v,
            onPointerMove: M(
              e.onPointerMove,
              O((g) => {
                o ? d.onItemLeave(g) : (d.onItemEnter(g), g.defaultPrevented || g.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: M(
              e.onPointerLeave,
              O((g) => d.onItemLeave(g))
            ),
            onFocus: M(e.onFocus, () => u(!0)),
            onBlur: M(e.onBlur, () => u(!1))
          }
        ) })
      }
    );
  }
), Un = "MenuCheckboxItem", ye = c.forwardRef(
  (e, t) => {
    const { checked: n = !1, onCheckedChange: o, ...r } = e;
    return /* @__PURE__ */ a.jsx(Oe, { scope: e.__scopeMenu, checked: n, children: /* @__PURE__ */ a.jsx(
      Y,
      {
        role: "menuitemcheckbox",
        "aria-checked": B(n) ? "mixed" : n,
        ...r,
        ref: t,
        "data-state": ce(n),
        onSelect: M(
          r.onSelect,
          () => o?.(B(n) ? !0 : !n),
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
);
ye.displayName = Un;
var Ne = "MenuRadioGroup", [$n, Bn] = R(
  Ne,
  { value: void 0, onValueChange: () => {
  } }
), Te = c.forwardRef(
  (e, t) => {
    const { value: n, onValueChange: o, ...r } = e, s = we(o);
    return /* @__PURE__ */ a.jsx($n, { scope: e.__scopeMenu, value: n, onValueChange: s, children: /* @__PURE__ */ a.jsx(ae, { ...r, ref: t }) });
  }
);
Te.displayName = Ne;
var je = "MenuRadioItem", Ae = c.forwardRef(
  (e, t) => {
    const { value: n, ...o } = e, r = Bn(je, e.__scopeMenu), s = n === r.value;
    return /* @__PURE__ */ a.jsx(Oe, { scope: e.__scopeMenu, checked: s, children: /* @__PURE__ */ a.jsx(
      Y,
      {
        role: "menuitemradio",
        "aria-checked": s,
        ...o,
        ref: t,
        "data-state": ce(s),
        onSelect: M(
          o.onSelect,
          () => r.onValueChange?.(n),
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
);
Ae.displayName = je;
var se = "MenuItemIndicator", [Oe, Vn] = R(
  se,
  { checked: !1 }
), ke = c.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, forceMount: o, ...r } = e, s = Vn(se, n);
    return /* @__PURE__ */ a.jsx(
      V,
      {
        present: o || B(s.checked) || s.checked === !0,
        children: /* @__PURE__ */ a.jsx(
          S.span,
          {
            ...r,
            ref: t,
            "data-state": ce(s.checked)
          }
        )
      }
    );
  }
);
ke.displayName = se;
var Xn = "MenuSeparator", Le = c.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...o } = e;
    return /* @__PURE__ */ a.jsx(
      S.div,
      {
        role: "separator",
        "aria-orientation": "horizontal",
        ...o,
        ref: t
      }
    );
  }
);
Le.displayName = Xn;
var Yn = "MenuArrow", Fe = c.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...o } = e, r = X(n);
    return /* @__PURE__ */ a.jsx(Cn, { ...r, ...o, ref: t });
  }
);
Fe.displayName = Yn;
var zn = "MenuSub", [io, Ge] = R(zn), j = "MenuSubTrigger", Ke = c.forwardRef(
  (e, t) => {
    const n = D(j, e.__scopeMenu), o = F(j, e.__scopeMenu), r = Ge(j, e.__scopeMenu), s = oe(j, e.__scopeMenu), d = c.useRef(null), { pointerGraceTimerRef: l, onPointerGraceIntentChange: m } = s, v = { __scopeMenu: e.__scopeMenu }, p = c.useCallback(() => {
      d.current && window.clearTimeout(d.current), d.current = null;
    }, []);
    return c.useEffect(() => p, [p]), c.useEffect(() => {
      const u = l.current;
      return () => {
        window.clearTimeout(u), m(null);
      };
    }, [l, m]), /* @__PURE__ */ a.jsx(ne, { asChild: !0, ...v, children: /* @__PURE__ */ a.jsx(
      Se,
      {
        id: r.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": n.open,
        "aria-controls": r.contentId,
        "data-state": Be(n.open),
        ...e,
        ref: Me(t, r.onTriggerChange),
        onClick: (u) => {
          e.onClick?.(u), !(e.disabled || u.defaultPrevented) && (u.currentTarget.focus(), n.open || n.onOpenChange(!0));
        },
        onPointerMove: M(
          e.onPointerMove,
          O((u) => {
            s.onItemEnter(u), !u.defaultPrevented && !e.disabled && !n.open && !d.current && (s.onPointerGraceIntentChange(null), d.current = window.setTimeout(() => {
              n.onOpenChange(!0), p();
            }, 100));
          })
        ),
        onPointerLeave: M(
          e.onPointerLeave,
          O((u) => {
            p();
            const f = n.content?.getBoundingClientRect();
            if (f) {
              const w = n.content?.dataset.side, g = w === "right", P = g ? -5 : 5, y = f[g ? "left" : "right"], E = f[g ? "right" : "left"];
              s.onPointerGraceIntentChange({
                area: [
                  // Apply a bleed on clientX to ensure that our exit point is
                  // consistently within polygon bounds
                  { x: u.clientX + P, y: u.clientY },
                  { x: y, y: f.top },
                  { x: E, y: f.top },
                  { x: E, y: f.bottom },
                  { x: y, y: f.bottom }
                ],
                side: w
              }), window.clearTimeout(l.current), l.current = window.setTimeout(
                () => s.onPointerGraceIntentChange(null),
                300
              );
            } else {
              if (s.onTriggerLeave(u), u.defaultPrevented) return;
              s.onPointerGraceIntentChange(null);
            }
          })
        ),
        onKeyDown: M(e.onKeyDown, (u) => {
          const f = s.searchRef.current !== "";
          e.disabled || f && u.key === " " || In[o.dir].includes(u.key) && (n.onOpenChange(!0), n.content?.focus(), u.preventDefault());
        })
      }
    ) });
  }
);
Ke.displayName = j;
var Ue = "MenuSubContent", $e = c.forwardRef(
  (e, t) => {
    const n = Pe(_, e.__scopeMenu), { forceMount: o = n.forceMount, ...r } = e, s = D(_, e.__scopeMenu), d = F(_, e.__scopeMenu), l = Ge(Ue, e.__scopeMenu), m = c.useRef(null), v = k(t, m);
    return /* @__PURE__ */ a.jsx(A.Provider, { scope: e.__scopeMenu, children: /* @__PURE__ */ a.jsx(V, { present: o || s.open, children: /* @__PURE__ */ a.jsx(A.Slot, { scope: e.__scopeMenu, children: /* @__PURE__ */ a.jsx(
      re,
      {
        id: l.contentId,
        "aria-labelledby": l.triggerId,
        ...r,
        ref: v,
        align: "start",
        side: d.dir === "rtl" ? "left" : "right",
        disableOutsidePointerEvents: !1,
        disableOutsideScroll: !1,
        trapFocus: !1,
        onOpenAutoFocus: (p) => {
          d.isUsingKeyboardRef.current && m.current?.focus(), p.preventDefault();
        },
        onCloseAutoFocus: (p) => p.preventDefault(),
        onFocusOutside: M(e.onFocusOutside, (p) => {
          p.target !== l.trigger && s.onOpenChange(!1);
        }),
        onEscapeKeyDown: M(e.onEscapeKeyDown, (p) => {
          d.onClose(), p.preventDefault();
        }),
        onKeyDown: M(e.onKeyDown, (p) => {
          const u = p.currentTarget.contains(p.target), f = bn[d.dir].includes(p.key);
          u && f && (s.onOpenChange(!1), l.trigger?.focus(), p.preventDefault());
        })
      }
    ) }) }) });
  }
);
$e.displayName = Ue;
function Be(e) {
  return e ? "open" : "closed";
}
function B(e) {
  return e === "indeterminate";
}
function ce(e) {
  return B(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function Hn(e) {
  const t = document.activeElement;
  for (const n of e)
    if (n === t || (n.focus(), document.activeElement !== t)) return;
}
function Wn(e, t) {
  return e.map((n, o) => e[(t + o) % e.length]);
}
function Zn(e, t, n) {
  const r = t.length > 1 && Array.from(t).every((v) => v === t[0]) ? t[0] : t, s = n ? e.indexOf(n) : -1;
  let d = Wn(e, Math.max(s, 0));
  r.length === 1 && (d = d.filter((v) => v !== n));
  const m = d.find(
    (v) => v.toLowerCase().startsWith(r.toLowerCase())
  );
  return m !== n ? m : void 0;
}
function qn(e, t) {
  const { x: n, y: o } = e;
  let r = !1;
  for (let s = 0, d = t.length - 1; s < t.length; d = s++) {
    const l = t[s], m = t[d], v = l.x, p = l.y, u = m.x, f = m.y;
    p > o != f > o && n < (u - v) * (o - p) / (f - p) + v && (r = !r);
  }
  return r;
}
function Jn(e, t) {
  if (!t) return !1;
  const n = { x: e.clientX, y: e.clientY };
  return qn(n, t);
}
function O(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
var Qn = De, et = ne, nt = Ee, tt = Ie, ot = ae, rt = be, at = Y, st = ye, ct = Te, ut = Ae, it = ke, dt = Le, lt = Fe, pt = Ke, ft = $e, z = "DropdownMenu", [mt] = ge(
  z,
  [Ce]
), h = Ce(), [vt, Ve] = mt(z), Xe = (e) => {
  const {
    __scopeDropdownMenu: t,
    children: n,
    dir: o,
    open: r,
    defaultOpen: s,
    onOpenChange: d,
    modal: l = !0
  } = e, m = h(t), v = c.useRef(null), [p, u] = cn({
    prop: r,
    defaultProp: s ?? !1,
    onChange: d,
    caller: z
  });
  return /* @__PURE__ */ a.jsx(
    vt,
    {
      scope: t,
      triggerId: me(),
      triggerRef: v,
      contentId: me(),
      open: p,
      onOpenChange: u,
      onOpenToggle: c.useCallback(() => u((f) => !f), [u]),
      modal: l,
      children: /* @__PURE__ */ a.jsx(Qn, { ...m, open: p, onOpenChange: u, dir: o, modal: l, children: n })
    }
  );
};
Xe.displayName = z;
var Ye = "DropdownMenuTrigger", ze = c.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, disabled: o = !1, ...r } = e, s = Ve(Ye, n), d = h(n);
    return /* @__PURE__ */ a.jsx(et, { asChild: !0, ...d, children: /* @__PURE__ */ a.jsx(
      S.button,
      {
        type: "button",
        id: s.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": s.open,
        "aria-controls": s.open ? s.contentId : void 0,
        "data-state": s.open ? "open" : "closed",
        "data-disabled": o ? "" : void 0,
        disabled: o,
        ...r,
        ref: Me(t, s.triggerRef),
        onPointerDown: M(e.onPointerDown, (l) => {
          !o && l.button === 0 && l.ctrlKey === !1 && (s.onOpenToggle(), s.open || l.preventDefault());
        }),
        onKeyDown: M(e.onKeyDown, (l) => {
          o || (["Enter", " "].includes(l.key) && s.onOpenToggle(), l.key === "ArrowDown" && s.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(l.key) && l.preventDefault());
        })
      }
    ) });
  }
);
ze.displayName = Ye;
var Mt = "DropdownMenuPortal", He = (e) => {
  const { __scopeDropdownMenu: t, ...n } = e, o = h(t);
  return /* @__PURE__ */ a.jsx(nt, { ...o, ...n });
};
He.displayName = Mt;
var We = "DropdownMenuContent", Ze = c.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...o } = e, r = Ve(We, n), s = h(n), d = c.useRef(!1);
    return /* @__PURE__ */ a.jsx(
      tt,
      {
        id: r.contentId,
        "aria-labelledby": r.triggerId,
        ...s,
        ...o,
        ref: t,
        onCloseAutoFocus: M(e.onCloseAutoFocus, (l) => {
          d.current || r.triggerRef.current?.focus(), d.current = !1, l.preventDefault();
        }),
        onInteractOutside: M(e.onInteractOutside, (l) => {
          const m = l.detail.originalEvent, v = m.button === 0 && m.ctrlKey === !0, p = m.button === 2 || v;
          (!r.modal || p) && (d.current = !0);
        }),
        style: {
          ...e.style,
          "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    );
  }
);
Ze.displayName = We;
var gt = "DropdownMenuGroup", ht = c.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
    return /* @__PURE__ */ a.jsx(ot, { ...r, ...o, ref: t });
  }
);
ht.displayName = gt;
var xt = "DropdownMenuLabel", wt = c.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
    return /* @__PURE__ */ a.jsx(rt, { ...r, ...o, ref: t });
  }
);
wt.displayName = xt;
var _t = "DropdownMenuItem", qe = c.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
    return /* @__PURE__ */ a.jsx(at, { ...r, ...o, ref: t });
  }
);
qe.displayName = _t;
var Ct = "DropdownMenuCheckboxItem", Rt = c.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
  return /* @__PURE__ */ a.jsx(st, { ...r, ...o, ref: t });
});
Rt.displayName = Ct;
var Dt = "DropdownMenuRadioGroup", Pt = c.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
  return /* @__PURE__ */ a.jsx(ct, { ...r, ...o, ref: t });
});
Pt.displayName = Dt;
var Et = "DropdownMenuRadioItem", It = c.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
  return /* @__PURE__ */ a.jsx(ut, { ...r, ...o, ref: t });
});
It.displayName = Et;
var bt = "DropdownMenuItemIndicator", St = c.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
  return /* @__PURE__ */ a.jsx(it, { ...r, ...o, ref: t });
});
St.displayName = bt;
var yt = "DropdownMenuSeparator", Je = c.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
  return /* @__PURE__ */ a.jsx(dt, { ...r, ...o, ref: t });
});
Je.displayName = yt;
var Nt = "DropdownMenuArrow", Tt = c.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
    return /* @__PURE__ */ a.jsx(lt, { ...r, ...o, ref: t });
  }
);
Tt.displayName = Nt;
var jt = "DropdownMenuSubTrigger", At = c.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
  return /* @__PURE__ */ a.jsx(pt, { ...r, ...o, ref: t });
});
At.displayName = jt;
var Ot = "DropdownMenuSubContent", kt = c.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...o } = e, r = h(n);
  return /* @__PURE__ */ a.jsx(
    ft,
    {
      ...r,
      ...o,
      ref: t,
      style: {
        ...e.style,
        "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
        "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
        "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
});
kt.displayName = Ot;
var Lt = Xe, Ft = ze, Gt = He, Kt = Ze, Ut = qe, $t = Je;
function Bt({
  ...e
}) {
  return /* @__PURE__ */ a.jsx(Lt, { "data-slot": "dropdown-menu", ...e });
}
function Vt({
  ...e
}) {
  return /* @__PURE__ */ a.jsx(
    Ft,
    {
      "data-slot": "dropdown-menu-trigger",
      ...e
    }
  );
}
function Xt({
  className: e,
  sideOffset: t = 4,
  ...n
}) {
  return /* @__PURE__ */ a.jsx(Gt, { children: /* @__PURE__ */ a.jsx(
    Kt,
    {
      "data-slot": "dropdown-menu-content",
      sideOffset: t,
      className: ee(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md",
        e
      ),
      ...n
    }
  ) });
}
function Yt({
  className: e,
  inset: t,
  variant: n = "default",
  ...o
}) {
  return /* @__PURE__ */ a.jsx(
    Ut,
    {
      "data-slot": "dropdown-menu-item",
      "data-inset": t,
      "data-variant": n,
      className: ee(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        e
      ),
      ...o
    }
  );
}
function zt({
  className: e,
  ...t
}) {
  return /* @__PURE__ */ a.jsx(
    $t,
    {
      "data-slot": "dropdown-menu-separator",
      className: ee("bg-border -mx-1 my-1 h-px", e),
      ...t
    }
  );
}
const lo = (e) => {
  const { trigger: t, items: n = [], ...o } = e, r = () => typeof t == "string" ? /* @__PURE__ */ a.jsx(J, { variant: "outline", children: t }) : t && typeof t == "object" && t.text ? /* @__PURE__ */ a.jsx(J, { variant: t.variant || "outline", children: t.text }) : fe.isValidElement(t) ? t : /* @__PURE__ */ a.jsx(J, { variant: "outline", children: "Open Menu" });
  return /* @__PURE__ */ a.jsxs(Bt, { ...o, children: [
    /* @__PURE__ */ a.jsx(Vt, { asChild: !0, children: r() }),
    /* @__PURE__ */ a.jsx(Xt, { children: n.map((s, d) => /* @__PURE__ */ a.jsxs(fe.Fragment, { children: [
      s.separator && /* @__PURE__ */ a.jsx(zt, {}),
      /* @__PURE__ */ a.jsx(
        Yt,
        {
          onClick: () => s.onClick && typeof s.onClick == "function" && s.onClick(),
          disabled: s.disabled,
          children: s.label
        }
      )
    ] }, d)) })
  ] });
};
export {
  lo as DropdownMenuRenderer
};
