import * as r from "react";
import { c as p } from "./index-C0UREtMP.js";
import { P as h, d as k } from "./index-Ck6gzJQD.js";
import { u as T } from "./index-V0MTCoRl.js";
import { u as b } from "./index-0ioNhtNM.js";
import { j as P } from "./index-D9u0JtRJ.js";
import M from "react-dom";
import { u as U } from "./index-CCKe-Mpx.js";
function j(n, e = globalThis?.document) {
  const t = b(n);
  r.useEffect(() => {
    const o = (s) => {
      s.key === "Escape" && t(s);
    };
    return e.addEventListener("keydown", o, { capture: !0 }), () => e.removeEventListener("keydown", o, { capture: !0 });
  }, [t, e]);
}
var z = "DismissableLayer", y = "dismissableLayer.update", H = "dismissableLayer.pointerDownOutside", K = "dismissableLayer.focusOutside", R, x = r.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), X = r.forwardRef(
  (n, e) => {
    const {
      disableOutsidePointerEvents: t = !1,
      onEscapeKeyDown: o,
      onPointerDownOutside: s,
      onFocusOutside: a,
      onInteractOutside: d,
      onDismiss: l,
      ...E
    } = n, u = r.useContext(x), [c, F] = r.useState(null), f = c?.ownerDocument ?? globalThis?.document, [, I] = r.useState({}), S = T(e, (i) => F(i)), D = Array.from(u.layers), [A] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), N = D.indexOf(A), O = c ? D.indexOf(c) : -1, W = u.layersWithOutsidePointerEventsDisabled.size > 0, L = O >= N, _ = G((i) => {
      const v = i.target, w = [...u.branches].some((m) => m.contains(v));
      !L || w || (s?.(i), d?.(i), i.defaultPrevented || l?.());
    }, f), C = J((i) => {
      const v = i.target;
      [...u.branches].some((m) => m.contains(v)) || (a?.(i), d?.(i), i.defaultPrevented || l?.());
    }, f);
    return j((i) => {
      O === u.layers.size - 1 && (o?.(i), !i.defaultPrevented && l && (i.preventDefault(), l()));
    }, f), r.useEffect(() => {
      if (c)
        return t && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (R = f.body.style.pointerEvents, f.body.style.pointerEvents = "none"), u.layersWithOutsidePointerEventsDisabled.add(c)), u.layers.add(c), g(), () => {
          t && u.layersWithOutsidePointerEventsDisabled.size === 1 && (f.body.style.pointerEvents = R);
        };
    }, [c, f, t, u]), r.useEffect(() => () => {
      c && (u.layers.delete(c), u.layersWithOutsidePointerEventsDisabled.delete(c), g());
    }, [c, u]), r.useEffect(() => {
      const i = () => I({});
      return document.addEventListener(y, i), () => document.removeEventListener(y, i);
    }, []), /* @__PURE__ */ P.jsx(
      h.div,
      {
        ...E,
        ref: S,
        style: {
          pointerEvents: W ? L ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: p(n.onFocusCapture, C.onFocusCapture),
        onBlurCapture: p(n.onBlurCapture, C.onBlurCapture),
        onPointerDownCapture: p(
          n.onPointerDownCapture,
          _.onPointerDownCapture
        )
      }
    );
  }
);
X.displayName = z;
var Y = "DismissableLayerBranch", q = r.forwardRef((n, e) => {
  const t = r.useContext(x), o = r.useRef(null), s = T(e, o);
  return r.useEffect(() => {
    const a = o.current;
    if (a)
      return t.branches.add(a), () => {
        t.branches.delete(a);
      };
  }, [t.branches]), /* @__PURE__ */ P.jsx(h.div, { ...n, ref: s });
});
q.displayName = Y;
function G(n, e = globalThis?.document) {
  const t = b(n), o = r.useRef(!1), s = r.useRef(() => {
  });
  return r.useEffect(() => {
    const a = (l) => {
      if (l.target && !o.current) {
        let E = function() {
          B(
            H,
            t,
            u,
            { discrete: !0 }
          );
        };
        const u = { originalEvent: l };
        l.pointerType === "touch" ? (e.removeEventListener("click", s.current), s.current = E, e.addEventListener("click", s.current, { once: !0 })) : E();
      } else
        e.removeEventListener("click", s.current);
      o.current = !1;
    }, d = window.setTimeout(() => {
      e.addEventListener("pointerdown", a);
    }, 0);
    return () => {
      window.clearTimeout(d), e.removeEventListener("pointerdown", a), e.removeEventListener("click", s.current);
    };
  }, [e, t]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => o.current = !0
  };
}
function J(n, e = globalThis?.document) {
  const t = b(n), o = r.useRef(!1);
  return r.useEffect(() => {
    const s = (a) => {
      a.target && !o.current && B(K, t, { originalEvent: a }, {
        discrete: !1
      });
    };
    return e.addEventListener("focusin", s), () => e.removeEventListener("focusin", s);
  }, [e, t]), {
    onFocusCapture: () => o.current = !0,
    onBlurCapture: () => o.current = !1
  };
}
function g() {
  const n = new CustomEvent(y);
  document.dispatchEvent(n);
}
function B(n, e, t, { discrete: o }) {
  const s = t.originalEvent.target, a = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: t });
  e && s.addEventListener(n, e, { once: !0 }), o ? k(s, a) : s.dispatchEvent(a);
}
var Q = "Portal", V = r.forwardRef((n, e) => {
  const { container: t, ...o } = n, [s, a] = r.useState(!1);
  U(() => a(!0), []);
  const d = t || s && globalThis?.document?.body;
  return d ? M.createPortal(/* @__PURE__ */ P.jsx(h.div, { ...o, ref: e }), d) : null;
});
V.displayName = Q;
export {
  X as D,
  V as P
};
